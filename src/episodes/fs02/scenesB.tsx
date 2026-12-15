// FINN STICKS #2 "PANIC." – scenes 5–8
import React from 'react';
import {AbsoluteFill, Easing, interpolate} from 'remotion';
import {useScene} from '../../engine/SceneContext';
import {Stage} from '../../stage/Stage';
import {camKeys, drift, shake, walk, type Cam} from '../../stage/camera';
import {Finn, Shadow, OUT} from '../../finnsticks/characters';
import {Light} from '../../fx/lighting';
import {Black, Dark, FilmLook, Glow, Phone, PhoneInsert, UIText} from '../../finnsticks/kit';
import {SUB_FONT, TITLE_FONT} from '../../lib/theme';
import {Banner, BuyScreen, CoffeeTable, CompareChart, Hill, Kitchen, KitchenTable, LivingRoom, ReceptionDesk, SellScreen, StormPlan, WaitingRoom, pricePath} from './kit';
import {Thumb} from './scenesA';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const INSERT = 4000;
const INS: Cam = {x: INSERT, y: 540, zoom: 1};

// ════════════ 5. THE BUTTON ════════════
export const S5: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const pressed = s.after('press');
  const press = pressed ? interpolate(f, [s.cue('press'), s.cue('press') + 4, s.cue('press') + 10], [0, 1, 0], clamp) : 0;
  const filled = pressed ? interpolate(f, [s.cue('press') + 8, s.cue('press') + 16], [0, 1], clamp) : 0;
  const inPhone = !s.after('f06');
  const sleeping = s.after('sleep') && !s.after('turn');
  const turned = s.after('turn');
  const lockT = s.after('lock') ? f - s.cue('lock') : -1;
  let cam: Cam;
  if (turned) cam = {x: INSERT + 3000, y: 540, zoom: 1 + (f - s.cue('turn')) * 0.0012};
  else if (inPhone) cam = {...INS, y: 580, zoom: 1.1 + f * 0.0012};
  else if (sleeping) cam = camKeys(f, [{f: s.cue('sleep'), cam: {x: 1000, y: 600, zoom: 1.2}}, {f: s.cue('turn'), cam: {x: 1000, y: 640, zoom: 1.55}}]);
  else cam = camKeys(f, [{f: s.at('f06'), cam: {x: 1020, y: 560, zoom: 1.7}}, {f: s.line('s11').end, cam: {x: 1080, y: 540, zoom: 1.45}}]);
  cam = drift(cam, f, 0.5);
  if (lockT >= 0) cam = shake(cam, f, s.cue('lock'), 16, 14);
  const finn = {x: 1000, y: 905};
  return (
    <Stage
      theme="horror"
      cam={cam}
      set={<LivingRoom frame={f} mood="night" red={sleeping ? 0 : 0.35} />}
      front={
        <>
          <g>
            <rect x={INSERT - 1300} y={-300} width={2600} height={1700} fill="#06030a" />
            <PhoneInsert cx={INSERT} cy={560} s={0.95} glow={filled > 0 ? '#9aa3b5' : '#ff3040'}>
              <SellScreen press={press} filled={filled} />
            </PhoneInsert>
            {filled < 1 && <Thumb x={interpolate(f, [0, s.cue('press') - 3], [INSERT + 250, INSERT + 30], clamp)} y={interpolate(f, [0, s.cue('press') - 3], [790, 690], clamp) + Math.sin(f / 1.8) * (pressed ? 0 : 9) + filled * 500} press={press} />}
          </g>
          {/* the vault: loss locked in */}
          <g>
            <rect x={INSERT + 3000 - 1300} y={-300} width={2600} height={1700} fill="#050407" />
            <g transform={`translate(${INSERT + 3000} 560)`}>
              <circle r={380} fill="#2a2830" stroke={OUT} strokeWidth={14} />
              <circle r={330} fill="#34313c" stroke="#1a181f" strokeWidth={8} />
              {Array.from({length: 12}).map((_, i) => (
                <circle key={i} cx={Math.cos((i / 12) * Math.PI * 2) * 355} cy={Math.sin((i / 12) * Math.PI * 2) * 355} r={12} fill="#55505e" />
              ))}
              <g transform={`rotate(${lockT >= 0 ? interpolate(lockT, [0, 12], [-90, 0], {...clamp, easing: Easing.out(Easing.back(2))}) : -90})`}>
                <circle r={90} fill="#4a4652" stroke={OUT} strokeWidth={8} />
                {[0, 60, 120].map((a) => (
                  <rect key={a} x={-160} y={-10} width={320} height={20} rx={10} fill="#5d5868" stroke={OUT} strokeWidth={5} transform={`rotate(${a})`} />
                ))}
              </g>
              <text x={0} y={-190} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={80} fill="#ff3b4a" opacity={interpolate(f, [s.at('n18'), s.at('n18') + 15], [0, 1], clamp)}>
                −$7,000
              </text>
              <g opacity={lockT >= 0 ? interpolate(lockT, [2, 10], [0, 1], clamp) : 0}>
                <rect x={-260} y={200} width={520} height={90} rx={12} fill="#c0141f" />
                <text x={0} y={262} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={66} fill="#fff" letterSpacing={6}>
                  LOSS: LOCKED IN
                </text>
              </g>
            </g>
          </g>
          {!inPhone && !turned && (
            <>
              <Shadow uid="p5sh" frame={f} x={1290} y={1000} s={1.5} emerge={sleeping ? 0.6 : 1} smile={0.6} talk={s.mouth('shadow')} aura={0.8} eyes={sleeping ? 'narrow' : 'narrow'} look={{x: -0.9, y: 0.5}} arms={[{a: 70, len: 170, bend: 40}, {a: 25, len: 140, bend: 20}]} />
              {sleeping ? (
                <g transform="translate(1250 690) rotate(-90)">
                  <Finn uid="p5fs" frame={f} x={0} y={0} facing={1} mood="tired" eyesClosed noPack arms={[{a: 14}, {a: 14}]} scarf={0.55} />
                </g>
              ) : (
                <Finn
                  uid="p5f"
                  frame={f}
                  x={finn.x}
                  y={finn.y}
                  facing={1}
                  mood="tired"
                  eyesClosed={s.after('f06') && f < s.at('f06') + 25}
                  talk={s.mouth('finn')}
                  look={{x: 0.2, y: 0.4}}
                  arms={[{a: 14}, {a: 14}]}
                  scarf={0.55}
                  blinkSeed={9}
                />
              )}
              <CoffeeTable x={640} y={905} night>
                <g transform="translate(60 -84) rotate(-80)">
                  <Phone x={0} y={0} s={0.55} back />
                </g>
              </CoffeeTable>
              {sleeping && (
                <text x={760} y={560 - ((f - s.cue('sleep')) % 60)} fontFamily={TITLE_FONT} fontSize={60} fill="#aab4d4" opacity={0.7}>
                  Z z z
                </text>
              )}
              <Dark id="p5d" o={sleeping ? 0.5 : 0.4} holes={[sleeping ? {x: 1000, y: 640, r: 420} : {x: finn.x, y: finn.y - 300, r: 380}]} />
            </>
          )}
        </>
      }
      overlay={
        <>
          <Light kind="night" strength={0.5} />
          <FilmLook frame={f} vignette={0.75} />
          {inPhone && filled > 0 && <AbsoluteFill style={{background: '#000', opacity: interpolate(f, [s.at('silence'), s.beat('silence').end], [0, 0.55], clamp)}} />}
        </>
      }
    />
  );
};

// ════════════ 6. THE WAITING ROOM ════════════
export const S6: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const rise = interpolate(f, [s.cue('rise1'), s.cue('rise2'), s.cue('rise3'), s.cue('ding')], [0, 0.3, 0.55, 1], clamp);
  const month = 6 + rise * 12;
  const ding = s.after('ding');
  const buy = s.after('buy') && !s.after('f08');
  const buyP = s.after('buy') ? interpolate(f, [s.cue('buy'), s.at('f08') - 5], [0, 1], clamp) : 0;
  const deskX = 1560;
  const finn = {x: 560, y: 905};
  let cam: Cam;
  if (buy) cam = {...INS, zoom: 1.08};
  else if (s.after('s14')) cam = {x: deskX - 40, y: 520, zoom: 2.0};
  else if (s.after('f08')) cam = {x: finn.x + 20, y: 560, zoom: 2.1};
  else if (ding) cam = camKeys(f, [{f: s.cue('ding'), cam: {x: 960, y: 330, zoom: 2.0}}, {f: s.at('s13'), cam: {x: 1350, y: 480, zoom: 1.6}}]);
  else if (s.after('n22')) cam = camKeys(f, [{f: s.at('n22'), cam: {x: 430, y: 380, zoom: 1.9}}, {f: s.line('n23').start, cam: {x: 520, y: 560, zoom: 1.55}}]);
  else if (s.after('s12')) cam = camKeys(f, [{f: s.at('s12'), cam: {x: deskX - 60, y: 520, zoom: 1.7}}, {f: s.at('n21'), cam: {x: 960, y: 540, zoom: 1}}]);
  else if (s.after('f07')) cam = {x: finn.x + 60, y: 520, zoom: 1.7};
  else cam = camKeys(f, [{f: 0, cam: {x: 960, y: 540, zoom: 1}}, {f: s.cue('rise1'), cam: {x: 760, y: 520, zoom: 1.25}}]);
  cam = drift(cam, f, 0.4);
  return (
    <Stage
      theme="horror"
      cam={cam}
      set={<WaitingRoom frame={f} serving={ding ? 'SAFE' : 'WAIT'} rise={rise} blink={ding && f < s.cue('ding') + 40} />}
      front={
        <>
          <g>
            <rect x={INSERT - 1300} y={-300} width={2600} height={1700} fill="#0b0d16" />
            <PhoneInsert cx={INSERT} cy={560} s={0.95}>
              <BuyScreen reveal={buyP} />
            </PhoneInsert>
          </g>
          <Shadow uid="p6sh" frame={f} x={deskX} y={760} s={1.0} emerge={interpolate(f, [0, 30], [0, 1], clamp)} smile={ding ? 0.9 : 0.5} talk={s.mouth('shadow')} aura={0.5} eyes={s.after('s14') ? 'narrow' : 'narrow'} look={{x: -1, y: 0.2}} arms={[{a: -40, len: 120, bend: 20}, {a: -40, len: 120, bend: -20}]} />
          <ReceptionDesk x={deskX} />
          {/* little name plate */}
          <g transform={`translate(${deskX - 150} 600)`}>
            <rect x={-70} y={-26} width={140} height={40} rx={6} fill="#2a2630" stroke={OUT} strokeWidth={4} />
            <text x={0} y={2} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={20} fill="#ff6b6b">
              FEAR
            </text>
          </g>
          <Finn
            uid="p6f"
            frame={f}
            x={finn.x}
            y={finn.y}
            facing={1}
            mood={s.after('f08') ? 'sad' : s.after('f07') && !s.after('s12') ? 'confused' : 'tired'}
            talk={s.mouth('finn')}
            look={s.after('n22') && !ding ? {x: -0.9, y: -0.5} : {x: 0.8, y: -0.1}}
            arms={s.after('f07') && !s.after('s12') ? [{a: 14}, {a: 110, len: 80, bend: 20}] : [{a: 14}, {a: 14}]}
            scarf={interpolate(rise, [0, 1], [0.55, 0.4])}
            blinkSeed={10}
          />
        </>
      }
      overlay={
        <>
          <Light kind="lab" strength={0.18} />
          <FilmLook frame={f} vignette={0.55} grain={0.08} />
          {s.after('rise1') && !ding && (
            <div style={{position: 'absolute', left: 90, bottom: 80, fontFamily: SUB_FONT, color: '#1b5e3a', background: 'rgba(240,248,244,0.85)', padding: '14px 26px', borderRadius: 14}}>
              <div style={{fontSize: 24, letterSpacing: 5}}>MONTHS IN CASH</div>
              <div style={{fontFamily: TITLE_FONT, fontSize: 140, lineHeight: 1}}>{Math.max(1, Math.round(month - 6))}</div>
              <div style={{fontSize: 22}}>Price: ${pricePath(month).toFixed(0)} per share</div>
            </div>
          )}
        </>
      }
    />
  );
};

// ════════════ 7. A PLAN BEFORE THE STORM ════════════
export const S7: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const chartP = interpolate(f, [s.cue('chart') + 5, s.line('n25').end], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const showChart = !s.after('desk');
  const planning = s.after('plan') && !s.after('alerts');
  const reveal = s.after('plan')
    ? interpolate(f, [s.at('n26'), s.at('n27'), s.at('n28'), s.line('n28').end - 20, s.cue('alerts') + 10], [0.05, 0.25, 0.45, 0.65, 1], clamp)
    : 0;
  const shrink = s.after('alerts') ? interpolate(f, [s.cue('alerts'), s.cue('alerts') + 40], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)}) : 0;
  const alertsInsert = s.after('alerts') && f < s.cue('alerts') + 40;
  const finn = {x: 1060, y: 905};
  let cam: Cam;
  if (showChart) cam = {x: INSERT + 3000 + 40, y: 520, zoom: 0.98};
  else if (planning || (s.after('alerts') && f < s.cue('alerts') + 4)) cam = {x: INSERT, y: 540, zoom: 1.0 + (f - s.cue('plan')) * 0.0004};
  else if (alertsInsert) cam = {x: INSERT - 6000, y: 540, zoom: 1.1};
  else if (s.after('f10')) cam = {x: finn.x, y: 520, zoom: 1.8};
  else if (s.after('s15')) cam = {x: finn.x + 230, y: 600, zoom: 2.2};
  else cam = camKeys(f, [{f: s.cue('desk'), cam: {x: 960, y: 540, zoom: 1}}, {f: s.line('f09').end, cam: {x: finn.x, y: 540, zoom: 1.5}}]);
  cam = drift(cam, f, 0.4);
  const shS = 0.42 * (1 - shrink * 0.55);
  return (
    <Stage
      theme="horror"
      cam={cam}
      set={<Kitchen frame={f} />}
      front={
        <>
          {/* comparison chart insert */}
          <g>
            <rect x={INSERT + 3000 - 1300} y={-300} width={2600} height={1700} fill="#07080e" />
            <CompareChart x={INSERT + 3000 - 640} y={300} p={chartP} s={1} />
          </g>
          {/* plan paper insert */}
          <g>
            <rect x={INSERT - 1300} y={-300} width={2600} height={1700} fill="#3b2a1d" />
            <StormPlan x={INSERT} y={545} s={0.92} reveal={reveal} />
          </g>
          {/* price alerts toggle insert */}
          <g>
            <rect x={INSERT - 6000 - 1300} y={-300} width={2600} height={1700} fill="#0b0d16" />
            <PhoneInsert cx={INSERT - 6000} cy={560} s={0.95}>
              <UIText x={0} y={-300} size={36} color="#c9d4ea">
                Notifications
              </UIText>
              {['Price alerts', 'Market news', 'Daily movers'].map((t, i) => {
                const on = interpolate(f, [s.cue('alerts') + 4 + i * 5, s.cue('alerts') + 9 + i * 5], [1, 0], clamp);
                return (
                  <g key={t} transform={`translate(0 ${-170 + i * 130})`}>
                    <UIText x={-200} y={14} size={36} anchor="start" color="#e9eef8">
                      {t}
                    </UIText>
                    <rect x={90} y={-28} width={110} height={60} rx={30} fill={on > 0.5 ? '#2fd17a' : '#3a4256'} />
                    <circle cx={120 + on * 50} cy={2} r={24} fill="#fff" />
                  </g>
                );
              })}
              <UIText x={0} y={260} size={30} weight={800} color="#2fd17a" o={interpolate(f, [s.cue('alerts') + 22, s.cue('alerts') + 30], [0, 1], clamp)}>
                Check once a quarter. Not 47 times a day.
              </UIText>
            </PhoneInsert>
          </g>
          <Finn
            uid="p7f"
            frame={f}
            x={finn.x}
            y={finn.y}
            facing={-1}
            mood={s.after('f09') ? 'determined' : 'neutral'}
            talk={s.mouth('finn')}
            look={s.after('s15') && !s.after('f10') ? {x: 1, y: 0.4} : {x: 0.3, y: 0.6}}
            arms={[{a: 30, bend: 20}, {a: 60, len: 90, bend: 40}]}
            scarf={interpolate(shrink, [0, 1], [0.7, 1])}
            blinkSeed={11}
          />
          <KitchenTable x={finn.x - 40}>
            <rect x={-160} y={-262} width={220} height={14} fill="#fbf8ef" stroke={OUT} strokeWidth={3} />
            <g transform="translate(240 -250)">
              <Shadow uid="p7sh" frame={f} x={0} y={0} s={shS} emerge={1 - shrink * 0.35} smile={0.15} talk={s.mouth('shadow')} aura={0.5 - shrink * 0.3} eyes={shrink > 0.5 ? 'sad' : 'narrow'} look={{x: -1, y: -0.2}} />
            </g>
          </KitchenTable>
        </>
      }
      overlay={
        <>
          <Light kind="warm" strength={0.35} />
          <FilmLook frame={f} vignette={0.45} grain={0.06} />
        </>
      }
    />
  );
};

// ════════════ 8. THE NEXT STORM ════════════
export const S8: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const notif = s.after('notif') && !s.after('looms');
  const looms = s.after('looms');
  const pocket = s.after('pocket');
  const planted = s.after('plant');
  const clear = s.after('clear') ? interpolate(f, [s.cue('clear'), s.cue('clear') + 90], [0, 1], {...clamp, easing: Easing.inOut(Easing.quad)}) : 0;
  const puddle = s.after('puddle');
  const end = s.after('end');
  const kneel = planted && !s.after('n30');
  const shFade = interpolate(f, [s.cue('pocket'), s.cue('pocket') + 50, s.cue('clear'), s.cue('clear') + 60], [1, 0.6, 0.6, 0], clamp);
  const walkOut = walk(f, s.at('n31'), s.at('n31') + 120, 1040, 1500);
  const fx = s.after('n31') ? walkOut.x : 1040;
  let cam: Cam;
  if (notif) cam = {...INS, zoom: 1.08};
  else if (puddle) cam = camKeys(f, [{f: s.cue('puddle'), cam: {x: 560, y: 860, zoom: 2.4}}, {f: s.cue('end'), cam: {x: 560, y: 900, zoom: 3.0}}]);
  else if (s.after('n31')) cam = camKeys(f, [{f: s.at('n31'), cam: {x: 1100, y: 520, zoom: 1.2}}, {f: s.cue('puddle'), cam: {x: 1000, y: 540, zoom: 1.0}}]);
  else if (planted) cam = camKeys(f, [{f: s.cue('plant'), cam: {x: 1140, y: 640, zoom: 1.7}}, {f: s.cue('clear') + 60, cam: {x: 1100, y: 540, zoom: 1.25}}]);
  else if (s.after('f11')) cam = {x: 1040, y: 520, zoom: 2.2};
  else if (looms) cam = camKeys(f, [{f: s.cue('looms'), cam: {x: 1200, y: 400, zoom: 1.0}}, {f: s.at('s16'), cam: {x: 1350, y: 330, zoom: 1.5}}, {f: s.at('f11'), cam: {x: 1250, y: 420, zoom: 1.3}}]);
  else cam = camKeys(f, [{f: 0, cam: {x: 960, y: 520, zoom: 1}}, {f: s.cue('notif'), cam: {x: 1040, y: 560, zoom: 1.4}}]);
  cam = drift(cam, f, 0.5);
  if (looms) cam = shake(cam, f, s.cue('looms'), 18, 10);
  return (
    <Stage
      theme="horror"
      cam={cam}
      set={<Hill uid="p8" frame={f} sky="storm" tree={1} fruit={1} clear={clear} />}
      front={
        <>
          <g>
            <rect x={INSERT - 1300} y={-300} width={2600} height={1700} fill="#06030a" />
            <PhoneInsert cx={INSERT} cy={560} s={0.95} glow="#ff3040">
              <UIText x={0} y={-360} size={30} color="#8fa3c8">
                One year later
              </UIText>
              <Banner y={-240} title="MARKETS DOWN 20%" body="Your portfolio: ▼ 20.4%" red o={interpolate(f, [s.cue('notif'), s.cue('notif') + 6], [0, 1], clamp)} />
              <Banner y={-110} title="BREAKING" body="Investors rush for the exits" o={interpolate(f, [s.cue('notif') + 12, s.cue('notif') + 18], [0, 1], clamp)} />
            </PhoneInsert>
          </g>
          {looms && <Shadow uid="p8sh" frame={f} x={1500} y={1320} s={3.0} emerge={interpolate(f, [s.cue('looms'), s.cue('looms') + 20], [0, 1], clamp) * shFade} smile={0.4} talk={s.mouth('shadow')} aura={1.2 * shFade} look={{x: -0.9, y: 0.6}} arms={[{a: 110, len: 220, bend: 40}, {a: 50, len: 200, bend: 30}]} />}
          {/* the last whisper: his eyes in the pond */}
          {puddle && (
            <g>
              <defs>
                <clipPath id="p8pond">
                  <ellipse cx={560} cy={925} rx={256} ry={44} />
                </clipPath>
              </defs>
              <g clipPath="url(#p8pond)">
                <Shadow uid="p8ref" frame={f} x={560} y={925 + 350 * 0.46} s={0.46} emerge={interpolate(f, [s.cue('puddle'), s.cue('puddle') + 30], [0, 0.95], clamp)} smile={0.8} talk={s.mouth('shadow')} aura={0.5} look={{x: 0.5, y: -0.6}} />
              </g>
            </g>
          )}
          <Finn
            uid="p8f"
            frame={f}
            x={fx}
            y={905}
            facing={1}
            mood={s.after('f11') ? (clear > 0.3 ? 'smile' : 'determined') : 'worried'}
            talk={s.mouth('finn')}
            walking={walkOut.walking}
            walkPhase={walkOut.walkPhase}
            legs={kneel ? 'kneel' : 'stand'}
            look={looms && !s.after('f11') ? {x: 1, y: -0.8} : {x: 0.6, y: 0}}
            arms={kneel ? [{a: 30}, {a: 75, len: 95, bend: 40}] : pocket ? [{a: 12}, {a: 12}] : [{a: 10}, {a: -138, len: 66}]}
            hold={pocket ? undefined : <Phone x={0} y={-10} s={0.8} back glow={1} />}
            scarf={1}
            blinkSeed={12}
          />
          {planted && f < s.cue('plant') + 30 && <circle cx={1180} cy={interpolate(f, [s.cue('plant'), s.cue('plant') + 18], [700, 880], clamp)} r={14} fill="#f4c542" stroke={OUT} strokeWidth={4} />}
          {!notif && clear < 0.8 && <Glow x={fx} y={560} r={300} color="#ffffff" o={0.12} id="p8g" />}
        </>
      }
      overlay={
        <>
          <Light kind={clear > 0.5 ? 'sunrise' : 'night'} strength={clear > 0.5 ? 0.35 * clear : 0.35} />
          <FilmLook frame={f} vignette={puddle ? 0.75 : 0.5} />
          {end && <EndCard t={f - s.cue('end')} />}
        </>
      }
    />
  );
};

const EndCard: React.FC<{t: number}> = ({t}) => {
  const o = interpolate(t, [0, 14], [0, 1], clamp);
  return (
    <AbsoluteFill style={{background: '#000', opacity: o, justifyContent: 'center', alignItems: 'center', flexDirection: 'column', fontFamily: SUB_FONT}}>
      <div style={{fontFamily: TITLE_FONT, fontSize: 112, color: '#f2eef2', letterSpacing: 8, opacity: interpolate(t, [10, 26], [0, 1], clamp)}}>DON'T LET FEAR</div>
      <div style={{fontFamily: TITLE_FONT, fontSize: 112, color: '#e8202c', letterSpacing: 8, opacity: interpolate(t, [22, 38], [0, 1], clamp), textShadow: '0 0 28px rgba(255,20,30,0.6)'}}>PRESS THE BUTTON.</div>
      <div style={{fontSize: 34, fontWeight: 600, color: '#ffffff', letterSpacing: 12, marginTop: 50, opacity: interpolate(t, [50, 66], [0, 1], clamp)}}>FINN STICKS</div>
      <div style={{fontSize: 20, color: '#9b919b', letterSpacing: 10, marginTop: 8, opacity: interpolate(t, [56, 72], [0, 1], clamp)}}>FINANCIAL NIGHTMARES · EPISODE 2</div>
      <div style={{position: 'absolute', bottom: 70, fontSize: 20, color: '#6f6872', opacity: interpolate(t, [60, 76], [0, 1], clamp)}}>
        Illustrative example. Not financial advice. Markets can fall further and take years to recover.
      </div>
    </AbsoluteFill>
  );
};
