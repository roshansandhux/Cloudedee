// sci01 scenes – "Why Can a Huge Ship Float?"
import React from 'react';
import {AbsoluteFill, Easing, interpolate} from 'remotion';
import {useScene, type SceneApi} from '../../engine/SceneContext';
import {Stage, type ActorSpec} from '../../stage/Stage';
import {camKeys, drift, hop, shake, walk, type Cam} from '../../stage/camera';
import {direct} from '../../stage/director';
import {Light} from '../../fx/lighting';
import {Emote, Flash, IrisWipe, Sparkles, TitleCard, Vignette} from '../../fx/fx';
import {FONT, INK, PAPER} from '../../lib/theme';
import {Robot, ROBOT_HEAD_TOP, type RobotFace, type RobotProps} from './Robot';
import {
  Astronaut,
  BOARD,
  BOAT_H,
  Blueprint,
  Bubbles,
  Bus,
  BusStop,
  Clay,
  Dino,
  Duck,
  Elephant,
  ForceArrow,
  Hand,
  HarbourSet,
  HarbourStreet,
  Marble,
  Splash,
  Tag,
  Tank,
  TANK,
  Workbench,
  sinkY,
  surfaceY,
  CLAY,
} from './kit';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = Easing.inOut(Easing.cubic);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const range = (f: number, a: number, b: number, e: (t: number) => number = ease) => e(interpolate(f, [a, Math.max(a + 1, b)], [0, 1], clamp));

// ── shared layout ──
const RIV = {x: 400, y: 900};
const TESS = {x: 1640, y: 900};
const RIV_SHOULDER = (r = RIV, s = 1) => ({x: r.x + 82 * s, y: r.y - 205 * s});
const T = (lx: number, ly: number) => ({x: TANK.x + lx, y: TANK.y + ly}); // tank-local → world
const WIDE_PIER: Cam = {x: 1000, y: 560, zoom: 1.0};
const TANK_CLOSE: Cam = {x: 880, y: 520, zoom: 2.45};
const BOARD_CLOSE: Cam = {x: BOARD.x, y: 585, zoom: 3.0};
const pos = {rivet: {x: RIV.x, y: RIV.y}, tess: {x: TESS.x, y: TESS.y}};

/** Where to put the robot's hand so its claw tip touches a point (world). */
function clawFor(target: {x: number; y: number}, r = RIV, gap = 30) {
  const sh = RIV_SHOULDER(r);
  const dx = target.x - sh.x;
  const dy = target.y - sh.y;
  const len = Math.max(1, Math.hypot(dx, dy));
  return {x: target.x - (dx / len) * gap, y: target.y - (dy / len) * gap};
}

const rivetFace = (s: SceneApi, base: RobotFace): RobotFace => (s.moodOf('rivet') as RobotFace) ?? base;

const tessLook = {x: -0.7, y: 0};

/** A robot drawn into the stage (not a rig actor). */
const Rivet: React.FC<{s: SceneApi; base?: RobotFace} & Partial<RobotProps>> = ({s, base = 'neutral', ...rest}) => (
  <Robot x={RIV.x} y={RIV.y} frame={s.frame} face={rivetFace(s, base)} talk={s.mouth('rivet')} look={{x: 0.6, y: 0.2}} {...rest} />
);

// ── overlays ──
const Badge: React.FC<{text: string; color?: string}> = ({text, color = '#f6c945'}) => (
  <div style={{position: 'absolute', left: 60, top: 62, fontFamily: FONT, fontWeight: 700, fontSize: 38, color: INK, background: color, border: `5px solid ${INK}`, borderRadius: 20, padding: '6px 22px', boxShadow: '0 6px 0 rgba(0,0,0,0.25)'}}>{text}</div>
);

const ThinkCard: React.FC<{t: number; dur: number; text: string}> = ({t, dur, text}) => {
  if (t < 0 || t > dur) return null;
  const k = interpolate(t, [0, 8], [0.4, 1], {...clamp, easing: Easing.out(Easing.back(2))});
  const op = interpolate(t, [dur - 8, dur], [1, 0], clamp);
  return (
    <div style={{position: 'absolute', left: '50%', top: 150, transform: `translateX(-50%) scale(${k}) rotate(${Math.sin(t / 10) * 2}deg)`, opacity: op, fontFamily: FONT, fontWeight: 700, fontSize: 64, color: INK, background: PAPER, border: `6px solid ${INK}`, borderRadius: 40, padding: '18px 46px', whiteSpace: 'nowrap', boxShadow: '0 10px 0 rgba(0,0,0,0.25)'}}>
      {text}
    </div>
  );
};

const GuessCards: React.FC<{s: SceneApi}> = ({s}) => {
  const f = s.frame;
  const g0 = s.at('n06');
  if (f < g0) return null;
  const k = interpolate(f - g0, [0, 10], [0, 1], {...clamp, easing: Easing.out(Easing.back(1.8))});
  const card = (text: string, color: string, side: -1 | 1) => (
    <div style={{position: 'absolute', top: 120, left: side < 0 ? 110 : undefined, right: side > 0 ? 110 : undefined, transform: `scale(${k}) rotate(${side * 5 + Math.sin(f / 8 + side) * 3}deg)`, fontFamily: FONT, fontWeight: 700, fontSize: 92, color: '#fff', background: color, border: `7px solid ${INK}`, borderRadius: 34, padding: '10px 44px', boxShadow: '0 10px 0 rgba(0,0,0,0.3)'}}>
      {text}
    </div>
  );
  const nums: [string, string][] = [['three', '3'], ['two', '2'], ['one', '1']];
  let num: React.ReactNode = null;
  for (const [b, n] of nums) {
    const bb = s.beat(b);
    if (f >= bb.start && f < bb.end) {
      const t = f - bb.start;
      const sc = interpolate(t, [0, 6, 30], [2.2, 1, 0.9], clamp);
      num = (
        <div style={{position: 'absolute', left: '50%', top: 40, transform: `translate(-50%, 0) scale(${sc})`, fontFamily: FONT, fontWeight: 700, fontSize: 180, color: '#f6c945', WebkitTextStroke: `12px ${INK}`, paintOrder: 'stroke fill', opacity: interpolate(t, [20, 30], [1, 0], clamp)}}>
          {n}
        </div>
      );
    }
  }
  return (
    <>
      {card('SINK?', '#e8553e', -1)}
      {card('FLOAT?', '#3d9bd6', 1)}
      {num}
    </>
  );
};

const ElephantCard: React.FC<{t: number; dur: number}> = ({t, dur}) => {
  if (t < 0 || t > dur) return null;
  const k = interpolate(t, [0, 10], [0.3, 1], {...clamp, easing: Easing.out(Easing.back(1.8))});
  const op = interpolate(t, [dur - 8, dur], [1, 0], clamp);
  return (
    <div style={{position: 'absolute', left: 120, top: 120, transform: `scale(${k})`, transformOrigin: 'left top', opacity: op, background: PAPER, border: `6px solid ${INK}`, borderRadius: 34, padding: '14px 30px 18px', boxShadow: '0 10px 0 rgba(0,0,0,0.25)'}}>
      <svg width={560} height={150} viewBox="0 0 560 150">
        {Array.from({length: 7}).map((_, i) => {
          const pop = interpolate(t, [6 + i * 3, 12 + i * 3], [0, 1], {...clamp, easing: Easing.out(Easing.back(2))});
          return <Elephant key={i} x={50 + i * 75} y={140} s={0.85 * pop} />;
        })}
      </svg>
      <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 56, color: INK, textAlign: 'center'}}>≈ 20,000 elephants!</div>
    </div>
  );
};

/** Blue wipe into / out of Science View. p 0..1. */
const BlueWipe: React.FC<{p: number; dir?: 1 | -1}> = ({p, dir = 1}) =>
  p <= 0 || p >= 1 ? null : (
    <AbsoluteFill style={{background: '#1d4f8f', transform: `translateX(${dir * (p * 2 - 1) * -100}%)`, borderLeft: `12px solid ${PAPER}`, borderRight: `12px solid ${PAPER}`}} />
  );

// ═════════════ 1. COLD OPEN ═════════════
export const S1: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const drop = s.beat('drop');
  const release = drop.end - 10;
  const ballR = 24;
  const BX = -40;
  const holdY = interpolate(f, [drop.start, release], [-268, -222], {...clamp, easing: ease});
  const by = f < release ? holdY : sinkY(f - release, -222, ballR);
  const held = f < release;
  const ballW = T(BX, by);
  const claw = held ? clawFor({x: ballW.x - 18, y: ballW.y - 10}) : clawFor(T(-120, -300));
  const t2 = s.at('lookShip');
  const glitch = s.cue('glitch');
  const n02 = s.at('n02');
  const think = s.beat('think');
  const title = s.beat('title');

  let cam: Cam;
  if (f < t2) cam = camKeys(f, [{f: 0, cam: {...TANK_CLOSE, y: 470, zoom: 2.2}}, {f: release + 30, cam: {...TANK_CLOSE, y: 540, zoom: 2.5}}]);
  else if (f < glitch) cam = camKeys(f, [{f: t2, cam: {x: 900, y: 520, zoom: 2.0}}, {f: t2 + 12, cam: {x: 1780, y: 470, zoom: 1.2}, ease: Easing.out(Easing.cubic)}, {f: glitch, cam: {x: 1760, y: 470, zoom: 1.28}}]);
  else if (f < n02) cam = shake({x: 470, y: 600, zoom: 2.3, rot: -5}, f, glitch, 16, 16);
  else cam = camKeys(f, [{f: n02, cam: {x: 1060, y: 540, zoom: 1.0}}, {f: think.end, cam: {x: 1000, y: 560, zoom: 1.18}}]);

  const lookShip = s.after('lookShip');
  const face: RobotFace = f >= glitch && f < glitch + 8 ? 'error' : lookShip && f < glitch ? 'neutral' : 'confused';
  return (
    <Stage
      cam={cam}
      rim="#ffe0a8"
      speakers={{rivet: {x: RIV.x, y: RIV.y - ROBOT_HEAD_TOP}}}
      set={<HarbourSet frame={f} />}
      overlay={
        <>
          <Light kind="warm" strength={0.45} />
          <ElephantCard t={f - s.at('n01') - 10} dur={s.line('n01').end - s.at('n01') + 10} />
          {f >= glitch && f < glitch + 3 && <Flash t={f - glitch} dur={3} color="#9ff" />}
          <ThinkCard t={f - think.start + 25} dur={think.end - think.start + 25} text="What do you think?" />
          {f >= title.start && <TitleCard t={f - title.start} dur={title.end - title.start} kicker="Cloudedee Science" title="Why Can a Huge Ship Float?" bg="#1d4f8f" />}
        </>
      }
    >
      <Workbench />
      <Tank frame={f} rise={held ? 0 : 1.5} ripples={[{x: BX, t: f - release - 9}]}>
        <g transform={`translate(${BX} ${by + ballR})`}>
          <Clay r={ballR} />
        </g>
        <Bubbles x={BX} y={by} t={f - release - 12} seed="s1" />
        <Splash x={BX} t={f - release - 9} />
      </Tank>
      <Rivet s={s} base={face} reach={claw} reachL={null} pose={['down', 'down']} look={lookShip ? {x: 1, y: -0.4} : {x: 0.8, y: 0.5}} clawClosed={held} />
      {f >= think.start - 25 && f < think.end && <Emote x={TANK.x} y={330} t={f - think.start + 25} kind="?" dur={think.end - think.start + 25} />}
    </Stage>
  );
};

// ═════════════ 2. MAKE IT SMALLER ═════════════
export const S2: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const fish = s.beat('fishOut');
  const p1 = s.beat('pinch1');
  const d2 = s.beat('drop2');
  const p2 = s.beat('pinch2');
  const BX = -40;
  const BX2 = 20;
  const BX3 = 80;
  const rel2 = d2.end - 9;
  const rel3 = p2.end - 8;
  const SPOT = {x: 618, y: 646}; // leftover lump on the table

  // ── the big ball: on the bottom → fished out → pinched smaller → dropped → sinks ──
  const fishHalf = (fish.start + fish.end) / 2;
  let ball = T(BX, -12 - 24);
  let ballR = 24;
  let ballHeld = false;
  if (f >= fish.start && f < fishHalf) ball = T(BX, -36);
  if (f >= fishHalf) {
    ballHeld = true;
    const k = range(f, fishHalf, fish.end);
    ball = T(lerp(BX, BX2, k), lerp(-36, -262, k));
  }
  const pinchK = range(f, p1.start + 8, p1.end - 12);
  if (f >= p1.start) ballR = lerp(24, 14, pinchK);
  if (f >= rel2) {
    ballHeld = false;
    ball = T(BX2, sinkY(f - rel2, -230, 14));
  } else if (f >= d2.start) ball = T(BX2, interpolate(f, [d2.start, rel2], [-262, -230], clamp));
  // ── the leftover lump (pinched off with the left claw) ──
  const lumpR = f < p1.start ? 0 : lerp(0, 22, pinchK) - (f >= p2.start ? range(f, p2.start + 12, p2.start + 22) * 0.5 : 0);
  const lumpFly = range(f, p1.end - 14, p1.end);
  const lumpHeldAt = {x: ball.x - 38, y: ball.y + 4};
  const lump = f < p1.end ? {x: lerp(lumpHeldAt.x, SPOT.x, lumpFly), y: lerp(lumpHeldAt.y, SPOT.y - 22, lumpFly)} : {x: SPOT.x, y: SPOT.y - 21.5};
  // ── the crumb ──
  const crumbOn = f >= p2.start + 14;
  let crumb = {x: SPOT.x + 14, y: SPOT.y - 40};
  if (crumbOn && f < rel3) {
    const k = range(f, p2.start + 22, rel3 - 6);
    crumb = {x: lerp(SPOT.x + 16, T(BX3, 0).x, k), y: lerp(SPOT.y - 40, T(0, -232).y, Math.min(1, k * 1.4)) + (k > 0.7 ? (k - 0.7) * 30 : 0)};
  } else if (f >= rel3) crumb = T(BX3, sinkY(f - rel3, -226, 6, 1.5, 0.7));

  // ── claws ──
  let reach = clawFor(T(-150, -330));
  let reachL: {x: number; y: number} | null = null;
  if (f >= fish.start && f < fishHalf) reach = clawFor({x: T(BX, -36).x - 20, y: T(BX, -36).y - 14}, RIV, 30 * range(f, fish.start, fishHalf));
  if (ballHeld) reach = clawFor({x: ball.x - ballR * 0.8, y: ball.y - 6});
  if (f >= p1.start && f < p1.end) reachL = {x: lump.x - lumpR - 16, y: lump.y + 6};
  if (f >= rel2 && f < p2.start) reach = clawFor(T(-120, -320));
  if (f >= p2.start && f < rel3) reach = f < p2.start + 14 ? clawFor({x: SPOT.x + 10, y: SPOT.y - 44}) : clawFor({x: crumb.x - 10, y: crumb.y - 4});
  if (f >= rel3) reach = clawFor(T(-110, -310));

  // camera
  const r03 = s.at('r03');
  const close = (a: string, b: number) => f >= s.at(a) && f < b;
  let cam: Cam = direct(s, {wide: drift({x: 760, y: 560, zoom: 1.35}, f), pos, pattern: ['medium']});
  const med: Cam = {x: 640, y: 560, zoom: 1.75};
  cam = med;
  if (f >= fish.start && f < s.at('r04')) cam = TANK_CLOSE;
  if (f >= p1.start && f < s.at('r05')) cam = {x: 760, y: 520, zoom: 2.4};
  if (close('r06', d2.start)) cam = camKeys(f, [{f: s.at('r06'), cam: {x: 820, y: 520, zoom: 1.8}}, {f: d2.start, cam: {x: 880, y: 500, zoom: 2.6}}]);
  if (f >= d2.start && f < s.at('r07')) cam = {...TANK_CLOSE, x: 900};
  if (close('r08', p2.start)) cam = camKeys(f, [{f: s.at('r08'), cam: {x: 420, y: 560, zoom: 1.6}}, {f: s.at('r08') + 7, cam: {x: 420, y: 560, zoom: 2.6}, ease: Easing.out(Easing.back(1.8))}]);
  if (f >= p2.start && f < s.at('r09')) cam = {x: 760, y: 560, zoom: 2.2};
  if (close('r09', s.at('n04'))) cam = {x: 960, y: 610, zoom: 3.2};
  if (f >= s.at('n04')) cam = camKeys(f, [{f: s.at('n04'), cam: {x: 900, y: 520, zoom: 1.25}}, {f: s.at('r10'), cam: {x: 880, y: 540, zoom: 1.4}}]);
  if (f >= s.at('r10')) cam = shake({x: 420, y: 560, zoom: 2.2}, f, s.cue('error'), 10, 8);
  if (f < r03 + 1) cam = med;

  const err = s.after('error');
  const screen = f >= s.at('r05') && f < s.at('r07') ? 'FLOAT 99%' : f >= s.at('r07') && f < s.at('r08') ? 'FLOAT 0%' : err ? 'ERROR' : f >= s.at('r03') && f < s.at('r04') ? 'SCAN...' : undefined;
  // clay vs water balance (during n05)
  const n05 = s.line('n05');
  const balT = f - n05.start;
  return (
    <Stage
      cam={cam}
      rim="#ffe0a8"
      speakers={{rivet: {x: RIV.x, y: RIV.y - ROBOT_HEAD_TOP}}}
      set={<HarbourSet frame={f} />}
      overlay={
        <>
          <Light kind="warm" strength={0.45} />
          {balT >= 0 && balT < n05.end - n05.start + 20 && <ClayVsWater t={balT} dur={n05.end - n05.start + 20} />}
        </>
      }
    >
      <Workbench />
      <Tank frame={f} rise={1.5} ripples={[{x: BX2, t: f - rel2 - 6}, {x: BX3, t: f - rel3 - 6}, {x: BX, t: f - fish.start - 10}]}>
        <Bubbles x={BX2} y={ball.y - TANK.y} t={f - rel2 - 8} seed="s2a" />
        <Bubbles x={BX3} y={crumb.y - TANK.y} t={f - rel3 - 8} n={4} seed="s2b" />
        <Splash x={BX2} t={f - rel2 - 6} n={6} />
        <Splash x={BX3} t={f - rel3 - 6} n={4} />
      </Tank>
      {/* clay pieces in world space (drawn over the tank; tinted when under water) */}
      <ClayPiece at={ball} r={ballR} squish={f >= p1.start && f < p1.end ? Math.abs(Math.sin((f - p1.start) / 3)) * 0.5 : 0} />
      {lumpR > 1 && <ClayPiece at={lump} r={lumpR} />}
      {crumbOn && <ClayPiece at={crumb} r={6} />}
      <Rivet s={s} base={err ? 'error' : 'neutral'} reach={reach} reachL={reachL} pose={['down', 'down']} screen={screen} screenColor={err || screen === 'FLOAT 0%' ? '#ff6b6b' : undefined} look={{x: 0.9, y: 0.4}} clawClosed={ballHeld || (f >= p2.start + 14 && f < rel3)} squash={f >= s.at('r08') && f < s.at('r08') + 10 ? 1.05 : 1} />
      {f >= s.at('r07') && f < s.at('r08') && <Emote x={RIV.x + 120} y={420} t={f - s.at('r07')} kind="..." dur={50} />}
    </Stage>
  );
};

/** A loose clay ball in world space; tinted blue when it's below the tank's water. */
const ClayPiece: React.FC<{at: {x: number; y: number}; r: number; squish?: number}> = ({at, r, squish = 0}) => {
  const under = at.x > TANK.x - TANK.w / 2 && at.x < TANK.x + TANK.w / 2 && at.y > TANK.y + surfaceY(1.5) && at.y < TANK.y;
  return (
    <g transform={`translate(${at.x} ${at.y + r})`}>
      <Clay r={r} squish={squish} />
      {under && <ellipse cx={0} cy={-r} rx={r + 3} ry={r + 3} fill="#1e7fc4" opacity={0.35} />}
    </g>
  );
};

/** Screen-space mini diagram: the same-size cube of clay is heavier than a cube of water. */
const ClayVsWater: React.FC<{t: number; dur: number}> = ({t, dur}) => {
  const k = interpolate(t, [0, 10], [0.3, 1], {...clamp, easing: Easing.out(Easing.back(1.6))});
  const op = interpolate(t, [dur - 10, dur], [1, 0], clamp);
  const tip = interpolate(t, [24, 50], [0, 1], {...clamp, easing: Easing.out(Easing.back(1.4))});
  const ang = -14 * tip; // left (clay) side goes down
  return (
    <div style={{position: 'absolute', right: 90, top: 90, transform: `scale(${k})`, transformOrigin: 'right top', opacity: op, background: PAPER, border: `6px solid ${INK}`, borderRadius: 34, padding: 18, boxShadow: '0 10px 0 rgba(0,0,0,0.25)'}}>
      <svg width={520} height={300} viewBox="-260 -170 520 300">
        <path d="M -40 120 L 0 20 L 40 120 Z" fill="#c9d3dc" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <g transform={`translate(0 20) rotate(${ang})`}>
          <rect x={-210} y={-8} width={420} height={16} rx={8} fill="#7d8a99" stroke={INK} strokeWidth={4} />
          <g transform={`translate(-170 0) rotate(${-ang})`}>
            <line x1={0} y1={0} x2={0} y2={-30} stroke={INK} strokeWidth={4} />
            <rect x={-46} y={-122} width={92} height={92} rx={10} fill={CLAY} stroke={INK} strokeWidth={5} />
            <text x={0} y={-66} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill="#fff">CLAY</text>
          </g>
          <g transform={`translate(170 0) rotate(${-ang})`}>
            <line x1={0} y1={0} x2={0} y2={-30} stroke={INK} strokeWidth={4} />
            <rect x={-46} y={-122} width={92} height={92} rx={10} fill="#5bbcf0" stroke={INK} strokeWidth={5} />
            <text x={0} y={-66} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={24} fill="#fff">WATER</text>
          </g>
        </g>
        <text x={0} y={-140} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={30} fill={INK}>same size… clay is heavier!</text>
      </svg>
    </div>
  );
};

// ═════════════ 3. TESS CHANGES THE SHAPE ═════════════
export const S3: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const tin = s.beat('tessIn');
  const sq = s.beat('squish');
  const fl = s.beat('flatten');
  const cu = s.beat('curl');
  const tw = walk(f, tin.start, tin.end, 2200, TESS.x);
  // morph value: ball (0) → pancake (1) → boat (2)
  const presses = [0.08, 0.38, 0.68].map((p) => fl.start + p * (fl.end - fl.start));
  let m = 0;
  presses.forEach((p, i) => (m = Math.max(m, ((i + 1) / 3) * range(f, p, p + 12, Easing.out(Easing.cubic)) + (i / 3) * (f >= p ? 0 : 0))));
  m = Math.min(1, m);
  m += range(f, cu.start + 4, cu.end - 10);
  // pieces gather into one ball during the squish beat
  const gather = range(f, sq.start + 8, sq.end - 14);
  const bob = f >= fl.start && f < fl.end ? Math.max(0, ...presses.map((p) => (f >= p - 8 && f < p + 10 ? Math.sin(((f - p + 8) / 18) * Math.PI) : 0))) : 0;

  const n06 = s.at('n06');
  const inBoard = (f >= sq.start && f < s.at('t03')) || (f >= fl.start && f < s.at('r12')) || (f >= cu.start && f < s.at('t05'));
  const atTank = f >= n06;
  let cam: Cam = direct(s, {wide: drift(WIDE_PIER, f), pos, pattern: ['medium', 'close', 'close', 'medium', 'close', 'push'], shots: {t01: 'medium', t06: 'punch', r13: 'close'}});
  if (f < s.at('t01')) cam = camKeys(f, [{f: 0, cam: {x: 900, y: 560, zoom: 1.15}}, {f: tin.end, cam: {x: 1050, y: 560, zoom: 1.05}}]);
  if (inBoard) cam = {...BOARD_CLOSE, zoom: f >= cu.start ? 3.3 : 3.0};
  if (atTank) cam = camKeys(f, [{f: n06, cam: {...TANK_CLOSE, zoom: 2.2, y: 480}}, {f: s.beat('one').end, cam: {...TANK_CLOSE, zoom: 2.7, y: 470}}]);

  const tessHolding = f >= s.at('t05') && f < n06;
  const tess: ActorSpec = {
    who: 'tess',
    x: tw.x,
    facing: -1,
    walking: tw.walking,
    walkPhase: tw.walkPhase,
    look2: tessLook,
    mood: 'happy',
    pose: tessHolding ? ['down', 'up'] : f >= tin.end && f < s.at('t02') ? ['down', 'wave'] : s.activeLine('tess') ? ['hips', 'point'] : ['down', 'hold'],
    holding: tessHolding ? (
      <g transform="translate(0 30) scale(0.7)">
        <Clay m={2} />
      </g>
    ) : undefined,
  };
  // board pieces
  const pieces = [
    {x: -60, r: 14},
    {x: 0, r: 21.5},
    {x: 70, r: 6},
  ];
  const ballOnBoard = f >= sq.start;
  const boardY = BOARD.y - 10;
  const hands = (() => {
    if (f >= sq.start && f < s.at('t03')) {
      const k = gather;
      return (
        <>
          <Hand x={BOARD.x - 90 + 60 * k} y={boardY - 36} from={{x: BOARD.x - 260, y: boardY - 260}} rot={20} grip />
          <Hand x={BOARD.x + 90 - 60 * k} y={boardY - 36} from={{x: BOARD.x + 260, y: boardY - 260}} rot={160} grip />
        </>
      );
    }
    if (f >= fl.start && f < s.at('r12')) return <Hand x={BOARD.x + 10} y={boardY - 34 - 60 * (1 - bob) + (m >= 1 ? 14 : 0)} from={{x: BOARD.x + 220, y: boardY - 300}} rot={90} />;
    if (f >= cu.start && f < s.at('t05')) {
      const w = Math.sin(((f - cu.start) / 18) * Math.PI) * 6;
      return (
        <>
          <Hand x={BOARD.x - 78 - w} y={boardY - 44} from={{x: BOARD.x - 260, y: boardY - 260}} rot={30} grip s={0.8} />
          <Hand x={BOARD.x + 78 + w} y={boardY - 44} from={{x: BOARD.x + 260, y: boardY - 260}} rot={150} grip s={0.8} />
        </>
      );
    }
    return null;
  })();

  // boat held over the tank during the guess
  const boatHold = T(0, -205 + Math.sin(f / 14) * 4);
  const face: RobotFace = f < s.line('t01').end ? 'error' : 'neutral';
  return (
    <Stage
      cam={cam}
      rim="#ffe0a8"
      actors={[tess]}
      speakers={{rivet: {x: RIV.x, y: RIV.y - ROBOT_HEAD_TOP}}}
      set={<HarbourSet frame={f} />}
      overlay={
        <>
          <Light kind="warm" strength={0.45} />
          {atTank && <Vignette amount={0.35} />}
          <GuessCards s={s} />
        </>
      }
    >
      <Workbench />
      <Tank frame={f} rise={atTank ? 0 : 1.5} />
      {/* the clay on the board */}
      {!ballOnBoard &&
        pieces.map((p, i) => (
          <g key={i} transform={`translate(${BOARD.x + p.x} ${boardY})`}>
            <Clay r={p.r} />
          </g>
        ))}
      {ballOnBoard && f < s.at('t05') && gather < 1 &&
        pieces.map((p, i) => (
          <g key={i} transform={`translate(${BOARD.x + p.x * (1 - gather)} ${boardY - Math.sin(gather * Math.PI) * 20})`}>
            <Clay r={lerp(p.r, i === 1 ? 24 : 0.01, gather)} />
          </g>
        ))}
      {ballOnBoard && f < s.at('t05') && gather >= 1 && (
        <g transform={`translate(${BOARD.x} ${boardY})`}>
          <Clay m={m} r={24} squish={bob * 0.3} />
        </g>
      )}
      {hands}
      {f >= sq.end - 14 && f < sq.end + 6 && <SoundWordWorld x={BOARD.x} y={boardY - 90} t={f - sq.end + 14} text="SQUISH!" />}
      {atTank && (
        <>
          <g transform={`translate(${boatHold.x} ${boatHold.y})`}>
            <Clay m={2} />
          </g>
          <Hand x={boatHold.x + 74} y={boatHold.y - 30} from={{x: boatHold.x + 320, y: boatHold.y - 260}} rot={140} grip s={0.85} />
        </>
      )}
      <Rivet s={s} base={face} pose={f >= s.at('r13') && f < s.at('t06') ? ['hips', 'think'] : ['down', 'down']} look={{x: 1, y: 0.1}} screen={face === 'error' ? 'ERROR' : f >= s.at('r13') && f < n06 ? 'SINK 100%' : undefined} screenColor={face === 'error' ? '#ff6b6b' : undefined} />
      {f >= s.at('t05') && f < s.at('t05') + 40 && <Sparkles x={TESS.x - 90} y={TESS.y - 330} t={f - s.at('t05')} r={90} />}
    </Stage>
  );
};

/** World-space comic word (scales with the camera). */
const SoundWordWorld: React.FC<{x: number; y: number; t: number; text: string}> = ({x, y, t, text}) => {
  const k = interpolate(t, [0, 4, 8], [0.2, 1.2, 1], clamp);
  return (
    <text x={x} y={y} transform={`rotate(-8 ${x} ${y}) translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})`} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={40} fill="#f6c945" stroke={INK} strokeWidth={8} paintOrder="stroke" opacity={interpolate(t, [12, 20], [1, 0], clamp)}>
      {text}
    </text>
  );
};

// ═════════════ 4. IT FLOATS ═════════════
/** Boat bob after being set down / after a passenger is added. */
const settle = (t: number, amp: number) => (t < 0 ? 0 : amp * Math.exp(-t / 14) * Math.cos(t / 3.2));

export const S4: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const low = s.beat('lower');
  const rel = low.end - 6;
  const DRAFT0 = 12;
  const boatY = f < rel ? interpolate(f, [low.start, rel], [-205, surfaceY(4) + DRAFT0 - 2], {...clamp, easing: ease}) : surfaceY(4) + DRAFT0 + settle(f - rel, 9) + Math.sin(f / 16) * 1.2;
  const tilt = f < rel ? 0 : Math.sin((f - rel) / 5) * 4 * Math.exp(-(f - rel) / 20);
  const wipe = s.beat('wipe');
  const n08 = s.at('n08');
  let cam: Cam = direct(s, {wide: drift(WIDE_PIER, f), pos, pattern: ['punch', 'close', 'medium'], shots: {r14: 'punch', t07: 'close', r15: 'medium'}});
  if (f < s.at('r14')) cam = camKeys(f, [{f: 0, cam: {...TANK_CLOSE, zoom: 2.7, y: 470}}, {f: rel, cam: {...TANK_CLOSE, zoom: 2.9, y: 520}}, {f: s.at('r14'), cam: {...TANK_CLOSE, zoom: 2.6, y: 520}}]);
  if (f >= n08) cam = camKeys(f, [{f: n08, cam: {...TANK_CLOSE, zoom: 2.4}}, {f: wipe.end, cam: {...TANK_CLOSE, zoom: 3.6, y: 500}}]);
  const handY = f < rel + 4 ? boatY : boatY - (f - rel - 4) * 9;
  const r15 = s.at('r15');
  const hp = hop(f, r15 + 4, 14, 40);
  return (
    <Stage
      cam={cam}
      rim="#ffe0a8"
      actors={[{who: 'tess', ...TESS, facing: -1, look2: tessLook, mood: 'happy', pose: s.after('t07') ? ['down', 'up'] : ['down', 'hold']}]}
      speakers={{rivet: {x: RIV.x, y: RIV.y - ROBOT_HEAD_TOP + hp.dy}}}
      set={<HarbourSet frame={f} />}
      overlay={
        <>
          <Light kind="warm" strength={0.45} />
          {f >= wipe.start && <BlueWipe p={s.progress('wipe', null)} />}
        </>
      }
    >
      <Workbench />
      <Tank frame={f} rise={f < rel ? 0 : 4} ripples={[{x: 0, t: f - rel}, {x: 60, t: f - rel - 20}]}>
        <g transform={`translate(0 ${boatY})`}>
          <Clay m={2} tilt={tilt} />
        </g>
      </Tank>
      {f < rel + 30 && <Hand x={TANK.x + 74} y={TANK.y + handY - 30} from={{x: TANK.x + 400, y: TANK.y + handY - 290}} rot={140} grip={f < rel} s={0.85} />}
      {f >= rel + 10 && f < rel + 50 && <Sparkles x={TANK.x} y={TANK.y - 200} t={f - rel - 10} r={120} />}
      <Rivet s={s} base={f >= rel + 6 ? 'surprised' : 'smug'} y={RIV.y + hp.dy} squash={hp.squash} pose={f >= s.at('r14') && f < s.at('t07') ? ['up', 'up'] : f >= r15 ? ['wave', 'up'] : ['down', 'down']} look={{x: 1, y: 0.3}} screen={f >= rel ? 'FLOAT!?' : 'SINK 100%'} screenColor={f >= rel ? '#ffd23f' : undefined} />
      {f >= rel + 4 && f < rel + 50 && <Emote x={RIV.x + 120} y={430} t={f - rel - 4} kind="!" dur={46} />}
    </Stage>
  );
};

// ═════════════ 5. SCIENCE VIEW ═════════════
export const S5: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const ballC = s.cue('ball');
  const boatC = s.cue('boat');
  const shipC = s.cue('ship');
  const intro = s.progress('open', null);

  let cam: Cam;
  if (f < ballC) cam = camKeys(f, [{f: 0, cam: {x: 960, y: 560, zoom: 1.12}}, {f: ballC, cam: {x: 960, y: 560, zoom: 1.0}}]);
  else if (f < shipC) cam = camKeys(f, [{f: ballC, cam: {x: 960, y: 2100, zoom: 1.6}}, {f: ballC + 1, cam: {x: 560, y: 2100, zoom: 1.6}}, {f: boatC - 10, cam: {x: 600, y: 2100, zoom: 1.6}}, {f: boatC + 14, cam: {x: 1400, y: 2100, zoom: 1.6}}, {f: s.at('n14') - 4, cam: {x: 1400, y: 2100, zoom: 1.6}}, {f: s.at('n14') + 20, cam: {x: 980, y: 2080, zoom: 1.0}}]);
  else cam = camKeys(f, [{f: shipC, cam: {x: 960, y: 3640, zoom: 0.9}}, {f: s.at('r16') - 10, cam: {x: 960, y: 3620, zoom: 1.02}}]);

  return (
    <Stage
      cam={cam}
      set={<Blueprint frame={f} />}
      speakers={{rivet: {x: 260, y: 3860 - ROBOT_HEAD_TOP * 0.6}}}
      actors={f >= s.at('r16') - 6 ? [{who: 'tess', x: 1680, y: 4040, facing: -1, mood: 'happy', pose: s.after('t08') ? ['down', 'up'] : ['down', 'wave'], scale: 0.9}] : []}
      overlay={
        <>
          <Badge text="SCIENCE VIEW" color="#7fe0ff" />
          {intro < 1 && <BlueWipe p={0.5 + intro * 0.5} />}
        </>
      }
    >
      <DisplaceDemo s={s} />
      <BallVsBoat s={s} />
      <ShipSection s={s} />
      {f >= s.at('r16') - 6 && <Robot x={260} y={4040} frame={f} face={rivetFace(s, 'happy')} talk={s.mouth('rivet')} scale={0.6} pose={['down', 'wave']} look={{x: 0.8, y: -0.4}} />}
    </Stage>
  );
};

/** Diagram outline tank in blueprint style (bottom-centre at x,y). Returns nothing but SVG. */
const DiagramTank: React.FC<{x: number; y: number; w: number; h: number; level: number; frame: number; baseLevel?: number; children?: React.ReactNode}> = ({x, y, w, h, level, frame, baseLevel, children}) => {
  let wave = `M ${-w / 2} ${-level}`;
  for (let i = 0; i <= 16; i++) wave += ` L ${-w / 2 + (i / 16) * w} ${-level + Math.sin(frame / 8 + i) * 2}`;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`${wave} L ${w / 2} 0 L ${-w / 2} 0 Z`} fill="#5bbcf0" opacity={0.55} />
      {children}
      <path d={`${wave} L ${w / 2} 0 L ${-w / 2} 0 Z`} fill="#1e7fc4" opacity={0.2} />
      <path d={wave} stroke="#e9f8ff" strokeWidth={4} fill="none" />
      {baseLevel !== undefined && Math.abs(baseLevel - level) > 2 && (
        <line x1={-w / 2 - 30} x2={w / 2 + 30} y1={-baseLevel} y2={-baseLevel} stroke="#fff" strokeWidth={3} strokeDasharray="12 10" opacity={0.8} />
      )}
      <path d={`M ${-w / 2} ${-h} L ${-w / 2} 0 L ${w / 2} 0 L ${w / 2} ${-h}`} stroke="#fff" strokeWidth={7} fill="none" strokeLinejoin="round" />
    </g>
  );
};

const DisplaceDemo: React.FC<{s: SceneApi}> = ({s}) => {
  const f = s.frame;
  if (f >= s.cue('ball') + 2) return null;
  const n09 = s.line('n09');
  const n10 = s.line('n10');
  const n11 = s.line('n11');
  // a block lowered into the water on a rod; deeper during n11
  const lowerK = range(f, n09.start + 20, n09.start + 70);
  const deepK = range(f, n11.start + 10, n11.end - 10);
  const level0 = 230;
  const blockH = 150;
  const blockBottomY = lerp(-560, -level0 + 70, lowerK) + deepK * 120; // tank-local
  const submerged = Math.max(0, Math.min(blockH, -blockBottomY - 0 > 0 ? level0 - -blockBottomY + 0 : 0));
  const sub = Math.max(0, Math.min(blockH, blockBottomY + level0)); // how much of the block is under the base level
  const level = level0 + sub * (150 / 700) * 1.6;
  const pushK = f >= n10.start ? range(f, n10.start + 10, n10.start + 30) : 0;
  void submerged;
  return (
    <g>
      <Tag x={960} y={150} text="Things in water push water out of the way" size={44} />
      <DiagramTank x={960} y={880} w={700} h={420} level={level} baseLevel={level0} frame={f}>
        <g transform={`translate(0 ${blockBottomY})`}>
          <rect x={-8} y={-blockH - 400} width={16} height={400} fill="#c9d3dc" stroke={INK} strokeWidth={3} />
          <rect x={-75} y={-blockH} width={150} height={blockH} rx={10} fill={CLAY} stroke={INK} strokeWidth={5} />
        </g>
        {pushK > 0 &&
          [-50, 0, 50].map((ax) => <ForceArrow key={ax} x={ax} y={blockBottomY + 110 + deepK * 20} len={90 + deepK * 90} dir={-1} color="#5bd2ff" grow={pushK} w={18} />)}
      </DiagramTank>
      {f >= n09.start + 80 && level - level0 > 4 && <Tag x={1440} y={880 - level - 10} text="water goes UP!" size={36} color="#bff3ff" />}
      {pushK > 0 && <Tag x={460} y={700} text="water pushes UP" size={38} color="#7fe0ff" op={pushK} />}
      {deepK > 0.2 && <Tag x={1450} y={560} text="more pushed aside = bigger push!" size={34} color="#ffe27a" op={deepK} />}
    </g>
  );
};

const BallVsBoat: React.FC<{s: SceneApi}> = ({s}) => {
  const f = s.frame;
  const ballC = s.cue('ball');
  if (f < ballC - 2 || f >= s.cue('ship')) return null;
  const Y = 2400;
  const sinkB = s.beat('ballSink');
  const ballY = f < sinkB.start ? -250 : lerp(-250, -60, range(f, sinkB.start, sinkB.end, Easing.in(Easing.quad)));
  const showBoat = f >= s.cue('boat') - 4;
  const n14 = s.line('n14');
  const eq = range(f, n14.start + 30, n14.end - 20);
  const arrowsBall = range(f, s.at('n12') + 40, s.at('n12') + 60);
  return (
    <g>
      {/* ball panel */}
      <Tag x={560} y={Y - 520} text="BALL" size={56} />
      <DiagramTank x={560} y={Y} w={560} h={420} level={250} frame={f}>
        <circle cx={0} cy={ballY} r={46} fill={CLAY} stroke={INK} strokeWidth={5} />
        <circle cx={0} cy={ballY} r={46} fill="none" stroke="#bff3ff" strokeWidth={4} strokeDasharray="10 8" />
        {f < sinkB.start + 6 && (
          <>
            <ForceArrow x={0} y={ballY + 10} len={190} dir={1} color="#ff6b6b" label="weight" grow={arrowsBall} />
            <ForceArrow x={-110} y={ballY + 100} len={60} dir={-1} color="#5bd2ff" label="push" labelSide={-1} grow={arrowsBall} w={20} />
          </>
        )}
      </DiagramTank>
      <Tag x={560} y={Y + 60} text="little water pushed aside" size={32} color="#bff3ff" op={arrowsBall} />
      {f >= sinkB.end && <Tag x={560} y={Y - 440} text="SINKS ↓" size={44} color="#ff9b9b" />}
      {/* boat panel */}
      {showBoat && (
        <>
          <Tag x={1400} y={Y - 520} text="BOAT" size={56} />
          <Tag x={980} y={Y - 600} text="same clay = same weight" size={40} color="#ffe27a" op={range(f, s.cue('boat'), s.cue('boat') + 15)} />
          <DiagramTank x={1400} y={Y} w={560} h={420} level={250} frame={f}>
            <g transform={`translate(0 ${-250 + 44 + Math.sin(f / 14) * 3})`}>
              {/* pushed-aside water (the part of the hull under the surface) */}
              <path d="M -190 -44 Q -186 0 0 0 Q 186 0 190 -44 Z" fill="#bff3ff" opacity={0.55 * range(f, s.at('n13') + 60, s.at('n13') + 90)} stroke="#fff" strokeWidth={3} strokeDasharray="10 8" />
              <path d="M -200 -110 Q -196 0 0 0 Q 196 0 200 -110 L 184 -110 Q 180 -18 0 -18 Q -180 -18 -184 -110 Z" fill={CLAY} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
              <Tag x={0} y={-50} text="AIR" size={36} />
              <ForceArrow x={0} y={-30} len={190} dir={1} color="#ff6b6b" label="weight" grow={range(f, s.at('n13') + 20, s.at('n13') + 40)} />
              <ForceArrow x={-140} y={60} len={lerp(110, 190, eq)} dir={-1} color="#5bd2ff" label="push" labelSide={-1} grow={range(f, s.at('n13') + 70, s.at('n13') + 90)} />
            </g>
          </DiagramTank>
          <Tag x={1400} y={Y + 60} text="LOTS of water pushed aside" size={32} color="#bff3ff" op={range(f, s.at('n13') + 60, s.at('n13') + 90)} />
          {eq > 0.6 && (
            <>
              <Tag x={980} y={Y + 140} text="push UP  =  weight  →  FLOATS!" size={54} color="#9dffb0" op={range(f, n14.start + 60, n14.start + 80)} />
            </>
          )}
        </>
      )}
    </g>
  );
};

const ShipSection: React.FC<{s: SceneApi}> = ({s}) => {
  const f = s.frame;
  const shipC = s.cue('ship');
  if (f < shipC - 2) return null;
  const Y = 3640;
  const n15 = s.line('n15');
  const eleK = range(f, n15.start + 90, n15.start + 150);
  const arrows = range(f, n15.start + 40, n15.start + 70);
  const bob = Math.sin(f / 18) * 4;
  return (
    <g>
      <Tag x={960} y={Y - 470} text="A GIANT SHIP" size={60} />
      {/* sea */}
      <rect x={-600} y={Y} width={3100} height={600} fill="#5bbcf0" opacity={0.55} />
      <line x1={-600} x2={2500} y1={Y} y2={Y} stroke="#e9f8ff" strokeWidth={5} />
      <g transform={`translate(960 ${Y + 120 + bob})`}>
        {/* pushed-aside water */}
        <path d="M -640 -120 L 640 -120 L 600 40 Q 590 60 560 60 L -560 60 Q -590 60 -600 40 Z" fill="#bff3ff" opacity={0.45 * range(f, n15.start + 60, n15.start + 90)} stroke="#fff" strokeWidth={4} strokeDasharray="14 10" />
        {/* hull cross-section: steel skin, full of air */}
        <path d="M -660 -260 L 660 -260 L 610 40 Q 598 70 560 70 L -560 70 Q -598 70 -610 40 Z" fill="none" stroke="#c9d3dc" strokeWidth={22} strokeLinejoin="round" />
        <path d="M -660 -260 L 660 -260 L 610 40 Q 598 70 560 70 L -560 70 Q -598 70 -610 40 Z" fill="none" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <Tag x={0} y={-80} text="AIR" size={80} color="#fff" />
        {/* deck of elephants */}
        {Array.from({length: 14}).map((_, i) => {
          const pop = range(f, n15.start + 90 + i * 3, n15.start + 100 + i * 3, Easing.out(Easing.back(2)));
          return <Elephant key={i} x={-590 + i * 88} y={-272} s={0.9 * pop} />;
        })}
        {eleK > 0.5 && <Tag x={0} y={-370} text="= 20,000 elephants" size={46} color="#ffe27a" />}
        <ForceArrow x={-300} y={-200} len={260} dir={1} color="#ff6b6b" label="weight" grow={arrows} w={34} />
        <ForceArrow x={300} y={260} len={260} dir={-1} color="#5bd2ff" label="push" grow={arrows} w={34} />
      </g>
      <Tag x={960} y={Y + 360} text="huge + hollow = pushes aside LOTS of water" size={44} color="#bff3ff" op={range(f, n15.start + 60, n15.start + 90)} />
    </g>
  );
};

// ═════════════ 6. PASSENGERS ═════════════
const TOYS = [
  {cue: 'p1', add: 6, x: -42, C: Duck},
  {cue: 'p2', add: 7, x: -12, C: Dino},
  {cue: 'p3', add: 8, x: 20, C: Astronaut},
  {cue: 'p4', add: 9, x: 48, C: Marble},
];

export const S6: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const DRAFT0 = 12;
  // toys fall from the claw into the boat ~10 frames after their cue
  const landAt = (cue: string) => s.cue(cue) + 10;
  let draft = DRAFT0;
  let wob = 0;
  for (const t of TOYS) {
    const k = f - landAt(t.cue);
    if (k >= 0) {
      draft += t.add * Math.min(1, k / 6);
      wob += settle(k, 5);
    }
  }
  const spill = s.beat('spill');
  const sinkB = s.beat('sinkBoat');
  const water = range(f, spill.start, spill.end + 10);
  const sinkK = range(f, sinkB.start - 6, sinkB.end, Easing.in(Easing.quad));
  // boat bottom y (tank-local)
  const floatY = surfaceY(4) + Math.min(draft, BOAT_H - 1) + wob + Math.sin(f / 16) * 1.2;
  const boatY = lerp(floatY + water * 4, -12, sinkK);
  const tilt = sinkK * 9 + (f >= spill.start ? Math.sin(f / 4) * 2 * (1 - sinkK) : 0);
  const rise = lerp(4 + (draft - DRAFT0) * 0.15, 2, sinkK);
  const duckB = s.beat('duckUp');
  const duckFree = f >= sinkB.start + 10;
  const duckK = range(f, sinkB.start + 10, duckB.end + 10, Easing.out(Easing.quad));

  // claw: brings each toy from above and lets go
  let reach = clawFor(T(-150, -330));
  let heldToy: {C: React.FC<{s?: number}>; x: number; y: number} | null = null;
  for (const t of TOYS) {
    const c = s.cue(t.cue);
    if (f >= c - 26 && f < c) {
      const k = range(f, c - 26, c - 4);
      const p = T(lerp(-160, t.x, k), lerp(-330, -250, k));
      reach = clawFor({x: p.x - 20, y: p.y - 30});
      heldToy = {C: t.C, x: p.x, y: p.y};
    }
    if (f >= c && f < c + 16) reach = clawFor(T(lerp(t.x, -150, range(f, c, c + 16)) - 20, -290 - (f - c) * 2));
  }
  // camera
  const p1 = s.at('p1');
  let cam: Cam = direct(s, {wide: drift(WIDE_PIER, f), pos, pattern: ['medium', 'close'], shots: {t09: 'medium', t10: 'close', r20: 'close', t11: 'close', r21: 'medium'}});
  const tankOn = (a: number, b: number) => f >= a && f < b;
  if (tankOn(s.at('r17') + 8, s.at('t10'))) cam = {...TANK_CLOSE, zoom: 2.8, y: 500};
  if (tankOn(s.at('n16'), s.at('r19'))) cam = camKeys(f, [{f: s.at('n16'), cam: {...TANK_CLOSE, zoom: 2.6}}, {f: s.at('r19'), cam: {x: 880, y: 500, zoom: 3.6}}]);
  if (tankOn(s.at('r19') + 8, s.at('n17'))) cam = {...TANK_CLOSE, zoom: 2.8, y: 500};
  if (tankOn(s.at('n17'), s.at('r20'))) cam = camKeys(f, [{f: s.at('n17'), cam: {x: 880, y: 500, zoom: 3.0}}, {f: s.at('r20'), cam: {x: 900, y: 505, zoom: 4.6}}]);
  if (tankOn(s.cue('p4') - 26, s.at('t11'))) cam = shake({...TANK_CLOSE, zoom: 2.7, y: 510}, f, spill.start, 10, 4);
  if (tankOn(s.at('n18'), s.at('r21'))) cam = camKeys(f, [{f: s.at('n18'), cam: {...TANK_CLOSE, zoom: 2.5, y: 540}}, {f: s.at('r21'), cam: {...TANK_CLOSE, zoom: 3.0, y: 500}}]);
  void p1;

  const toyEls = TOYS.map((t, i) => {
    const k = f - s.cue(t.cue);
    if (k < 0) return null;
    if (i === 0 && duckFree) return null;
    const fall = Math.min(1, k / 10);
    const yIn = lerp(-250 - boatY - 16, -14, fall * fall);
    return (
      <g key={t.cue} transform={`translate(${t.x} ${yIn})`}>
        <t.C s={1.35} />
      </g>
    );
  });
  const guessT = f - s.at('n17');
  return (
    <Stage
      cam={cam}
      rim="#ffe0a8"
      actors={[{who: 'tess', ...TESS, facing: -1, look2: tessLook, mood: s.after('t11') ? 'happy' : 'neutral', pose: s.activeLine('tess')?.id === 't10' ? ['down', 'point'] : s.after('t11') && !s.after('n18') ? ['down', 'facepalm'] : ['down', 'hold']}]}
      speakers={{rivet: {x: RIV.x, y: RIV.y - ROBOT_HEAD_TOP}}}
      set={<HarbourSet frame={f} />}
      overlay={
        <>
          <Light kind="warm" strength={0.45} />
          {guessT >= 0 && f < s.at('r20') && <ThinkCard t={guessT} dur={s.at('r20') - s.at('n17')} text="What will happen?" />}
        </>
      }
    >
      <Workbench />
      <Tank frame={f} rise={rise} ripples={[...TOYS.map((t) => ({x: t.x, t: f - landAt(t.cue)})), {x: 0, t: f - spill.start}]}>
        <g transform={`translate(0 ${boatY})`}>
          <Clay m={2} tilt={tilt} water={water}>
            {toyEls}
          </Clay>
          {/* waterline marker */}
          {f >= s.at('n16') && f < spill.start && <WaterlineMark draft={Math.min(draft, BOAT_H)} />}
        </g>
        {/* spill: water pouring over the rim */}
        {f >= spill.start && f < spill.end + 6 && (
          <g opacity={interpolate(f, [spill.end - 4, spill.end + 6], [1, 0], clamp)}>
            {[-56, 56].map((wx) => (
              <path key={wx} d={`M ${wx * 1.25} ${surfaceY(rise) - 2} Q ${wx} ${surfaceY(rise) + 4} ${wx * 0.85} ${boatY - 26}`} stroke="#bfe8ff" strokeWidth={8} fill="none" strokeLinecap="round" />
            ))}
          </g>
        )}
        {f >= sinkB.start && <Bubbles x={0} y={boatY - 20} t={f - sinkB.start} n={10} seed="sb" rise={rise} />}
        {duckFree && (
          <g transform={`translate(${-42 + duckK * 30} ${lerp(boatY - 20, surfaceY(rise) + 14, duckK) + Math.sin(f / 10) * 2 * duckK}) rotate(${Math.sin(f / 12) * 6})`}>
            <Duck s={1.35} />
          </g>
        )}
      </Tank>
      {heldToy && (
        <g transform={`translate(${heldToy.x} ${heldToy.y + 20})`}>
          <heldToy.C s={1.35} />
        </g>
      )}
      <Rivet s={s} base={f >= sinkB.start && f < s.at('r21') ? 'surprised' : 'happy'} reach={reach} pose={['down', 'down']} look={{x: 0.9, y: 0.4}} clawClosed={!!heldToy} screen={f >= s.cue('p1') && f < sinkB.start ? `LOAD ${TOYS.filter((t) => f >= s.cue(t.cue)).length}` : undefined} />
      {f >= spill.start && f < spill.start + 30 && <SoundWordWorld x={TANK.x + 120} y={TANK.y - 230} t={f - spill.start} text="SPLOSH!" />}
      {f >= sinkB.start && f < sinkB.start + 30 && <SoundWordWorld x={TANK.x - 110} y={TANK.y - 200} t={f - sinkB.start} text="GLUG!" />}
    </Stage>
  );
};

const WaterlineMark: React.FC<{draft: number}> = ({draft}) => (
  <g>
    <line x1={-92} x2={-74} y1={-draft} y2={-draft} stroke="#ff4d4d" strokeWidth={4} />
    <path d={`M -104 ${-draft - 8} L -92 ${-draft} L -104 ${-draft + 8} Z`} fill="#ff4d4d" stroke={INK} strokeWidth={2} />
    <line x1={74} x2={92} y1={-BOAT_H} y2={-BOAT_H} stroke="#fff" strokeWidth={4} />
    <text x={98} y={-BOAT_H + 6} fontFamily={FONT} fontWeight={700} fontSize={13} fill="#fff" stroke={INK} strokeWidth={3} paintOrder="stroke">
      top
    </text>
  </g>
);

// ═════════════ 7. THE BUS ═════════════
export const S7: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const R7 = {x: 1400, y: 1010};
  const T7 = {x: 1720, y: 1010};
  const bi = s.beat('busIn');
  const bd = s.beat('board');
  const bo = s.beat('busOut');
  const STOP_X = R7.x - 285;
  const busX = f < bi.start ? 3000 : f < bo.start ? interpolate(f, [bi.start, bi.end], [3000, STOP_X], {...clamp, easing: Easing.out(Easing.cubic)}) : interpolate(f, [bo.start, bo.end], [STOP_X, -1400], {...clamp, easing: Easing.in(Easing.cubic)});
  const door = f < bd.start ? 0 : f < bd.end - 12 ? range(f, bd.start, bd.start + 10) : 1 - range(f, bd.end - 12, bd.end);
  const board = range(f, bd.start + 12, bd.start + 36);
  const inBus = f >= bd.start + 36;
  const hp = hop(f, bd.start + 12, 16, 70);
  const iris = s.progress('iris', null);
  const n19 = s.at('n19');
  let cam: Cam = direct(s, {wide: {x: 1300, y: 690, zoom: 1.05}, pos: {rivet: R7, tess: T7}, pattern: ['medium', 'close', 'close'], shots: {t12: {x: 1520, y: 760, zoom: 1.35}, r22: 'close', r23: 'punch'}});
  if (f >= s.cue('bus')) cam = camKeys(f, [{f: s.cue('bus'), cam: {x: 1300, y: 660, zoom: 0.95}}, {f: bo.start, cam: {x: 1250, y: 660, zoom: 1.0}}, {f: bo.end, cam: {x: 1100, y: 640, zoom: 0.95}}]);
  if (f >= n19) cam = camKeys(f, [{f: n19, cam: {x: 1100, y: 640, zoom: 0.95}}, {f: s.duration, cam: {x: 1500, y: 700, zoom: 1.25}}]);
  const jacketPop = s.after('jacket') ? range(f, s.cue('jacket'), s.cue('jacket') + 8, Easing.out(Easing.back(2))) : 0;
  return (
    <Stage
      cam={cam}
      rim="#ffc79a"
      actors={[{who: 'tess', ...T7, facing: f >= bo.start ? -1 : -1, look2: tessLook, mood: s.after('r23') ? 'happy' : 'neutral', pose: s.activeLine('tess') ? ['down', 'point'] : f >= bo.start ? ['down', 'wave'] : s.after('r22') ? ['down', 'facepalm'] : ['down', 'down']}]}
      speakers={{rivet: {x: R7.x, y: R7.y - ROBOT_HEAD_TOP}}}
      set={<HarbourStreet frame={f} />}
      overlay={
        <>
          <Light kind="warm" strength={0.7} />
          {iris > 0 && <IrisWipe t={iris} x="62%" y="50%" />}
        </>
      }
      front={
        <>
          {!inBus && (
            <g opacity={1 - board}>
              <Robot x={lerp(R7.x, R7.x - 10, board)} y={R7.y - 80 * board + hp.dy} squash={hp.squash} frame={f} face={rivetFace(s, s.after('r23') ? 'determined' : 'neutral')} talk={s.mouth('rivet')} pose={s.after('r22') && !s.after('r23') ? ['shrug', 'shrug'] : ['down', 'down']} look={{x: 0.8, y: 0}} lifeJacket={jacketPop > 0.5} scale={1 - 0.1 * board} />
            </g>
          )}
          <BusStop x={1000} y={1040} />
        </>
      }
    >
      <Bus x={busX} y={950} frame={f} door={door} roll={busX}>
        {inBus && (
          <g clipPath="url(#busWin)">
            <defs>
              <clipPath id="busWin">
                <rect x={-230} y={-370} width={120} height={120} rx={16} />
              </clipPath>
            </defs>
            <Robot x={-170} y={-170} frame={f} face="happy" scale={0.5} pose={['down', 'wave']} lifeJacket />
          </g>
        )}
      </Bus>
      {f >= s.cue('jacket') && f < s.cue('jacket') + 30 && <Sparkles x={R7.x} y={R7.y - 220} t={f - s.cue('jacket')} r={70} color="#ffb36b" />}
      {f >= bo.start && f < bo.start + 30 && <SoundWordWorld x={busX + 300} y={600} t={f - bo.start} text="VROOM!" />}
    </Stage>
  );
};
