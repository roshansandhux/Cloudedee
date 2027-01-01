// All poses. A pose is only numbers, so you can blend poses, change one arm, or write your own.
import { type Held, ROPE } from "./hands";
import { type Look } from "./look";
import { ANKLE, LEG_EXTRA, type P, type V3, clamp, makeView, smooth, vUnit } from "./pen";
import { armTo, onRope } from "./skeleton";

/** Flat poses for the front view. Points are in heads, (0, 0) is the ground between the shoes. An arm goes shoulder, elbow, hand.
 *  holds = the thing in a hand of the kind "grip", bend = how much a rope rises to both sides of the fist. */
export type Arm = { shoulder: P; elbow: P; hand: P; kind: HandKind; turn?: number; bend?: number; holds?: Held };

export type Leg = { hip: P; knee: P; ankle: P; foot?: number; front?: boolean; pointed?: number };

export type FrontPose = { lift: number; lean: number; head: P; tilt: number; armL: Arm; armR: Arm; legL: Leg; legR: Leg };

export type HandKind = "open" | "fist" | "grip" | "relaxed" | "phone";

/** Poses in space. x = to the right as seen from the front, y = up, z = where the figure looks. upper and lower are directions (length does not matter), turn = hand against forearm, reach = stretch, behindHead = the big head covers this arm, holds = the thing in a hand of the kind "grip". */
export type Arm3 = { upper: V3; lower: V3; kind: HandKind; turn?: number; reach?: number; behindHead?: boolean; holds?: Held };

/** ankle in space, foot = tilt of the sole (minus = heel up), toeOut = toes to the outside, pole = where the knee points. */
export type Leg3 = { ankle: V3; foot: number; toeOut?: number; pole?: V3 };

/** armL and legL are always the near side, armR and legR the far side.
 *  lift = hips up or down, forward = hips to the front, lean = upper body to the front, sideLean, twist, hunch, nod and tilt = head. rope = both hands hold a rope at this height in the picture, ropeSlope = how steep it is there (found automatically for a level rope). */
export type Pose3 = {
  lift: number;
  forward: number;
  lean: number;
  sideLean: number;
  twist: number;
  hunch: number;
  head: V3;
  nod: number;
  tilt: number;
  armL: Arm3;
  armR: Arm3;
  legL: Leg3;
  legR: Leg3;
  sits?: boolean;
  rope?: number;
  ropeSlope?: number;
};

/** front3 = a pose in space seen from the front. */
export type ViewName = "front3" | "threeQuarter" | "side" | "back";

/** Short ways to write an arm and a leg. */
export const A = (s: P, e: P, h: P, kind: Arm["kind"] = "open", turn = 0, bend?: number, holds?: Held): Arm => ({ shoulder: s, elbow: e, hand: h, kind, turn, bend, holds }),
  B = (h: P, k: P, f: P, foot = 0, front = false, pointed = 0): Leg => ({ hip: h, knee: k, ankle: f, foot, front, pointed });

/** Standing, arms open. */
export const STAND_FRONT: FrontPose = {
  lift: 0,
  lean: 0,
  head: [-0.02, 2.16],
  tilt: 0,
  armL: A([-0.33, 1.53], [-0.75, 1.31], [-1.06, 1.62], "open", 0.18),
  armR: A([0.33, 1.53], [0.75, 1.29], [1.09, 1.57], "open", -0.14),
  legL: B([-0.16, 0.92], [-0.19, 0.55], [-0.185, ANKLE]),
  legR: B([0.16, 0.92], [0.19, 0.55], [0.185, ANKLE]),
};

/** Low, ready to jump or just landed. */
export const LOW_FRONT: FrontPose = {
  lift: -0.33,
  lean: 0.03,
  head: [0.0, 2.08],
  tilt: 0.03,
  armL: A([-0.33, 1.53], [-0.8, 1.52], [-1.13, 1.86], "open", 0.1),
  armR: A([0.33, 1.53], [0.8, 1.5], [1.16, 1.81], "open", -0.1),
  legL: B([-0.16, 0.92], [-0.46, 0.53], [-0.28, ANKLE]),
  legR: B([0.16, 0.92], [0.46, 0.53], [0.28, ANKLE]),
};

/** Big leap: one knee up in front, the other leg stretched behind. s = which leg. */
export const LEAP_FRONT = (s: 1 | -1): FrontPose => {
  const v = B([s * 0.16, 0.92], [s * 0.41, 0.85], [s * 0.27, 0.47], 0, true, 0.2),
    h = B([-s * 0.16, 0.92], [-s * 0.33, 0.56], [-s * 0.54, 0.2], 0, false, 0.6),
    high: P[] = [
      [0.33, 1.53],
      [0.72, 1.72],
      [0.92, 2.14],
    ],
    deep: P[] = [
      [0.33, 1.53],
      [0.78, 1.34],
      [1.16, 1.2],
    ],
    m = (p: P, q: number): P => [p[0] * q, p[1]];
  return {
    lift: 0.04,
    lean: s * 0.13,
    head: [s * 0.03, 2.17],
    tilt: -s * 0.06,
    armL: s > 0 ? A(m(high[0], -1), m(high[1], -1), m(high[2], -1), "open", 0.0) : A(m(deep[0], -1), m(deep[1], -1), m(deep[2], -1), "open", 0.12),
    armR: s > 0 ? A(deep[0], deep[1], deep[2], "open", -0.12) : A(high[0], high[1], high[2], "open", 0),
    legL: s > 0 ? h : v,
    legR: s > 0 ? v : h,
  };
};

/** Running toward us. ph keeps counting, 2 PI = two steps. */
export const RUN_FRONT = (ph: number): FrontPose => {
  const a = Math.sin(ph),
    l = Math.max(0, a),
    r = Math.max(0, -a),
    z = Math.cos(ph * 2);
  return {
    lift: -0.1 + 0.035 * z,
    lean: a * 0.06,
    head: [a * 0.02, 2.14 - 0.012 * z],
    tilt: -a * 0.05,
    armL: A([-0.33, 1.53], [-0.7, 1.24 + r * 0.16], [-0.96 + l * 0.05, 1.5 + r * 0.38], "open", 0.16),
    armR: A([0.33, 1.53], [0.7, 1.24 + l * 0.16], [0.96 - r * 0.05, 1.5 + l * 0.38], "open", -0.16),
    legL: B([-0.16, 0.92], [-0.23 - l * 0.06, 0.5 + l * 0.28], [-0.185, ANKLE + l * 0.33], 0, l > r, l * 0.35),
    legR: B([0.16, 0.92], [0.23 + r * 0.06, 0.5 + r * 0.28], [0.185, ANKLE + r * 0.33], 0, r > l, r * 0.35),
  };
};

/** Rolled up for a somersault. */
export const TUCK_FRONT: FrontPose = {
  lift: -LEG_EXTRA,
  lean: 0,
  head: [0, 1.98],
  tilt: 0.1,
  armL: A([-0.33, 1.5], [-0.66, 1.15], [-0.35, 0.95], "fist"),
  armR: A([0.33, 1.5], [0.66, 1.15], [0.35, 0.95], "fist"),
  legL: B([-0.17, 0.95], [-0.2, 1.19], [-0.17, 0.7], 0, true, 0.15),
  legR: B([0.17, 0.95], [0.2, 1.19], [0.17, 0.7], 0, true, 0.15),
};

/** Where the two fists hold the rope in HANG_FRONT, in heads beside and above the feet. A rope in the world has to run exactly through these two points. */
export const ROPE_HANDS: [P, P] = [[0.5, 1.735], [1.165, 1.787]];
/** Slope of the rope left and right of each fist: his weight pulls it down, outside it rises. */
export const ROPE_SLOPES: [P, P] = [[-0.26, 0.078], [0.078, 0.33]];
const ropeTurn = ROPE_SLOPES.map((q) => (Math.atan(q[0]) + Math.atan(q[1])) / 2),
  ropeBend = ROPE_SLOPES.map((q) => (Math.atan(q[1]) - Math.atan(q[0])) / 2);
/** Holding on to a rope next to the head while the feet slip. pull = 0 to 1. */
export const HANG_FRONT = (ph: number, pull: number): FrontPose => {
  const a = Math.sin(ph),
    l = Math.max(0, a),
    r = Math.max(0, -a),
    lift = -0.015 + 0.02 * Math.cos(ph * 2) - pull * 0.05,
    lean = -0.04 + a * 0.035,
    c = Math.cos(lean),
    s = Math.sin(lean),
    rope = ([x, y0]: P): P => {
      const y = y0 - (0.92 + lift + LEG_EXTRA);
      return [x * c + y * s, 0.92 - x * s + y * c];
    }; // the hands stay exactly on the rope, no matter how the upper body swings
  return {
    lift,
    lean,
    head: [-0.04 + a * 0.03, 2.2 - pull * 0.05],
    tilt: a * 0.04 - pull * 0.08,
    armL: A([-0.41, 1.49], [0.15, 1.33 - lift * 0.4], rope(ROPE_HANDS[0]), "grip", ropeTurn[0] - lean, ropeBend[0], ROPE),
    armR: A([0.43, 1.49], [1.0, 1.22 - lift * 0.4], rope(ROPE_HANDS[1]), "grip", ropeTurn[1] - lean, ropeBend[1], ROPE),
    legL: B([-0.175, 0.92], [-0.235 - l * 0.05, 0.56 + l * 0.17], [-0.215 + a * 0.02, ANKLE + l * 0.26], 0, l > r, l * 0.2),
    legR: B([0.175, 0.92], [0.26 + r * 0.06, 0.56 + r * 0.17], [0.245 + a * 0.02, ANKLE + r * 0.26], 0, r > l, r * 0.2),
  };
};

export const mp = (a: P, b: P, t: number): P => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t],
  mz = (a = 0, b = 0, t = 0) => a + (b - a) * t;

/** Blend two flat poses. The forearm turns around the elbow, otherwise it would shrink on the way. */
export const mix = (a: FrontPose, b: FrontPose, t: number): FrontPose => {
  const turned = (p: Arm, q: Arm): P => {
      const u: P = [p.hand[0] - p.elbow[0], p.hand[1] - p.elbow[1]],
        v: P = [q.hand[0] - q.elbow[0], q.hand[1] - q.elbow[1]],
        w0 = Math.atan2(u[1], u[0]),
        e = mp(p.elbow, q.elbow, t);
      let d = Math.atan2(v[1], v[0]) - w0;
      d -= Math.round(d / 6.28318) * 6.28318;
      if (Math.abs(d) > 1.9 && Math.cos(w0 + d / 2) * e[0] < 0) d -= Math.sign(d) * 6.28318;
      const w = w0 + d * t,
        l = mz(Math.hypot(u[0], u[1]), Math.hypot(v[0], v[1]), t);
      return [e[0] + Math.cos(w) * l, e[1] + Math.sin(w) * l];
    },
    m = (p: Arm, q: Arm): Arm => ({
      shoulder: mp(p.shoulder, q.shoulder, t),
      elbow: mp(p.elbow, q.elbow, t),
      hand: turned(p, q),
      kind: t < 0.5 ? p.kind : q.kind,
      turn: mz(p.turn, q.turn, t),
      bend: (t < 0.5 ? p : q).bend,
      holds: (t < 0.5 ? p : q).holds,
    }),
    n = (p: Leg, q: Leg): Leg => ({
      hip: mp(p.hip, q.hip, t),
      knee: mp(p.knee, q.knee, t),
      ankle: mp(p.ankle, q.ankle, t),
      foot: mz(p.foot, q.foot, t),
      pointed: mz(p.pointed, q.pointed, t),
      front: t < 0.5 ? p.front : q.front,
    });
  return {
    lift: mz(a.lift, b.lift, t),
    lean: mz(a.lean, b.lean, t),
    head: mp(a.head, b.head, t),
    tilt: mz(a.tilt, b.tilt, t),
    armL: m(a.armL, b.armL),
    armR: m(a.armR, b.armR),
    legL: n(a.legL, b.legL),
    legR: n(a.legR, b.legR),
  };
};

/** Running toward us with both arms up. */
export const CHEER_FRONT = (ph: number): FrontPose => {
  const p = RUN_FRONT(ph),
    a = Math.sin(ph),
    q = Math.cos(ph * 2);
  return {
    ...p,
    armL: A([-0.33, 1.54], [-0.8, 1.8 + 0.04 * a], [-1.08 + 0.05 * a, 2.28 + 0.05 * q], "open", -0.08),
    armR: A([0.33, 1.54], [0.82, 1.78 - 0.04 * a], [1.16 + 0.05 * a, 2.24 + 0.05 * q], "open", 0.08),
  };
};

/** Poses as plain numbers, so they can be blended. */
export const armNumbers = (a: Arm3): number[] => [...vUnit(a.upper), ...vUnit(a.lower), a.turn ?? 0, a.reach ?? 1],
  legNumbers = (b: Leg3, s: 1 | -1): number[] => [...b.ankle, b.foot, b.toeOut ?? 0.12, ...(b.pole ?? [s * 0.12, 0, 1])];

export const flatten = (p: Pose3): number[] => [
  p.lift,
  p.forward,
  p.lean,
  p.sideLean,
  p.twist,
  p.hunch,
  ...p.head,
  p.nod,
  p.tilt,
  ...armNumbers(p.armL),
  ...armNumbers(p.armR),
  ...legNumbers(p.legL, -1),
  ...legNumbers(p.legR, 1),
];

export const unflatten = (n: number[], v: Pose3): Pose3 => {
  const a = (i: number, { kind, behindHead, holds }: Arm3): Arm3 => ({
      upper: n.slice(i, i + 3) as V3,
      lower: n.slice(i + 3, i + 6) as V3,
      turn: n[i + 6],
      reach: n[i + 7],
      kind,
      behindHead,
      holds,
    }),
    b = (i: number): Leg3 => ({ ankle: n.slice(i, i + 3) as V3, foot: n[i + 3], toeOut: n[i + 4], pole: n.slice(i + 5, i + 8) as V3 });
  return {
    lift: n[0],
    forward: n[1],
    lean: n[2],
    sideLean: n[3],
    twist: n[4],
    hunch: n[5],
    head: n.slice(6, 9) as V3,
    nod: n[9],
    tilt: n[10],
    armL: a(11, v.armL),
    armR: a(19, v.armR),
    legL: b(27),
    legR: b(35),
  };
};

/** Blend two poses in space. Arms and legs keep their length. */
export const mix3 = (a: Pose3, b: Pose3, t: number): Pose3 => {
  const x = flatten(a),
    y = flatten(b);
  return unflatten(
    x.map((q, i) => q + (y[i] - q) * t),
    t < 0.5 ? a : b,
  );
};

/** Key poses joined softly: no stop at the keys, no overshoot, standing feet stay where they are. */
export const sequence = (s: [number, Pose3][], t: number): Pose3 => {
  const n = s.length;
  if (t <= s[0][0]) return s[0][1];
  if (t >= s[n - 1][0]) return s[n - 1][1];
  let i = 0;
  while (t > s[i + 1][0]) i++;
  const f = s.map((q) => flatten(q[1])),
    h = (j: number) => s[j + 1][0] - s[j][0],
    m = (j: number, c: number) => {
      if (j === 0 || j === n - 1) return 0;
      const a = (f[j][c] - f[j - 1][c]) / h(j - 1),
        b = (f[j + 1][c] - f[j][c]) / h(j);
      if (a * b <= 0) return 0;
      const w1 = 2 * h(j) + h(j - 1),
        w2 = h(j) + 2 * h(j - 1);
      return (w1 + w2) / (w1 / a + w2 / b);
    },
    x = (t - s[i][0]) / h(i),
    x2 = x * x,
    x3 = x2 * x;
  return unflatten(
    f[i].map(
      (v, c) => v * (2 * x3 - 3 * x2 + 1) + m(i, c) * h(i) * (x3 - 2 * x2 + x) + f[i + 1][c] * (3 * x2 - 2 * x3) + m(i + 1, c) * h(i) * (x3 - x2),
    ),
    x < 0.5 ? s[i][1] : s[i + 1][1],
  );
};

/** Way of the ball of the foot per step cycle. STRIDE is that way in heads: speed = STRIDE x cycles per second (x 0.637 x size for meters). */
export const HOLD = 0.36,
  REACH = 0.44,
  REAR = -0.5;

export const STRIDE = (REACH - REAR) / HOLD;

/** One foot over a step cycle u (0 = touches down). On the ground it moves back at a perfectly even speed, that is why it does not slide. */
export const footCycle = (u0: number, raise: number): { z: number; y: number; w: number } => {
  const u = ((u0 % 1) + 1) % 1,
    ground = (q: number) => {
      const w = q < 0.07 ? 0.2 * (1 - smooth(q / 0.07)) : q < 0.15 ? 0 : -1.05 * Math.pow((q - 0.15) / (HOLD - 0.15), 1.5),
        zb = REACH - STRIDE * q,
        d = w > 0 ? -0.12 : 0.26;
      return { z: zb - 0.15 + d - d * Math.cos(w) - ANKLE * Math.sin(w), y: ANKLE * Math.cos(w) - d * Math.sin(w), w };
    };
  if (u <= HOLD) return ground(u);
  const e = 0.002,
    a = ground(HOLD),
    a1 = ground(HOLD - e),
    z = ground(0),
    z1 = ground(e),
    k: [number, number, number, number][] = [
      [HOLD, a.z, a.y, a.w],
      [0.48, -0.66, 0.34 + 0.16 * raise, -1.35],
      [0.62, -0.34, 0.44 + 0.16 * raise, -1.0],
      [0.77, 0.24, 0.4 + 0.12 * raise, -0.25],
      [0.9, 0.55, 0.3, 0.2],
      [1, z.z, z.y, z.w],
    ];
  let i = 0;
  while (i < k.length - 2 && u > k[i + 1][0]) i++;
  const h = k[i + 1][0] - k[i][0],
    m = (j: number, c: 1 | 2 | 3): number =>
      j === 0
        ? [0, a.z - a1.z, a.y - a1.y, a.w - a1.w][c] / e
        : j === k.length - 1
          ? ([0, z1.z - z.z, z1.y - z.y, z1.w - z.w][c] / e) * (c === 1 ? 1 : 0.4)
          : (k[j + 1][c] - k[j - 1][c]) / (k[j + 1][0] - k[j - 1][0]),
    x = (u - k[i][0]) / h,
    x2 = x * x,
    x3 = x2 * x,
    v = (c: 1 | 2 | 3) =>
      k[i][c] * (2 * x3 - 3 * x2 + 1) + m(i, c) * h * (x3 - 2 * x2 + x) + k[i + 1][c] * (3 * x2 - 2 * x3) + m(i + 1, c) * h * (x3 - x2);
  return { z: v(1), y: v(2), w: v(3) };
};

/** Ways to change the run. */
export type RunStyle = { lean?: number; arms?: number; raise?: number; spread?: number; across?: [number, number]; bend?: number };

/** Running with fists. ph keeps counting, 2 PI = two steps. */
export const RUN = (ph: number, o: RunStyle = {}): Pose3 => {
  const { lean = 0.24, arms = 1, raise = 1, spread = 0, across = [0.3, 0.3], bend = 1.6 } = o,
    u = ph / 6.28318,
    a = footCycle(u, raise),
    c = footCycle(u + 0.5, raise),
    f = -Math.cos(6.28318 * (u - 0.9)) * arms,
    arm = (v: number, s: 1 | -1): Arm3 => {
      const alpha = 0.02 + 0.86 * v,
        be = alpha + bend + 0.1 * v;
      return {
        upper: [s * (0.24 + spread), -Math.cos(alpha), Math.sin(alpha)],
        lower: [-s * across[s < 0 ? 0 : 1] * (0.6 + 0.4 * v), -Math.cos(be), Math.sin(be)],
        kind: "fist",
        turn: 0.12,
      };
    },
    h = Math.cos(12.56637 * (u - 0.16));
  return {
    lift: -0.075 - 0.04 * h,
    forward: -0.02,
    lean: lean + 0.02 * h,
    sideLean: 0.025 * f,
    twist: 0.24 * f,
    hunch: 0.05,
    head: [0, 2.12, 0.05],
    nod: 0.1,
    tilt: 0.03 + 0.012 * h,
    armL: arm(f, -1),
    armR: arm(-f, 1),
    legL: { ankle: [-0.1, a.y, a.z], foot: a.w, toeOut: 0.08 },
    legR: { ankle: [0.1, c.y, c.z], foot: c.w, toeOut: 0.08 },
  };
};

/** Lower, wider, fists further out. Good for the strong body. */
export const ANGRY_RUN: RunStyle = { lean: 0.3, spread: 0.12, raise: 0.8, across: [0.5, -0.12], bend: 1.52, arms: 0.85 };

/** Balancing low, arms to the side. w = wobble from -1 to 1, deep = 0 to 1. */
export const CROUCH = (w = 0, deep = 0.6): Pose3 => ({
  lift: -0.12 - 0.22 * deep,
  forward: -0.05 - 0.07 * deep,
  lean: 0.16 + 0.16 * deep + 0.05 * w,
  sideLean: 0.09 * w,
  twist: 0.1 * w,
  hunch: 0.05,
  head: [0, 2.13, 0.03],
  nod: 0.08,
  tilt: -0.02 - 0.07 * w,
  armL: { upper: [-0.8, -0.28 + 0.2 * w, -0.5], lower: [-0.34, 0.86 + 0.1 * w, 0.05], kind: "open", turn: -0.05 },
  armR: { upper: [0.56, -0.36 - 0.24 * w, 0.72], lower: [0.46, 0.4 - 0.4 * w, 0.62], kind: "open", turn: 0.1 },
  legL: { ankle: [-0.17, ANKLE, -0.07], foot: 0, toeOut: 0.2, pole: [-0.3, 0, 1] },
  legR: { ankle: [0.17, ANKLE, 0.09], foot: 0, toeOut: 0.2, pole: [0.3, 0, 1] },
});

/** Balancing after a landing at `since` seconds: catches itself, then settles. */
export const BALANCE = (t: number, since = 0): Pose3 => {
  const d = Math.max(0, t - since),
    w = Math.sin(d * 9) * Math.exp(-d * 1.1);
  return CROUCH(w, 0.45 + 0.55 * Math.exp(-d * 5));
};

export const TAKEOFF: Pose3 = {
  ...CROUCH(0, 1),
  lift: -0.36,
  forward: -0.16,
  lean: 0.5,
  nod: 0.02,
  armL: { upper: [-0.45, -0.35, -0.85], lower: [-0.3, 0.0, -0.95], kind: "open", turn: 0.1 },
  armR: { upper: [0.3, -0.62, -0.6], lower: [0.3, -0.6, -0.4], kind: "open" },
};

export const leap = (s: 1 | -1, ph: number): Pose3 => {
  const v: Leg3 = { ankle: [0, 0.46 - 0.12 * ph, 0.5 + 0.14 * ph], foot: 0.0 + 0.2 * ph, toeOut: 0.08 },
    h: Leg3 = { ankle: [0, 0.34 + 0.1 * ph, -0.72 + 0.14 * ph], foot: -1.05, toeOut: 0.08 },
    x = (b: Leg3, q: number): Leg3 => ({ ...b, ankle: [q * 0.12, b.ankle[1], b.ankle[2]] });
  return {
    lift: 0.05,
    forward: 0,
    lean: 0.24 - 0.04 * ph,
    sideLean: 0,
    twist: s * 0.16,
    hunch: 0.03,
    head: [0, 2.14, 0.03],
    nod: 0.08,
    tilt: 0.02,
    armL: { upper: s < 0 ? [-0.72, 0.1, -0.62] : [-0.6, 0.02, 0.66], lower: s < 0 ? [-0.36, 0.86, -0.12] : [-0.1, 0.92, 0.2], kind: "open" },
    armR: { upper: s < 0 ? [0.5, -0.1, 0.8] : [0.7, -0.12, 0.6], lower: s < 0 ? [0.3, 0.55, 0.7] : [0.5, 0.42, 0.66], kind: "open" },
    legL: x(s > 0 ? h : v, -1),
    legR: x(s > 0 ? v : h, 1),
  };
};

export const LANDING: Pose3 = {
  ...CROUCH(0, 0.35),
  lift: -0.12,
  forward: -0.1,
  lean: 0.2,
  armL: { upper: [-0.75, 0.12, -0.5], lower: [-0.35, 0.9, 0.05], kind: "open" },
  armR: { upper: [0.55, 0.0, 0.78], lower: [0.45, 0.6, 0.55], kind: "open" },
};

/** Long jump: k < 0 bend down (from -0.35), 0 take-off, 1 landing, until 1.6 absorb. s = which leg goes first. The way through the air comes from you, only between k = 0 and 1. */
export const JUMP = (k: number, s: 1 | -1 = -1): Pose3 => {
  const begin = mix3(TAKEOFF, leap(s, 0), 0.6);
  return sequence(
    [
      [-0.35, CROUCH(0, 0.45)],
      [-0.1, TAKEOFF],
      [0, { ...TAKEOFF, lift: -0.2, forward: -0.02, lean: 0.42 }],
      [0.12, { ...begin, lift: 0, forward: 0.02 }],
      [0.32, leap(s, 0)],
      [0.68, leap(s, 1)],
      [0.94, { ...LANDING, lift: -0.06 }],
      [1, LANDING],
      [1.16, CROUCH(0, 1)],
      [1.6, CROUCH(0, 0.45)],
    ],
    k,
  );
};

/** Holding a rope with both hands, hips out, feet slipping. pulling = 0 to 1, rope = height of the rope on the card in heads, slope = how steep it is in the picture (without it: a level rope, seen from the height of the camera). */
export const HANG_SIDE = (k: Look, ph: number, pulling = 0, rope = 2.22, slope?: number): Pose3 => {
  const f = (q: number, s: 1 | -1): Leg3 => {
      const c = Math.cos(q),
        y = Math.max(0, Math.sin(q));
      return { ankle: [s * 0.14, ANKLE + 0.12 * y, -0.16 + 0.19 * c], foot: 0.04 + 0.16 * c * (1 - y) - 0.45 * y, toeOut: 0.1 };
    },
    a = Math.sin(ph),
    c2 = Math.cos(2 * ph),
    high = clamp((rope - 2.22) * 0.35, -0.08, 0.1),
    arm: Arm3 = { upper: [0, -1, 1], lower: [0, 1, 1], kind: "grip" };
  return onRope(
    {
      lift: -0.1 + high + 0.015 * c2 - 0.05 * pulling,
      forward: -0.5 - 0.05 * pulling + 0.02 * a,
      lean: 0.18 + 0.02 * a,
      sideLean: 0,
      twist: 0.06 * a,
      hunch: 0.03,
      head: [0, 2.17, -0.07],
      nod: 0.02 + 0.07 * pulling,
      tilt: -0.03 * pulling + 0.02 * a,
      armL: arm,
      armR: arm,
      legL: f(ph, -1),
      legR: f(ph + Math.PI, 1),
      rope,
      ropeSlope: slope,
    },
    k,
    makeView(73, 0.08),
    rope,
    slope,
  );
};

/** Standing still, arms loose, breathing. t in seconds. */
export const STAND = (t = 0): Pose3 => {
  const a = Math.sin(t * 2.4);
  return {
    lift: -0.012,
    forward: 0,
    lean: 0.02 + 0.006 * a,
    sideLean: 0,
    twist: 0,
    hunch: 0.02,
    head: [0, 2.155 + 0.006 * a, 0.02],
    nod: 0.06,
    tilt: 0,
    armL: { upper: [-0.55, -1, -0.2], lower: [0.12, -1, 0.5], kind: "relaxed" },
    armR: { upper: [0.55, -1, -0.2], lower: [-0.12, -1, 0.5], kind: "relaxed" },
    legL: { ankle: [-0.18, ANKLE, 0], foot: 0, toeOut: 0.22 },
    legR: { ankle: [0.18, ANKLE, 0.02], foot: 0, toeOut: 0.22 },
  };
};

/** Filming with a phone and cheering with the other fist. from = view, so the phone never covers the face. */
export const FILMING = (k: Look, t = 0, from: ViewName = "threeQuarter"): Pose3 => {
  const a = Math.sin(t * 9),
    c = Math.cos(t * 9),
    z: V3 = from === "front3" ? [0.74, 1.86 + 0.02 * a, 0.42] : from === "back" ? [0.98, 1.9 + 0.02 * a, 0.12] : [0.3, 1.86 + 0.02 * a, 0.95],
    p: Pose3 = {
      ...STAND(0),
      lift: -0.05 + 0.022 * a,
      lean: 0.1 + 0.01 * c,
      twist: -0.08,
      head: [0, 2.14, 0.03],
      nod: 0.02,
      tilt: -0.02 + 0.025 * a,
      armL: { upper: [-0.85, -0.42 + 0.16 * a, -0.34], lower: [-0.1, 0.95, 0.12 + 0.1 * a], kind: "fist", turn: 0 },
      legL: { ankle: [-0.19, ANKLE, -0.05], foot: 0, toeOut: 0.24 },
      legR: { ankle: [0.19, ANKLE, 0.08], foot: 0, toeOut: 0.24 },
    };
  return { ...p, armR: armTo(p, k, 1, z, [0.7, -1, 0], "phone", from === "threeQuarter" ? -0.1 : 0.06) };
};

/** Running along and filming. ph like RUN, the phone stays calm. */
export const FILMING_RUN = (k: Look, ph: number): Pose3 => {
  const p: Pose3 = { ...RUN(ph, { lean: 0.15, arms: 0.65, raise: 0.6 }), twist: 0.1 * Math.sin(ph + 0.6) - 0.08 };
  return { ...p, armR: armTo(p, k, 1, [0.3, 1.86 + 0.6 * p.lift, 0.98], [0.7, -1, 0], "phone", -0.1) };
};

/** Sitting on a slope, seen from the front (view front3). Hands lie in the lap. w = sway from -1 to 1. The seat is 0.43 above the shoes and 0.5 behind them. */
export const SIT = (k: Look, w = 0): Pose3 => {
  const p: Pose3 = {
    ...STAND(0),
    sits: true,
    lift: -0.4,
    forward: 0,
    lean: 0.04,
    sideLean: 0.05 * w,
    twist: 0.05 * w,
    head: [0, 2.12, 0.04],
    nod: 0.05,
    tilt: -0.04 * w,
    legL: { ankle: [-0.25, ANKLE, 0.55], foot: 0, toeOut: 0.3, pole: [-0.55, 1, 0.6] },
    legR: { ankle: [0.25, ANKLE, 0.55], foot: 0, toeOut: 0.3, pole: [0.55, 1, 0.6] },
  };
  return {
    ...p,
    armL: armTo(p, k, -1, [-0.1 + 0.01 * w, 0.63, 0.42], [-1, -0.1, -0.1], "fist", 0.2),
    armR: armTo(p, k, 1, [0.1 + 0.01 * w, 0.63, 0.42], [1, -0.1, -0.1], "fist", -0.2),
  };
};
