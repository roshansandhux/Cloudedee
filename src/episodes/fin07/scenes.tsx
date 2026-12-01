// fin07 scenes: snowy shopping street, neon garage (holiday), cabin + Thermo, advent calendar, model-town rate train,
// gift-wrap station (card maths), snowy houses (mortgages), tire shop (car loans), ice vault (savings), workshop (checklist),
// recap screen, outro. Neon graphics + chunk captions.
import React from 'react';
import {Easing, interpolate} from 'remotion';
import {useScene} from '../../engine/SceneContext';
import {Stage} from '../../stage/Stage';
import {camKeys, drift, shake} from '../../stage/camera';
import {Emote, Flash, Sparkles, SoundWord, SweatDrop} from '../../fx/fx';
import {FONT, INK} from '../../lib/theme';
import {Confetti, OfficeChair, SwipeCard, clamp, pop, ramp} from '../fin02/kit';
import {BarRow, GarageScreen, GlassCard, NEON, NeonChip, NeonGarage, NeonGrade, NeonStat, NeonTag, NeonTitle, TYLER} from '../fin05/kit';
import {NeonCounter} from '../fin05/scenesB';
import {AdventWall, Cabin, FINN_07, HouseStreet, IceVault, Lights, ModelTown, RUTH_07, Snow, SnowyStreet, Thermo, TireShop, Workshop, WrapStation} from './kit';

const W = 1920;
const snowOverlay = (f: number, n = 60) => <svg width={W} height={1080} style={{position: 'absolute', inset: 0}}><Snow frame={f} n={n} /></svg>;

// =============================================================== 1. COLD OPEN – snowy shopping street
export const ColdOpen: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const swipe = s.cue('swipe');
  const hook = s.cue('hook');
  const title = s.beat('titleCard');
  let cam = camKeys(f, [
    {f: 0, cam: {x: 960, y: 560, zoom: 1.0}},
    {f: s.at('t701') + 10, cam: {x: 760, y: 560, zoom: 1.45}, ease: Easing.out(Easing.cubic)},
    {f: s.at('f701'), cam: {x: 560, y: 560, zoom: 1.6}, ease: Easing.out(Easing.cubic)},
    {f: swipe, cam: {x: 1200, y: 520, zoom: 1.35}, ease: Easing.out(Easing.back(1.3))},
    {f: hook, cam: {x: 500, y: 540, zoom: 1.8}, ease: Easing.out(Easing.cubic)},
    {f: s.at('f703'), cam: {x: 700, y: 540, zoom: 1.25}, ease: Easing.inOut(Easing.cubic)},
  ]);
  cam = shake(cam, f, swipe, 14, 10);
  cam = drift(cam, f, 0.5);
  const bags = Math.min(3, Math.floor((f - s.at('t701')) / 40));
  return (
    <Stage
      cam={cam}
      vcam={{x: 760, zoom: 1.6}}
      rim="#b8d8ff"
      set={<SnowyStreet frame={f} />}
      actors={[
        {who: 'tyler', look: TYLER, x: 820, y: 900, facing: -1, pose: f < swipe ? ['hold', 'up'] : f < hook ? 'shrug' : 'down', mood: f < s.at('t703') ? 'happy' : 'confused',
          holding: <g>{Array.from({length: Math.max(0, bags)}, (_, i) => <rect key={i} x={-30 + i * 22} y={10 + i * 6} width={50} height={60} rx={6} fill={[NEON.red, NEON.lime, NEON.gold][i]} stroke={INK} strokeWidth={4} />)}</g>},
        {who: 'finn', look: FINN_07, x: 460, y: 900, facing: 1, pose: f < swipe ? 'cross' : f < hook ? 'facepalm' : 'point', mood: f < hook ? undefined : 'determined'},
      ]}
      front={
        <>
          {f >= swipe && f < hook + 10 && <SwipeCard x={1260} y={560} s={0.75 * pop(f - swipe, 12)} frame={f} talk={s.mouth('swipe')} mood="evil" arms="rub" hat="tophat" />}
          <Sparkles x={1260} y={460} t={f - swipe} />
        </>
      }
      overlay={
        <>
          {snowOverlay(f)}
          <NeonTag t={f - s.at('f701') - 10} dur={swipe - s.at('f701')} text="$300 IN 4 MINUTES 💳" x="62%" y="22%" color={NEON.pink} size={60} rot={-4} />
          <NeonStat t={f - hook - 10} dur={s.at('f703') - hook} text="DEC 9" sub="the Fed is expected to raise rates" x="66%" y="22%" size={150} color={NEON.red} />
          <GlassCard t={f - s.at('f703') - 20} dur={title.start - s.at('f703')} x="66%" y="24%" w={640} color={NEON.cyan} title="this hits">
            <div>💳 credit cards</div><div>🏠 mortgages</div><div>🚗 car loans</div>
          </GlassCard>
          <NeonGrade />
          {f >= title.start && <NeonTitle t={f - title.start} dur={title.end - title.start} kicker="FINNOMICS ❄️" title="The Fed Is RAISING Rates in December — Here's What It Costs YOU" />}
        </>
      }
    />
  );
};

// =============================================================== 2. STUDIO – neon garage, holiday mode
const SEAT = {x: 470, y: 862};
const SantaPiggy: React.FC<{f: number}> = ({f}) => (
  <g stroke={INK} strokeWidth={5}>
    <g transform={`translate(380 300) rotate(${Math.sin(f / 10) * 4})`}>
      <ellipse rx={140} ry={104} fill="#ff9ec4" />
      <ellipse cx={140} cy={10} rx={32} ry={38} fill="#ff86b2" />
      <circle cx={136} cy={0} r={6} fill={INK} /><circle cx={136} cy={22} r={6} fill={INK} />
      <rect x={-30} y={-108} width={70} height={12} rx={6} fill={INK} />
      {[-84, -28, 36, 88].map((lx) => <rect key={lx} x={lx - 16} y={82} width={32} height={42} rx={10} fill="#ff86b2" />)}
    </g>
    <g transform={`translate(${380 + Math.sin(f / 7) * 60} ${130 + Math.cos(f / 5) * 14})`} strokeWidth={3}>
      <ellipse cx={-14} cy={-10} rx={22} ry={16 * Math.abs(Math.sin(f * 0.9)) + 3} fill="#b9ae9e" />
      <ellipse cx={14} cy={-10} rx={22} ry={16 * Math.abs(Math.sin(f * 0.9)) + 3} fill="#cfc4b4" />
      <ellipse rx={8} ry={18} fill="#8d8273" />
      <path d="M -10 -18 L 4 -46 L 14 -18 Z" fill="#e8344a" /><circle cx={4} cy={-48} r={6} fill="#fff" />
    </g>
    <text x={380} y={500} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={36} fill={NEON.pink} stroke="none">balance: $0.00 🎅</text>
  </g>
);
export const Intro: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const moth = s.cue('moth');
  let cam = camKeys(f, [
    {f: 0, cam: {x: 960, y: 480, zoom: 1.25}},
    {f: 24, cam: {x: 960, y: 540, zoom: 1.0}, ease: Easing.out(Easing.cubic)},
    {f: moth, cam: {x: 1180, y: 480, zoom: 1.55}, ease: Easing.out(Easing.cubic)},
    {f: s.at('f706'), cam: {x: 560, y: 540, zoom: 1.65}, ease: Easing.out(Easing.cubic)},
    {f: s.at('f707'), cam: {x: 960, y: 540, zoom: 1.05}},
  ]);
  cam = drift(cam, f, 0.6);
  const agenda = f >= s.at('f707');
  return (
    <Stage
      cam={cam}
      vcam={{x: 760, zoom: 1.9}}
      rim="#bfe8ff"
      set={<><NeonGarage frame={f} sign="FINNOMICS" /><svg width={W} height={1080} style={{overflow: 'visible'}}><Lights x1={0} x2={1920} y={30} sag={30} frame={f} n={22} /></svg><OfficeChair x={SEAT.x} frame={f} color="#3ff0ff" /></>}
      actors={[{who: 'finn', look: FINN_07, ...SEAT, sitting: true, facing: 1, pose: f < moth ? 'wave' : f < s.at('f706') ? 'point' : f < s.at('f707') ? 'shrug' : 'think'}]}
      front={
        <GarageScreen x={820} y={250} w={760} h={540} s={pop(f - 6, 12)} color={agenda ? NEON.gold : NEON.cyan} title={agenda ? 'TODAY' : 'HOLIDAY MODE ❄️'}>
          {!agenda && <SantaPiggy f={f} />}
          {agenda && (
            <g fontFamily={FONT} fontWeight={700} fontSize={42} fill="#fff">
              {['① what the Fed is', '② how a hike reaches you', '③ the real maths 🧮', '④ your checklist ✅'].map((t, i) => (
                <text key={t} x={70} y={160 + i * 100} opacity={pop(f - s.at('f707') - 30 - i * 40, 10)}>{t}</text>
              ))}
            </g>
          )}
        </GarageScreen>
      }
      overlay={
        <>
          <NeonChip t={f - 10} label="Finnomics · Rate hike special ❄️" color={NEON.cyan} dur={120} />
          <NeonTag t={f - s.at('f706') - 6} dur={s.at('f707') - s.at('f706')} text="NOT FINANCIAL ADVICE (I'M 14)" x="66%" y="24%" color={NEON.orange} size={58} rot={-6} />
          <NeonGrade />
        </>
      }
    />
  );
};

// =============================================================== 3. WHAT IS THE FED? – cabin + Thermo
export const FedScene: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const th = s.cue('thermo');
  const hot = s.cue('hot');
  const dial = s.cue('dial');
  const level = f < hot ? 0.5 : f < dial ? 0.5 + ramp(f, hot, hot + 30) * 0.42 : 0.92 - ramp(f, dial, dial + 50) * 0.35;
  let cam = camKeys(f, [
    {f: 0, cam: {x: 960, y: 540, zoom: 1.0}},
    {f: th, cam: {x: 1240, y: 500, zoom: 1.45}, ease: Easing.out(Easing.back(1.3))},
    {f: s.at('f709'), cam: {x: 700, y: 560, zoom: 1.3}, ease: Easing.out(Easing.cubic)},
    {f: s.at('h702'), cam: {x: 1240, y: 520, zoom: 1.5}, ease: Easing.out(Easing.cubic)},
    {f: s.at('f710'), cam: {x: 960, y: 540, zoom: 1.05}},
    {f: dial, cam: {x: 1240, y: 480, zoom: 1.7}, ease: Easing.out(Easing.cubic)},
    {f: s.at('f711'), cam: {x: 820, y: 540, zoom: 1.2}},
  ]);
  cam = shake(cam, f, hot, 20, 8);
  cam = drift(cam, f, 0.5);
  const heat = f < hot ? 0.5 : f < dial ? 0.95 : 0.95 - ramp(f, dial, dial + 60) * 0.45;
  return (
    <Stage
      cam={cam}
      vcam={{x: 1100, zoom: 1.6}}
      rim="#ffcf9a"
      set={<Cabin frame={f} heat={heat} />}
      actors={[{who: 'finn', look: FINN_07, x: 760, y: 900, facing: 1, pose: f < th ? 'point' : f < hot ? 'wave' : f < dial ? 'facepalm' : 'hips', mood: f >= hot && f < dial ? 'worried' : undefined}]}
      front={
        <>
          {f >= th && <Thermo x={1260} y={560} s={0.82 * pop(f - th, 14)} frame={f} talk={s.mouth('thermo')} level={level} mood={f >= hot && f < dial ? 'sweat' : f >= dial ? 'serious' : 'proud'} />}
          {f >= hot && f < dial && <SweatDrop x={700} y={440} t={(f - hot) % 40} />}
        </>
      }
      overlay={
        <>
          <NeonChip t={f - 8} label="What is the Fed?" color={NEON.orange} />
          <GlassCard t={f - s.at('f708') - 30} dur={th - s.at('f708') - 20} x="64%" y="22%" w={680} color={NEON.gold} title="the Federal Reserve">
            <div>🏦 America’s central bank</div><div>🌡️ = the economy’s thermostat</div>
          </GlassCard>
          <NeonStat t={f - s.at('h702') - 40} dur={s.at('f710') - s.at('h702')} text="3.8%" sub="PCE inflation · October" x="30%" y="22%" size={150} color={NEON.red} />
          <NeonStat t={f - s.at('f710') - 30} dur={s.at('h703') - s.at('f710')} text="3.3%" sub="“core” · highest in ~3 years" x="30%" y="22%" size={150} color={NEON.orange} />
          <GlassCard t={f - s.at('h703') - 20} dur={s.at('f711') - s.at('h703') + 20} x="28%" y="24%" w={640} color={NEON.cyan} title="target: 2%">
            <div>🔼 rates up</div><div>→ borrowing costs more</div><div>→ less spending → prices cool</div>
          </GlassCard>
          <NeonTag t={f - s.at('f711') - 20} dur={200} text="🪟 A WINDOW OPEN IN WINTER" x="32%" y="22%" color={NEON.cyan} size={58} rot={-4} />
          <NeonGrade warm />
        </>
      }
    />
  );
};

// =============================================================== 4. DECEMBER 9 – advent calendar
export const DateScene: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const door = s.cue('door9');
  const odds = s.cue('odds');
  let cam = camKeys(f, [
    {f: 0, cam: {x: 960, y: 540, zoom: 1.0}},
    {f: door - 20, cam: {x: 1250, y: 400, zoom: 1.9}, ease: Easing.out(Easing.cubic)},
    {f: s.at('f713'), cam: {x: 900, y: 540, zoom: 1.1}, ease: Easing.inOut(Easing.cubic)},
    {f: s.at('h705'), cam: {x: 1100, y: 500, zoom: 1.3}},
  ]);
  cam = drift(cam, f, 0.5);
  const pct = interpolate(f, [odds, odds + 40], [0, 95], {...clamp, easing: Easing.out(Easing.cubic)});
  return (
    <Stage
      cam={cam}
      vcam={{x: 960, zoom: 1.5}}
      rim="#ffd2e0"
      set={<AdventWall frame={f} open9={ramp(f, door, door + 18)} />}
      actors={[{who: 'finn', look: FINN_07, x: 520, y: 900, facing: 1, pose: f < door ? 'point' : f < odds ? 'hips' : f < s.at('f715') ? 'think' : 'shrug'}]}
      front={<>{f >= s.at('h704') - 10 && <Thermo x={240} y={640} s={0.5 * pop(f - s.at('h704') + 10, 12)} frame={f} talk={s.mouth('thermo')} level={0.7} />}<Sparkles x={1290} y={400} t={f - door} /></>}
      overlay={
        <>
          <NeonChip t={f - 8} label="December 9" color={NEON.red} />
          <GlassCard t={f - s.at('f712') - 20} dur={door - s.at('f712')} x="30%" y="22%" w={640} color={NEON.gold} title="the Fed meeting">
            <div>📅 Dec 8–9 · decision Dec 9</div>
          </GlassCard>
          <NeonStat t={f - s.at('f713') - 40} dur={odds - s.at('f713')} text="3.75–4.00%" sub="the Fed’s rate today" x="34%" y="22%" size={120} color={NEON.cyan} />
          {f >= odds && f < s.at('f714') && <NeonStat t={f - odds} dur={9999} text={`≈${Math.round(pct)}%`} sub="odds of a +0.25 hike (traders’ bets)" x="34%" y="22%" size={150} color={NEON.lime} />}
          <NeonStat t={f - s.at('f714') - 10} dur={s.at('f715') - s.at('f714')} text="4.00–4.25%" sub="if it happens · already +0.25 in Sept" x="34%" y="22%" size={120} color={NEON.red} />
          <NeonTag t={f - s.at('f715') - 6} dur={s.at('h705') - s.at('f715')} text="EXPECTED ≠ GUARANTEED" x="34%" y="22%" color={NEON.orange} size={62} rot={-4} />
          <NeonGrade />
        </>
      }
    />
  );
};

// =============================================================== 5. HOW IT REACHES YOU – model-town rate train
export const TrainScene: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const stops = [s.cue('stop1'), s.cue('stop2'), s.cue('stop3'), s.cue('stop4')];
  const xs = [300, 760, 1220, 1680];
  const go = s.cue('train');
  let tx = -200;
  if (f >= go) tx = interpolate(f, [go, stops[0]], [-200, xs[0]], clamp);
  for (let i = 0; i < 3; i++) if (f >= stops[i] + 20) tx = interpolate(f, [stops[i] + 20, stops[i + 1]], [xs[i], xs[i + 1]], clamp);
  const fixed = f >= stops[3];
  let cam = camKeys(f, [
    {f: 0, cam: {x: 800, y: 600, zoom: 1.2}},
    ...stops.map((st, i) => ({f: st, cam: {x: Math.min(1200, Math.max(720, xs[i])), y: 620, zoom: 1.35}, ease: Easing.inOut(Easing.cubic)})),
    {f: stops[3] + 90, cam: {x: 960, y: 560, zoom: 1.0}},
  ]);
  cam = drift(cam, f, 0.4);
  return (
    <Stage
      cam={cam}
      vcam={{x: 960, zoom: 1.4}}
      rim="#cfe2ff"
      set={<ModelTown frame={f} trainX={fixed ? Math.min(tx, xs[3] - 260) : tx} />}
      actors={[{who: 'finn', look: FINN_07, x: Math.min(1700, Math.max(160, tx - 120)), y: 1000, facing: 1, pose: 'point', scale: 0.7}]}
      front={
        <>
          {f >= stops[1] && f < stops[2] && <SwipeCard x={860} y={500} s={0.5 * pop(f - stops[1], 12)} frame={f} talk={s.mouth('swipe')} mood="happy" arms="up" hat="tophat" legs={false} />}
          {fixed && <g transform="translate(1680 560)"><rect x={-130} y={-80} width={260} height={160} rx={20} fill="#9fe8ff" opacity={0.5 * pop(f - stops[3], 12)} stroke="#fff" strokeWidth={6} /><text textAnchor="middle" y={16} fontFamily={FONT} fontWeight={700} fontSize={48} fill="#fff">🧊 FROZEN</text></g>}
        </>
      }
      overlay={
        <>
          <NeonChip t={f - 8} label="How a hike reaches your wallet" color={NEON.gold} />
          <NeonStat t={f - stops[0] - 10} dur={stops[1] - stops[0]} text="PRIME 7% → 7.25%" sub="banks’ best-customer rate ≈ Fed + 3" x="50%" y="16%" size={100} color={NEON.gold} />
          <NeonStat t={f - stops[1] - 10} dur={stops[2] - stops[1]} text="CARD APR ↑" sub="variable = glued to prime · automatic" x="50%" y="16%" size={110} color={NEON.red} />
          <NeonStat t={f - stops[2] - 10} dur={stops[3] - stops[2]} text="HELOC · ARM ↑" sub="variable too · follows prime" x="50%" y="16%" size={110} color={NEON.orange} />
          <NeonStat t={f - stops[3] - 10} dur={400} text="FIXED = SAFE" sub="most car loans & mortgages: rate locked" x="50%" y="16%" size={110} color={NEON.cyan} />
          {snowOverlay(f, 30)}
          <NeonGrade />
        </>
      }
    />
  );
};

// =============================================================== 6. CARD MATHS – gift-wrap station
export const CardScene: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const bal = s.cue('balance');
  const reveal = s.cue('reveal');
  const ava = s.cue('avalanche');
  const pay = s.cue('payoff');
  let cam = camKeys(f, [
    {f: 0, cam: {x: 760, y: 560, zoom: 1.2}},
    {f: s.at('t704'), cam: {x: 1050, y: 560, zoom: 1.5}, ease: Easing.out(Easing.cubic)},
    {f: s.at('f724'), cam: {x: 640, y: 540, zoom: 1.7}, ease: Easing.out(Easing.back(1.4))},
    {f: s.at('t705'), cam: {x: 1050, y: 560, zoom: 1.5}},
    {f: ava, cam: {x: 960, y: 540, zoom: 0.95}, ease: Easing.out(Easing.cubic)},
    {f: s.at('s703'), cam: {x: 1400, y: 520, zoom: 1.5}, ease: Easing.out(Easing.cubic)},
    {f: pay, cam: {x: 900, y: 540, zoom: 1.05}},
    {f: s.at('t706'), cam: {x: 1050, y: 560, zoom: 1.55}, ease: Easing.out(Easing.back(1.3))},
    {f: s.at('f729'), cam: {x: 700, y: 560, zoom: 1.5}},
  ]);
  cam = shake(cam, f, ava, 30, 14);
  cam = drift(cam, f, 0.5);
  const avaP = ramp(f, ava, ava + 45);
  return (
    <Stage
      cam={cam}
      vcam={{x: 900, zoom: 1.5}}
      rim="#c8ffd8"
      set={<WrapStation frame={f} />}
      actors={[
        {who: 'finn', look: FINN_07, x: 640, y: 900, facing: 1, pose: f < reveal ? 'point' : f < ava ? 'hips' : f < pay ? 'facepalm' : 'think', mood: f >= ava && f < pay ? 'worried' : undefined},
        {who: 'tyler', look: TYLER, x: 1050, y: 900, facing: -1, pose: f < s.at('t705') ? 'shrug' : f < ava ? 'up' : f < s.at('t706') ? 'down' : 'facepalm', mood: f < s.at('t705') ? 'worried' : f < ava ? 'happy' : 'surprised'},
      ]}
      front={
        <>
          {f >= s.at('s703') - 10 && f < pay && <SwipeCard x={1450} y={560} s={0.6 * pop(f - s.at('s703') + 10, 12)} frame={f} talk={s.mouth('swipe')} mood="shock" arms="wave" hat="tophat" legs={false} />}
          {f >= ava && f < pay + 30 && (
            <g opacity={1 - ramp(f, pay, pay + 30)}>
              {Array.from({length: 22}, (_, i) => <circle key={i} cx={-200 + avaP * 1500 + (i % 6) * 90} cy={300 + Math.floor(i / 6) * 90 + avaP * 200} r={60 + (i % 3) * 20} fill="#f2f6ff" stroke="#c9d6ee" strokeWidth={4} />)}
            </g>
          )}
          <Emote kind="!" x={1050} y={420} t={f - ava} />
        </>
      }
      overlay={
        <>
          <NeonChip t={f - 8} label="The real maths: credit cards" color={NEON.pink} />
          <NeonCounter t={f - bal} from={0} to={6678} dur={40} x="32%" y="18%" size={140} color={NEON.gold} sub="average card balance (TransUnion)" hold={s.at('f723') - bal} />
          <GlassCard t={f - s.at('f723') - 10} dur={reveal - s.at('f723')} x="32%" y="22%" w={640} color={NEON.orange} title="average card rate">
            <div>19.49% → <span style={{color: NEON.red}}>19.74%</span></div>
          </GlassCard>
          <NeonStat t={f - s.at('f724') - 10} dur={s.at('t705') - s.at('f724') + 60} text="+$1.39/mo" sub="≈ $16.70 a year · the hike itself" x="34%" y="20%" size={150} color={NEON.lime} />
          {f >= reveal && f < s.at('f724') && <SoundWord text="🥁" t={f - reveal} x={960} y={300} color={NEON.gold} size={120} />}
          <NeonStat t={f - ava - 10} dur={s.at('f727') - ava + 30} text="$1,302/yr" sub="interest you ALREADY pay at 19.5%" x="50%" y="18%" size={150} color={NEON.red} />
          <GlassCard t={f - s.at('f727') - 20} dur={pay - s.at('f727')} x="32%" y="22%" w={660} color={NEON.cyan} title="snowflake vs avalanche">
            <div>❄️ hike: <b>$1.39</b> / month</div><div>🏔️ interest: <b style={{color: NEON.red}}>$108</b> / month</div>
          </GlassCard>
          <GlassCard t={f - pay - 10} dur={s.at('f729') - pay + 40} x="32%" y="22%" w={660} color={NEON.gold} title="paying $200 a month">
            <BarRow t={f - pay - 20} label="months" value="49" frac={0.49} color={NEON.cyan} />
            <BarRow t={f - pay - 40} label="interest" value="≈ $3,025" frac={0.75} color={NEON.red} />
            <BarRow t={f - pay - 60} label="after hike" value="+ $65" frac={0.77} color={NEON.orange} />
          </GlassCard>
          <NeonGrade />
        </>
      }
    />
  );
};

// =============================================================== 7. MORTGAGES – snowy house street
export const HomeScene: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const fixed = s.cue('fixed');
  const arm = s.cue('arm');
  const twist = s.cue('twist');
  let cam = camKeys(f, [
    {f: 0, cam: {x: 960, y: 560, zoom: 1.0}},
    {f: s.at('r701'), cam: {x: 1250, y: 560, zoom: 1.55}, ease: Easing.out(Easing.cubic)},
    {f: arm, cam: {x: 700, y: 560, zoom: 1.35}, ease: Easing.inOut(Easing.cubic)},
    {f: twist, cam: {x: 960, y: 520, zoom: 1.05}, ease: Easing.out(Easing.back(1.2))},
    {f: s.at('r702'), cam: {x: 1250, y: 560, zoom: 1.5}, ease: Easing.out(Easing.cubic)},
  ]);
  cam = drift(cam, f, 0.5);
  return (
    <Stage
      cam={cam}
      vcam={{x: 960, zoom: 1.5}}
      rim="#ffd8b0"
      set={<HouseStreet frame={f} />}
      actors={[
        {who: 'finn', look: FINN_07, x: 660, y: 900, facing: 1, pose: f < fixed ? 'wave' : f < arm ? 'hips' : f < twist ? 'think' : 'point', mood: f >= arm && f < twist ? 'worried' : undefined},
        {who: 'ruth', look: RUTH_07, x: 1250, y: 900, facing: -1, pose: f < s.at('r702') ? 'hips' : 'point', mood: 'smug'},
      ]}
      front={<Sparkles x={1250} y={500} t={f - fixed} />}
      overlay={
        <>
          {snowOverlay(f, 40)}
          <NeonChip t={f - 8} label="The real maths: mortgages" color={NEON.orange} />
          <NeonStat t={f - fixed - 6} dur={arm - fixed} text="FIXED: +$0" sub="your payment does not change" x="34%" y="18%" size={140} color={NEON.lime} />
          <GlassCard t={f - s.at('f732') - 10} dur={s.at('f733') - s.at('f732') + 20} x="32%" y="22%" w={700} color={NEON.red} title="adjustable (ARM) example">
            <div>$300,000 · 25 years left</div><div>6.50% → 6.75%</div><div>$2,026 → <span style={{color: NEON.red}}>$2,073</span> · <b>+$47/mo</b></div>
          </GlassCard>
          <NeonTag t={f - s.at('f733') - 10} dur={twist - s.at('f733')} text="HELOC = FOLLOWS PRIME" x="34%" y="20%" color={NEON.orange} size={62} rot={-4} />
          <GlassCard t={f - twist - 10} dur={s.at('f735') - twist} x="34%" y="22%" w={700} color={NEON.cyan} title="plot twist 🌀">
            <div>mortgage rates follow</div><div>10-year Treasury bonds,</div><div>not the Fed 1-for-1</div>
          </GlassCard>
          <GlassCard t={f - s.at('f735') - 10} dur={s.at('r702') - s.at('f735')} x="34%" y="22%" w={720} color={NEON.gold} title="new buyer · $400,000 · 30 yrs">
            <div>7.21% → 7.46% (if rates rose)</div><div>$2,718 → $2,786 · <b>+$68/mo</b></div><div style={{color: NEON.red}}>≈ $24,500 over 30 years</div>
          </GlassCard>
          <NeonTag t={f - s.at('r702') - 20} dur={300} text="GET 3+ LENDER QUOTES" x="34%" y="20%" color={NEON.lime} size={62} rot={-4} />
          <NeonGrade />
        </>
      }
    />
  );
};

// =============================================================== 8. CAR LOANS – tire shop
export const CarScene: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const sm = s.cue('snowman');
  const cm = s.cue('carmath');
  let cam = camKeys(f, [
    {f: 0, cam: {x: 1000, y: 560, zoom: 1.3}},
    {f: sm, cam: {x: 420, y: 560, zoom: 1.4}, ease: Easing.out(Easing.back(1.3))},
    {f: cm, cam: {x: 900, y: 540, zoom: 1.05}, ease: Easing.inOut(Easing.cubic)},
    {f: s.at('t708'), cam: {x: 1050, y: 560, zoom: 1.5}, ease: Easing.out(Easing.cubic)},
    {f: s.at('f740'), cam: {x: 780, y: 560, zoom: 1.4}},
  ]);
  cam = drift(cam, f, 0.5);
  return (
    <Stage
      cam={cam}
      vcam={{x: 900, zoom: 1.5}}
      rim="#cfe2ff"
      set={<TireShop frame={f} />}
      actors={[
        {who: 'finn', look: FINN_07, x: 700, y: 900, facing: 1, pose: f < sm ? 'think' : f < cm ? 'point' : f < s.at('f740') ? 'hips' : 'up', mood: f >= s.at('f740') ? 'happy' : undefined},
        {who: 'tyler', look: TYLER, x: 1080, y: 900, facing: -1, pose: f < sm ? 'wave' : f < s.at('t708') ? 'think' : 'shrug', mood: f >= s.at('f740') ? 'happy' : 'confused'},
      ]}
      front={<Sparkles x={240} y={560} t={f - sm} />}
      overlay={
        <>
          <NeonChip t={f - 8} label="The real maths: car loans" color={NEON.cyan} />
          <NeonTag t={f - sm - 6} dur={cm - sm} text="FIXED LOAN = FROZEN ☃️" x="64%" y="20%" color={NEON.cyan} size={62} rot={-4} />
          <GlassCard t={f - cm - 10} dur={s.at('t708') - cm} x="66%" y="22%" w={680} color={NEON.gold} title="$35,000 · 5 years">
            <div>7.30% → 7.55%</div><div><b>+$4.15</b> a month</div><div style={{color: NEON.orange}}>≈ $249 over the whole loan</div>
          </GlassCard>
          <NeonTag t={f - s.at('t708') - 6} dur={200} text="CHEAPER CAR > RATE" x="34%" y="20%" color={NEON.lime} size={62} rot={-4} />
          <NeonGrade />
        </>
      }
    />
  );
};

// =============================================================== 9. SAVERS WIN – ice vault
export const SaveScene: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const v = s.cue('vault');
  const it = s.cue('interest');
  const m2 = s.cue('moth2');
  let cam = camKeys(f, [
    {f: 0, cam: {x: 900, y: 560, zoom: 1.1}},
    {f: s.at('r703'), cam: {x: 1050, y: 560, zoom: 1.45}, ease: Easing.out(Easing.cubic)},
    {f: it, cam: {x: 960, y: 540, zoom: 1.0}},
    {f: m2, cam: {x: 640, y: 520, zoom: 1.6}, ease: Easing.out(Easing.cubic)},
    {f: s.at('h706'), cam: {x: 960, y: 540, zoom: 1.05}},
  ]);
  cam = drift(cam, f, 0.5);
  return (
    <Stage
      cam={cam}
      vcam={{x: 960, zoom: 1.5}}
      rim="#bfe8ff"
      set={<IceVault frame={f} />}
      actors={[
        {who: 'finn', look: FINN_07, x: 640, y: 900, facing: 1, pose: f < it ? 'wave' : f < m2 ? 'point' : 'shrug', mood: f >= m2 && f < s.at('h706') ? 'sad' : 'happy'},
        {who: 'ruth', look: RUTH_07, x: 1050, y: 900, facing: -1, pose: f < it ? ['down', 'up'] : 'hips', mood: 'happy'},
      ]}
      front={<>
        {f >= s.at('h706') - 6 && <Thermo x={300} y={660} s={0.45 * pop(f - s.at('h706') + 6, 12)} frame={f} talk={s.mouth('thermo')} level={0.55} />}
        {f >= m2 && f < s.at('h706') && <g transform={`translate(${640 + Math.sin(f / 6) * 50} ${380 + Math.cos(f / 5) * 10})`} stroke={INK} strokeWidth={3}><ellipse cx={-14} cy={-10} rx={22} ry={16 * Math.abs(Math.sin(f * 0.9)) + 3} fill="#b9ae9e" /><ellipse cx={14} cy={-10} rx={22} ry={16 * Math.abs(Math.sin(f * 0.9)) + 3} fill="#cfc4b4" /><ellipse rx={8} ry={18} fill="#8d8273" /><path d="M -10 -18 L 4 -46 L 14 -18 Z" fill="#e8344a" /></g>}
        <Sparkles x={1440} y={520} t={f - v} />
      </>}
      overlay={
        <>
          <NeonChip t={f - 8} label="The good news: savers" color={NEON.lime} />
          <NeonTag t={f - v - 6} dur={it - v} text="SAVINGS RATES ↑ 🎉" x="34%" y="20%" color={NEON.lime} size={64} rot={-4} />
          <NeonStat t={f - it - 6} dur={m2 - it} text="+$12.50/yr" sub="on $5,000 · a quarter point more" x="34%" y="18%" size={140} color={NEON.lime} />
          <NeonStat t={f - m2 - 6} dur={s.at('h706') - m2} text="0 × 0.25% = $0" sub="sorry, moth" x="34%" y="18%" size={110} color={NEON.pink} />
          <NeonGrade />
        </>
      }
    />
  );
};

// =============================================================== 10. CHECKLIST – workshop "nice list"
const ITEMS = ['Attack the highest-rate debt (cards!)', 'Call & ask for a lower APR', '0% balance transfer? fee 3–5% – do the maths', 'Gifts on a card = pay in full', 'Fixed mortgage: relax · ARM/HELOC: check', 'Emergency fund → high-yield savings', 'No new variable-rate debt (BNPL too)'];
export const ListScene: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const list = s.cue('list');
  const its = ['i1', 'i2', 'i3', 'i4', 'i5', 'i6', 'i7'].map((c) => s.cue(c));
  const done = f >= s.at('r704');
  let cam = camKeys(f, [
    {f: 0, cam: {x: 760, y: 560, zoom: 1.4}},
    {f: list, cam: {x: 1060, y: 520, zoom: 1.0}, ease: Easing.out(Easing.cubic)},
    {f: s.at('r704') - 10, cam: {x: 1060, y: 520, zoom: 1.0}},
    {f: s.at('r704') + 20, cam: {x: 1300, y: 540, zoom: 1.2}, ease: Easing.out(Easing.cubic)},
  ]);
  cam = drift(cam, f, 0.4);
  return (
    <Stage
      cam={cam}
      vcam={{x: 700, zoom: 1.5}}
      rim="#ffd0c0"
      set={<Workshop frame={f} />}
      actors={[
        {who: 'finn', look: FINN_07, x: 380, y: 900, facing: 1, pose: f < list ? 'point' : 'think'},
        {who: 'ruth', look: RUTH_07, x: 1500, y: 900, facing: -1, opacity: f >= s.at('r704') - 10 ? 1 : 0, pose: 'point', mood: 'smug'},
      ]}
      front={
        <g transform={`translate(640 150) scale(${pop(f - list, 14)})`}>
          <rect x={0} y={0} width={1100} height={720} rx={20} fill="#f7f0dc" stroke={INK} strokeWidth={8} />
          <text x={550} y={70} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={52} fill="#c2283c">BEFORE DEC 9 · NICE LIST ✅</text>
          {ITEMS.map((t, i) => {
            const on = f >= its[i];
            return (
              <g key={t} opacity={on ? 1 : 0.25}>
                <rect x={50} y={110 + i * 84} width={52} height={52} rx={8} fill="#fff" stroke={INK} strokeWidth={4} />
                {on && <path d={`M 60 ${140 + i * 84} L 74 ${154 + i * 84} L 96 ${120 + i * 84}`} fill="none" stroke="#2f8f5b" strokeWidth={8} strokeLinecap="round" />}
                <text x={124} y={150 + i * 84} fontFamily={FONT} fontWeight={700} fontSize={40} fill={INK}>{i + 1}. {t}</text>
              </g>
            );
          })}
          {done && <text x={550} y={720 - 10} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={40} fill="#2f8f5b" opacity={pop(f - s.at('r704'), 12)}>8. Ruth: pay the card IN FULL 👵</text>}
        </g>
      }
      overlay={
        <>
          <NeonChip t={f - 8} label="Your before-Dec-9 checklist" color={NEON.lime} />
          {done && <Confetti t={f - s.at('r704') - 60} />}
          <NeonGrade />
        </>
      }
    />
  );
};

// =============================================================== 11. RECAP – studio screen
export const Recap: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const lines = [['f753', '❄️ Dec 9: +0.25 expected', NEON.cyan], ['f754', '💳 hike $1.39 vs interest $108 /mo', NEON.red], ['f755', '🏠🚗 fixed = same · variable = up · savers = up', NEON.lime], ['f756', '☃️ ignore the snowflake · fix the avalanche', NEON.gold]];
  let cam = camKeys(f, [{f: 0, cam: {x: 960, y: 540, zoom: 1.0}}, {f: s.at('f756'), cam: {x: 1150, y: 500, zoom: 1.25}, ease: Easing.inOut(Easing.cubic)}]);
  cam = drift(cam, f, 0.5);
  return (
    <Stage
      cam={cam}
      vcam={{x: 760, zoom: 1.9}}
      rim="#bfe8ff"
      set={<><NeonGarage frame={f} sign="FINNOMICS" /><OfficeChair x={SEAT.x} frame={f} color="#3ff0ff" /></>}
      actors={[{who: 'finn', look: FINN_07, ...SEAT, sitting: true, facing: 1, pose: f < s.at('f756') ? 'point' : 'shrug', mood: f >= s.at('f756') ? 'smug' : undefined}]}
      front={
        <GarageScreen x={760} y={240} w={900} h={560} s={pop(f - 4, 12)} color={NEON.gold} title="RECAP">
          <g fontFamily={FONT} fontWeight={700} fontSize={40}>
            {lines.map(([id, t, c], i) => <text key={id} x={50} y={150 + i * 110} fill={c} opacity={pop(f - s.at(id) - 8, 10)}>{t}</text>)}
          </g>
        </GarageScreen>
      }
      overlay={<><NeonChip t={f - 8} label="Recap" color={NEON.gold} /><NeonGrade /></>}
    />
  );
};

// =============================================================== 12. OUTRO – snowy street, card paid in full
export const Outro: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const paid = s.cue('paid');
  const sub = s.cue('sub');
  let cam = camKeys(f, [
    {f: 0, cam: {x: 820, y: 560, zoom: 1.5}},
    {f: s.at('s704'), cam: {x: 1260, y: 520, zoom: 1.6}, ease: Easing.out(Easing.cubic)},
    {f: s.at('f757'), cam: {x: 560, y: 540, zoom: 1.5}, ease: Easing.out(Easing.cubic)},
    {f: sub, cam: {x: 900, y: 540, zoom: 1.1}},
  ]);
  cam = drift(cam, f, 0.5);
  return (
    <Stage
      cam={cam}
      vcam={{x: 760, zoom: 1.6}}
      rim="#b8d8ff"
      set={<SnowyStreet frame={f} />}
      actors={[
        {who: 'tyler', look: TYLER, x: 820, y: 900, facing: 1, pose: f < paid ? ['hold', 'up'] : 'up', mood: 'happy', holding: <g><rect x={-60} y={-10} width={120} height={80} rx={8} fill="#fff" stroke={INK} strokeWidth={4} /><text x={0} y={40} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={22} fill="#2f8f5b" stroke="none">PAID $0.00</text></g>},
        {who: 'finn', look: FINN_07, x: 460, y: 900, facing: 1, pose: f < s.at('f757') ? 'hips' : 'wave', mood: 'happy'},
      ]}
      front={<>
        <SwipeCard x={1300} y={600} s={0.7} frame={f} talk={s.mouth('swipe')} mood={f < s.at('s704') ? 'shock' : 'cry'} arms="down" hat="tophat" />
        <Sparkles x={820} y={500} t={f - paid} />
      </>}
      overlay={
        <>
          {snowOverlay(f)}
          <NeonTag t={f - paid - 6} dur={sub - paid} text="PAID IN FULL = $0 INTEREST" x="34%" y="20%" color={NEON.lime} size={60} rot={-4} />
          {f >= sub && (
            <div style={{position: 'absolute', left: 960, top: 300, transform: `translate(-50%,-50%) scale(${pop(f - sub, 14)})`, padding: '30px 80px', borderRadius: 24, background: f > sub + 40 ? '#2a2a33' : '#ff2d2d', border: '8px solid #17110d', fontFamily: FONT, fontWeight: 700, fontSize: 80, color: '#fff', boxShadow: '0 14px 0 #17110d'}}>
              {f > sub + 40 ? 'SUBSCRIBED ✓' : 'SUBSCRIBE'}
            </div>
          )}
          <NeonGrade />
        </>
      }
    />
  );
};
export {Flash};
