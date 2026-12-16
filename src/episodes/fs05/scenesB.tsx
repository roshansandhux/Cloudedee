// FINN STICKS #5 "SCAM." – scenes 6–9
import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {useScene} from '../../engine/SceneContext';
import {Stage} from '../../stage/Stage';
import {camKeys, drift, type Cam} from '../../stage/camera';
import {Finn, Shadow} from '../../finnsticks/characters';
import {Light} from '../../fx/lighting';
import {Dark, FilmLook, Phone} from '../../finnsticks/kit';
import {SUB_FONT, TITLE_FONT} from '../../lib/theme';
import {MonthsGauge} from '../fs04/kit';
import {InsertBg} from '../fs04/scenesA';
import {Balcony, BankDesk, BankResultScreen, BookPerson, CallRoom, CardBack, ClockBadge, DialScreen, GreyPark, IncomingCall, MumRoom, SplitView, StickyRules} from './kit';
import {CallSplit, FinnPhone, INS, INSERT, PhoneShot, clamp} from './scenesA';

// ════════════ 5. 2:48 – THE SILENCE ════════════
export const S6: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const wide = f >= s.at('v06') - 4;
  if (!wide)
    return (
      <Stage
        theme="horror"
        cam={{...INS, zoom: 1.03 + (f - s.cue('callback')) * 0.001}}
        front={
          <PhoneShot glow={s.after('nis') ? '#ff3040' : '#7fb0ff'}>
            <DialScreen status={s.after('nis') ? 'Not in service' : 'Calling…'} red={s.after('nis')} />
          </PhoneShot>
        }
        overlay={
          <>
            <FilmLook frame={f} vignette={0.65} />
            <ClockBadge time="2:48" frame={f} red />
          </>
        }
      />
    );
  return (
    <Stage
      theme="horror"
      cam={drift(camKeys(f, [{f: s.at('v06') - 4, cam: {x: 960, y: 600, zoom: 1.5}}, {f: s.line('v06').end + 18, cam: {x: 960, y: 300, zoom: 0.75}}]), f, 0.3)}
      set={<GreyPark frame={s.cue('callback')} grey={1} frozen />}
      front={
        <>
          <Finn uid="si-f" frame={f} x={960} y={905} legs="kneel" mood="sad" look={{x: 0, y: 0.8}} arms={[{a: 10}, {a: 20, len: 72, bend: 10}]} hold={<Phone x={0} y={20} s={0.7} back glow={0} />} scarf={0.25} drain={0.5} blinkSeed={4} />
          <Dark id="si-d" o={0.4} holes={[{x: 960, y: 650, r: 420}]} />
        </>
      }
      overlay={
        <>
          <Light kind="night" strength={0.3} />
          <FilmLook frame={f} vignette={0.7} />
          <ClockBadge time="2:48" frame={f} red />
        </>
      }
    />
  );
};

// ════════════ 6. 2:49 – FIGHT BACK ════════════
export const S7: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const seg = s.after('gauge') ? 'gauge' : s.after('freezeAcc') ? 'result' : s.after('bank') ? 'bank' : 'flip';
  const colour = interpolate(f, [s.cue('bank'), s.cue('gauge')], [0.8, 0.3], clamp);
  if (seg === 'flip')
    return (
      <Stage
        theme="horror"
        cam={drift({x: INSERT, y: 540, zoom: 1.0 + (f - s.cue('flip')) * 0.002}, f, 0.3)}
        front={
          <InsertBg color="#0c0c12">
            <g transform={`translate(${INSERT} 560) scale(${Math.abs(Math.cos(Math.min(1, (f - s.cue('flip')) / 14) * Math.PI)) * (f - s.cue('flip') < 7 ? -1 : 1)} 1) translate(${-INSERT} -560)`}>
              <CardBack x={INSERT} y={560} s={1.1} glow={0.5 + 0.5 * Math.sin(f / 5)} />
            </g>
          </InsertBg>
        }
        overlay={
          <>
            <FilmLook frame={f} vignette={0.6} />
            <ClockBadge time="2:49" frame={f} />
          </>
        }
      />
    );
  if (seg === 'bank')
    return (
      <AbsoluteFill>
        <SplitView
          seam="#7fb0ff"
          left={
            <Stage
              theme="horror"
              cam={drift({x: 960 + 480 / 1.7, y: 560, zoom: 1.7}, f, 0.3)}
              set={<GreyPark frame={s.cue('bank')} grey={colour} frozen />}
              front={<FinnPhone uid="b-f" frame={f} x={960} mood="worried" talk={s.mouth('finn')} scarf={0.4} />}
            />
          }
          right={
            <Stage
              theme="horror"
              cam={drift({x: 960 - 480 / 1.5, y: 560, zoom: 1.5}, f, 0.3)}
              set={<BankDesk frame={f} />}
              front={<BookPerson x={900} y={905} s={1.2} color="#6aa9e0" spine="#eaf4ff" frame={f} talk={s.mouth('agent')} mood="neutral" facing={-1} look={-1} glasses arm={30} />}
              overlay={<Light kind="lab" strength={0.15} />}
            />
          }
        />
        <FilmLook frame={f} vignette={0.45} />
        <ClockBadge time="2:49" frame={f} />
      </AbsoluteFill>
    );
  if (seg === 'result') {
    const step = s.after('result') ? 3 + Math.min(2, 1 + Math.floor((f - s.cue('result')) / 30)) : s.after('pw') ? 3 : s.after('report') ? 2 : 1;
    return (
      <Stage
        theme="horror"
        cam={{...INS, zoom: 1.03}}
        front={
          <PhoneShot glow="#9fd0ff">
            <BankResultScreen step={step} />
          </PhoneShot>
        }
        overlay={
          <>
            <FilmLook frame={f} vignette={0.5} />
            <ClockBadge time={step >= 4 ? '3:31' : '2:53'} frame={f} />
          </>
        }
      />
    );
  }
  const months = interpolate(f, [s.cue('gauge') + 10, s.cue('gauge') + 60], [10, 6], clamp);
  const close = f >= s.at('f06') - 4;
  return (
    <Stage
      theme="horror"
      cam={drift(close ? {x: 960, y: 540, zoom: 1.9} : {x: 960, y: 560, zoom: 1.2}, f, 0.3)}
      set={<GreyPark frame={f} grey={0.25} />}
      front={<Finn uid="g-f" frame={f} x={960} y={905} mood="determined" talk={s.mouth('finn')} look={{x: 0.3, y: -0.1}} arms={[{a: 14}, {a: 20, len: 72, bend: 20}]} hold={<Phone x={0} y={20} s={0.7} back glow={0} />} scarf={0.6} blinkSeed={5} />}
      overlay={
        <>
          <Light kind="sunrise" strength={0.15} />
          <FilmLook frame={f} vignette={0.45} />
          <MonthsGauge months={months} o={1} />
        </>
      }
    />
  );
};

// ════════════ 7. THE TWIST ════════════
export const S8: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const ringShot = f < s.at('s11') - 4;
  const hang = s.after('hangup');
  if (ringShot || hang) {
    const eyes = hang ? interpolate(f, [s.cue('hangup'), s.cue('fade') + 30], [0.9, 0], clamp) * (Math.sin(f * 1.3) > -0.3 ? 1 : 0.2) : 0;
    return (
      <Stage
        theme="horror"
        cam={{...INS, zoom: 1.03 + (hang ? (f - s.cue('hangup')) * 0.002 : 0)}}
        front={
          <PhoneShot glow={hang ? '#000000' : '#ff3040'} overlay={hang && <Shadow uid="t-eyes" frame={f} x={INSERT} y={980} s={1.05} eyesOnly emerge={eyes} look={{x: 0, y: 0}} />}>
            {hang ? <rect x={-262} y={-492} width={524} height={984} rx={52} fill="#030305" /> : <IncomingCall name="FUNDS RECOVERY" sub="We get your money back!" frame={f} red />}
          </PhoneShot>
        }
        overlay={
          <>
            <FilmLook frame={f} vignette={0.7} />
            <ClockBadge time="4:12" frame={f} />
          </>
        }
      />
    );
  }
  const finnClose = f >= s.beat('think').start - 2;
  if (finnClose)
    return (
      <Stage
        theme="horror"
        cam={drift(camKeys(f, [{f: s.beat('think').start, cam: {x: 960, y: 560, zoom: 1.7}}, {f: s.at('f07'), cam: {x: 960, y: 520, zoom: 2.2}}]), f, 0.3)}
        set={<GreyPark frame={f} grey={0.2} />}
        front={<FinnPhone uid="t-f" frame={f} x={960} mood={f >= s.at('f07') - 4 ? 'determined' : 'confused'} talk={s.mouth('finn')} scarf={0.8} look={f >= s.at('f07') - 4 ? {x: 0, y: 0} : {x: 0.2, y: 0.4}} />}
        overlay={
          <>
            <FilmLook frame={f} vignette={0.5} />
            <ClockBadge time="4:13" frame={f} />
          </>
        }
      />
    );
  return (
    <AbsoluteFill>
      <CallSplit f={f} left={<GreyPark frame={f} grey={0.2} />} finnX={960} finnMood="surprised" finnTalk={0} shTalk={s.mouth('shadow')} zl={1.7} zr={1.6} badge="RECOVERY" smile={0.7} />
      <FilmLook frame={f} vignette={0.55} />
      <ClockBadge time="4:12" frame={f} />
    </AbsoluteFill>
  );
};

// ════════════ 8. ENDING – THE WARNING ════════════
export const S9: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const end = s.after('end');
  const note = f < s.cue('callMum');
  const call = s.after('callMum') && f < s.at('f10') - 4;
  if (note)
    return (
      <Stage
        theme="horror"
        cam={drift({x: INSERT, y: 540, zoom: 1.0 + (f - s.cue('note')) * 0.0012}, f, 0.3)}
        front={
          <InsertBg color="#1a1620">
            <StickyRules x={INSERT} y={560} s={1.05} write={interpolate(f - s.cue('note'), [0, 70], [0, 1], clamp)} />
          </InsertBg>
        }
        overlay={<FilmLook frame={f} vignette={0.5} />}
      />
    );
  if (call)
    return (
      <AbsoluteFill>
        <SplitView
          seam="#ffd27a"
          left={
            <Stage
              theme="horror"
              cam={drift({x: 960 + 480 / 1.7, y: 540, zoom: 1.7}, f, 0.3)}
              set={<Balcony frame={f} />}
              front={<FinnPhone uid="m-f" frame={f} x={960} mood={f >= s.at('f08') - 4 ? 'happy' : 'neutral'} talk={s.mouth('finn')} scarf={0.95} />}
              overlay={<Light kind="night" strength={0.2} />}
            />
          }
          right={
            <Stage
              theme="horror"
              cam={drift({x: 960 - 480 / 1.6, y: 560, zoom: 1.6}, f, 0.3)}
              set={<MumRoom frame={f} />}
              front={<BookPerson x={960} y={860} s={1.15} color="#b9a3d9" spine="#f4eefc" frame={f} talk={s.mouth('mum')} mood={f >= s.at('m02') - 4 ? 'happy' : 'surprised'} facing={-1} look={-1} glasses bun sitting arm={150} />}
              overlay={<Light kind="warm" strength={0.25} />}
            />
          }
        />
        <FilmLook frame={f} vignette={0.45} />
      </AbsoluteFill>
    );
  return (
    <Stage
      theme="horror"
      cam={drift(camKeys(f, [{f: s.at('f10') - 4, cam: {x: 960, y: 530, zoom: 1.8}}, {f: s.line('f10').end, cam: {x: 960, y: 550, zoom: 2.1}}, {f: s.cue('end'), cam: {x: 1200, y: 200, zoom: 0.85}}]), f, 0.3)}
      set={<Balcony frame={f} />}
      front={<Finn uid="e-f" frame={f} x={960} y={905} facing={1} mood={f < s.line('f10').end ? 'sad' : 'happy'} talk={s.mouth('finn')} look={f < s.line('f10').end ? {x: 0, y: 0} : {x: 0.6, y: -0.6}} arms={[{a: 14}, {a: 20, len: 72, bend: 20}]} scarf={1} blinkSeed={8} />}
      overlay={
        <>
          <Light kind="night" strength={0.2} />
          <FilmLook frame={f} vignette={0.5} />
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
      <div style={{fontFamily: TITLE_FONT, fontSize: 150, color: '#ffffff', letterSpacing: 10, lineHeight: 1.05, opacity: 1 - q * 0.6}}>HANG UP.</div>
      <div style={{fontFamily: TITLE_FONT, fontSize: 150, color: '#ff3b30', letterSpacing: 10, lineHeight: 1.05, opacity: interpolate(t, [20, 36], [0, 1], clamp) * (1 - q * 0.6)}}>CALL BACK.</div>
      <div style={{fontFamily: SUB_FONT, fontWeight: 700, fontSize: 40, color: '#ffffff', letterSpacing: 6, marginTop: 18, opacity: interpolate(t, [36, 52], [0, 1], clamp) * (1 - q * 0.6)}}>NEVER SHARE VERIFICATION CODES.</div>
      <div style={{fontFamily: SUB_FONT, fontWeight: 700, fontSize: 46, color: '#ffffff', letterSpacing: 3, marginTop: 46, opacity: q}}>Has a scammer ever called YOU?</div>
      <div style={{fontFamily: SUB_FONT, fontWeight: 500, fontSize: 26, color: '#b8b0b8', letterSpacing: 4, marginTop: 10, opacity: q}}>Tell Finn in the comments.</div>
      <div style={{fontFamily: SUB_FONT, fontWeight: 600, fontSize: 28, color: '#d8d0d8', letterSpacing: 12, marginTop: 46, opacity: interpolate(t, [50, 70], [0, 1], clamp)}}>FINN STICKS</div>
      <div style={{fontFamily: SUB_FONT, fontWeight: 500, fontSize: 20, color: '#8a828a', letterSpacing: 8, marginTop: 6, opacity: interpolate(t, [55, 75], [0, 1], clamp)}}>FINANCIAL NIGHTMARES · EPISODE 5</div>
      <div style={{position: 'absolute', bottom: 60, fontFamily: SUB_FONT, fontSize: 18, color: '#6a646a', opacity: interpolate(t, [60, 80], [0, 1], clamp)}}>Illustrative story and numbers. Not financial advice. Your bank will never ask for your codes.</div>
    </AbsoluteFill>
  );
};

export {CallRoom};
