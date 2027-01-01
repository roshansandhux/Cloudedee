// The head: white ball, face, hair, headband.
import { FRONT_FACES, faceFront, faceOnBall, sweatFront, sweatOnBall } from "./faces";
import { bandHeight, hairBehind, hairInFront, headbandFront, headbandOnBall, spikes, tail } from "./hair";
import { type Face, type Look } from "./look";
import { type Ctx, H, INK, OUTLINE, type P, SKIN, type Sphere, U, type View, W, X, Y, dir, fillShape, light, mark, offset, sphere, spherePen, tone } from "./pen";

/** c = center, w = how far it is turned (0 front, PI back), nod, tilt, wind = counter for the headband, pull = band flies up (+) or down (-). */
export type HeadState = { c: P; w: number; nod: number; tilt: number; wind: number; pull: number; b: View };

const circle = (g: Ctx) => {
  g.beginPath();
  g.arc(X(0), Y(0), 0.5 * U, 0, 7);
};
/** White ball with a soft violet edge at the upper left. */
const ball = (g: Ctx) => {
  const glow = (dx: number, dy: number, r0: number, r1: number, stops: [number, string][]) => {
    const v = g.createRadialGradient(X(dx * light.x), Y(dy), r0 * U, X(dx * light.x), Y(dy), r1 * U);
    for (const [t, c] of stops) v.addColorStop(t, c);
    g.fillStyle = v;
    g.fillRect(-W, -H, 3 * W, 3 * H);
  };
  circle(g);
  g.fillStyle = SKIN;
  g.fill();
  g.save();
  circle(g);
  g.clip();
  glow(0.1, -0.07, 0.49, 0.64, [[0, "#efe5fd00"], [0.14, "#e9dcfb"], [1, "#cfbaf3"]]);
  glow(-0.08, 0.12, 0.46, 0.66, [[0, "#efe5fd00"], [1, "#cdb9f2"]]);
  g.restore();
};
const outline = (g: Ctx) => {
  circle(g);
  g.strokeStyle = INK;
  g.lineWidth = OUTLINE * 1.08;
  g.stroke();
};
/** Draw inside the head circle. */
const inHead = (g: Ctx, c: P, tilt: number, fn: () => void) => {
  mark("face", g, c);
  g.save();
  g.translate(X(c[0]), Y(c[1]));
  g.rotate(-tilt);
  g.translate(-X(0), -Y(0));
  fn();
  g.restore();
};

/** Does this character have a drawing straight from the front? Otherwise the ball is used, that works for everything. */
const hasFront = (k: Look, face: Face) => FRONT_FACES.includes(face) && !k.lashes && (!k.hair || k.hair.style === "spikes");

const headFront = (g: Ctx, q: HeadState, k: Look, face: Face, dx: number) =>
  inHead(g, q.c, q.tilt, () => {
    if (k.headband && !k.hair)
      for (const [r0, l, d] of [[0.2, 0.44, 0.0], [0.13, 0.36, 1.3]]) {
        const o: P[] = [], u: P[] = [];
        for (let i = 0; i <= 6; i++) {
          const t = i / 6, x = 0.44 + l * t * (1 - Math.abs(q.pull) * 0.25), y = r0 + Math.sin(q.wind * 6.283 - t * 5 + d) * 0.075 * t + q.pull * 0.34 * t * t - 0.05 * t * t, b = 0.042 + 0.03 * t;
          o.push([x, y + b]);
          u.unshift([x, y - b]);
        }
        tail(g, o, u, k.headband);
      }
    ball(g);
    outline(g);
    faceFront(g, face, dx);
    if (k.hair) spikes(g, "front", k.hair.color);
    sweatFront(g, face);
    if (k.headband && !k.hair) headbandFront(g, k.headband);
  });

/** Knot and loose ends of the headband at the back of the head. */
const bandTails = (g: Ctx, q: HeadState, color: string, M: Sphere) => {
  const m = M(Math.PI * 0.5, bandHeight(Math.PI, 0.5)), r = Math.abs(q.b.s), toward = Math.max(0, m[2]);
  for (const [r0, l, d, fall] of [[0.02, 0.44, 0.0, 0.1], [-0.035, 0.36, 1.3, 0.34]]) {
    const lx = l * (0.42 + 0.58 * r) * (1 - Math.abs(q.pull) * 0.25), o: P[] = [], u: P[] = [];
    const place = (t: number): P => [m[0] - lx * t, m[1] + r0 + Math.sin(q.wind * 6.283 - t * 5 + d) * 0.075 * t + q.pull * 0.34 * t * t - (0.05 + (fall + 0.2) * toward) * t * (0.4 + 0.6 * t)];
    for (let i = 0; i <= 8; i++) {
      const t = i / 8, c = place(t), v = dir(place(Math.max(0, t - 0.06)), place(Math.min(1, t + 0.06))), n: P = [v[1], -v[0]], wide = 0.04 + 0.032 * t;
      o.push(offset(c, n, wide));
      u.unshift(offset(c, n, -wide));
    }
    tail(g, o, u, color);
  }
  const knot = () => {
    g.beginPath();
    g.ellipse(X(m[0] - 0.012), Y(m[1]), 0.052 * U, 0.07 * U, 0.15, 0, 7);
  };
  fillShape(g, knot, tone(color, -0.12), 1, 0.5);
};

const headOnBall = (g: Ctx, q: HeadState, k: Look, face: Face, dx: number) =>
  inHead(g, q.c, q.tilt, () => {
    const M = sphere(q.w, q.nod), band = k.hair ? undefined : k.headband, knotInFront = M(Math.PI * 0.5, 0.18)[2] > 0.05;
    if (band && !knotInFront) bandTails(g, q, band, M);
    hairBehind(g, q.w, k);
    ball(g);
    g.save();
    circle(g);
    g.clip();
    faceOnBall(g, spherePen(g, M), face, dx, k.lashes);
    g.restore();
    outline(g);
    if (band) headbandOnBall(g, M, band);
    hairInFront(g, q.w, M, k);
    sweatOnBall(g, M, face, q.wind);
    if (band && knotInFront) bandTails(g, q, band, M);
  });

/** Head from any angle. angle = angle of the body in degrees. */
export const drawHead = (g: Ctx, q: HeadState, k: Look, face: Face, dx: number, angle: number) => (angle < 12 && hasFront(k, face) ? headFront : headOnBall)(g, q, k, face, dx);
