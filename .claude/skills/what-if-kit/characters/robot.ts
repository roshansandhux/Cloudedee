// A robot, drawn with the sketch tools. It is an example for hard shapes: boxes, plates, hoses.
import { creature, step, strideOf, Sketch, type Step } from "./creature";
import type { Face } from "./look";
import { INK, OUTLINE, X, Y, tone, type P, type V3 } from "./pen";

export type RobotLook = { metal: string; dark: string; glow: string; badge?: string };
export const TIN: RobotLook = { metal: "#8fb7cf", dark: "#2b3a63", glow: "#7dffd6", badge: "#ff5a4d" };

/** ph keeps counting (2 PI = two steps), run = 0 standing to 1 full speed, arms = 0 running to 1 up in the air */
export type RobotPose = { ph: number; run: number; arms?: number; lean?: number };
const STEP: Step = { front: 0.4, back: -0.4, hold: 0.42, raise: 0.3 };
export const ROBOT_STRIDE = strideOf(STEP);

/** The face is light on a dark screen. Eight strokes are enough for all feelings. */
const screen = (s: Sketch, at: (x: number, y: number) => V3, face: Face, gaze: number, glow: string) => {
  const g = s.g, p = (x: number, y: number): P => s.at(at(x + gaze * 0.4, y));
  const stroke = (q: [number, number][], w: number) => {
    g.beginPath();
    q.map(([x, y]) => p(x, y)).forEach(([x, y], i) => (i ? g.lineTo(X(x), Y(y)) : g.moveTo(X(x), Y(y))));
    g.strokeStyle = glow;
    g.lineWidth = w * 340;
    g.lineCap = g.lineJoin = "round";
    g.stroke();
  };
  const arc = (cx: number, cy: number, rx: number, ry: number, from: number, to: number) => Array.from({ length: 13 }, (_, i): [number, number] => [cx + rx * Math.cos(from + ((to - from) * i) / 12), cy + ry * Math.sin(from + ((to - from) * i) / 12)]);
  const big = face === "scared" || face === "surprised", happy = face === "happy" || face === "cheer" || face === "smile", shut = face === "hurt" || face === "closed";
  g.save();
  g.shadowColor = glow;
  g.shadowBlur = 14;
  for (const q of [-1, 1]) {
    const x = q * 0.15;
    if (big) stroke(arc(x, 0.03, 0.055, 0.07, 0, 6.283), 0.034);
    else if (happy) stroke(arc(x, 0.0, 0.065, 0.07, 0, Math.PI), 0.04);
    else if (shut) stroke([[x + q * 0.055, 0.07], [x - q * 0.045, 0.02], [x + q * 0.055, -0.03]], 0.036);
    else if (face === "angry" || face === "strained") stroke([[x + q * 0.07, 0.08], [x - q * 0.06, 0.0]], 0.05);
    else if (face === "sad") stroke([[x + q * 0.07, 0.0], [x - q * 0.05, 0.06]], 0.045);
    else stroke([[x - 0.06, 0.035], [x + 0.06, 0.035 + (face === "smirk" && q > 0 ? 0.04 : 0)]], 0.055);
  }
  if (big) stroke(arc(0, -0.13, 0.03, 0.03, 0, 6.283), 0.026);
  else if (happy) stroke(arc(0, -0.09, 0.09, face === "cheer" ? 0.075 : 0.045, Math.PI, 2 * Math.PI), 0.03);
  else if (face === "sad") stroke(arc(0, -0.16, 0.07, 0.04, 0, Math.PI), 0.03);
  else if (shut || face === "angry" || face === "strained") stroke([[-0.09, -0.12], [-0.045, -0.095], [0, -0.13], [0.045, -0.095], [0.09, -0.12]], 0.024);
  else stroke([[-0.07, -0.12], [0.07, -0.12]], 0.028);
  g.restore();
};

export const robot = (look: RobotLook = TIN) =>
  creature<RobotPose>((s, pose, { face, gaze, wind }) => {
    const { ph, run, arms = 0, lean = 0.12 * run } = pose, u = ph / (2 * Math.PI), bounce = 0.035 * Math.cos(ph * 2) * run;
    const tilt = (y: number, z: number): [number, number] => [y - 0.3 * lean * z + bounce, z + lean * (y - 0.7)];
    const put = (x: number, y: number, z: number): V3 => [x, ...tilt(y, z)];
    const hose = tone(look.dark, 0.18);

    // legs: a hose from the box to a heavy shoe
    for (const q of [-1, 1]) {
      const f = step(STEP, u + (q < 0 ? 0 : 0.5)), z = f.z * run, y = 0.2 + f.y * run, x = q * 0.2;
      s.limb(hose, [put(x, 0.68, 0), [x, (0.68 + y) / 2 + 0.02, z * 0.5 + 0.13 * run], [x, y, z]], [0.085, 0.08, 0.08], { order: q < 0 ? -0.5 : -0.8 });
      s.box(look.dark, [x, y - 0.1, z + 0.06], [0.25, 0.2, 0.42], { pitch: f.ground ? 0 : 0.5 * Math.sin(Math.PI * Math.min(1, f.y / STEP.raise)) * run, order: q < 0 ? -0.4 : -0.7 });
      s.mark("foot", [x, y - 0.1, z]);
    }
    // body and head
    s.box(look.metal, put(0, 1.02, 0), [0.8, 0.66, 0.5], { pitch: lean });
    const chest = (x: number, y: number): V3 => put(x, y, 0.256);
    if (look.badge) s.plate(look.badge, [chest(-0.27, 1.2), chest(-0.07, 1.2), chest(-0.07, 1.06), chest(-0.27, 1.06)], [0, 0, 1], { order: 0.2 });
    for (const y of [1.2, 1.13, 1.06]) s.ink([chest(0.06, y), chest(0.28, y)], 0.022, { color: look.dark, order: s.view.c > 0 ? 0.2 : -2 });
    s.limb(hose, [put(0, 1.3, 0), put(0, 1.5, 0.02)], [0.12, 0.12], { order: -0.4 }); // neck, hidden by both boxes
    const mid = put(0, 1.78, 0.04), yaw = s.headYaw, turned = (x: number, y: number, z: number) => Sketch.turn([mid[0] + x, mid[1] + y, mid[2] + z], mid, yaw);
    s.box(look.metal, mid, [0.86, 0.62, 0.6], { order: 0.3, yaw });
    const front = (x: number, y: number) => turned(x, y, 0.306);
    s.plate(look.dark, [front(-0.35, 0.22), front(0.35, 0.22), front(0.35, -0.22), front(-0.35, -0.22)], Sketch.turn([0, 0, 1], [0, 0, 0], yaw), { order: 0.5, line: 0.8, inside: () => screen(s, front, face, gaze, look.glow) });
    s.mark("face", front(0, 0));
    for (const q of [-1, 1]) s.box(look.dark, turned(q * 0.47, 0, 0), [0.09, 0.24, 0.24], { order: q < 0 ? 0.35 : 0, yaw }); // ears
    // antenna swings
    const w = Math.sin(wind * 6.283) * 0.08, top: V3 = [w, mid[1] + 0.62, mid[2] - 0.1 * run];
    s.ink([[0, mid[1] + 0.3, mid[2]], [w * 0.4, mid[1] + 0.46, mid[2] - 0.03 * run], top], 0.03, { order: 0.1 });
    s.ball(look.badge ?? look.glow, top, 0.075, { order: 0.3 });
    // arms: hose and claw
    for (const q of [-1, 1]) {
      const swing = Math.sin(ph + (q < 0 ? 0 : Math.PI)) * run, root = put(q * 0.4, 1.2, 0);
      const down: V3 = [q * 0.62, 0.98 + bounce, 0.02 - 0.22 * swing], hand: V3 = [q * 0.52, 1.02 + 0.12 * Math.abs(swing) + bounce, 0.38 - 0.42 * swing];
      const elbow = down.map((v, i) => v + ([q * 0.78, 1.5, 0.05][i] - v) * arms) as V3, end = hand.map((v, i) => v + ([q * 0.7, 2.05, 0.1][i] - v) * arms) as V3;
      s.limb(hose, [root, elbow, end], [0.085, 0.08, 0.08], { order: q < 0 ? 0.5 : -0.5 });
      s.own(end, (g) => claw(g, s.at(elbow), s.at(end), look.metal), { order: q < 0 ? 0.6 : -0.4 });
      s.mark("hand", end);
    }
  });

/** Claw with two fingers, open toward the end of the arm. */
const claw = (g: CanvasRenderingContext2D, from: P, at: P, color: string) => {
  const a = Math.atan2(at[1] - from[1], at[0] - from[0]);
  g.save();
  g.translate(X(at[0]), Y(at[1]));
  g.rotate(-a);
  g.scale(340, 340);
  g.lineCap = g.lineJoin = "round";
  const o = OUTLINE / 340;
  for (const [w, c] of [[0.085 + o, INK], [0.085 - o, color]] as [number, string][]) {
    g.strokeStyle = c;
    g.lineWidth = w;
    for (const q of [-1, 1]) {
      g.beginPath();
      g.moveTo(0.02, 0);
      g.quadraticCurveTo(0.06, q * 0.15, 0.2, q * 0.07);
      g.stroke();
    }
    g.fillStyle = c;
    g.beginPath();
    g.arc(0, 0, 0.1 + (c === INK ? o / 2 : -o / 2), 0, 7);
    g.fill();
  }
  g.restore();
};
