// Draw anything that is not a person: animals, robots, monsters, things with a face.
// You describe the body with a few points in space (x = right seen from the front, y = up, z = where it looks,
// one unit = one head, the ground is y = 0). The sketch turns it to the camera, sorts it by depth and draws it with the
// same ink line and the same soft light as the people. So it works from every angle and belongs to the same world.
import { faceOnBall } from "./faces";
import { paper, type Drawable, type Drawn } from "./figure";
import type { Face } from "./look";
import { headTurn } from "./views";
import { Ctx, H, INK, OUTLINE, P, U, V3, W, X, Y, depth, dir, fillShape, hull, light, limb, line, makeView, mark, marks, offset, polygon, project, sphere, spherePen, tone, tube, vAdd, type Mark, type SpherePen, type Sphere, type Station, type Tube, type View } from "./pen";

export type Part = {
  /** draw it later (+) or earlier (-) than its place in space says */
  order?: number;
};
type LimbPart = Part & {
  /** the body this limb grows out of: inside it the outline disappears, so there is no seam */
  into?: Tube[];
  /** straight open end like a sleeve instead of a round one */
  cuff?: boolean;
};

export class Sketch {
  private parts: { z: number; draw: () => void }[] = [];
  constructor(
    readonly g: Ctx,
    readonly view: View,
    /** 0 = front, 90 = side, 180 = back */
    readonly angle: number,
  ) {}

  /** People turn the head a little toward us, so the face stays visible longer. This is that turn in radians, for heads you build yourself. */
  get headYaw() {
    return ((headTurn(this.angle) - this.angle) * Math.PI) / 180;
  }
  /** Turn a point around an upright axis through c. */
  static turn(p: V3, c: V3, yaw: number): V3 {
    const x = p[0] - c[0], z = p[2] - c[2];
    return [c[0] + x * Math.cos(yaw) + z * Math.sin(yaw), p[1], c[2] - x * Math.sin(yaw) + z * Math.cos(yaw)];
  }
  /** Point in the drawing for a point in space. */
  at(p: V3): P {
    return project(this.view, p);
  }
  /** How close a point is to us. */
  near(p: V3) {
    return depth(this.view, p);
  }
  private later(z: number, o: Part, draw: () => void) {
    this.parts.push({ z: z + (o.order ?? 0), draw });
  }
  /** Anything you want to draw yourself, sorted in at the depth of the point p. */
  own(p: V3, draw: (g: Ctx) => void, o: Part = {}) {
    this.later(this.near(p), o, () => draw(this.g));
  }

  /** A soft tube through the points, one radius per point. Use it in body(), or as `into` for a limb. */
  tube(points: V3[], radii: number[], cuff = false): Tube {
    const p = points.map((q) => this.at(q)), n = p.length - 1, q: Station[] = [], S = 30;
    const get = (i: number) => p[Math.min(n, Math.max(0, i))];
    const place = (i: number, t: number): P => {
      const [a, b, c, d] = [get(i - 1), get(i), get(i + 1), get(i + 2)];
      return [0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t)) as P;
    };
    for (let i = 0; i < n; i++)
      for (let j = i ? 1 : 0; j <= S; j++) {
        const t = j / S, c = place(i, t), v = dir(place(i, Math.max(0, t - 0.02)), place(i, Math.min(1, t + 0.02))), s = t * t * (3 - 2 * t);
        q.push({ c, n: [-v[1], v[0]], r: radii[i] + (radii[i + 1] - radii[i]) * s, u: ((i + t) / n) * 2, z: 0 });
      }
    for (let i = q.length - 2; i >= 0; i--) q[i].z = q[i + 1].z + Math.hypot(q[i].c[0] - q[i + 1].c[0], q[i].c[1] - q[i + 1].c[1]);
    return cuff ? { q, cuff: 0.014 } : { q };
  }
  /** Several tubes melted into ONE shape with one outline. `inside` draws on top of the cloth or fur, for example stripes or a belly. */
  body(color: string, tubes: Tube[], middle: V3, o: Part & { inside?: (g: Ctx) => void } = {}) {
    this.later(this.near(middle), o, () => limb(this.g, tubes, color, { folds: o.inside }));
  }
  /** Leg, arm, tail, neck. Points go from the body to the end. */
  limb(color: string, points: V3[], radii: number[], o: LimbPart = {}) {
    const t = this.tube(points, radii, o.cuff), into = o.into;
    this.later(this.near(points[points.length - 1]) * 0.7 + this.near(points[0]) * 0.3, o, () =>
      limb(this.g, [t], color, into ? { openFrom: [0.3, 0.3], body: (c) => into.forEach((b) => tube(c, b.q, 0, INK, 0, 0, b.cuff)) } : {}),
    );
  }
  /** Ball. `skin` draws on it and turns with it: M gives the place of a point, see head(). */
  ball(color: string, c: V3, r: number, o: Part & { skin?: (pen: SpherePen, M: Sphere) => void; turn?: number; nod?: number } = {}) {
    this.later(this.near(c), o, () => {
      const g = this.g, p = this.at(c), M = sphere(((this.angle + (o.turn ?? 0)) * Math.PI) / 180, (o.nod ?? 0) + this.view.high * 0.6);
      const circle = () => {
        g.beginPath();
        g.arc(X(p[0]), Y(p[1]), r * U, 0, 7);
      };
      fillShape(g, circle, color, 0, 1);
      if (o.skin) {
        g.save();
        circle();
        g.clip();
        g.translate(X(p[0]), Y(p[1]));
        g.scale(2 * r, 2 * r);
        g.translate(-X(0), -Y(0));
        o.skin(spherePen(g, M), M);
        g.restore();
      }
      circle();
      g.strokeStyle = INK;
      g.lineWidth = OUTLINE;
      g.stroke();
    });
  }
  /** A head: a ball with one of the 12 faces. `skin` draws under the face (muzzle, stripes). */
  head(color: string, c: V3, r: number, face: Face, o: Part & { gaze?: number; lashes?: boolean; nod?: number; turn?: number; skin?: (pen: SpherePen, M: Sphere) => void } = {}) {
    this.ball(color, c, r, { ...o, turn: (this.headYaw * 180) / Math.PI + (o.turn ?? 0) + (o.gaze ?? 0) * 40, skin: (pen, M) => { o.skin?.(pen, M); faceOnBall(this.g, pen, face, o.gaze ?? 0, o.lashes); } });
    this.own(c, (g) => mark("face", g, this.at(c)));
  }
  /** Smallest shape around some points in space: ears, feet, beaks, fins. round = radius of the corners. */
  solid(color: string, points: V3[], o: Part & { round?: number; line?: number } = {}) {
    const m = points.reduce((a, b) => vAdd(a, b), [0, 0, 0] as V3).map((x) => x / points.length) as V3, r = o.round ?? 0.03;
    this.later(this.near(m), o, () => {
      const cloud = points.flatMap((q) => { const p = this.at(q); return r ? Array.from({ length: 12 }, (_, i): P => offset(p, [Math.cos(i * 0.5236), Math.sin(i * 0.5236)], r)) : [p]; });
      fillShape(this.g, () => polygon(this.g, hull(cloud)), color, o.line ?? 1, 0.6);
    });
  }
  /** Box with light on top and shade on the side. size = width, height, depth. yaw and pitch in radians. */
  box(color: string, c: V3, size: V3, o: Part & { yaw?: number; pitch?: number } = {}) {
    const { yaw = 0, pitch = 0 } = o, [w, h, d] = size.map((x) => x / 2);
    const put = (x: number, y: number, z: number): V3 => {
      const y1 = y * Math.cos(pitch) - z * Math.sin(pitch), z1 = y * Math.sin(pitch) + z * Math.cos(pitch);
      return [c[0] + x * Math.cos(yaw) + z1 * Math.sin(yaw), c[1] + y1, c[2] - x * Math.sin(yaw) + z1 * Math.cos(yaw)];
    };
    this.later(this.near(c), o, () => {
      const g = this.g;
      // six sides: normal, two directions along the side, shade
      const sides: [V3, V3, V3, number][] = [[[0, 0, 1], [1, 0, 0], [0, 1, 0], 0], [[0, 0, -1], [1, 0, 0], [0, 1, 0], -0.06], [[1, 0, 0], [0, 0, 1], [0, 1, 0], -0.17], [[-1, 0, 0], [0, 0, 1], [0, 1, 0], -0.17], [[0, 1, 0], [1, 0, 0], [0, 0, 1], 0.24], [[0, -1, 0], [1, 0, 0], [0, 0, 1], -0.3]];
      const seen = sides.flatMap(([n, a, b, shade]) => {
        const s = (q: V3, k: number, l: number): V3 => put((n[0] + a[0] * k + b[0] * l) * q[0], (n[1] + a[1] * k + b[1] * l) * q[1], (n[2] + a[2] * k + b[2] * l) * q[2]);
        const p = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([k, l]) => s([w, h, d], k, l));
        const flat = p.map((q) => this.at(q)), m = p.reduce((x, q) => x + this.near(q), 0) / 4 + this.view.high * (p.reduce((x, q) => x + q[1], 0) / 4 - c[1]);
        return m > this.near(c) + 1e-4 ? [{ flat, shade }] : [];
      });
      const all = () => polygon(g, hull(seen.flatMap((f) => f.flat)));
      g.lineJoin = "round";
      fillShape(g, all, color, 1, 0.9);
      g.save();
      all();
      g.clip();
      for (const f of seen) {
        polygon(g, f.flat);
        g.fillStyle = tone(color, f.shade);
        g.globalAlpha = 0.75;
        g.fill();
        g.globalAlpha = 1;
        g.strokeStyle = INK;
        g.lineWidth = OUTLINE * 0.55;
        g.stroke();
      }
      g.restore();
      all();
      g.strokeStyle = INK;
      g.lineWidth = OUTLINE;
      g.stroke();
    });
  }
  /** Flat piece on a surface (screen, belt, patch). It disappears when it looks away from us. */
  plate(color: string, points: V3[], out: V3, o: Part & { line?: number; inside?: (g: Ctx) => void } = {}) {
    const zero = this.near([0, 0, 0]);
    if (this.near(out) - zero + out[1] * this.view.high < 0.02) return;
    const m = points.reduce((a, b) => vAdd(a, b), [0, 0, 0] as V3).map((x) => x / points.length) as V3;
    this.later(this.near(m), { order: 0.3 + (o.order ?? 0) }, () => {
      const g = this.g, p = points.map((q) => this.at(q));
      polygon(g, p);
      g.fillStyle = color;
      g.fill();
      if (o.inside) {
        g.save();
        polygon(g, p);
        g.clip();
        o.inside(g);
        g.restore();
      }
      if (o.line === 0) return;
      polygon(g, p);
      g.strokeStyle = INK;
      g.lineWidth = OUTLINE * (o.line ?? 0.6);
      g.lineJoin = "round";
      g.stroke();
    });
  }
  /** Ink line through points in space. */
  ink(points: V3[], width = 0.012, o: Part & { color?: string } = {}) {
    this.later(this.near(points[points.length >> 1]), { order: 0.3 + (o.order ?? 0) }, () => line(this.g, points.map((q) => this.at(q)), width, o.color));
  }
  /** Say where a face, hand or foot is. Close-ups and hand() need it. */
  mark(name: Mark["name"], p: V3) {
    this.own(p, (g) => mark(name, g, this.at(p), p[0] < 0 ? -1 : 1));
  }
  finish() {
    for (const p of this.parts.sort((a, b) => a.z - b.z)) p.draw();
  }
}

/** Your own character. draw() gets a sketch, the pose you invented, the face and all the rest. */
export const creature = <Pose extends object>(draw: (s: Sketch, pose: Pose, d: Drawn<Pose> & { face: Face; gaze: number; wind: number }) => void): Drawable<Pose> =>
  paper<Pose>((g, d) => {
    const angle = d.angle ?? 55, s = new Sketch(g, makeView(angle, d.high ?? 0.08), angle);
    g.clearRect(0, 0, W, H);
    light.x = d.flipped ? -1 : 1;
    marks.length = 0;
    draw(s, d.pose, { ...d, face: d.face ?? "cool", gaze: d.gaze ?? 0, wind: d.wind ?? 0 });
    s.finish();
    light.x = 1;
  });
// ---- walking ----
/** One foot over a step cycle. front and back = how far it reaches (heads), hold = part of the cycle on the ground, raise = how high it swings. */
export type Step = { front: number; back: number; hold: number; raise: number };
/** Place of the foot at u (0 = touches down, 1 = next time). On the ground it moves back at an even speed, so it does not slide. */
export const step = (s: Step, u0: number): { z: number; y: number; ground: boolean } => {
  const u = ((u0 % 1) + 1) % 1;
  if (u < s.hold) return { z: s.front + ((s.back - s.front) * u) / s.hold, y: 0, ground: true };
  const k = (u - s.hold) / (1 - s.hold), e = k * k * (3 - 2 * k);
  return { z: s.back + (s.front - s.back) * e, y: s.raise * Math.sin(Math.PI * k), ground: false };
};
/** Way per cycle in heads. Speed in meters per second = strideOf(step) * HEAD * size * cycles per second. */
export const strideOf = (s: Step) => (s.front - s.back) / s.hold;
