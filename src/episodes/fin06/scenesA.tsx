// fin06 scenes 1–7: Mega Mart cold open, neon garage (Black Friday mode), 1960s Philly, stadium scoreboard,
// Ruth's pantry, noir "fake was-price" case, Tick's game show. Neon look + chunk captions.
import React from 'react';
import {Easing, interpolate} from 'remotion';
import {useScene} from '../../engine/SceneContext';
import {Stage} from '../../stage/Stage';
import {camKeys, drift, shake, walk} from '../../stage/camera';
import {DustPuff, Emote, Flash, Sparkles, SoundWord, SpeedLines, SweatDrop} from '../../fx/fx';
import {FONT, INK} from '../../lib/theme';
import {OfficeChair, clamp, pop, ramp} from '../fin02/kit';
import {BarRow, GarageScreen, GlassCard, NEON, NeonChip, NeonGarage, NeonGrade, NeonStat, NeonTag, NeonTitle, RamenBowl, TYLER} from '../fin05/kit';
import {NeonCounter} from '../fin05/scenesB';
import {Detergent, FINN_06, MegaMart, NoirOffice, Pantry, RetroStreet, RUTH_06, ShowStage, Stadium, Tent, Tick} from './kit';

// =============================================================== 1. COLD OPEN – Mega Mart, 4:59 AM
export const ColdOpen: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const doors = s.cue('doors');
  const stampede = s.cue('stampede');
  const back = s.cue('back');
  const title = s.beat('titleCard');
  const run = walk(f, stampede, stampede + 26, 760, 1060);
  const tylerGone = f >= stampede + 26 && f < back;
  const returning = f >= back;
  const hook = s.at('f603');
  let cam = camKeys(f, [
    {f: 0, cam: {x: 760, y: 560, zoom: 1.5}},
    {f: s.at('f601'), cam: {x: 420, y: 560, zoom: 1.6}, ease: Easing.out(Easing.cubic)},
    {f: doors, cam: {x: 1000, y: 520, zoom: 1.0}, ease: Easing.out(Easing.cubic)},
    {f: back, cam: {x: 820, y: 560, zoom: 1.5}, ease: Easing.out(Easing.back(1.4))},
    {f: s.at('f602'), cam: {x: 480, y: 560, zoom: 1.7}, ease: Easing.out(Easing.cubic)},
    {f: hook, cam: {x: 400, y: 540, zoom: 1.85}, ease: Easing.out(Easing.cubic)},
    {f: hook + 140, cam: {x: 560, y: 540, zoom: 1.3}, ease: Easing.inOut(Easing.cubic)},
  ]);
  cam = shake(cam, f, stampede, 30, 16);
  cam = drift(cam, f, 0.5);
  const crowd = f >= stampede && f < stampede + 40;
  return (
    <Stage
      cam={cam}
      vcam={{x: 760, zoom: 1.6}}
      rim="#b8a8ff"
      set={
        <>
          <MegaMart frame={f} doors={ramp(f, doors, doors + 30)} />
          <Tent x={420} y={900} s={0.9} frame={f} open={f >= s.at('t601') + 20 ? 1 : 0} />
        </>
      }
      actors={[
        {who: 'tyler', look: TYLER, x: returning ? 800 : run.x, y: 900, facing: returning ? -1 : 1, walking: run.walking, run: run.walking, walkPhase: run.walkPhase, opacity: tylerGone ? 0 : 1, pose: returning ? ['down', 'up'] : f < doors ? 'hips' : 'point', holding: returning ? <g transform="scale(0.55)"><Detergent x={0} y={60} /></g> : undefined, mood: returning ? 'happy' : f < doors ? 'happy' : 'surprised'},
        {who: 'finn', look: FINN_06, x: 260, y: 900, facing: 1, pose: f < doors ? 'cross' : f < back ? 'facepalm' : f < hook ? 'shrug' : 'point', mood: f < doors ? 'sleepy' : undefined},
      ]}
      front={
        <>
          {crowd &&
            Array.from({length: 9}, (_, i) => {
              const t = (f - stampede) / 40;
              const cx = -200 + i * 120 + t * 1500;
              return <ellipse key={i} cx={cx} cy={840 - (i % 3) * 30} rx={50} ry={110} fill={['#2b2333', '#3a3456', '#46405e'][i % 3]} opacity={1 - Math.max(0, t - 0.7) * 3} />;
            })}
          <DustPuff x={900} y={880} t={f - stampede - 4} dir={1} n={8} />
        </>
      }
      overlay={
        <>
          {crowd && <SpeedLines frame={f} opacity={0.5} />}
          <SoundWord text="STAMPEDE!" t={f - stampede} x={1150} y={300} color={NEON.gold} size={120} />
          <NeonTag t={f - back - 20} dur={hook - back} text="🧴 DETERGENT. FOR 4 DAYS." x="62%" y="20%" color={NEON.violet} size={60} rot={-4} />
          <NeonStat t={f - hook - 10} dur={180} text="$13.1 BILLION" sub="spent online · in one day" x="66%" y="24%" size={130} color={NEON.lime} />
          <NeonStat t={f - hook - 190} dur={200} text="🎮 + 🧴 ?!" sub="consoles… and laundry detergent" x="66%" y="24%" size={130} color={NEON.cyan} />
          <NeonTag t={f - hook - 400} dur={title.start - hook - 390} text="BEFORE CYBER MONDAY →" x="64%" y="24%" color={NEON.pink} size={64} />
          <NeonGrade />
          {f >= title.start && <NeonTitle t={f - title.start} dur={title.end - title.start} kicker="FINNOMICS 🛒" title="Why Americans Spent $13.1 Billion on Black Friday" />}
        </>
      }
    />
  );
};

// =============================================================== 2. STUDIO – neon garage, Black Friday mode
const SEAT = {x: 470, y: 862};
const SalePiggy: React.FC<{f: number}> = ({f}) => (
  <g stroke={INK} strokeWidth={5}>
    <g transform={`translate(380 300) rotate(${Math.sin(f / 10) * 4})`}>
      <ellipse rx={140} ry={104} fill="#ff9ec4" />
      <ellipse cx={140} cy={10} rx={32} ry={38} fill="#ff86b2" />
      <circle cx={136} cy={0} r={6} fill={INK} />
      <circle cx={136} cy={22} r={6} fill={INK} />
      <rect x={-30} y={-108} width={70} height={12} rx={6} fill={INK} />
      {[-84, -28, 36, 88].map((lx) => (
        <rect key={lx} x={lx - 16} y={82} width={32} height={42} rx={10} fill="#ff86b2" />
      ))}
    </g>
    {/* moth holding a sale sign */}
    <g transform={`translate(${380 + Math.sin(f / 7) * 60} ${130 + Math.cos(f / 5) * 14})`} strokeWidth={3}>
      <ellipse cx={-14} cy={-10} rx={22} ry={16 * Math.abs(Math.sin(f * 0.9)) + 3} fill="#b9ae9e" />
      <ellipse cx={14} cy={-10} rx={22} ry={16 * Math.abs(Math.sin(f * 0.9)) + 3} fill="#cfc4b4" />
      <ellipse rx={8} ry={18} fill="#8d8273" />
      <rect x={20} y={-4} width={90} height={44} rx={6} fill="#fff" />
      <text x={65} y={26} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={22} fill="#e5302f" stroke="none">
        50% OFF
      </text>
    </g>
    <text x={380} y={500} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={36} fill={NEON.pink} stroke="none">
      50% off $0.00 = $0.00
    </text>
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
    {f: s.at('f606'), cam: {x: 560, y: 540, zoom: 1.65}, ease: Easing.out(Easing.cubic)},
    {f: s.at('f607'), cam: {x: 960, y: 540, zoom: 1.05}},
  ]);
  cam = drift(cam, f, 0.6);
  const agenda = f >= s.at('f607');
  return (
    <Stage
      cam={cam}
      vcam={{x: 760, zoom: 1.9}}
      rim="#ff9be8"
      set={
        <>
          <NeonGarage frame={f} sign="FINNOMICS" />
          <OfficeChair x={SEAT.x} frame={f} color="#3ff0ff" />
        </>
      }
      actors={[{who: 'finn', look: FINN_06, ...SEAT, sitting: true, facing: 1, pose: f < moth ? 'wave' : f < s.at('f606') ? 'point' : f < s.at('f607') ? 'shrug' : 'think'}]}
      front={
        <GarageScreen x={820} y={250} w={760} h={540} s={pop(f - 6, 12)} color={agenda ? NEON.gold : NEON.pink} title={agenda ? 'TODAY' : 'BLACK FRIDAY MODE'}>
          {!agenda && <SalePiggy f={f} />}
          {agenda && (
            <g fontFamily={FONT} fontWeight={700} fontSize={44} fill="#fff">
              {['① why it’s so huge', '② the sneaky tricks', '③ the deal checklist ✅'].map((t, i) => (
                <text key={t} x={80} y={190 + i * 110} opacity={pop(f - s.at('f607') - 30 - i * 40, 10)}>
                  {t}
                </text>
              ))}
            </g>
          )}
        </GarageScreen>
      }
      overlay={
        <>
          <NeonChip t={f - 10} label="Finnomics · Black Friday 🛒" color={NEON.pink} dur={120} />
          <NeonTag t={f - s.at('f606') - 6} dur={s.at('f607') - s.at('f606')} text="NOT FINANCIAL ADVICE" x="66%" y="24%" color={NEON.orange} size={62} rot={-6} />
          <NeonGrade />
        </>
      }
    />
  );
};

// =============================================================== 3. WHY "BLACK FRIDAY"? – 1960s Philadelphia
export const NameScene: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const traffic = s.cue('traffic');
  const ledger = s.cue('ledger');
  const modern = f >= s.at('f611');
  let cam = camKeys(f, [
    {f: 0, cam: {x: 960, y: 540, zoom: 1.0}},
    {f: traffic, cam: {x: 820, y: 620, zoom: 1.25}, ease: Easing.out(Easing.cubic)},
    {f: s.at('f610'), cam: {x: 960, y: 540, zoom: 1.0}},
    {f: s.at('t615'), cam: {x: 1250, y: 560, zoom: 1.6}, ease: Easing.out(Easing.cubic)},
    {f: s.at('f660'), cam: {x: 650, y: 560, zoom: 1.6}, ease: Easing.out(Easing.back(1.4))},
  ]);
  cam = drift(cam, f, 0.5);
  return (
    <Stage
      cam={cam}
      vcam={{x: 960, zoom: 1.5}}
      rim="#ffe8c0"
      set={<RetroStreet frame={f} />}
      actors={
        modern
          ? [
              {who: 'tyler', look: TYLER, x: 1250, y: 900, facing: -1, pose: 'shrug', mood: 'confused'},
              {who: 'finn', look: FINN_06, x: 650, y: 900, facing: 1, pose: f < s.at('f660') ? 'point' : 'hips'},
            ]
          : [{who: 'finn', look: FINN_06, x: 300, y: 900, facing: 1, pose: f < traffic ? 'think' : 'point', opacity: 1}]
      }
      front={<>{f >= traffic && f < s.at('f611') && <SoundWord text="HONK HONK" t={(f - traffic) % 60} x={1200} y={700} color="#c9a27a" size={70} />}</>}
      overlay={
        <>
          <NeonChip t={f - 8} label="Why is it called Black Friday?" color={NEON.gold} />
          {!modern && <div style={{position: 'absolute', inset: 0, background: 'rgba(120,80,30,0.25)', mixBlendMode: 'multiply'}} />}
          <NeonStat t={f - s.at('f608') - 60} dur={traffic - s.at('f608') - 40} text="PHILADELPHIA · 1960s" x="60%" y="18%" size={90} color={NEON.gold} />
          <GlassCard t={f - s.at('f609') - 40} dur={s.at('f610') - s.at('f609')} x="62%" y="26%" w={700} color={NEON.red} title="police nickname">
            <div>🚓 jammed traffic + extra-long shifts</div>
            <div style={{color: NEON.red}}>= “Black Friday” (not a compliment)</div>
          </GlassCard>
          {f >= ledger && f < s.at('t615') && (
            <GlassCard t={f - ledger} x="62%" y="28%" w={720} color={NEON.lime} title="the stores’ version">
              <BarRow t={f - ledger - 6} label="🔴 in the red" value="losing money" frac={0.4} color={NEON.red} />
              <BarRow t={f - ledger - 40} label="⚫ in the black" value="making money" frac={1} color={NEON.lime} />
            </GlassCard>
          )}
          <NeonTag t={f - s.at('f611') - 10} dur={s.at('t615') - s.at('f611') + 20} text="WATCH YOUR BANK ACCOUNT’S COLOR" x="50%" y="20%" color={NEON.cyan} size={56} />
          <NeonGrade amount={modern ? 1 : 0.4} warm={!modern} />
        </>
      }
    />
  );
};

// =============================================================== 4. $13.1 BILLION – stadium scoreboard
export const Record: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const counter = s.cue('counter');
  const sec = s.cue('second');
  let cam = camKeys(f, [
    {f: 0, cam: {x: 960, y: 440, zoom: 1.1}},
    {f: counter, cam: {x: 960, y: 400, zoom: 1.2}, ease: Easing.out(Easing.cubic)},
    {f: s.at('t604'), cam: {x: 1400, y: 560, zoom: 1.6}, ease: Easing.out(Easing.cubic)},
    {f: s.at('f615'), cam: {x: 960, y: 520, zoom: 1.0}},
    {f: s.at('u601'), cam: {x: 520, y: 560, zoom: 1.6}, ease: Easing.out(Easing.cubic)},
    {f: s.at('f661'), cam: {x: 960, y: 480, zoom: 1.05}, ease: Easing.out(Easing.cubic)},
  ]);
  cam = drift(cam, f, 0.5);
  const perSec = f >= sec ? Math.floor((f - sec) / 30) : 0;
  return (
    <Stage
      cam={cam}
      vcam={{x: 960, zoom: 1.4}}
      rim="#c8f0ff"
      set={
        <>
          <Stadium frame={f} />
          <g>
            <text x={960} y={240} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={60} fill={NEON.cyan}>
              BLACK FRIDAY 2026 · ONLINE
            </text>
            <text x={960} y={420} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={170} fill="#fff" filter="url(#nglow)">
              ${interpolate(f, [counter, counter + 70], [0, 13.1], clamp).toFixed(1)}B
            </text>
            {f >= s.at('f613') && (
              <text x={960} y={520} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={54} fill={NEON.lime}>
                ▲ ~11% vs last year · record
              </text>
            )}
          </g>
        </>
      }
      actors={[
        {who: 'tyler', look: TYLER, x: 1400, y: 900, facing: -1, pose: f < s.at('t604') ? 'up' : 'point', mood: 'surprised'},
        {who: 'finn', look: FINN_06, x: 520, y: 900, facing: 1, pose: f < s.at('u601') ? 'up' : f < s.at('f661') ? 'facepalm' : 'point', mood: f >= s.at('u601') && f < s.at('f661') ? 'worried' : undefined},
      ]}
      front={<>{f >= counter && <Sparkles x={960} y={350} t={(f - counter) % 50} r={420} color="#d8ffb0" />}</>}
      overlay={
        <>
          <NeonChip t={f - 8} label="$13.1 billion in one day" color={NEON.lime} />
          {f >= sec && f < s.at('f615') && <NeonStat t={f - sec} text={`≈ $151,600`} sub={`every second · ${perSec}s → $${(perSec * 151.6).toFixed(1)}k`} x="50%" y="70%" size={100} color={NEON.gold} />}
          {f >= s.at('f615') && f < s.at('f661') && (
            <div style={{position: 'absolute', left: 120, top: 640, display: 'flex', gap: 24, fontSize: 80}}>
              {['🛋️', '🛏️', '🦃📱'].map((e, i) => (
                <div key={e} style={{transform: `scale(${pop(f - s.at('f615') - 40 - i * 40, 10)})`, background: 'rgba(14,10,36,0.86)', border: `4px solid ${NEON.cyan}`, borderRadius: 24, padding: '10px 18px', boxShadow: `0 0 18px ${NEON.cyan}`}}>
                  {e}
                </div>
              ))}
            </div>
          )}
          <GlassCard t={f - s.at('f661') - 6} x="50%" y="74%" w={640} color={NEON.cyan} title="online Black Friday (Adobe)">
            <BarRow t={f - s.at('f661') - 10} label="2025" value="$11.8B" frac={0.9} color={NEON.violet} />
            <BarRow t={f - s.at('f661') - 40} label="2026" value="$13.1B" frac={1} color={NEON.lime} />
          </GlassCard>
          <NeonGrade />
        </>
      }
    />
  );
};

// =============================================================== 5. WHY DETERGENT? – Ruth's pantry
export const DetergentScene: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const pantry = s.cue('pantry');
  const warn = s.cue('warn');
  let cam = camKeys(f, [
    {f: 0, cam: {x: 600, y: 560, zoom: 1.4}},
    {f: pantry, cam: {x: 1100, y: 500, zoom: 1.05}, ease: Easing.out(Easing.cubic)},
    {f: s.at('f618'), cam: {x: 400, y: 560, zoom: 1.6}, ease: Easing.out(Easing.back(1.4))},
    {f: s.at('u603'), cam: {x: 640, y: 560, zoom: 1.6}},
    {f: s.at('f619'), cam: {x: 960, y: 540, zoom: 1.0}},
    {f: warn, cam: {x: 500, y: 560, zoom: 1.5}, ease: Easing.out(Easing.cubic)},
    {f: s.at('u604'), cam: {x: 660, y: 560, zoom: 1.7}, ease: Easing.out(Easing.back(1.5))},
  ]);
  cam = drift(cam, f, 0.5);
  return (
    <Stage
      cam={cam}
      vcam={{x: 700, zoom: 1.6}}
      rim="#fff0d0"
      set={<Pantry frame={f} open={ramp(f, pantry, pantry + 24)} />}
      actors={[
        {who: 'ruth', look: RUTH_06, x: 660, y: 900, facing: -1, pose: f < pantry ? 'wave' : f < s.at('f619') ? 'point' : f < s.at('u604') ? 'hips' : 'cross', mood: f >= s.at('u603') ? 'smug' : undefined},
        {who: 'finn', look: FINN_06, x: 380, y: 900, facing: 1, pose: f < pantry ? 'think' : f < s.at('f619') ? 'up' : f < warn ? 'point' : 'shrug', mood: f >= s.at('f618') && f < s.at('u603') ? 'surprised' : undefined},
      ]}
      front={<SoundWord text="CREAK" t={f - pantry} x={1260} y={260} color="#c98f5e" size={80} />}
      overlay={
        <>
          <NeonChip t={f - 8} label="Why people stock up on detergent" color={NEON.violet} />
          <NeonStat t={f - s.at('u603') - 10} dur={s.at('f619') - s.at('u603')} text="42 ROLLS 🧻" sub="all bought on sale" x="70%" y="18%" size={100} color={NEON.gold} />
          <GlassCard t={f - s.at('f619') - 20} dur={warn - s.at('f619')} x="68%" y="24%" w={720} color={NEON.lime} title="Adobe: holiday weekend">
            <div>🧽 household cleaning products: sales jumped</div>
            <div style={{color: NEON.lime}}>stuff people need anyway… just cheaper</div>
          </GlassCard>
          <GlassCard t={f - warn - 6} dur={s.at('u604') + 50 - warn} x="68%" y="26%" w={680} color={NEON.orange} title="stock up only if…">
            <div>✅ you’d buy it anyway</div>
            <div>✅ the price is truly lower</div>
            <div>✅ you’ll use it before it expires</div>
            <div>✅ you have room for it</div>
          </GlassCard>
          <NeonGrade warm amount={0.5} />
        </>
      }
    />
  );
};

// =============================================================== 6. TRICK #1 – the fake "was" price (noir)
export const FakePrice: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const tag = s.cue('tag');
  const hist = s.cue('history');
  let cam = camKeys(f, [
    {f: 0, cam: {x: 500, y: 560, zoom: 1.5}},
    {f: tag, cam: {x: 1300, y: 520, zoom: 1.2}, ease: Easing.out(Easing.cubic)},
    {f: s.at('t605'), cam: {x: 1050, y: 560, zoom: 1.6}, ease: Easing.out(Easing.cubic)},
    {f: s.at('f623'), cam: {x: 520, y: 540, zoom: 1.6}, ease: Easing.out(Easing.cubic)},
    {f: hist, cam: {x: 960, y: 540, zoom: 1.0}, ease: Easing.out(Easing.cubic)},
    {f: s.at('f626'), cam: {x: 560, y: 540, zoom: 1.4}},
  ]);
  cam = drift(cam, f, 0.5);
  const cross = ramp(f, s.at('f623') + 60, s.at('f623') + 80);
  return (
    <Stage
      cam={cam}
      vcam={{x: 800, zoom: 1.6}}
      rim="#ffb0c0"
      set={
        <>
          <NoirOffice frame={f} />
          {/* the TV on a stand with the suspicious sticker */}
          <g transform="translate(1300 880)" stroke={INK} strokeWidth={6}>
            <rect x={-20} y={-200} width={40} height={200} fill="#3a3456" />
            <rect x={-260} y={-520} width={520} height={320} rx={16} fill="#120c2c" />
            <rect x={-240} y={-500} width={480} height={280} rx={10} fill="#2a4a8a" />
            <g transform={`translate(180 -480) rotate(12) scale(${pop(f - tag, 12)})`}>
              <rect x={-140} y={-70} width={280} height={170} rx={14} fill="#ffd84a" />
              <text y={-10} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={34} fill={INK} stroke="none">
                WAS $1,250
              </text>
              <line x1={-110} y1={-22} x2={110} y2={-22} stroke="#e5302f" strokeWidth={8 * cross} />
              <text y={50} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={56} fill="#e5302f" stroke="none">
                $499!
              </text>
            </g>
          </g>
        </>
      }
      actors={[
        {who: 'tyler', look: TYLER, x: 1000, y: 900, facing: 1, pose: f < s.at('t605') ? 'down' : 'up', mood: f >= s.at('t605') ? 'happy' : undefined, opacity: f >= s.at('t605') - 6 ? 1 : 0},
        {who: 'finn', look: FINN_06, x: 480, y: 900, facing: 1, pose: f < s.at('f623') ? 'think' : f < hist ? 'point' : f < s.at('f626') ? 'hips' : 'up'},
      ]}
      overlay={
        <>
          <NeonChip t={f - 8} label="Trick #1: the fake “was” price" color={NEON.red} />
          <NeonTag t={f - tag - 20} dur={s.at('t605') - tag} text="THE CASE OF THE SUSPICIOUS STICKER" x="50%" y="16%" color={NEON.red} size={52} />
          <NeonStat t={f - s.at('t605')} dur={s.at('f623') - s.at('t605')} text="−60%?!" x="38%" y="20%" size={140} color={NEON.gold} rot={-6} />
          {f >= hist && f < s.at('f626') && (
            <GlassCard t={f - hist} x="66%" y="30%" w={760} color={NEON.cyan} title="price history (last 6 months)">
              <svg width={700} height={220} viewBox="0 0 700 220">
                {[549, 559, 539, 549, 529, 549, 499].map((p, i, arr) => {
                  if (!i) return null;
                  const x1 = 20 + (i - 1) * 110;
                  const x2 = 20 + i * 110;
                  const y = (v: number) => 200 - (v - 450) * 1.4;
                  const shown = ramp(f, hist + i * 8, hist + i * 8 + 10);
                  return <line key={i} x1={x1} y1={y(arr[i - 1])} x2={x1 + (x2 - x1) * shown} y2={y(arr[i - 1]) + (y(p) - y(arr[i - 1])) * shown} stroke={NEON.cyan} strokeWidth={8} strokeLinecap="round" />;
                })}
                <line x1={0} y1={-400} x2={700} y2={-400} />
                <text x={10} y={30} fill="#fff" fontFamily={FONT} fontWeight={700} fontSize={26}>
                  usually ~$549 · never $1,250
                </text>
              </svg>
              {f >= s.at('f624') && <div style={{fontSize: 46, fontWeight: 700, color: NEON.gold, textAlign: 'center'}}>real discount ≈ 9%</div>}
            </GlassCard>
          )}
          <GlassCard t={f - s.at('f625') - 6} dur={s.at('f626') - s.at('f625') + 10} x="66%" y="28%" w={720} color={NEON.pink} title="the anchor trick ⚓">
            <div>a huge “was” price makes the new one feel tiny</div>
            <div style={{fontSize: 32, color: NEON.pink}}>(a former price should be one the store really charged)</div>
          </GlassCard>
          <GlassCard t={f - s.at('f626') - 6} x="66%" y="30%" w={680} color={NEON.lime} title="30-second check">
            <div>📈 look up the price history</div>
            <div>🏪 compare a few stores</div>
          </GlassCard>
          <NeonGrade amount={0.7} />
        </>
      }
    />
  );
};

// =============================================================== 7. TRICK #2 – fake urgency (Tick's game show)
export const TickScene: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const clock = s.cue('clock');
  const pause = s.cue('pause');
  const left = Math.max(0, 540 - Math.floor(f / 30) * 7);
  const time = f >= s.at('k603') ? '--:--' : `0${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
  const mood = f >= s.at('k603') ? 'sad' : f >= s.at('k602') ? 'panic' : 'hype';
  const shrink = f >= s.at('k603') ? interpolate(f, [s.at('k603'), s.at('k603') + 40], [1, 0.7], clamp) : 1;
  let cam = camKeys(f, [
    {f: 0, cam: {x: 1250, y: 520, zoom: 1.5}},
    {f: clock, cam: {x: 960, y: 520, zoom: 1.0}, ease: Easing.out(Easing.cubic)},
    {f: s.at('t606'), cam: {x: 1500, y: 560, zoom: 1.6}, ease: Easing.out(Easing.cubic)},
    {f: s.at('f628'), cam: {x: 520, y: 540, zoom: 1.5}, ease: Easing.out(Easing.cubic)},
    {f: pause, cam: {x: 960, y: 540, zoom: 1.0}},
    {f: s.at('k602'), cam: {x: 1150, y: 500, zoom: 1.6}, ease: Easing.out(Easing.back(1.4))},
    {f: s.at('f630'), cam: {x: 520, y: 540, zoom: 1.6}},
    {f: s.at('k603'), cam: {x: 1100, y: 540, zoom: 1.7}, ease: Easing.out(Easing.cubic)},
  ]);
  cam = shake(cam, f, s.at('k601'), 40, 6);
  cam = drift(cam, f, 0.5);
  const frozen = f >= pause && f < s.at('k602');
  return (
    <Stage
      cam={cam}
      vcam={{x: 1100, zoom: 1.5}}
      rim="#ffb0f0"
      set={<ShowStage frame={frozen ? pause : f} alarm={f < pause || f >= s.at('k602') ? 1 : 0} />}
      actors={[
        {who: 'tyler', look: TYLER, x: 1700, y: 900, facing: -1, pose: f < s.at('t606') ? 'up' : f < pause ? 'reach' : 'shrug', mood: f < pause ? 'scared' : 'confused'},
        {who: 'finn', look: FINN_06, x: 480, y: 900, facing: 1, pose: f < s.at('f628') ? 'point' : f < pause ? 'think' : f < s.at('f630') ? 'up' : 'hips'},
      ]}
      front={
        <>
          <Tick x={1100} y={560 + (1 - shrink) * 160} s={0.95 * shrink} frame={frozen ? pause : f} talk={s.mouth('tick')} panic={mood === 'panic' ? 1 : 0.4} time={time} mood={mood} />
          <SweatDrop x={1760} y={430} t={(f - s.at('t606')) % 40} />
        </>
      }
      overlay={
        <>
          <NeonChip t={f - 8} label="Trick #2: fake urgency" color={NEON.red} />
          {f >= clock && f < s.at('f628') && (
            <div style={{position: 'absolute', left: 120, top: 150, display: 'flex', flexDirection: 'column', gap: 14}}>
              {['⏰ ENDS IN 09:00', '🔥 ONLY 2 LEFT', '👀 17 PEOPLE VIEWING', '🛒 SOMEONE JUST BOUGHT THIS'].map((t, i) => (
                <div key={t} style={{transform: `translateX(${(1 - pop(f - clock - i * 14, 10)) * -400}px) rotate(${(i % 2 ? 1 : -1) * 2}deg)`, background: '#ff4a5e', color: '#fff', border: `4px solid ${INK}`, borderRadius: 12, padding: '6px 18px', fontFamily: FONT, fontWeight: 700, fontSize: 34, boxShadow: `0 0 18px #ff4a5e`, width: 'fit-content'}}>
                  {t}
                </div>
              ))}
            </div>
          )}
          {frozen && <div style={{position: 'absolute', inset: 0, background: 'rgba(30,60,120,0.3)', mixBlendMode: 'multiply'}} />}
          <NeonTag t={f - pause} dur={s.at('k602') - pause} text="⏸ PUT IT IN THE CART · WALK AWAY" x="50%" y="18%" color={NEON.cyan} size={56} />
          <NeonStat t={f - s.at('f630') - 20} dur={s.at('k603') - s.at('f630') + 10} text="CYBER MONDAY · DECEMBER…" sub="the deals come back" x="58%" y="20%" size={70} color={NEON.lime} />
          <NeonGrade />
        </>
      }
    />
  );
};
