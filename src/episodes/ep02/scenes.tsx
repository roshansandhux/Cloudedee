// EP02 – "The Night Shift": scene views
import React from 'react';
import {Easing, interpolate} from 'remotion';
import {useScene} from '../../engine/SceneContext';
import {Stage, type ActorSpec} from '../../stage/Stage';
import {camKeys, drift, hop, shake, walk} from '../../stage/camera';
import {direct} from '../../stage/director';
import {Light, Darkness} from '../../fx/lighting';
import {DustPuff, Emote, Flash, IrisWipe, MotionLines, SoundWord, Sparkles, SweatDrop, TitleCard, Vignette} from '../../fx/fx';
import {CheesePuffs} from '../ep01/kit';
import {bennyEndL, crumbL} from '../ep01/looks';
import {lookOf} from '../../cast';
import {BoxCarry, Fireflies, Flashlight, FoodTruck, HideBox, LakesidePark, PicnicTable, Pizza, Raccoon, ShoreWater, Slice, StreetLamp, StringLights, Tree, Bush} from './kit';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const TRUCK_X = 1150;
const benny = bennyEndL();

const ParkTruck: React.FC<{frame: number; time?: 'night' | 'dawn'; seed: string}> = ({frame, time = 'night', seed}) => (
  <>
    <LakesidePark frame={frame} time={time} seed={seed} />
    <Tree x={-120} y={880} frame={frame} leaf={time === 'night' ? '#2f6a4a' : '#5fa86a'} />
    <Tree x={2150} y={880} frame={frame} leaf={time === 'night' ? '#2f6a4a' : '#5fa86a'} s={1.1} />
    <StreetLamp x={300} y={880} on={time === 'night'} />
    <StringLights x0={300} x1={TRUCK_X - 470} y={420} frame={frame} on={time === 'night' ? 1 : 0.4} />
    <FoodTruck x={TRUCK_X} y={880} frame={frame} lights={1} />
  </>
);

// ═════════════ 1. COLD OPEN – the food truck ═════════════
export const S1: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const leave = s.beat('crumbLeaves');
  const title = s.beat('titleCard');
  const cw = walk(f, leave.start, leave.end + 20, 470, -300);
  const pos = {crumb: {x: cw.x, y: 900}, dex: {x: 820, y: 900}, benny: {x: 1130, y: 905, look: benny}, milo: {x: 1440, y: 900}};
  let cam = direct(s, {
    wide: {x: 960, y: 520, zoom: 1},
    pos,
    pattern: ['medium', 'close', 'punch', 'medium'],
    shots: {c01: 'push', b01: 'punch', c02: 'close'},
    holdWideUntil: s.at('c01'),
  });
  if (f < s.at('c01')) cam = camKeys(f, [{f: 0, cam: {x: 1100, y: 300, zoom: 0.9}}, {f: s.at('c01'), cam: {x: 960, y: 520, zoom: 1}}]);
  if (f >= leave.start) cam = drift({x: 960, y: 540, zoom: 1}, f);
  const actors: ActorSpec[] = [
    {who: 'crumb', ...pos.crumb, look: crumbL(), facing: f >= leave.start ? -1 : 1, walking: cw.walking, walkPhase: cw.walkPhase, pose: s.activeLine('crumb')?.id === 'c01' ? ['down', 'point'] : 'down', mood: 'neutral'},
    {who: 'dex', ...pos.dex, facing: -1, pose: s.after('d01') && !s.after('b01') ? 'hips' : 'down', mood: 'smug'},
    {who: 'benny', ...pos.benny, look: benny, facing: -1, holding: <CheesePuffs s={0.5} />, pose: ['down', 'hold'], mood: 'happy'},
    {who: 'milo', ...pos.milo, facing: -1, pose: 'down', mood: 'worried'},
  ];
  return (
    <Stage
      cam={cam}
      rim="#ffb36b"
      set={<ParkTruck frame={f} seed="s1" />}
      actors={actors}
      front={
        <>
          <Fireflies frame={f} seed="s1" />
          <Darkness id="d1" lights={[{x: TRUCK_X - 90, y: 560, r: 900, color: '#ffd98a'}, {x: 300, y: 420, r: 450}]} opacity={0.45} />
        </>
      }
      overlay={
        <>
          <Light kind="night" strength={0.7} />
          {f >= title.start && <TitleCard t={f - title.start} dur={title.end - title.start} kicker="Episode 2" title="THE NIGHT SHIFT" bg="#1c2350" />}
        </>
      }
    />
  );
};

// ═════════════ 2. THE VANISHING PIZZA – at the counter ═════════════
export const S2: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const gone = s.cue('gone');
  const turned = s.after('turn') && f < gone + 25;
  const pos = {dex: {x: 760, y: 900}, benny: {x: 1520, y: 905, look: benny}, milo: {x: 470, y: 900}};
  let cam = direct(s, {
    wide: {x: 1000, y: 540, zoom: 1.05},
    pos,
    pattern: ['close', 'medium', 'push', 'close', 'medium', 'close', 'push', 'punch', 'medium'],
    shots: {d02: {x: 950, y: 520, zoom: 1.45}, m01: 'punch', b03: 'close', m02: 'push', b04: 'punch', d05: 'low'},
  });
  // the pizza close-up while Dex has his back turned
  if (f >= s.at('turn') && f < gone + 30) cam = {x: 1130, y: 640, zoom: 1.9};
  const earT = f - s.cue('ear');
  if (earT >= 0 && earT < 12) cam = shake(cam, f, s.cue('ear'), 12, 8);
  const actors: ActorSpec[] = [
    {who: 'milo', ...pos.milo, facing: 1, pose: s.activeLine('milo')?.id === 'm01' ? ['down', 'up'] : 'down', mood: 'worried'},
    {who: 'dex', ...pos.dex, facing: turned ? -1 : 1, pose: s.activeLine('dex')?.id === 'd02' ? ['down', 'point'] : s.activeLine('dex')?.id === 'd05' ? ['down', 'fist'] : 'down', mood: s.after('d03') ? 'confused' : 'happy'},
    {
      who: 'benny',
      ...pos.benny,
      look: benny,
      facing: -1,
      holding: s.after('b02') && !s.after('m02') ? <Slice s={0.9} /> : undefined,
      pose: s.after('b02') && !s.after('m02') ? ['down', 'hold'] : s.after('ear') ? ['down', 'think'] : 'down',
      mood: s.after('ear') ? 'surprised' : 'happy',
      mouth: s.after('b02') && !s.after('m01') ? 0.3 + 0.3 * Math.sin(f / 3) : undefined,
      look2: s.after('ear') && !s.after('d05') ? {x: -0.6, y: -0.4} : undefined,
    },
  ];
  const pizzaThere = f < gone;
  return (
    <Stage
      cam={cam}
      rim="#ffb36b"
      set={<ParkTruck frame={f} seed="s2" />}
      actors={actors}
      front={
        <>
          {pizzaThere && <Pizza x={1150} y={668} s={0.9} steam={1} frame={f} />}
          {f >= gone - 3 && f < gone + 10 && (
            <g opacity={interpolate(f, [gone - 3, gone + 10], [1, 0], clamp)}>
              <path d={`M ${1150 + (f - gone) * 90} 630 l 260 -10 l -40 30 l 40 30 Z`} fill="#8d8a96" stroke="#2b2333" strokeWidth={4} />
              <MotionLines x={1150 + (f - gone) * 90} y={640} frame={f} dir={-1} />
            </g>
          )}
          {f >= gone && f < gone + 40 && <DustPuff x={1150} y={660} t={f - gone} dir={1} />}
          {f >= s.at('d03') - 15 && f < s.at('d03') + 30 && <Emote x={760} y={380} t={f - s.at('d03') + 15} kind="?" />}
          {earT >= 0 && earT < 90 && <Sparkles x={1560} y={470} t={earT} r={60} color="#9fff8a" />}
          {f >= s.at('d05') && <Emote x={760} y={360} t={f - s.at('d05')} kind="idea" />}
          <Darkness id="d2" lights={[{x: TRUCK_X - 90, y: 560, r: 1000, color: '#ffd98a'}]} opacity={0.4} />
        </>
      }
      overlay={<Light kind="night" strength={0.6} />}
    />
  );
};

// ═════════════ 3. STAKEOUT – picnic table in the dark ═════════════
export const S3: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const eyes = s.beat('eyes');
  const light = s.cue('light');
  const lit = f >= light;
  const glow = interpolate(f, [eyes.start, eyes.start + 20], [0, 1], clamp);
  const pos = {dex: {x: 1480, y: 960, scale: 0.9}, benny: {x: 1700, y: 965, look: benny, scale: 0.9}, milo: {x: 420, y: 660}};
  let cam = direct(s, {
    wide: {x: 1000, y: 560, zoom: 1},
    pos,
    pattern: ['close', 'medium', 'push', 'close', 'medium', 'close', 'punch'],
    shots: {m03: {x: 440, y: 650, zoom: 1.7}, d06: 'close', b05: 'punch', m04: {x: 700, y: 620, zoom: 1.5}, b06: 'close', d07: 'punch', b07: 'push'},
    holdWideUntil: s.at('m03'),
  });
  if (f >= eyes.start && f < s.at('b05')) cam = camKeys(f, [{f: eyes.start, cam: {x: 1000, y: 560, zoom: 1}}, {f: eyes.end, cam: {x: 1010, y: 560, zoom: 1.9}}]);
  if (lit && f < s.at('m04')) cam = shake({x: 1010, y: 560, zoom: 1.6}, f, light, 10, 10);
  // raccoon: eyes behind the table -> climbs onto it -> frozen in the light
  const rx = interpolate(f, [eyes.start, eyes.end], [760, 990], clamp);
  const onTable = f >= eyes.end - 8;
  const chew = s.after('chitter') ? Math.max(0, Math.sin(f / 3)) : 0;
  const actors: ActorSpec[] = [
    {who: 'dex', ...pos.dex, facing: -1, holding: <Flashlight on={lit} />, pose: lit ? ['down', 'reach'] : ['down', 'hold'], mood: lit ? 'surprised' : 'determined', look2: {x: -0.8, y: 0.1}},
    {who: 'benny', ...pos.benny, look: benny, facing: -1, pose: 'down', mood: f >= eyes.start && !lit ? 'scared' : 'worried', look2: {x: -0.8, y: 0}},
  ];
  return (
    <Stage
      cam={cam}
      rim="#9fb4ff"
      set={
        <>
          <LakesidePark frame={f} seed="s3" />
          <Tree x={200} y={880} frame={f} leaf="#2f6a4a" s={1.15} />
          <Tree x={1900} y={870} frame={f} leaf="#2f6a4a" />
          <StreetLamp x={-150} y={880} on={false} />
        </>
      }
      speakers={{milo: {x: 420, y: 640}}}
      actors={actors}
      front={
        <>
          <Bush x={1520} y={990} s={1.6} leaf="#2f6a3e" />
          <Bush x={1740} y={1000} s={1.5} leaf="#2c623a" />
          <HideBox x={420} y={900} frame={f} shiver={f >= eyes.start ? 1 : 0.3} peek={1} />
          {!onTable && f >= eyes.start && <Raccoon x={rx} y={700} frame={f} eyesOnly glow={glow} />}
          {!onTable && <Pizza x={1000} y={682} s={0.9} />}
          {onTable && (
            <>
              <Pizza x={1000} y={682} s={0.9} missing={1} />
              <Raccoon x={940} y={682} frame={f} pose="stand" holding="slice" facing={1} chew={chew} blink={lit && f < light + 6} />
            </>
          )}
          <Darkness
            id="d3"
            lights={[{x: 1000, y: 600, r: lit ? 650 : onTable ? 160 : 0, color: '#fff6c2'}, {x: 1600, y: 300, r: 300, color: '#e8e6c0'}, {x: 1600, y: 620, r: lit ? 520 : 380, color: '#c8d4ff'}, {x: 420, y: 700, r: 300, color: '#c8d4ff'}]}
            opacity={0.72}
          />
          {lit && <path d="M 1430 690 L 860 520 L 900 760 Z" fill="#fff6c2" opacity={0.18} />}
          <Fireflies frame={f} seed="s3" n={8} x0={200} x1={1800} />
        </>
      }
      overlay={
        <>
          <Light kind="night" />
          {lit && f < light + 8 && <Flash t={f - light} dur={8} />}
          {lit && <SoundWord text="CLICK!" t={f - light} x={1360} y={250} size={90} />}
          <Vignette amount={0.45} />
        </>
      }
    >
      <PicnicTable x={1000} y={900} />
    </Stage>
  );
};

// ═════════════ 4. CHASE – along the lake shore ═════════════
export const S4: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const run = s.beat('run');
  const roll = s.beat('roll');
  const splash = s.cue('splash');
  const trade = s.beat('trade');
  const hot = s.beat('hot');
  const SHORE = 1450;
  // raccoon: runs right with the box, stops at the water (cornered)
  const rw = walk(f, 0, run.end, -150, 1320, Easing.out(Easing.quad));
  const raccoonHas: 'box' | 'puffs' = f >= trade.start + 30 ? 'puffs' : 'box';
  // Dex runs, dodge-rolls past the raccoon into the lake
  const dw = walk(f, 10, run.end, -400, 1000, Easing.in(Easing.quad));
  const rk = s.progress('roll', null);
  const inLake = f >= splash;
  const dexX = inLake ? 1700 : f >= roll.start ? interpolate(rk, [0, 1], [1000, 1700]) : dw.x;
  const dexY = inLake ? 1120 : f >= roll.start ? 900 - Math.sin(rk * Math.PI) * 120 : 900;
  const bw = walk(f, 40, run.end + 30, -700, 820);
  const mw = walk(f, 60, run.end + 50, -900, 520);
  const pos = {dex: {x: dexX, y: dexY}, benny: {x: bw.x, y: 905, look: benny}, milo: {x: mw.x, y: 900}};
  let cam = direct(s, {
    wide: {x: 1150, y: 540, zoom: 1},
    pos,
    pattern: ['medium', 'close', 'push', 'medium'],
    shots: {d08: {x: 900, y: 520, zoom: 1.3}, m05: 'close', d09: {x: 1650, y: 700, zoom: 1.7}, b08: 'push', b09: 'medium'},
  });
  if (f < run.end) cam = camKeys(f, [{f: 0, cam: {x: 300, y: 560, zoom: 1.15}}, {f: run.end, cam: {x: 900, y: 540, zoom: 1.05}}]);
  if (f >= roll.start && f < splash + 25) cam = shake({x: 1350, y: 560, zoom: 1.05}, f, splash, 16, 16);
  if (f >= trade.start && f < s.at('b09')) cam = {x: 1100, y: 640, zoom: 1.45};
  const hotK = interpolate(f, [hot.start - 10, hot.start, hot.end + 20, hot.end + 50], [0, 1, 1, 0], clamp);
  const hopY = f >= hot.start ? -hop(f, hot.start, 20, 90).dy : 0;
  const actors: ActorSpec[] = [
    {who: 'milo', ...pos.milo, facing: 1, walking: mw.walking, run: true, walkPhase: mw.walkPhase, pose: 'down', mood: 'worried'},
    {who: 'benny', ...pos.benny, look: benny, facing: 1, walking: bw.walking, run: true, walkPhase: bw.walkPhase,
      holding: f < trade.start + 30 ? <CheesePuffs s={0.5} /> : <BoxCarry s={0.8} />,
      pose: f >= trade.start - 30 ? ['down', 'reach'] : ['down', 'hold'], mood: 'happy'},
    {who: 'dex', x: dexX, y: dexY, facing: inLake ? -1 : 1, walking: !inLake && f < roll.start && dw.walking, run: true, walkPhase: dw.walkPhase,
      lean: f >= roll.start && !inLake ? rk * 360 : 0, squash: f >= roll.start && !inLake ? 0.8 : 1,
      pose: inLake ? ['down', 'down'] : f >= roll.start ? 'up' : 'reach', mood: inLake ? 'sad' : 'determined'},
  ];
  return (
    <Stage
      cam={cam}
      rim="#9fb4ff"
      set={
        <>
          <LakesidePark frame={f} seed="s4" />
          <Tree x={-300} y={880} frame={f} leaf="#2f6a4a" />
          <StreetLamp x={250} y={880} on />
          <StreetLamp x={1150} y={880} on />
          <Tree x={2400} y={880} frame={f} leaf="#2f6a4a" />
        </>
      }
      actors={actors}
      front={
        <>
          <Raccoon
            x={rw.x}
            y={900 - hopY}
            frame={f}
            facing={f >= run.end ? -1 : 1}
            pose={f >= trade.start - 20 ? 'stand' : 'walk'}
            moving={rw.walking}
            speed={1.8}
            holding={raccoonHas}
            hot={hotK}
            chew={f >= trade.start + 40 && f < hot.start ? Math.max(0, Math.sin(f / 3)) : 0}
          />
          {rw.walking && <MotionLines x={rw.x - 100} y={830} frame={f} dir={1} len={120} />}
          <ShoreWater x={SHORE} frame={f} />
          {f >= splash && f < splash + 40 && (
            <g>
              {Array.from({length: 10}).map((_, i) => {
                const t = f - splash;
                const a = (i / 10) * Math.PI;
                return <circle key={i} cx={1700 + Math.cos(a) * (40 + t * 7)} cy={880 - Math.sin(a) * (t * 12) + t * t * 0.5} r={16 - t * 0.3} fill="#cfe0ff" stroke="#2b2333" strokeWidth={3} />;
              })}
            </g>
          )}
          {f >= roll.start && f < splash && <DustPuff x={1000} y={900} t={f - roll.start} dir={-1} />}
          {inLake && f > splash + 30 && <SweatDrop x={1660} y={520} t={(f - splash) % 40} />}
          {f >= hot.start && f < hot.end + 30 && <Sparkles x={rw.x - 60} y={650} t={f - hot.start} color="#ff9a2a" />}
          <Darkness id="d4" lights={[{x: 250, y: 420, r: 600, color: '#ffe9a0'}, {x: 1150, y: 420, r: 700, color: '#ffe9a0'}]} opacity={0.5} />
        </>
      }
      overlay={
        <>
          <Light kind="night" strength={0.8} />
          {f >= splash && <SoundWord text="SPLOOSH!" t={f - splash} x={1350} y={260} color="#7fd8ff" />}
          {f >= hot.start && <SoundWord text="SPICY!" t={f - hot.start} x={720} y={240} color="#ff7a2a" rot={6} size={100} />}
        </>
      }
    />
  );
};

// ═════════════ 5. SUNRISE – Dr. Crumb returns ═════════════
export const S5: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const arrive = s.beat('arrive');
  const cw = walk(f, 0, arrive.end, -300, 420);
  const salute = s.cue('salute');
  const pos = {crumb: {x: cw.x, y: 900}, dex: {x: 760, y: 900}, benny: {x: 1500, y: 905, look: benny}, milo: {x: 1760, y: 900}};
  let cam = direct(s, {
    wide: {x: 1000, y: 540, zoom: 1},
    pos,
    pattern: ['medium', 'push', 'close', 'medium'],
    shots: {c03: 'medium', b10: 'push', c04: 'close', d10: 'punch'},
  });
  if (f >= salute && f < s.at('c04')) cam = {x: 1230, y: 700, zoom: 1.8};
  const iris = s.progress('out');
  const actors: ActorSpec[] = [
    {who: 'crumb', ...pos.crumb, look: crumbL(), facing: 1, walking: cw.walking, walkPhase: cw.walkPhase, pose: s.after('c04') ? 'hips' : 'down', mood: s.after('c04') ? 'happy' : 'confused'},
    {who: 'dex', x: pos.dex.x + Math.sin(f * 1.7) * 2, y: 900, facing: -1, pose: 'cross', mood: 'sad', squash: 0.98},
    {who: 'benny', ...pos.benny, look: benny, facing: -1, pose: s.activeLine('benny') ? ['down', 'point'] : ['down', 'down'], mood: 'happy'},
    {who: 'milo', ...pos.milo, facing: -1, pose: 'down', mood: 'happy'},
  ];
  return (
    <Stage
      cam={cam}
      rim="#ffb38a"
      set={<ParkTruck frame={f} time="dawn" seed="s5" />}
      actors={actors}
      front={
        <>
          <Raccoon x={1240} y={900} frame={f} pose={f >= salute && f < salute + 60 ? 'salute' : 'stand'} hat facing={-1} />
          {[0, 1, 2].map((i) => (
            <SweatDrop key={i} x={720 + i * 40} y={460 + i * 20} t={(f + i * 13) % 40} />
          ))}
          <path d={`M 700 902 q 60 ${8 + Math.sin(f / 10) * 2} 120 0`} fill="#7fb5e6" opacity={0.7} />
          {f >= salute && f < salute + 40 && <Sparkles x={1250} y={620} t={f - salute} />}
        </>
      }
      overlay={
        <>
          <Light kind="sunrise" strength={1.1} />
          {iris > 0 && <IrisWipe t={iris} x="65%" y="62%" />}
        </>
      }
    />
  );
};

export {DustPuff};
