// FINN STICKS #4 "FREEDOM." – scenes 5–8
import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {useScene} from '../../engine/SceneContext';
import {Stage} from '../../stage/Stage';
import {camKeys, drift, shake, type Cam} from '../../stage/camera';
import {Finn, Shadow, OUT} from '../../finnsticks/characters';
import {Light} from '../../fx/lighting';
import {Dark, FilmLook, Glow, PhoneInsert, Street} from '../../finnsticks/kit';
import {SUB_FONT, TITLE_FONT} from '../../lib/theme';
import {Hill} from '../fs02/kit';
import {Jar} from '../fs03/kit';
import {BookPerson, Cage, CageDesk, CageOffice, DuskDesk, FinnsBook, FreedomKey, GOLD, GlassRoom, KindOffice, MonthsGauge, PayChain, SmallFlat, Tower} from './kit';
import {INS, INSERT, InsertBg, clamp} from './scenesA';

// ════════════ 5. THE EMAIL ════════════
export const S5: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const grow = interpolate(f, [s.cue('grow'), s.cue('grow') + 30], [0, 1], clamp);
  const calm = s.after('quiet') ? interpolate(f, [s.cue('quiet'), s.cue('quiet') + 70], [0, 1], clamp) : 0;
  const red = grow * (1 - calm * 0.85);
  const cageShot = s.after('open');
  const unlockShot = s.after('unlock') && !s.after('open');
  let cam: Cam;
  if (cageShot) cam = camKeys(f, [{f: s.cue('open'), cam: {x: 900, y: 540, zoom: 1.6}}, {f: s.line('n07').end, cam: {x: 900, y: 520, zoom: 1.05}}]);
  else if (unlockShot) cam = {x: 760, y: 700, zoom: 2.6};
  else if (f >= s.at('f06') - 4) cam = {x: 760, y: 520, zoom: 2.0};
  else if (f >= s.at('h02') - 4) cam = {x: 1180, y: 540, zoom: 1.9};
  else if (s.after('quiet')) cam = camKeys(f, [{f: s.cue('quiet'), cam: {x: 760, y: 560, zoom: 1.7}}, {f: s.at('f05'), cam: {x: 760, y: 500, zoom: 2.3}}]);
  else if (s.after('grow')) cam = shake(camKeys(f, [{f: s.cue('grow'), cam: {x: 820, y: 500, zoom: 1.1}}, {f: s.cue('quiet'), cam: {x: 760, y: 360, zoom: 0.95}}]), f, s.cue('grow'), 30, 14);
  else if (f >= s.at('h01') - 4) cam = camKeys(f, [{f: s.at('h01') - 4, cam: {x: 1180, y: 560, zoom: 1.6}}, {f: s.line('h01').end, cam: {x: 1180, y: 540, zoom: 1.9}}]);
  else cam = {x: 980, y: 540, zoom: 1.05};
  cam = drift(cam, f, 0.35);
  const keyGlow = s.after('quiet') ? interpolate(f, [s.cue('quiet') + 20, s.cue('quiet') + 60], [0, 1], clamp) : 0;
  const doorOpen = cageShot ? interpolate(f - s.cue('open'), [0, 40], [0, 1], clamp) : 0;
  return (
    <Stage
      theme="horror"
      cam={cam}
      set={cageShot ? <CageOffice frame={f} light={0.5} /> : <GlassRoom frame={f} red={red} />}
      front={
        cageShot ? (
          <>
            <Cage x={900} y={900} part="back" />
            <CageDesk x={1030} y={900} s={1.15} frame={f} />
            <PayChain x1={940} y1={880} x2={1090} y2={895} frame={f} broken={1} />
            <Glow x={900} y={560} r={500} color={GOLD} o={0.45 * doorOpen} id="c5-g" />
            <Cage x={900} y={900} part="front" open={doorOpen} glow={doorOpen} />
          </>
        ) : (
          <>
            <Shadow uid="c5sh" frame={f} x={620} y={1250} s={1.5 + grow * 1.4 - calm * 1.2} emerge={grow * (1 - calm * 0.7)} smile={0.7} talk={s.mouth('shadow')} aura={1.3 * grow} badge="STAY" look={{x: 0.3, y: 0.6}} arms={[{a: 60, len: 220, bend: 20}, {a: 60, len: 220, bend: 20}]} />
            <BookPerson x={1180} y={905} s={1.1} color="#8b93a0" spine="#dfe3e8" frame={f} talk={s.mouth('hr')} mood={f >= s.at('h02') - 4 ? 'surprised' : 'neutral'} glasses bun facing={-1} look={1} sitting />
            <rect x={560} y={690} width={820} height={30} rx={10} fill="#f0f2f4" stroke={OUT} strokeWidth={6} />
            <rect x={1060} y={672} width={120} height={18} fill="#ffffff" stroke={OUT} strokeWidth={3} />
            <BookPerson x={1520} y={905} s={1.35} w={1.35} color="#2f5a3e" spine="#e8e0c8" frame={f + 30} mood="cold" tie="#b0182a" facing={-1} look={1} arm={-10} />
            <Finn uid="c5f" frame={f} x={760} y={905} mood={f >= s.at('f06') - 4 ? 'happy' : s.after('quiet') ? 'neutral' : f >= s.at('h01') ? 'scared' : 'worried'} talk={s.mouth('finn')} look={{x: 1, y: 0}} arms={[{a: 14}, {a: 18 + keyGlow * 10, len: 72, bend: 20}]} scarf={0.6 + calm * 0.3} eyesClosed={s.after('quiet') && f < s.at('f05') - 10} blinkSeed={7} />
            {!unlockShot && <PayChain x1={808} y1={700} x2={980} y2={895} frame={f} />}
            {unlockShot && <PayChain x1={808} y1={700} x2={980} y2={895} frame={f} broken={interpolate(f - s.cue('unlock'), [10, 26], [0, 1], clamp)} />}
            {keyGlow > 0 && <Glow x={820} y={690} r={110 + keyGlow * 40} color={GOLD} o={0.7 * keyGlow} id="c5-k" />}
            {unlockShot && <FreedomKey x={826} y={700} s={0.18} rot={interpolate(f - s.cue('unlock'), [0, 10], [0, 90], clamp)} glow={1} />}
          </>
        )
      }
      overlay={
        <>
          <Light kind={cageShot ? 'sunrise' : 'lab'} strength={0.3} />
          <FilmLook frame={f} vignette={0.6 + red * 0.15} />
        </>
      }
    />
  );
};

/** Phone screen with a job offer; decline pressed when press=1. */
const OfferScreen: React.FC<{press: number}> = ({press}) => (
  <g>
    <rect x={-262} y={-492} width={524} height={984} rx={52} fill="#f6f7f9" />
    <text x={0} y={-440} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={40} fill="#1d2333">Job offer</text>
    <rect x={-250} y={-380} width={500} height={420} rx={20} fill="#ffffff" stroke="#d5d9e0" strokeWidth={4} />
    <text x={-210} y={-300} fontFamily={SUB_FONT} fontWeight={700} fontSize={36} fill="#1d2333">Junior Assistant</text>
    <text x={-210} y={-240} fontFamily={SUB_FONT} fontSize={28} fill="#5a6270">Full-time · Start now</text>
    <text x={-210} y={-160} fontFamily={SUB_FONT} fontWeight={700} fontSize={30} fill="#b0182a">• Weekends required</text>
    <text x={-210} y={-110} fontFamily={SUB_FONT} fontWeight={700} fontSize={30} fill="#b0182a">• Unpaid overtime</text>
    <text x={-210} y={-60} fontFamily={SUB_FONT} fontSize={30} fill="#5a6270">• "We're like a family"</text>
    <rect x={-250} y={160} width={500} height={110} rx={55} fill="#2a9d55" opacity={0.5} />
    <text x={0} y={232} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={38} fill="#ffffff">Accept</text>
    <rect x={-250} y={300} width={500} height={110} rx={55} fill={press > 0.5 ? '#b0182a' : '#ffffff'} stroke="#b0182a" strokeWidth={5} />
    <text x={0} y={372} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={38} fill={press > 0.5 ? '#ffffff' : '#b0182a'}>Decline</text>
  </g>
);

/** Laptop with sent applications. */
const AppsScreen: React.FC<{n: number}> = ({n}) => (
  <g transform={`translate(${INSERT} 520)`}>
    <rect x={-700} y={-420} width={1400} height={820} rx={24} fill="#202634" stroke="#0a0c12" strokeWidth={16} />
    <rect x={-670} y={-390} width={1340} height={760} fill="#f4f6f9" />
    <text x={-620} y={-310} fontFamily={SUB_FONT} fontWeight={800} fontSize={44} fill="#1d2333">Applications sent: {n}</text>
    {Array.from({length: Math.min(6, n)}).map((_, i) => (
      <g key={i}>
        <rect x={-620} y={-260 + i * 100} width={1240} height={80} rx={12} fill="#ffffff" stroke="#d5d9e0" strokeWidth={3} />
        <rect x={-600} y={-240 + i * 100} width={300 + ((i * 97) % 300)} height={16} rx={8} fill="#9aa3b2" />
        <text x={580} y={-208 + i * 100} textAnchor="end" fontFamily={SUB_FONT} fontWeight={700} fontSize={28} fill={i === 2 ? '#2a9d55' : '#7a8696'}>
          {i === 2 ? 'Interview' : 'Sent'}
        </text>
      </g>
    ))}
  </g>
);

const MonthLabel: React.FC<{text: string; o: number}> = ({text, o}) => (
  <div style={{position: 'absolute', right: 90, top: 70, fontFamily: TITLE_FONT, fontSize: 90, color: '#ffffff', letterSpacing: 8, opacity: o, textShadow: '0 4px 20px rgba(0,0,0,0.6)'}}>{text}</div>
);

// ════════════ 6. THE DOOR ════════════
export const S6: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const seg = s.after('m3') ? 'm3' : s.after('m2') ? 'm2' : s.after('m1') ? 'm1' : 'exit';
  const lt = f - s.cue(seg === 'exit' ? 'exit' : seg);
  const months = {exit: 10, m1: 9, m2: 8, m3: 7}[seg];
  let cam: Cam = {x: 960, y: 540, zoom: 1};
  let set: React.ReactNode;
  let front: React.ReactNode;
  if (seg === 'exit') {
    const x = 520 + lt * 4.2;
    const shS = interpolate(lt, [0, 160], [1.1, 0.55], clamp);
    cam = drift(camKeys(f, [{f: s.cue('exit'), cam: {x: 760, y: 520, zoom: 1.0}}, {f: s.cue('m1'), cam: {x: 1100, y: 600, zoom: 1.3}}]), f, 0.4);
    set = (
      <g>
        <Street frame={f} warm={0.6} />
        <Tower x={420} frame={f} />
      </g>
    );
    front = (
      <>
        <Shadow uid="c6sh" frame={f} x={x - 260} y={905} s={shS} emerge={0.85} smile={0.15} talk={s.mouth('shadow')} aura={0.4} badge="STAY" eyes="sad" look={{x: 1, y: 0}} />
        <Finn uid="c6f" frame={f} x={x} y={905} mood="happy" walking walkPhase={lt * 0.42} look={{x: 1, y: -0.1}} arms={[{a: 70, len: 60, bend: 60}, {a: 70, len: 60, bend: 60}]} hold={<g><rect x={-110} y={-120} width={200} height={130} fill="#c9935a" stroke={OUT} strokeWidth={6} /><path d="M -20 -120 Q -40 -200 0 -230 Q 30 -190 10 -120" fill="#4f9d56" stroke={OUT} strokeWidth={4} /></g>} scarf={0.95} />
      </>
    );
  } else if (seg === 'm1') {
    cam = {...INS, zoom: 1 + lt * 0.0012};
    set = <SmallFlat frame={f} boxes={0} />;
    front = (
      <InsertBg color="#2a2320">
        <AppsScreen n={Math.min(14, 3 + Math.floor(lt / 6))} />
      </InsertBg>
    );
  } else if (seg === 'm2') {
    const onFinn = f >= s.at('f07') - 4;
    const press = onFinn ? 0 : 0;
    cam = onFinn ? drift({x: 1160, y: 520, zoom: 1.9}, f, 0.3) : {...INS, zoom: 1.02};
    set = <SmallFlat frame={f} boxes={0} />;
    front = (
      <>
        <Finn uid="c6fm2" frame={f} x={1160} y={905} mood="determined" talk={s.mouth('finn')} look={{x: 0.2, y: 0.6}} arms={[{a: 14}, {a: -140, len: 66}]} scarf={0.95} blinkSeed={8} />
        <InsertBg color="#14161c">
          <PhoneInsert cx={INSERT} cy={560} s={0.95} glow="#ffffff">
            <OfferScreen press={press || (lt > 22 ? 1 : 0)} />
          </PhoneInsert>
        </InsertBg>
      </>
    );
  } else {
    const onFinn = f >= s.at('f08') - 4;
    cam = drift(onFinn ? {x: 820, y: 520, zoom: 1.9} : camKeys(f, [{f: s.cue('m3'), cam: {x: 980, y: 540, zoom: 1.1}}, {f: s.at('m01'), cam: {x: 1080, y: 520, zoom: 1.5}}]), f, 0.3);
    const shake2 = s.after('shake') ? Math.sin((f - s.cue('shake')) / 3) * 12 : 0;
    set = <KindOffice frame={f} />;
    front = (
      <>
        <BookPerson x={1240} y={905} s={1.25} color="#3a9a9a" spine="#e8f4f0" frame={f} talk={s.mouth('manager')} mood="happy" facing={-1} look={1} arm={s.after('shake') ? 70 + shake2 * 0.3 : 15} />
        <Finn uid="c6fm3" frame={f} x={820} y={905} mood={onFinn ? 'happy' : 'surprised'} talk={s.mouth('finn')} look={{x: 1, y: -0.1}} arms={[{a: 14}, {a: s.after('shake') ? 80 + shake2 * 0.3 : 20, len: 80}]} scarf={1} blinkSeed={9} />
      </>
    );
  }
  const label = {exit: '', m1: 'MONTH 1', m2: 'MONTH 2', m3: 'MONTH 3'}[seg];
  return (
    <Stage
      theme="horror"
      cam={cam}
      set={set}
      front={front}
      overlay={
        <>
          <FilmLook frame={f} vignette={0.4} />
          {seg !== 'exit' && <MonthsGauge months={months} o={1} label="LEFT" />}
          {label && <MonthLabel text={label} o={interpolate(lt, [0, 8], [0, 1], clamp)} />}
        </>
      }
    />
  );
};

// ════════════ 7. FINN'S BOOK ════════════
export const S7: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const pagesShot = s.after('pages') && f < s.at('n08') - 6;
  const coverShot = f >= s.at('n08') - 6 && f < s.at('n09') + 20;
  const page = pagesShot ? 1 + Math.min(3, Math.floor((f - s.cue('pages')) / 24)) : 0;
  const pageWrite = pagesShot ? ((f - s.cue('pages')) % 24) / 24 : 1;
  let cam: Cam;
  if (pagesShot || coverShot) cam = {x: INSERT, y: 540, zoom: 1.02 + (coverShot ? (f - s.at('n08')) * 0.0008 : 0)};
  else if (f >= s.at('n09') + 20) cam = camKeys(f, [{f: s.at('n09') + 20, cam: {x: 960, y: 520, zoom: 1.3}}, {f: s.at('n09') + 90, cam: {x: 960, y: 460, zoom: 1.0}}]);
  else cam = camKeys(f, [{f: 0, cam: {x: 960, y: 440, zoom: 1.0}}, {f: s.cue('pages'), cam: {x: 940, y: 560, zoom: 1.6}}]);
  cam = drift(cam, f, 0.3);
  return (
    <Stage
      theme="horror"
      cam={cam}
      set={<DuskDesk frame={f} />}
      front={
        <>
          <Finn uid="c7f" frame={f} x={900} y={960} mood="happy" look={{x: 0.4, y: 0.9}} arms={[{a: 40, len: 72, bend: 20}, {a: 55 + Math.sin(f / 3) * 6, len: 72, bend: 40}]} hold={<path d="M 0 0 L 40 -60" stroke="#f2c14e" strokeWidth={9} strokeLinecap="round" />} scarf={1} blinkSeed={10} />
          <rect x={980} y={640} width={220} height={22} fill="#fbf6ea" stroke={OUT} strokeWidth={4} />
          <FreedomKey x={620} y={640} s={0.16} glow={0.4} />
          <InsertBg color="#1c1418">
            <FinnsBook x={INSERT} y={540} s={1.15} page={coverShot ? 0 : page} write={coverShot ? interpolate(f - s.at('n08') + 6, [0, 20], [0, 1], clamp) : pageWrite} />
          </InsertBg>
        </>
      }
      overlay={
        <>
          <Light kind="warm" strength={0.25} />
          <FilmLook frame={f} vignette={0.5} />
        </>
      }
    />
  );
};

// ════════════ 8. THE HILL ════════════
export const S8: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const fade = s.after('fade') ? interpolate(f, [s.cue('fade'), s.cue('fade') + 40], [0, 1], clamp) : 0;
  const end = s.after('end');
  const fx = 980;
  let cam: Cam;
  if (f >= s.at('n10') - 6) cam = camKeys(f, [{f: s.at('n10') - 6, cam: {x: 1060, y: 560, zoom: 1.4}}, {f: s.cue('end'), cam: {x: 1060, y: 500, zoom: 0.95}}]);
  else if (f >= s.at('f09') - 4) cam = {x: 980, y: 620, zoom: 1.9};
  else if (f >= s.at('s06') - 6) cam = camKeys(f, [{f: s.at('s06') - 6, cam: {x: 760, y: 820, zoom: 2.0}}, {f: s.line('s06').end, cam: {x: 740, y: 840, zoom: 2.3}}]);
  else cam = camKeys(f, [{f: 0, cam: {x: 1100, y: 420, zoom: 0.95}}, {f: s.beat('hill').end, cam: {x: 1040, y: 560, zoom: 1.25}}]);
  cam = drift(cam, f, 0.35);
  return (
    <Stage
      theme="horror"
      cam={cam}
      set={<Hill frame={f} sky="sunrise" tree={1} treeX={1240} fruit={1} uid="c8h" />}
      front={
        <>
          {/* Shadow is only Finn's shadow on the grass now (sun from the right) */}
          <g transform={`translate(${fx} 905) matrix(1 0 0.9 -0.32 0 0) scale(-1 1)`} opacity={0.55}>
            <Shadow uid="c8sh" frame={f} x={0} y={0} s={0.95} emerge={1} smile={0} talk={0} aura={0.15 * (1 - fade)} look={{x: 0, y: 0}} />
          </g>
          {/* the eyes in the shadow, upright so they read */}
          <Shadow uid="c8eyes" frame={f} x={fx - 330} y={1040} s={0.5} eyesOnly emerge={(1 - fade) * 0.9} eyes="sad" look={{x: 1, y: -0.3}} />
          <Jar x={1420} y={905} s={0.7} fill={1} amount="$15,000" label="FREEDOM" glow={0.3} />
          <g transform="translate(1300 520)">
            <path d="M 0 -60 L 0 0" stroke="#5a3b22" strokeWidth={4} />
            <FreedomKey x={0} y={30} s={0.2} rot={90} glow={0.8} />
          </g>
          <Finn uid="c8f" frame={f} x={fx} y={905} legs="sit" mood="happy" talk={s.mouth('finn')} look={f >= s.at('s06') && f < s.at('f10') ? {x: -0.8, y: 0.7} : {x: 0.6, y: -0.2}} arms={[{a: 20}, {a: 30, len: 72, bend: 20}]} scarf={1} blinkSeed={11} />
        </>
      }
      overlay={
        <>
          <Light kind="sunrise" strength={0.25} />
          <FilmLook frame={f} vignette={0.4} />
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
      <div style={{fontFamily: TITLE_FONT, fontSize: 120, color: '#ffffff', letterSpacing: 8, lineHeight: 1.05, textAlign: 'center', opacity: 1 - q * 0.6}}>FREEDOM IS MEASURED</div>
      <div style={{fontFamily: TITLE_FONT, fontSize: 120, color: GOLD, letterSpacing: 8, lineHeight: 1.05, textAlign: 'center', opacity: interpolate(t, [20, 36], [0, 1], clamp) * (1 - q * 0.6)}}>IN MONTHS.</div>
      <div style={{fontFamily: SUB_FONT, fontWeight: 700, fontSize: 46, color: '#ffffff', letterSpacing: 3, marginTop: 50, opacity: q}}>How many months could YOU last?</div>
      <div style={{fontFamily: SUB_FONT, fontWeight: 500, fontSize: 26, color: '#b8b0b8', letterSpacing: 4, marginTop: 10, opacity: q}}>Tell Finn in the comments.</div>
      <div style={{fontFamily: SUB_FONT, fontWeight: 600, fontSize: 28, color: '#d8d0d8', letterSpacing: 12, marginTop: 50, opacity: interpolate(t, [50, 70], [0, 1], clamp)}}>FINN STICKS</div>
      <div style={{fontFamily: SUB_FONT, fontWeight: 500, fontSize: 20, color: '#8a828a', letterSpacing: 8, marginTop: 6, opacity: interpolate(t, [55, 75], [0, 1], clamp)}}>FINANCIAL NIGHTMARES · EPISODE 4</div>
      <div style={{position: 'absolute', bottom: 60, fontFamily: SUB_FONT, fontSize: 18, color: '#6a646a', opacity: interpolate(t, [60, 80], [0, 1], clamp)}}>Illustrative story and numbers. Not financial advice.</div>
    </AbsoluteFill>
  );
};
