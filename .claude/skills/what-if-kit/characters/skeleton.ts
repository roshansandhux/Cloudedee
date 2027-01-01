// Bones: where shoulders, hips, elbows and knees are in space.
import { type Held, ROPE } from "./hands";
import { type Look } from "./look";
import { LEG_EXTRA, RAD, type V3, type View, clamp, joint, project, smooth, vAdd, vLen, vSub, vUnit } from "./pen";
import { type Arm3, type HandKind, type Pose3 } from "./poses";

/** Bone lengths in heads. */
export const UPPER_ARM = 0.47,
  FOREARM = 0.45,
  THIGH = 0.462,
  SHIN = 0.45;

/** Places a point of the upper body in space. */
export type Torso = (x: number, y: number, z: number) => V3;

/** Upper body: twisted, leaning forward and sideways, a little round at the top. y as in the drawing, hips = 0.92. */
export const torso = (p: Pose3): Torso => {
  const cn = Math.cos(p.lean),
    sn = Math.sin(p.lean),
    cr = Math.cos(p.sideLean),
    sr = Math.sin(p.sideLean);
  return (x, y0, z0) => {
    const y = y0 - 0.92,
      q = clamp(y / 0.62, -0.1, 1),
      d = p.twist * (-0.35 + 1.35 * smooth(q)),
      z = z0 + p.hunch * q * q,
      a = x * Math.cos(d) + z * Math.sin(d),
      c = -x * Math.sin(d) + z * Math.cos(d),
      h = y * cn - c * sn,
      t = y * sn + c * cn;
    return [a * cr + h * sr, -a * sr + h * cr + 0.92 + LEG_EXTRA + p.lift, t + p.forward];
  };
};

/** Shoulder in space. s = -1 near side, 1 far side. */
export const shoulderPoint = (p: Pose3, k: Look, s: 1 | -1): V3 =>
  torso(p)(s * (k.strong ? 0.47 : 0.33), k.strong ? 1.49 : 1.525, k.strong ? 0.0 : -0.01);

/** Hip in space. */
export const hipPoint = (p: Pose3, k: Look, s: 1 | -1): V3 => {
  const d = -0.35 * p.twist,
    x = s * (k.strong ? 0.175 : 0.16);
  return [x * Math.cos(d), 0.92 + LEG_EXTRA + p.lift, p.forward - x * Math.sin(d)];
};

/** Bend an arm so that the hand lands exactly on z (a rope, a knee, a phone, a kite handle). kind "grip" closes around a thing: say what it looks like with holds. */
export const armTo = (p: Pose3, k: Look, s: 1 | -1, z: V3, pole: V3, kind: HandKind, turn = 0, holds?: Held): Arm3 => {
  const a = shoulderPoint(p, k, s),
    m = k.strong ? 1.1 : 1,
    reach = Math.min(1.7, Math.max(1, vLen(vSub(z, a)) / ((UPPER_ARM + FOREARM) * m - 0.03))),
    [e, h] = joint(a, z, UPPER_ARM * m * reach, FOREARM * m * reach, pole);
  return { upper: vSub(e, a), lower: vSub(h, e), kind, turn, reach, holds };
};

/** Where the hand is in space. */
export const handPoint = (p: Pose3, k: Look, s: 1 | -1): V3 => {
  const a = s < 0 ? p.armL : p.armR,
    l = (a.reach ?? 1) * (k.strong ? 1.1 : 1);
  return vAdd(vAdd(shoulderPoint(p, k, s), vUnit(a.upper), UPPER_ARM * l), vUnit(a.lower), FOREARM * l);
};

/** Do both hands hold the same bar? */
export const holdsBar = ({ armL, armR }: Pose3) => !!armL.holds && !armL.holds.twisted && armL.holds === armR.holds && armL.kind === "grip" && armR.kind === "grip";
/** Both grips get the tilt of the line from hand to hand. */
export const alongBar = (p: Pose3, k: Look, b: View): Pose3 => {
  if (!holdsBar(p)) return p;
  const { armL, armR } = p,
    l = project(b, handPoint(p, k, -1)),
    r = project(b, handPoint(p, k, 1)),
    q = r[0] < l[0] ? -1 : 1,
    turn = Math.atan2(q * (r[1] - l[1]), q * (r[0] - l[0]));
  return { ...p, armL: { ...armL, turn }, armR: { ...armR, turn } };
};

/** Both hands exactly on a rope at this height in the picture (measured 0.58 heads right of the feet). The more we see the front, the further they reach to the side, so they stay next to the face.
 *  If the arms are too short, the body moves toward the rope, never the fist away from it. */
export const onRope = (p0: Pose3, k: Look, b: View, rope: number, steep?: number): Pose3 => {
  const slope = steep ?? (-0.8 * b.high * b.c) / b.s, // a level rope in the direction he looks, seen from above
    q = clamp(73 - b.w / RAD, -6, 22),
    turn = Math.atan(slope),
    hand = (x: number, z: number): V3 => {
      const o: V3 = [x, 0, z],
        m = project(b, o);
      return [x, rope + slope * (m[0] - 0.58) - m[1], z];
    },
    left = hand(-0.1 + 0.014 * q, 0.48 + 0.008 * q),
    right = hand(0.2 + 0.014 * q, 0.93 + 0.004 * q),
    reaches = (s: number) => {
      const p = { ...p0, forward: p0.forward + s };
      return (
        Math.max(vLen(vSub(left, shoulderPoint(p, k, -1))), vLen(vSub(right, shoulderPoint(p, k, 1)))) <
        clamp(1.54 + 0.006 * q, 1.54, 1.64) * ((UPPER_ARM + FOREARM) * (k.strong ? 1.1 : 1) - 0.03)
      );
    };
  let far = 0;
  if (!reaches(0)) {
    let a = 0;
    far = 0.6;
    for (let i = 0; i < 20; i++) {
      const m = (a + far) / 2;
      if (reaches(m)) far = m;
      else a = m;
    }
  }
  const p = { ...p0, forward: p0.forward + far };
  return {
    ...p,
    armL: { ...armTo(p, k, -1, left, [-0.5, -1, 0.3], "grip", turn, ROPE), behindHead: true },
    armR: armTo(p, k, 1, right, [0.3, -1, 0.3], "grip", turn, ROPE),
  };
};
