// Which pose, face and side every character shows at every moment.
// Places, times and events come from story.ts.
import { ANGRY_RUN, BALANCE, CHEER_FRONT, CROUCH, FILMING, FILMING_RUN, FRIEND, HEAD, JUMP, RIVAL, RUN, RUNNER, RUN_FRONT, SIT, STAND, STAND_FRONT, STRIDE, mix3, type Face, type Pose, type Pose3 } from "what-if-kit/characters";
import type { V3, World } from "what-if-kit/world";
import { momentOf, type Moment } from "./story";
import { W, cut, smooth } from "./times";
type Who = "hero" | "rival" | "friend";
/** angle is only given when the kit should not find it itself */
type Drawing = { pose: Pose; face?: Face; angle?: number };
export type Appearance = Drawing & { who: Who; at: V3; face: Face; gaze: number; heading: number };
const SIZE = 1.05, METERS = HEAD * SIZE, RAD = Math.PI / 180;
/** Leg counter from the way over the ground (meters), so no shoe slides. short = length of a step compared to a full one. */
const phase = (way: number, short = 1) => ((way / (STRIDE * METERS)) * 2 * Math.PI) / short;
/** Put the feet on a slope (height per meter) and shorten the steps. */
const onSlope = (p: Pose3, slope: number, short = 1): Pose3 => {
  const w = Math.atan(slope);
  const c = Math.cos(w);
  const s = Math.sin(w);
  const b = (q: Pose3["legL"]): Pose3["legL"] => {
    const z = q.ankle[2] * short, y = q.ankle[1], o = 0.115 * s;
    return { ...q, ankle: [q.ankle[0], y * c + z * s, z * c - y * s + o] as V3, foot: q.foot + w * 0.9 };
  };
  return { ...p, lift: p.lift - 0.1 * Math.abs(s), lean: p.lean + 0.12 * s, legL: b(p.legL), legR: b(p.legR) };
};
/** Jump with bending before (from k = -0.35) and absorbing after it (until 1.6). */
const flight = (T: number, begin: number, on: number) => (T - begin) / (on - begin);
const heroDrawing = (s: string, T: number, st: Moment): Drawing => {
  const q = cut(s), h = st.hero, way = h.way ?? 0, slope = h.slope ?? 0;
  if (s === "slide") {
    const b = W("slide") + 0.42, c = W("stop") + 0.06, sits = SIT(RUNNER, Math.sin(T * 9));
    return { pose: T < b ? sits : T < c - 0.147 ? mix3(sits, RUN(phase(h.p[2])), smooth((T - b) / 0.2)) : JUMP(flight(T, c, c + 0.42)) };
  }
  if (s === "firstLog") {
    const b = q.from, dr = W("turns"), on = W("shoe") + 0.35, j = W("jump");
    if (T < b + 0.25) return { pose: JUMP(flight(T, b - 0.42, b)) };
    if (T > j - 0.217) return { pose: JUMP(flight(T, j, j + 0.62)) };
    const d = smooth((T - dr) / 0.12) * (1 - smooth((T - on) / 0.25));
    return { pose: d > 0 ? mix3(BALANCE(T, T > on ? on : b), RUN((T - dr) * 19, { lean: 0.1, arms: 0.35, raise: 0.35, spread: 0.5 }), d * 0.85) : BALANCE(T, T > on ? on : b) };
  }
  if (s === "secondLog") {
    const j0 = W("jump"), b = j0 + 0.62, j = q.until - 0.24, since = T > W("right") ? W("right") : T > W("left") ? W("left") : b;
    if (T < b + 0.25) return { pose: JUMP(flight(T, j0, b)) };
    if (T > j - 0.175) return { pose: JUMP(flight(T, j, j + 0.5)) };
    return { pose: BALANCE(T, since) };
  }
  if (s === "overtake") {
    const c = W("jump", 2), d = c + 0.44;
    return { pose: T < c - 0.154 ? BALANCE(T, q.from - 0.3) : T < d + 0.06 ? JUMP(flight(T, c, d)) : mix3(JUMP(1.12), onSlope(RUN(phase(way)), slope), smooth((T - d - 0.06) / 0.12)) };
  }
  if (s === "finish") {
    const p = RUN_FRONT(T * 16);
    return T > W("you're", 3) + 0.06 ? { pose: CHEER_FRONT(T * 14), face: "smirk" } : { pose: { ...p, lean: p.lean + 0.05 } };
  }
  if (s === "lookBack") {
    const dr = W("turn") + 0.1, FRAME = 1 / 30;
    return T < dr ? { pose: STAND_FRONT } : T < dr + 2 * FRAME ? { pose: STAND(T), angle: 90 } : { pose: STAND(T) };
  } // turning around in two frames, never by getting thinner
  const k = h.short ?? 1;
  const tired = s === "threeSteps" && T > W("steals") - 0.1;
  const p = onSlope(RUN(phase(way, k), tired ? { lean: 0.34, arms: 1.1, raise: 0.8 } : {}), slope, k);
  return { pose: p, face: tired ? "strained" : undefined };
};
const rivalDrawing = (s: string, T: number, st: Moment): Drawing => {
  const h = st.rival;
  if (s === "favorite") {
    const a = W("favorite") + 0.42, b = W("already") + 0.42;
    return { face: "angry", pose: T < a - 0.15 ? mix3(onSlope(RUN(phase(h.way ?? 0, 0.62), { ...ANGRY_RUN, lean: 0.2 }), 0, 0.62), CROUCH(0, 0.45), smooth((T - a + 0.28) / 0.13)) : T < b + 0.25 ? JUMP(flight(T, a, b)) : BALANCE(T, b) };
  }
  return { pose: h.pose ?? STAND(T) };
};
/** The friend stands and films, later she runs along. */
const friendDrawing = (s: string, T: number, f: NonNullable<Moment["friend"]>): Drawing => {
  if (s === "ramp") return { pose: FILMING(FRIEND, T) };
  if (s === "treadmill") return { pose: FILMING(FRIEND, T, "side") };
  return { pose: onSlope(FILMING_RUN(FRIEND, phase(f.way ?? 0, 0.72)), f.slope ?? 0, 0.72) };
};
/** Everybody we see at the moment T. */
export const appearances = (s: string, T: number): Appearance[] => {
  const st = momentOf(s, T), all: Appearance[] = [];
  if (st.hero.here) {
    const b = heroDrawing(s, T, st), turned = s === "lookBack" && T > W("turn") + 0.1;
    all.push({ ...b, who: "hero", at: st.hero.p, face: b.face ?? st.hero.face, gaze: 0.02, heading: turned ? 180 : 0 });
  }
  if (st.rival.here) {
    const b = rivalDrawing(s, T, st);
    all.push({ ...b, who: "rival", at: st.rival.p, face: b.face ?? st.rival.face, gaze: 0.03, heading: 0 });
  }
  if (st.friend) {
    const { p, way } = st.friend, [x, , z] = st.hero.p;
    all.push({ ...friendDrawing(s, T, st.friend), who: "friend", at: p, face: "cheer", gaze: 0, heading: way === undefined ? Math.atan2(x - p[0], z - p[2]) / RAD : 0 }); // standing she looks at the runner, running she looks ahead
  }
  return all;
};

/** Put the three characters into the world. Returns a function that shows everybody at the moment T. */
export const company = (w: World) => {
  const players = { hero: w.actor(RUNNER), rival: w.actor(RIVAL), friend: w.actor(FRIEND) };
  return (shot: string, T: number) => {
    for (const a of appearances(shot, T)) {
      const flat = "shoulder" in a.pose.armL; // poses in space turn the whole head instead of the eyes
      players[a.who].show({ at: a.at, heading: a.heading, size: SIZE, pose: a.pose, face: a.face, gaze: flat ? a.gaze : 0, wind: T * 2.7, pull: a.who === "hero" ? 0.35 : 0, angle: a.angle });
    }
  };
};
