// Who is where and when, and where the jets go. T = seconds of the whole film, see times.ts. All places are in meters.
import { HANG_FRONT, type Face, type FrontPose } from "what-if-kit/characters";
import { curve } from "what-if-kit/world";
import { BELT, FINISH_Y, NOZZLES, SLIDE, START, TAPE, XF, XN, beltY, heightAt, row, type Plan, type V } from "what-if-kit/world/course";
import { W, cut, lerp, smooth } from "./times";
/**
 * One runner at one moment. p = between his shoes, way = meters on the ground (drives the legs), slope = height per meter, short = length of a step compared to a full one.
 * Which pose he shows is decided in actors.ts, only hanging brings its own.
 */
export type Spot = { p: V; face: Face; here: boolean; pose?: FrontPose; way?: number; slope?: number; short?: number };
export type FriendSpot = { p: V; way?: number; slope?: number };
/** Shots that play in the front world. */
export const FRONT_SHOTS = ["hit", "sideBySide", "stillThere"];
// ---- movement ----
const gone: Spot = { p: [0, -50, 0], face: "cool", here: false }, nearLog = (k: number): V => [XN, 0, row(k)];
const runner = (p: V, more: Partial<Spot> = {}): Spot => ({ p, face: "cool", here: true, ...more });
/** Where the runners take off from the start platform, 0.4 m before the edge. */
const takeOffAt = (x: number): V => [x, START.y, START.z - 0.4];
/** In the air from a (at the time t0) to b (at t1), h = height of the jump. */
const leap = (T: number, t0: number, t1: number, a: V, b: V, h: number): V => {
  const k = Math.min(1, Math.max(0, (T - t0) / (t1 - t0)));
  return [lerp(a[0], b[0], k), lerp(a[1], b[1], k) + 4 * h * k * (1 - k), lerp(a[2], b[2], k)];
};
const wobbles = (T: number, since: number) => (T < since ? 0 : 0.35 * Math.sin((T - since) * 9) * Math.exp(-(T - since) * 1.3));
const hangs = (T: number, z: number, ph = 0): Spot => ({ p: [XF, 0, z], pose: HANG_FRONT(T * 8.2 + ph, Math.max(0, Math.sin(T * 3.1 + ph)) * 0.8), face: "scared", here: true });
/** log = [row, lane (0 near, 1 far), turn] */
export type Moment = { hero: Spot; rival: Spot; log?: [number, number, number][]; friend?: FriendSpot };
export const momentOf = (s: string, T: number): Moment => {
  const q = cut(s), l = T - q.from, u = l / (q.until - q.from), fidgets = Math.sin(T * 8.2) * 0.3;
  if (s === "favorite") {
    const a = W("favorite") + 0.42, b = W("already") + 0.42, edge = takeOffAt(XF), z = edge[2] - 1.4 + 1.4 * Math.pow(Math.min(1, T / a), 1.25);
    return { hero: gone, rival: T < a ? runner([XF, START.y, z], { face: "angry", way: z }) : runner(leap(T, a, b, edge, [XF, 0, row(1)], 0.5)), log: [[1, 1, wobbles(T, b)]] };
  }
  if (s === "slide") {
    const top: V = [XN, SLIDE.top[1] - 0.2, SLIDE.top[2] + 0.6], bottom: V = [XN, SLIDE.bottom[1] + 0.2, SLIDE.bottom[2] + 0.3], edge = takeOffAt(XN);
    const a = W("come") + 0.08, b = W("slide") + 0.42, c = W("stop") + 0.06; // he pushes off, reaches the platform, jumps
    if (T < b) {
      const k = Math.pow(Math.max(0, (T - a) / (b - a)), 1.18);
      return { hero: runner([XN, lerp(top[1], bottom[1], k), lerp(top[2], bottom[2], k)]), rival: gone };
    }
    return { hero: runner(T < c ? [XN, START.y, lerp(bottom[2], edge[2], smooth((T - b) / (c - b)))] : leap(T, c, c + 0.42, edge, nearLog(1), 0.6)), rival: gone };
  }
  if (s === "firstLog") {
    const b = q.from, dr = W("turns"), on = W("shoe") + 0.35, back = W("roll"), j = W("jump"); // he lands exactly on the cut
    const roll = 1.5 * smooth((T - dr) / (on - dr)) - 1.5 * smooth((T - back + 0.2) / 0.62) + wobbles(T, b) * 0.4;
    const turning = smooth((T - dr) / 0.12) * (1 - smooth((T - on) / 0.25));
    return { hero: runner(T < j ? [XN + 0.05 * Math.sin((T - b) * 6) * turning, 0, row(1) + 0.1 * turning * Math.sin((T - dr) * 5)] : leap(T, j, j + 0.62, nearLog(1), nearLog(2), 0.62)), rival: gone, log: [[1, 0, roll]] };
  }
  if (s === "secondLog") {
    const j0 = W("jump"), b = j0 + 0.62, j = q.until - 0.24;
    const hero = runner(T < j ? leap(T, j0, b, nearLog(1), nearLog(2), 0.62) : leap(T, j, j + 0.5, nearLog(2), nearLog(3), 0.6));
    return { hero, rival: hangs(T, row(3)), log: [[1, 0, 0.1 * Math.sin(T * 5) * Math.exp(-l)], [2, 0, wobbles(T, b) + 0.5 * smooth((T - b) / 0.5)], [3, 1, fidgets]] };
  }
  if (s === "overtake") {
    const c = W("jump", 2), d = c + 0.44, up = -0.4, down = -1.4; // height of the ramp and of the lane behind it
    let hero = runner(leap(T, c, d, nearLog(5), [XN, up, 2.2], 0.55));
    if (T >= d) {
      const z = 2.2 + (T - d) * 3.7, steep = z > 3 && z < 5.5, y = z < 3 ? up : steep ? lerp(up, down, (z - 3) / 2.5) : down;
      hero = runner([XN + (T - d) * 0.6, y, z], { way: (T - d) * 3.7 * (steep ? 1.08 : 1), slope: steep ? -0.4 : 0 });
    }
    return { hero, rival: hangs(T, row(5), 1), log: [[5, 0, wobbles(T, q.from - 0.3)], [5, 1, fidgets]] };
  }
  if (s === "finish") return { hero: runner([0, FINISH_Y + 0.05, TAPE - 0.7 + (T - q.from) * 3.5]), rival: gone };
  if (s === "lookBack") return { hero: runner([-1, FINISH_Y + 0.05, TAPE + 1], { face: T < W("turn") + 0.1 ? "cool" : "smirk" }), rival: hangs(T, row(5), 1), log: [[5, 1, fidgets]] };
  // Treadmill: the height follows the belt, the legs follow the way against the belt.
  const up = (z: number): V => [0, z > BELT.z1 + 0.2 ? FINISH_Y + 0.05 : z < BELT.z0 ? lerp(-1.4, beltY(BELT.z0) - 0.05, smooth((z - BELT.z0 + 0.5) / 0.5)) : Math.min(FINISH_Y + 0.05, beltY(z) - 0.05), z];
  const SLOPE = (BELT.y1 - BELT.y0) / (BELT.z1 - BELT.z0);
  const PER_METER = Math.hypot(1, SLOPE);
  const runs = (z: number, way: number, slope = SLOPE, short = 1): Spot => runner(up(z), { way, slope, short });
  /** The friend on the meadow. z0 = where she started to run, without it she stands still. */
  const meadow = (x: number, z: number, z0?: number): FriendSpot => ({ p: [x, heightAt(x, z), z], way: z0 === undefined ? undefined : z - z0, slope: (heightAt(x, z + 0.3) - heightAt(x, z - 0.3)) / 0.6 });
  if (s === "ramp") {
    const entry = q.from + 0.8, d = T - entry; // the moment his foot touches the belt
    const z = d < 0 ? BELT.z0 + d * 4.1 : BELT.z0 + 1.45 * d + 2.65 * 0.12 * (1 - Math.exp(-d / 0.12));
    return { hero: runs(z, d < 0 ? z : BELT.z0 + (z - BELT.z0) * PER_METER + beltWay(s, T) - beltWay(s, entry), SLOPE * smooth((z - 9) / 0.6)), rival: gone, friend: meadow(-4, 16) };
  }
  if (s === "treadmill") {
    const z = lerp(13.5, 15.5, u);
    return { hero: runs(z, z * PER_METER + beltWay(s, T)), rival: gone, friend: meadow(-4.5, 18) };
  }
  const atTheRope = (): Spot => hangs(T, row(5), 1); // still hanging on the rope where the runner overtook him
  if (s === "crowd") {
    const z = lerp(20, 23, u);
    return { hero: runs(z, z * PER_METER + beltWay(s, T)), rival: gone };
  }
  if (s === "threeSteps") {
    const z = curve([[q.from, 24], [W("three"), 24.5], [W("steps") + 0.42, 26.5], [W("steals"), 26.5], [W("two") + 0.22, 25.6], [q.until, 26]], T);
    return { hero: runs(z, z * PER_METER + beltWay(s, T)), rival: atTheRope(), log: [[5, 1, fidgets]], friend: meadow(-3.5, lerp(21, 23.5, u), 21) };
  }
  if (s === "fiveMeters") {
    const z = lerp(TAPE - 6, TAPE - 5, u);
    return { hero: runs(z, z * PER_METER + beltWay(s, T)), rival: atTheRope(), log: [[5, 1, fidgets]], friend: meadow(-3.5, lerp(27.5, 29, u), 27.5) };
  }
  // over the 3 meter line on "three", over the 1 meter line on "one"
  const z = curve([[q.from, TAPE - 4.2], [W("three", 2) + 0.12, TAPE - 3], [W("one", 3) + 0.06, TAPE - 1], [q.until, TAPE - 0.3]], T);
  return { hero: runs(z, z, 0, 0.8), rival: gone };
};
/** Way of the belt against the runner in meters. On "steals" it pulls for a moment. */
export const beltWay = (s: string, T: number): number => {
  const S = (x: number) => (x <= 0 ? 0 : x >= 1 ? x - 0.5 : x * x * x - (x * x * x * x) / 2);
  const a = W("steals") - 0.05;
  const b = W("two") + 0.2;
  return 3.2 * T + (s === "threeSteps" ? 2.6 * 0.15 * (S((T - a) / 0.15) - S((T - b) / 0.15)) : 0);
};
// ---- jets: how far (0 to 1) and how strong ----
export type Jet = { w: number; on: number };
const after = (T: number, t0: number) => (T >= t0 ? 1 : 0);
/** d = which nozzle, see NOZZLES: 0 and 1 stand on the left, 2 and 3 on the right. A jet between the camera and a face is switched off. */
export const jets = (s: string, T: number, d: number): Jet => {
  const l = T - cut(s).from, calm = 0.45 + 0.28 * Math.sin(T * 2.1 + d * 1.9), off = { w: 0, on: 0 };
  if (s === "favorite" || s === "slide") return d === 0 || d === 2 ? off : { w: calm, on: 1 };
  if (s === "firstLog") return d === 2 ? { w: 0.1, on: 1 } : off;
  if (s === "secondLog") return off; // here the two strong jets shoot
  if (s === "overtake") return { w: curve([[0, d % 2 ? 0.3 : 0.8], [1.3, d % 2 ? 0.9 : 0.3]], l), on: 1 };
  return { w: calm, on: 1 };
};
const [LEFT, , RIGHT] = NOZZLES;
/** Two strong jets across the picture, 0 from the left on "left", 1 from the right on "right". They pass in front of the runner, below his face. */
export const CROSS_JETS: { a: V; z: V; high: number }[] = [
  { a: [LEFT[0] + 0.4, 0.8, LEFT[1]], z: [0.5, -1.1, -7], high: 0.5 },
  { a: [RIGHT[0] - 0.4, 0.8, RIGHT[1]], z: [-3.2, -1.1, -7.5], high: 1.8 },
];
export const crossJet = (s: string, T: number, i: number): number => (s !== "secondLog" ? 0 : i ? after(T, W("right") - 0.12) : after(T, W("left") - 0.12) * (1 - after(T, W("right") - 0.2)));
/** How wild the crowd jumps. */
export const cheer = (s: string, T: number) => (s === "crowd" ? 1 + 3.2 * smooth((T - W("crowd") + 0.2) / 0.3) : s === "finish" ? 4 : s === "threeSteps" || s === "fiveMeters" || s === "lastMeter" ? 2 : 1);
/** In which row the rival hangs on the rope. */
const hangsIn = (s: string) => (s === "secondLog" ? 3 : ["overtake", "threeSteps", "fiveMeters", "lookBack"].includes(s) ? 5 : 0);
/** Everything the world has to know about this scene. */
export const PLAN: Plan = { jets, hangs: hangsIn, crossJets: CROSS_JETS, crossJet, beltWay, cheer, tear: W("you're", 3) + 0.1 };
