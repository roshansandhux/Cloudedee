// FINN STICKS #6 "GIFTS." – scenes 5–9 (Christmas morning, twist, rule, coupon, next December)
import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {useScene} from '../../engine/SceneContext';
import {Stage} from '../../stage/Stage';
import {camKeys, drift, type Cam} from '../../stage/camera';
import {Finn} from '../../finnsticks/characters';
import {Light} from '../../fx/lighting';
import {Dark, FilmLook, Phone} from '../../finnsticks/kit';
import {SUB_FONT, TITLE_FONT} from '../../lib/theme';
import {InsertBg, TimeCard} from '../fs04/scenesA';
import {SplitView} from '../fs05/kit';
import {PhoneShot} from '../fs05/scenesA';
import {
  Badge,
  CashEnvelope,
  CouponCard,
  CounterTop,
  FallingRibbon,
  FamilyChatScreen,
  GiftBox,
  Ivy,
  LivingRoom,
  Mall,
  MiniCoupon,
  Mom,
  MomKitchen,
  NightFlat,
  PaymentDueScreen,
  Product,
  Ribbon,
  RulesPage,
  Snow,
  SnowPark,
  SnowStreet,
  StatementDetailScreen,
  WrapCounter,
} from './kit';
import {CounterShadow, INS, INSERT, clamp} from './scenesA';

const Blanket: React.FC = () => <path d="M -50 -30 Q 0 -50 50 -30 L 60 70 Q 0 86 -60 70 Z" fill="#c8504a" stroke="#16111a" strokeWidth={5} strokeLinejoin="round" />;

// ════════════ 5. DEC 25 – CHRISTMAS MORNING ════════════
export const S6: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  if (s.after('cins') && !s.after('fort'))
    return (
      <Stage
        theme="horror"
        cam={s.after('buzz') ? {...INS, zoom: 1.04} : drift({x: INSERT, y: 540, zoom: 1.05 + (f - s.cue('cins')) * 0.0015}, f, 0.3)}
        front={
          s.after('buzz') ? (
            <PhoneShot glow="#ff3040">
              <PaymentDueScreen />
            </PhoneShot>
          ) : (
            <InsertBg color="#f0d9b0">
              <CouponCard x={INSERT} y={560} s={1.5} />
            </InsertBg>
          )
        }
        overlay={
          <>
            {!s.after('buzz') && <Light kind="warm" strength={0.2} />}
            <FilmLook frame={f} vignette={s.after('buzz') ? 0.7 : 0.4} />
            <Badge text="DEC 25" red={s.after('buzz')} />
          </>
        }
      />
    );
  const opened = s.after('open');
  const coupon = s.after('coupon');
  const fort = s.after('fort');
  const drop = s.after('drop');
  let cam: Cam;
  if (drop) cam = camKeys(f, [{f: s.cue('drop'), cam: {x: 880, y: 700, zoom: 2.2}}, {f: s.cue('drop') + 60, cam: {x: 880, y: 700, zoom: 2.6}}]);
  else if (fort) cam = f >= s.at('f05') - 4 ? {x: 620, y: 560, zoom: 1.9} : {x: 760, y: 620, zoom: 1.6};
  else if (coupon) cam = {x: 760, y: 620, zoom: 1.6};
  else if (opened) cam = {x: 880, y: 640, zoom: 1.7};
  else cam = {x: 1000, y: 560, zoom: 1.0};
  const ivyItem = coupon && !fort ? <MiniCoupon /> : fort ? <Blanket /> : opened ? <Product kind="tablet" x={0} y={-40} s={0.35} /> : <GiftBox x={0} y={40} w={110} h={80} color="#c8243a" />;
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.3)}
      set={<LivingRoom frame={f} />}
      front={
        <>
          <Mom x={1500} y={860} frame={f} sitting mood="happy" facing={-1} look={-1} />
          {fort ? (
            <Finn uid="m-f" frame={f} x={560} y={905} mood={f >= s.at('f05') - 4 ? 'worried' : 'confused'} talk={s.mouth('finn')} look={{x: 0.3, y: 0.6}} arms={[{a: 14}, {a: -140, len: 66}]} hold={<Phone x={0} y={-10} s={0.8} back glow={0.9} />} scarf={0.8} blinkSeed={2} />
          ) : (
            <Finn uid="m-f0" frame={f} x={560} y={905} mood="happy" talk={s.mouth('finn')} look={{x: 1, y: 0.5}} arms={[{a: 14}, {a: 20, len: 72, bend: 20}]} scarf={0.9} blinkSeed={2} />
          )}
          <Ivy x={880} y={905} frame={f} talk={s.mouth('ivy')} mood={drop ? 'worried' : 'happy'} facing={-1} look={-1} arm={coupon ? 70 : opened ? 150 : 40} item={ivyItem} />
        </>
      }
      overlay={
        <>
          <Light kind="warm" strength={0.25} />
          <FilmLook frame={f} vignette={drop ? 0.6 : 0.35} />
          <Badge text="DEC 25" />
        </>
      }
    />
  );
};

// ════════════ 6. JAN 3 – THE TWIST ════════════
export const S7: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  if (!s.after('call'))
    return (
      <Stage
        theme="horror"
        cam={{...INS, zoom: 1.03 + (f - s.cue('stmt')) * 0.0012}}
        front={
          <PhoneShot glow="#ff3040">
            <StatementDetailScreen showMin={s.after('min') ? interpolate(f, [s.cue('min'), s.cue('min') + 12], [0, 1], clamp) : 0} />
          </PhoneShot>
        }
        overlay={
          <>
            <FilmLook frame={f} vignette={0.7} />
            <Badge text="JAN 3 · 2:14 AM" red />
          </>
        }
      />
    );
  if (s.after('street')) {
    const eyes = interpolate(f, [s.cue('street') + 10, s.line('v05').end], [0, 1], clamp);
    return (
      <Stage
        theme="horror"
        cam={drift(camKeys(f, [{f: s.cue('street'), cam: {x: 960, y: 640, zoom: 1.5}}, {f: s.line('v05').end + 20, cam: {x: 820, y: 460, zoom: 0.82}}]), f, 0.3)}
        set={<SnowStreet frame={f} eyes={eyes} />}
        overlay={
          <>
            <Light kind="night" strength={0.3} />
            <Snow frame={f} n={50} o={0.6} />
            <FilmLook frame={f} vignette={0.7} />
          </>
        }
      />
    );
  }
  const zr = interpolate(f, [s.at('f06'), s.at('m01')], [1.6, 2.1], clamp);
  return (
    <AbsoluteFill>
      <SplitView
        seam="#ff2b2b"
        left={
          <Stage
            theme="horror"
            cam={drift({x: 860 + 480 / 1.8, y: 600, zoom: 1.8}, f, 0.3)}
            set={<NightFlat frame={f} />}
            front={
              <>
                <Finn uid="t-f" frame={f} x={860} y={905} legs="kneel" mood={s.after('street') ? 'sad' : f >= s.at('m01') ? 'sad' : 'worried'} talk={s.mouth('finn')} look={{x: 0.3, y: 0.3}} arms={[{a: 14}, {a: -140, len: 66}]} hold={<Phone x={0} y={-10} s={0.8} back glow={0.9} />} scarf={0.5} drain={0.3} blinkSeed={2} />
                <Dark id="t-d" o={0.45} holes={[{x: 860, y: 620, r: 360}]} />
              </>
            }
            overlay={<Light kind="night" strength={0.3} />}
          />
        }
        right={
          <Stage
            theme="horror"
            cam={drift({x: 960 - 480 / zr, y: 620, zoom: zr}, f, 0.3)}
            set={<MomKitchen frame={f} />}
            front={
              <>
                <Mom x={960} y={860} frame={f} sitting talk={s.mouth('mom')} mood="worried" facing={-1} look={-1} arm={150} />
                <Phone x={1018} y={600} s={0.55} back glow={0.6} />
              </>
            }
            overlay={<Light kind="night" strength={0.25} />}
          />
        }
      />
      <FilmLook frame={f} vignette={0.6} />
      <Badge text="JAN 3 · 2:16 AM" red />
    </AbsoluteFill>
  );
};

// ════════════ 7. THE NEW RULE ════════════
export const S8: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  if (s.after('chat')) {
    const n = s.after('c3') ? 4 : s.after('c2') ? 3 : s.after('c1') ? 2 : 1;
    return (
      <Stage
        theme="horror"
        cam={{...INS, zoom: 1.03}}
        front={
          <PhoneShot glow="#9fffc0" bg="#1a2a22">
            <FamilyChatScreen n={n} />
          </PhoneShot>
        }
        overlay={
          <>
            <Light kind="sunrise" strength={0.15} />
            <FilmLook frame={f} vignette={0.45} />
          </>
        }
      />
    );
  }
  const write = interpolate(f, [s.cue('page'), s.cue('chat') - 12], [0, 1], clamp);
  return (
    <Stage
      theme="horror"
      cam={drift({x: INSERT, y: 540, zoom: 0.95 + (f - s.cue('page')) * 0.0008}, f, 0.3)}
      front={
        <InsertBg color="#8a6a4a">
          {Array.from({length: 8}).map((_, i) => (
            <rect key={i} x={INSERT - 1400} y={-400 + i * 240} width={2800} height={6} fill="#7a5a3a" />
          ))}
          <RulesPage x={INSERT} y={560} s={1.0} write={write} />
        </InsertBg>
      }
      overlay={
        <>
          <Light kind="sunrise" strength={0.2} />
          <FilmLook frame={f} vignette={0.4} />
        </>
      }
    />
  );
};

// ════════════ 8. THE COUPON ════════════
export const S9: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const fortT = s.after('fort') ? interpolate(f, [s.cue('fort'), s.cue('fort') + 50], [0, 1], clamp) : 0;
  const fall = s.after('fort') ? (f - s.cue('fort')) / 45 : 0;
  const ribbons = s.after('fort') ? interpolate(f, [s.cue('fort'), s.cue('fort') + 40], [4, 0], clamp) : 4;
  let cam: Cam;
  if (f >= s.at('v07') - 4) cam = camKeys(f, [{f: s.at('v07') - 4, cam: {x: 1000, y: 600, zoom: 1.3}}, {f: s.line('v07').end + 20, cam: {x: 1000, y: 520, zoom: 0.95}}]);
  else if (f >= s.at('i05') - 4) cam = {x: 1000, y: 650, zoom: 1.8};
  else if (s.after('fort')) cam = {x: 1000, y: 620, zoom: 1.25};
  else if (f >= s.at('f07') - 4) cam = {x: 860, y: 600, zoom: 1.6};
  else cam = {x: 960, y: 560, zoom: 1.0};
  const together = s.after('fort');
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.3)}
      set={<SnowPark frame={f} fort={fortT} />}
      front={
        <>
          <Finn uid="p-f" frame={f} x={together ? 860 : 700} y={905} mood="happy" talk={s.mouth('finn')} look={{x: 1, y: 0.5}} arms={[{a: 14}, together ? {a: 30, len: 72, bend: 20} : {a: 70, len: 76, bend: 10}]} hold={!together ? <MiniCoupon rot={6} /> : undefined} ribbons={ribbons} scarf={1} blinkSeed={5} />
          <Ivy x={together ? 1060 : 1000} y={905} frame={f} talk={s.mouth('ivy')} mood={f >= s.at('i04') - 4 ? 'happy' : 'surprised'} facing={-1} look={-1} arm={together ? 140 : 40} item={together ? <Blanket /> : undefined} />
          {[0, 1, 2, 3].map((i) => (
            <FallingRibbon key={i} x={together ? 860 : 700} y={720 - i * 30} t={fall - i * 0.15} i={i} />
          ))}
        </>
      }
      overlay={
        <>
          <Light kind="sunrise" strength={0.15} />
          <Snow frame={f} n={60} o={0.8} speed={0.6} />
          <FilmLook frame={f} vignette={0.35} />
        </>
      }
    />
  );
};

// ════════════ 9. NEXT DECEMBER ════════════
export const S10: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const cardO = interpolate(f, [0, 8, s.beat('card').end - 10, s.beat('card').end], [0, 1, 1, 0], clamp);
  const end = s.after('end');
  if (s.after('env') && !s.after('counter'))
    return (
      <Stage
        theme="horror"
        cam={drift({x: INSERT, y: 540, zoom: 1.05 + (f - s.cue('env')) * 0.0015}, f, 0.3)}
        front={
          <InsertBg color="#3a1a2e">
            <CashEnvelope x={INSERT} y={560} s={1.4} rot={-3} />
          </InsertBg>
        }
        overlay={
          <>
            <Light kind="warm" strength={0.15} />
            <FilmLook frame={f} vignette={0.45} />
            <Badge text="11 DAYS TO CHRISTMAS" />
          </>
        }
      />
    );
  if (s.after('counter') && !s.after('walk')) {
    const limp = s.after('limp') ? interpolate(f, [s.cue('limp'), s.cue('limp') + 24], [0, 1], clamp) : 0;
    let cam: Cam;
    if (s.after('limp')) cam = {x: 1300, y: 560, zoom: 1.15};
    else if (f >= s.at('f08') - 4) cam = {x: 1640, y: 560, zoom: 1.9};
    else if (f >= s.at('s09') - 4) cam = {x: 1000, y: 480, zoom: 2.0};
    else cam = {x: 1300, y: 560, zoom: 1.15};
    return (
      <Stage
        theme="horror"
        cam={drift(cam, f, 0.3)}
        set={<WrapCounter frame={f} />}
        front={
          <>
            <CounterShadow f={f} talk={s.mouth('shadow')} smile={0.8 * (1 - limp)} emerge={1 - limp * 0.5} eyes={limp > 0.5 ? 'sad' : 'narrow'} arms={[{a: 72, len: 150, bend: 26}, {a: 120, len: 150, bend: 20}]} />
            <CounterTop />
            <Ribbon x={1150} y={560} len={360} limp={limp} frame={f} />
            <Finn uid="n-f" frame={f} x={1720} y={905} facing={-1} mood="determined" talk={s.mouth('finn')} look={{x: 1, y: 0}} arms={[{a: 14}, {a: 50, len: 72, bend: 20}]} hold={<CashEnvelope x={0} y={10} s={0.14} rot={-10} />} scarf={1} blinkSeed={2} />
            <Dark id="n-d" o={0.4} holes={[{x: 960, y: 560, r: 520}, {x: 1720, y: 640, r: 380}]} color="#050106" />
          </>
        }
        overlay={
          <>
            <Light kind="night" strength={0.15} />
            <FilmLook frame={f} vignette={0.55} />
            <Badge text="11 DAYS TO CHRISTMAS" />
          </>
        }
      />
    );
  }
  const walk = s.after('walk');
  const wt = walk ? f - s.cue('walk') : f - s.cue('mall');
  const x = walk ? 900 + wt * 6 : Math.min(760, 300 + Math.max(0, wt) * 7);
  return (
    <Stage
      theme="horror"
      cam={drift(walk ? camKeys(f, [{f: s.cue('walk'), cam: {x: 1100, y: 540, zoom: 1.1}}, {f: s.cue('end'), cam: {x: 1500, y: 480, zoom: 0.95}}]) : {x: 960, y: 540, zoom: 1.0}, f, 0.3)}
      set={<Mall frame={f} />}
      front={<Finn uid="e-f" frame={f} x={x} y={905} mood="happy" walking={walk || x < 760} walkPhase={wt * 0.4} look={{x: 0.6, y: 0}} arms={[{a: 14}, {a: walk ? 20 : 50, len: 72, bend: 20}]} hold={!walk ? <CashEnvelope x={0} y={10} s={0.14} rot={-10} /> : undefined} scarf={1} blinkSeed={2} />}
      overlay={
        <>
          <Light kind="warm" strength={0.15} />
          {walk && <Snow frame={f} n={40} o={0.5} />}
          <FilmLook frame={f} vignette={0.4} />
          {!end && <Badge text="11 DAYS TO CHRISTMAS" />}
          {cardO > 0 && <TimeCard text="ONE YEAR LATER" o={cardO} />}
          {end && <EndCard t={f - s.cue('end')} />}
        </>
      }
    />
  );
};

const EndCard: React.FC<{t: number}> = ({t}) => {
  const o = interpolate(t, [0, 18], [0, 1], clamp);
  const q = interpolate(t, [80, 100], [0, 1], clamp);
  return (
    <AbsoluteFill style={{background: '#000', opacity: o, justifyContent: 'center', alignItems: 'center', flexDirection: 'column'}}>
      <div style={{fontFamily: TITLE_FONT, fontSize: 140, color: '#ffffff', letterSpacing: 10, lineHeight: 1.05, opacity: 1 - q * 0.6}}>GIVE WHAT YOU HAVE.</div>
      <div style={{fontFamily: TITLE_FONT, fontSize: 140, color: '#ff3b30', letterSpacing: 10, lineHeight: 1.05, opacity: interpolate(t, [20, 36], [0, 1], clamp) * (1 - q * 0.6)}}>NOT WHAT YOU OWE.</div>
      <div style={{fontFamily: SUB_FONT, fontWeight: 700, fontSize: 44, color: '#ffffff', letterSpacing: 2, marginTop: 46, opacity: q}}>What's the best gift YOU ever got that cost nothing?</div>
      <div style={{fontFamily: SUB_FONT, fontWeight: 500, fontSize: 26, color: '#b8b0b8', letterSpacing: 4, marginTop: 10, opacity: q}}>Tell Finn in the comments.</div>
      <div style={{fontFamily: SUB_FONT, fontWeight: 600, fontSize: 28, color: '#d8d0d8', letterSpacing: 12, marginTop: 46, opacity: interpolate(t, [50, 70], [0, 1], clamp)}}>FINN STICKS</div>
      <div style={{fontFamily: SUB_FONT, fontWeight: 500, fontSize: 20, color: '#8a828a', letterSpacing: 8, marginTop: 6, opacity: interpolate(t, [55, 75], [0, 1], clamp)}}>FINANCIAL NIGHTMARES · EPISODE 6</div>
      <div style={{position: 'absolute', bottom: 60, fontFamily: SUB_FONT, fontSize: 18, color: '#6a646a', opacity: interpolate(t, [60, 80], [0, 1], clamp)}}>Illustrative story and numbers (24% APR example). Not financial advice.</div>
    </AbsoluteFill>
  );
};
