// A cat, drawn with the sketch tools. It is an example: read how it is built, then draw your own animal.
// Four legs and the tail grow out of ONE body, that is why there are no seams. The head carries the same faces as the people.
import { creature, step, strideOf, Sketch, type Step } from "./creature";
import { tone, type P, type V3 } from "./pen";

export type CatLook = { fur: string; belly: string; stripes?: string };
export const GINGER: CatLook = { fur: "#f39a3d", belly: "#fff3e0", stripes: "#c96a1c" };

/** ph keeps counting (2 PI = one leap of the gallop), run = 0 standing to 1 full speed, tail = extra height, crouch = 0 to 1, up = all paws leave the ground */
export type CatPose = { ph: number; run: number; tail?: number; crouch?: number; up?: number };
const FRONT_STEP: Step = { front: 0.42, back: -0.4, hold: 0.36, raise: 0.26 }, BACK_STEP: Step = { front: 0.5, back: -0.32, hold: 0.36, raise: 0.24 };
/** Heads per cycle at full speed: meters per second = CAT_STRIDE * HEAD * size * cycles per second. */
export const CAT_STRIDE = strideOf(FRONT_STEP);

export const cat = (look: CatLook = GINGER) =>
  creature<CatPose>((s, pose, { face, gaze, wind }) => {
    const { ph, run, crouch = 0, up = 0 } = pose, u = ph / (2 * Math.PI), wave = Math.sin(ph) * run;
    const lift = 0.02 * wave - 0.26 * crouch + 0.05 * up, hip: V3 = [0, 0.74 + lift - 0.05 * wave, -0.42], chest: V3 = [0, 0.78 + lift + 0.06 * wave, 0.34], head: V3 = [0, 1.3 + lift * 0.8 + 0.05 * wave, 0.66 + 0.03 * wave];
    const dark = look.stripes ?? tone(look.fur, -0.3);

    // body: one tube from the hips over the back into the neck
    const trunk = s.tube([hip, [0, 0.79 + lift + 0.07 * wave, -0.04], chest, [0, 1.02 + lift, 0.54]], [0.27, 0.25, 0.27, 0.22]);
    s.body(look.fur, [trunk], [0, 0.78, 0]);
    // stripes hug the back: a few short lines from the spine down the side we can see
    for (const z of [-0.42, -0.24, -0.06, 0.12]) {
      const y = 0.76 + lift + 0.05 * wave * (z > 0 ? 1 : -0.4), side = -1;
      s.ink([[0.02 * side, y + 0.245, z], [0.17 * side, y + 0.17, z - 0.02], [0.22 * side, y + 0.03, z + 0.01]], 0.04, { color: dark });
    }

    // legs: near ones are x < 0. Hips and shoulders lie inside the body.
    const legs: [number, V3, Step, number, boolean][] = [[-0.13, chest, FRONT_STEP, 0.5, true], [0.13, chest, FRONT_STEP, 0.58, true], [-0.14, hip, BACK_STEP, 0.0, false], [0.14, hip, BACK_STEP, 0.08, false]];
    for (const [x, root, gait, shift, front] of legs) {
      const f = step(gait, u + shift), z0 = root[2] + (front ? 0.02 : -0.02), z = z0 + f.z * run + (front ? 0.02 : 0.05) * (1 - run), y = 0.1 + f.y * run + 0.22 * up;
      const paw: V3 = [x, y, z], bend = front ? -0.05 - 0.1 * f.y : 0.1, knee: V3 = [x, (root[1] - 0.12 + y) / 2, (z0 + z) / 2 + bend];
      const far = x > 0, color = far ? tone(look.fur, -0.1) : look.fur;
      s.limb(color, [[x, root[1] - 0.06, z0], knee, paw], [front ? 0.13 : 0.17, 0.105, 0.09], { into: [trunk], order: far ? -0.6 : 0.4 });
      s.limb(look.belly, [[x, y - 0.012, z - 0.02], [x, y - 0.02, z + 0.1]], [0.088, 0.092], { order: far ? -0.55 : 0.45 }); // paw
      s.mark("foot", paw);
    }

    // tail swings behind
    const t = pose.tail ?? 0, w = Math.sin(wind * 6.283);
    s.limb(look.fur, [[0, hip[1] + 0.08, hip[2] - 0.14], [0, hip[1] + 0.2 + 0.1 * t, hip[2] - 0.5], [0.06 * w, hip[1] + 0.52 + 0.35 * t + 0.05 * w, hip[2] - 0.72 - 0.1 * run], [0.1 * w, hip[1] + 0.86 + 0.45 * t, hip[2] - 0.6 - 0.3 * run]], [0.1, 0.09, 0.085, 0.07], { into: [trunk], order: -0.1 });

    // ears sit behind the front of the head, whiskers and nose on it
    for (const q of [-1, 1]) {
      const put = (x: number, y: number, z: number) => Sketch.turn([head[0] + q * x, head[1] + y, head[2] + z], head, s.headYaw);
      s.solid(look.fur, [put(0.07, 0.36, 0.02), put(0.35, 0.18, 0.02), put(0.33, 0.62, -0.02), put(0.2, 0.28, -0.13), put(0.2, 0.28, 0.12)], { order: -0.45, round: 0.02 });
      s.solid("#ffb3b8", [put(0.14, 0.37, 0.07), put(0.3, 0.27, 0.07), put(0.295, 0.54, 0.03)], { order: -0.44, round: 0.01, line: 0 });
    }
    s.head(look.fur, head, 0.43, face, {
      gaze,
      order: 0.6,
      skin: (pen) => {
        pen.solid(pen.oval(0, -0.27, 0.23, 0.17), look.belly);
        for (const x of [-0.12, 0, 0.12]) pen.inkLine([[x, 0.47], [x * 0.9, 0.31]], 0.05, dark);
        pen.solid([[-0.05, -0.105], [0.05, -0.105], [0, -0.155]] as P[], "#ff8f9c", 4);
        for (const q of [-1, 1]) for (const y of [-0.2, -0.26]) pen.inkLine([[q * 0.27, y], [q * 0.45, y + (y + 0.23) * 1.2]], 0.014);
      },
    });
  });
