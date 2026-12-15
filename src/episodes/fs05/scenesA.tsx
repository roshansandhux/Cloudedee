// FINN STICKS #5 "SCAM." – scenes 1–5
import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {useScene} from '../../engine/SceneContext';
import {Stage} from '../../stage/Stage';
import {camKeys, drift, shake, type Cam} from '../../stage/camera';
import {Finn, Shadow, OUT} from '../../finnsticks/characters';
import {Light} from '../../fx/lighting';
import {Black, Dark, FilmLook, Phone, PhoneInsert} from '../../finnsticks/kit';
import {SUB_FONT, TITLE_FONT} from '../../lib/theme';
import {FreedomKey} from '../fs04/kit';
import {INSERT, InsertBg, TimeCard, clamp} from '../fs04/scenesA';
import {AlertsScreen, BookPerson, CallRoom, ClockBadge, CodeTextScreen, GreyPark, GroceryStore, IncomingCall, OnCallScreen, SafeTransferScreen, SplitView, TransferDoneScreen} from './kit';

export {clamp, INSERT};
export const INS: Cam = {x: INSERT, y: 540, zoom: 1};

/** Phone insert backdrop + screen, drawn far away in world space. */
export const PhoneShot: React.FC<{children: React.ReactNode; glow?: string; bg?: string; overlay?: React.ReactNode}> = ({children, glow = '#7fb0ff', bg = '#05040a', overlay}) => (
  <InsertBg color={bg}>
    <PhoneInsert cx={INSERT} cy={560} s={0.95} glow={glow}>
      {children}
    </PhoneInsert>
    {overlay}
  </InsertBg>
);

/** Finn holding his phone up (right hand). */
export const FinnPhone: React.FC<{uid: string; frame: number; x: number; y?: number; mood: React.ComponentProps<typeof Finn>['mood']; talk?: number; scarf?: number; look?: {x: number; y: number}; facing?: 1 | -1; drain?: number; glow?: number}> = ({uid, frame, x, y = 905, mood, talk = 0, scarf = 0.8, look = {x: 0.2, y: 0.4}, facing = 1, drain = 0, glow = 0.8}) => (
  <Finn uid={uid} frame={frame} x={x} y={y} facing={facing} mood={mood} talk={talk} look={look} arms={[{a: 14}, {a: -140, len: 66}]} hold={<Phone x={0} y={-10} s={0.8} back glow={glow} />} scarf={scarf} drain={drain} blinkSeed={3} />
);

/** Left half: Finn somewhere (set), right half: Shadow in his call room. Subjects are framed into their own half. */
export const CallSplit: React.FC<{
  f: number;
  left: React.ReactNode;
  finnX: number;
  finnMood: React.ComponentProps<typeof Finn>['mood'];
  finnTalk: number;
  shTalk: number;
  zl?: number;
  zr?: number;
  lean?: number;
  badge?: string;
  extraLeft?: React.ReactNode;
  smile?: number;
  drain?: number;
  light?: 'warm' | 'night' | 'lab';
}> = ({f, left, finnX, finnMood, finnTalk, shTalk, zl = 1.6, zr = 1.4, lean = 0, badge = 'SECURITY', extraLeft, smile = 0.45, drain = 0, light = 'warm'}) => (
  <SplitView
    left={
      <Stage
        theme="horror"
        cam={drift({x: finnX + 480 / zl, y: 560, zoom: zl}, f, 0.3)}
        set={left}
        front={
          <>
            <FinnPhone uid="sp-f" frame={f} x={finnX} mood={finnMood} talk={finnTalk} drain={drain} />
            {extraLeft}
          </>
        }
        overlay={<Light kind={light} strength={0.25} />}
      />
    }
    right={
      <Stage
        theme="horror"
        cam={drift({x: 900 - 480 / zr, y: 520, zoom: zr}, f, 0.4)}
        set={<CallRoom frame={f} />}
        front={
          <>
            <Shadow uid="sp-sh" frame={f} x={900} y={1000} s={1.5} emerge={1} smile={smile} talk={shTalk} aura={0.6} badge={badge} headset lean={lean} look={{x: -1, y: 0.3}} arms={[{a: 30, len: 150, bend: 30}, {a: 40, len: 150, bend: 30}]} />
            <Dark id="sp-d" o={0.55} holes={[{x: 900, y: 560, r: 420}]} color="#020104" />
          </>
        }
      />
    }
  />
);

// ════════════ 0. HOOK ════════════
export const S1: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const phoneShot = f < s.cue('bench') || (s.after('eyes') && f < s.at('n02') - 4) || s.after('ring');
  const ringing = s.after('ring');
  const eyesO = s.after('eyes') && !s.after('ring') ? (Math.sin((f - s.cue('eyes')) * 0.7) > -0.2 ? 0.7 : 0.1) : 0;
  let cam: Cam;
  if (phoneShot) cam = ringing ? shake({...INS, zoom: 1.05 + (f - s.cue('ring')) * 0.002}, f, s.cue('ring'), 16, 6) : {...INS, zoom: 1.02 + f * 0.0012};
  else if (f >= s.at('n02') - 4) cam = camKeys(f, [{f: s.at('n02') - 4, cam: {x: 960, y: 640, zoom: 1.5}}, {f: s.cue('ring'), cam: {x: 960, y: 560, zoom: 2.4}}]);
  else if (f >= s.at('f02') - 4) cam = {x: 960, y: 540, zoom: 2.0};
  else cam = camKeys(f, [{f: s.cue('bench'), cam: {x: 960, y: 480, zoom: 0.95}}, {f: s.at('f02'), cam: {x: 960, y: 520, zoom: 1.25}}]);
  cam = drift(cam, f, 0.35);
  return (
    <Stage
      theme="horror"
      cam={cam}
      set={<GreyPark frame={f} grey={1} />}
      front={
        <>
          <FinnPhone uid="h-f" frame={f} x={960} mood="scared" talk={s.mouth('finn')} scarf={0.35} drain={0.3} look={{x: 0, y: 0.6}} />
          <Dark id="h-d" o={0.45} holes={[{x: 960, y: 560, r: 380}]} />
          <PhoneShot glow={ringing ? '#ff3040' : '#7fb0ff'} overlay={eyesO > 0 && <Shadow uid="h-eyes" frame={f} x={INSERT + 20} y={980} s={1.1} eyesOnly emerge={eyesO} look={{x: 0, y: 0}} />}>
            {ringing ? <IncomingCall name="YOUR BANK" sub="Fraud Team" frame={f} red /> : <TransferDoneScreen />}
          </PhoneShot>
        </>
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.7} />
          <ClockBadge time="2:47" frame={f} red />
          <Black v={interpolate(f, [0, 8], [1, 0], clamp)} />
          {s.after('black') && <TitleScam t={f - s.cue('black')} />}
        </>
      }
    />
  );
};

const TitleScam: React.FC<{t: number}> = ({t}) => {
  const o = interpolate(t, [4, 18], [0, 1], clamp) * interpolate(t, [104, 120], [1, 0], clamp);
  const jit = t < 30 ? (Math.floor(t / 2) % 3) * 8 - 8 : 0;
  return (
    <AbsoluteFill style={{background: '#000', justifyContent: 'center', alignItems: 'center', flexDirection: 'column'}}>
      <div style={{fontFamily: TITLE_FONT, fontSize: 340, color: '#ff3b30', letterSpacing: 26, opacity: o, transform: `translateX(${jit}px) scale(${1 + t * 0.0008})`, textShadow: '0 0 30px rgba(255,40,40,0.55), 0 0 90px rgba(255,0,0,0.25)'}}>SCAM.</div>
      <div style={{fontFamily: SUB_FONT, fontWeight: 600, fontSize: 40, color: '#e9dfe6', letterSpacing: 6, opacity: interpolate(t, [26, 46], [0, 1], clamp) * o}}>The Call That Took Everything</div>
      <div style={{fontFamily: SUB_FONT, fontWeight: 500, fontSize: 28, color: '#9b919b', letterSpacing: 12, marginTop: 18, opacity: interpolate(t, [40, 60], [0, 1], clamp) * o}}>FINN STICKS · FINANCIAL NIGHTMARES</div>
    </AbsoluteFill>
  );
};

// ════════════ 1. 2:38 – THE CALL ════════════
export const S2: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const cardO = interpolate(f, [0, 8, s.beat('card').end - 10, s.beat('card').end], [0, 1, 1, 0], clamp);
  const split = s.after('split');
  if (split) {
    const zl = interpolate(f, [s.cue('split'), s.line('s04').end], [1.5, 1.9], clamp);
    return (
      <AbsoluteFill>
        <CallSplit f={f} left={<GroceryStore frame={f} />} finnX={900} finnMood={f >= s.at('f03') - 4 ? 'surprised' : 'worried'} finnTalk={s.mouth('finn')} shTalk={s.mouth('shadow')} zl={zl} smile={f >= s.at('s04') ? 0.6 : 0.3} />
        <FilmLook frame={f} vignette={0.5} />
        <ClockBadge time="2:38" frame={f} />
      </AbsoluteFill>
    );
  }
  const ringing = s.after('ring');
  const cam: Cam = ringing ? camKeys(f, [{f: s.cue('ring'), cam: {x: 960, y: 560, zoom: 1.4}}, {f: s.cue('split'), cam: {x: 920, y: 540, zoom: 1.8}}]) : drift({x: 1060, y: 540, zoom: 1.0 + (f - s.cue('store')) * 0.001}, f, 0.3);
  return (
    <Stage
      theme="horror"
      cam={cam}
      set={<GroceryStore frame={f} />}
      front={
        <>
          <BookPerson x={1560} y={905} s={1.2} color="#e8c24a" frame={f} mood="happy" facing={-1} look={1} arm={30} />
          {ringing ? (
            <FinnPhone uid="c-f" frame={f} x={900} mood="confused" look={{x: 0.3, y: 0.5}} />
          ) : (
            <Finn uid="c-f0" frame={f} x={900} y={905} mood="happy" look={{x: 1, y: 0.2}} arms={[{a: 14}, {a: 60, len: 72, bend: 20}]} scarf={0.9} blinkSeed={2} />
          )}
        </>
      }
      overlay={
        <>
          <Light kind="warm" strength={0.2} />
          <FilmLook frame={f} vignette={0.45} />
          {!cardO && <ClockBadge time="2:38" frame={f} />}
          {cardO > 0 && <TimeCard text="NINE MINUTES EARLIER" o={cardO} />}
        </>
      }
    />
  );
};

// ════════════ 2. 2:40 – URGENCY ════════════
export const S3: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const alerts = !s.after('alerts') || f < s.at('s05') - 4;
  const stare = s.after('stare') || (f >= s.at('f04') - 4 && f < s.at('s06') - 4);
  if (alerts) {
    const n = Math.min(4, 1 + Math.floor((f - s.cue('alerts')) / 12));
    return (
      <Stage
        theme="horror"
        cam={shake({...INS, zoom: 1.02}, f, s.cue('alerts') + (n - 1) * 12, 6, 6)}
        front={
          <PhoneShot glow="#ff3040">
            <AlertsScreen n={n} />
          </PhoneShot>
        }
        overlay={
          <>
            <FilmLook frame={f} vignette={0.6} />
            <ClockBadge time="2:40" frame={f} />
          </>
        }
      />
    );
  }
  if (stare)
    return (
      <Stage
        theme="horror"
        cam={drift(camKeys(f, [{f: s.at('f04') - 4, cam: {x: 900, y: 560, zoom: 1.9}}, {f: s.at('f04') + 60, cam: {x: 900, y: 540, zoom: 2.3}}]), f, 0.4)}
        set={<GroceryStore frame={f} />}
        front={
          <>
            <FinnPhone uid="u-f" frame={f} x={900} mood="scared" talk={s.mouth('finn')} />
            <Dark id="u-d" o={0.35} holes={[{x: 900, y: 560, r: 360}]} />
          </>
        }
        overlay={
          <>
            <Light kind="night" strength={0.25} />
            <FilmLook frame={f} vignette={0.65} />
            <ClockBadge time="2:40" frame={f} />
          </>
        }
      />
    );
  return (
    <AbsoluteFill>
      <CallSplit f={f} left={<GroceryStore frame={f} />} finnX={900} finnMood="scared" finnTalk={s.mouth('finn')} shTalk={s.mouth('shadow')} zl={1.8} zr={f >= s.at('s06') - 4 ? 1.9 : 1.6} lean={f >= s.at('s06') - 4 ? 8 : 0} smile={0.55} />
      <FilmLook frame={f} vignette={0.55} />
      <ClockBadge time="2:40" frame={f} />
    </AbsoluteFill>
  );
};

// ════════════ 3. 2:42 – THE CODE ════════════
export const S4: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const textShot = (s.after('text') && f < s.at('s07') - 4) || (s.after('pause') && f < s.at('s08') - 4);
  const sentFlash = s.after('sent') ? Math.max(0, 0.6 - (f - s.cue('sent')) / 15) : 0;
  if (textShot) {
    const pause = s.after('pause');
    return (
      <Stage
        theme="horror"
        cam={pause ? camKeys(f, [{f: s.cue('pause'), cam: {x: INSERT, y: 560, zoom: 1.2}}, {f: s.at('s08') - 4, cam: {x: INSERT, y: 570, zoom: 2.0}}]) : {...INS, zoom: 1.03}}
        front={
          <PhoneShot glow="#ffffff">
            <CodeTextScreen glowWarn={pause ? 0.5 + 0.5 * Math.sin(f / 5) : 0} />
          </PhoneShot>
        }
        overlay={
          <>
            <FilmLook frame={f} vignette={pause ? 0.8 : 0.6} />
            <ClockBadge time="2:42" frame={f} />
          </>
        }
      />
    );
  }
  if (f >= s.at('s08') - 4 && f < s.at('f05') - 4)
    return (
      <Stage
        theme="horror"
        cam={drift({x: 900, y: 470, zoom: 2.1}, f, 0.3)}
        set={<CallRoom frame={f} />}
        front={
          <>
            <Shadow uid="k-sh" frame={f} x={900} y={1000} s={1.5} emerge={1} smile={0.7} talk={s.mouth('shadow')} aura={1} badge="SECURITY" headset lean={10} look={{x: 0, y: 0.2}} />
            <Dark id="k-d" o={0.6} holes={[{x: 900, y: 450, r: 300}]} color="#020104" />
          </>
        }
        overlay={
          <>
            <FilmLook frame={f} vignette={0.8} />
            <ClockBadge time="2:42" frame={f} red />
          </>
        }
      />
    );
  if (f >= s.at('f05') - 4)
    return (
      <Stage
        theme="horror"
        cam={drift(camKeys(f, [{f: s.at('f05') - 4, cam: {x: 900, y: 540, zoom: 2.0}}, {f: s.cue('sent'), cam: {x: 900, y: 520, zoom: 2.6}}]), f, 0.3)}
        set={<GroceryStore frame={f} />}
        front={
          <>
            <FinnPhone uid="k-f" frame={f} x={900} mood="worried" talk={s.mouth('finn')} drain={0.2} />
            <Dark id="k-d2" o={0.55} holes={[{x: 900, y: 540, r: 300}]} />
          </>
        }
        overlay={
          <>
            <Light kind="night" strength={0.35} />
            <FilmLook frame={f} vignette={0.75} />
            <ClockBadge time="2:43" frame={f} />
            {sentFlash > 0 && <AbsoluteFill style={{background: '#ff1020', opacity: sentFlash, mixBlendMode: 'multiply'}} />}
          </>
        }
      />
    );
  return (
    <AbsoluteFill>
      <CallSplit f={f} left={<GroceryStore frame={f} />} finnX={900} finnMood="worried" finnTalk={s.mouth('finn')} shTalk={s.mouth('shadow')} zl={1.9} zr={1.7} smile={0.6} />
      <FilmLook frame={f} vignette={0.6} />
      <ClockBadge time="2:42" frame={f} />
    </AbsoluteFill>
  );
};

// ════════════ 4. 2:44 – THE SAFE ACCOUNT ════════════
export const S5: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const seg = s.after('dead') ? 'dead' : s.after('done') ? 'done' : s.after('transfer') ? 'transfer' : s.after('crack') ? 'crack' : s.after('outside') ? 'outside' : 'call';
  const grey = s.after('freeze') ? interpolate(f, [s.cue('freeze'), s.cue('freeze') + 40], [0, 1], clamp) : 0;
  const time = seg === 'done' || seg === 'dead' ? '2:47' : seg === 'transfer' ? '2:46' : s.after('freeze') ? '2:45' : '2:44';
  const red = seg === 'done' || seg === 'dead';
  if (seg === 'call')
    return (
      <AbsoluteFill>
        <CallSplit f={f} left={<GroceryStore frame={f} />} finnX={900} finnMood="worried" finnTalk={0} shTalk={s.mouth('shadow')} zl={1.7} zr={f >= s.at('s10') - 4 ? 2.1 : 1.6} lean={f >= s.at('s10') - 4 ? 12 : 0} smile={0.5} />
        <FilmLook frame={f} vignette={0.6} />
        <ClockBadge time={time} frame={f} />
      </AbsoluteFill>
    );
  if (seg === 'outside') {
    const lt = f - s.cue('outside');
    const x = Math.min(960, 420 + lt * 6);
    const frozen = s.after('freeze');
    const cam = frozen ? camKeys(f, [{f: s.cue('freeze'), cam: {x: 960, y: 520, zoom: 1.0}}, {f: s.cue('crack'), cam: {x: 960, y: 380, zoom: 0.8}}]) : {x: 760, y: 540, zoom: 1.1};
    return (
      <Stage
        theme="horror"
        cam={drift(cam, f, 0.3)}
        set={<GreyPark frame={frozen ? s.cue('freeze') : f} grey={grey} frozen={frozen} />}
        front={
          <>
            {x < 960 ? (
              <Finn uid="o-fw" frame={f} x={x} y={905} mood="worried" walking walkPhase={lt * 0.45} look={{x: 0.2, y: 0.5}} arms={[{a: 25}, {a: -140, len: 66}]} hold={<Phone x={0} y={-10} s={0.8} back glow={0.9} />} scarf={0.6} />
            ) : (
              <FinnPhone uid="o-f" frame={f} x={960} mood="worried" />
            )}
            {frozen && <Dark id="o-d" o={0.5 * grey} holes={[{x: 960, y: 560, r: 300}]} />}
          </>
        }
        overlay={
          <>
            <FilmLook frame={f} vignette={0.5 + grey * 0.25} />
            <ClockBadge time={time} frame={f} />
          </>
        }
      />
    );
  }
  if (seg === 'crack') {
    const c = interpolate(f - s.cue('crack'), [0, 8], [0, 1], clamp);
    return (
      <Stage
        theme="horror"
        cam={shake({x: INSERT, y: 540, zoom: 1.0}, f, s.cue('crack'), 10, 8)}
        front={
          <InsertBg color="#0a0a0e">
            <path d={`M ${INSERT - 600} 140 Q ${INSERT - 300} 200 ${INSERT - 180} 440`} stroke="#8a8a96" strokeWidth={14} fill="none" />
            <circle cx={INSERT - 180} cy={480} r={46} fill="none" stroke="#b8b8c4" strokeWidth={14} />
            <FreedomKey x={INSERT + 60} y={560} s={1.5} rot={-12} glow={0.5 * (1 - c)} />
            <path d={`M ${INSERT - 220} 470 L ${INSERT - 150} 530 L ${INSERT - 190} 560 L ${INSERT - 120} 620`} stroke="#120a06" strokeWidth={10 * c} fill="none" strokeLinejoin="round" opacity={c} />
            <path d={`M ${INSERT + 40} 540 L ${INSERT + 110} 590 L ${INSERT + 90} 610`} stroke="#120a06" strokeWidth={8 * c} fill="none" opacity={c} />
          </InsertBg>
        }
        overlay={
          <>
            <FilmLook frame={f} vignette={0.7} />
            <ClockBadge time={time} frame={f} />
          </>
        }
      />
    );
  }
  const slide = seg === 'transfer' ? interpolate(f - s.cue('transfer'), [10, 50], [0, 1], clamp) : 1;
  return (
    <Stage
      theme="horror"
      cam={seg === 'dead' ? camKeys(f, [{f: s.cue('dead'), cam: {...INS, zoom: 1.05}}, {f: s.cue('dead') + 66, cam: {...INS, zoom: 1.25}}]) : {...INS, zoom: 1.03}}
      front={
        <PhoneShot
          glow={seg === 'transfer' ? '#ffffff' : '#ff3040'}
          overlay={seg === 'dead' && <Shadow uid="d-sh" frame={f} x={INSERT} y={980} s={1.05} emerge={0.35} smile={0.9} aura={0} look={{x: 0, y: 0.2}} />}
        >
          {seg === 'transfer' ? <SafeTransferScreen slide={slide} /> : seg === 'done' ? <TransferDoneScreen /> : <OnCallScreen name="Call ended" secs={538} />}
        </PhoneShot>
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.65} />
          <ClockBadge time={time} frame={f} red={red} />
        </>
      }
    />
  );
};

export {OUT};
