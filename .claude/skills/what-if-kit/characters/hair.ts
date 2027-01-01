// Hair and hats. "spikes" and "bob" are drawn by hand for each direction, the others are computed on the head ball.
import { type Look } from "./look";
import { type Ctx, INK, OUTLINE, type P, RAD, type Sphere, U, X, Y, clamp, fillShape, inkLine, line, path, polygon, smooth, tone } from "./pen";

type Drawing = { outline: P[]; strands: P[][]; shine: P[] };

const SPIKES: Record<"front" | "threeQuarter" | "side" | "back", Drawing> = {
  front: { outline: [[-0.53, -0.12], [-0.55, 0.14], [-0.6, 0.25], [-0.49, 0.32], [-0.52, 0.49], [-0.36, 0.48], [-0.32, 0.65], [-0.15, 0.56], [-0.04, 0.72], [0.09, 0.56], [0.25, 0.67], [0.28, 0.51], [0.46, 0.53], [0.45, 0.35], [0.58, 0.27], [0.545, 0.12], [0.53, -0.12], [0.47, 0.1], [0.4, 0.3], [0.31, 0.215], [0.2, 0.37], [0.07, 0.25], [-0.05, 0.385], [-0.19, 0.245], [-0.3, 0.35], [-0.42, 0.17], [-0.47, 0.06]], strands: [[[-0.36, 0.4], [-0.27, 0.46], [-0.24, 0.55]], [[-0.02, 0.45], [0, 0.55], [-0.03, 0.62]], [[0.27, 0.4], [0.24, 0.48], [0.25, 0.57]]], shine: [[-0.17, 0.47], [-0.07, 0.515], [0.05, 0.485]] },
  threeQuarter: { outline: [[-0.5, -0.24], [-0.57, 0.0], [-0.64, 0.13], [-0.54, 0.22], [-0.6, 0.38], [-0.45, 0.42], [-0.45, 0.6], [-0.27, 0.54], [-0.19, 0.71], [-0.05, 0.57], [0.08, 0.72], [0.17, 0.55], [0.33, 0.64], [0.35, 0.47], [0.51, 0.46], [0.49, 0.36], [0.57, 0.29], [0.478, 0.235], [0.45, 0.31], [0.4, 0.2], [0.29, 0.36], [0.19, 0.24], [0.06, 0.385], [-0.07, 0.24], [-0.2, 0.36], [-0.32, 0.15], [-0.37, 0.04], [-0.4, -0.18], [-0.455, -0.05]], strands: [[[-0.42, 0.34], [-0.4, 0.43], [-0.42, 0.52]], [[-0.13, 0.45], [-0.13, 0.55], [-0.17, 0.62]], [[0.14, 0.44], [0.13, 0.54], [0.09, 0.63]], [[0.36, 0.38], [0.41, 0.41], [0.45, 0.43]]], shine: [[-0.1, 0.47], [0.0, 0.515], [0.12, 0.485]] },
  side: { outline: [[-0.3, -0.43], [-0.45, -0.33], [-0.61, -0.3], [-0.53, -0.14], [-0.68, -0.03], [-0.56, 0.1], [-0.67, 0.27], [-0.52, 0.32], [-0.57, 0.52], [-0.4, 0.48], [-0.35, 0.68], [-0.21, 0.56], [-0.1, 0.73], [0.02, 0.57], [0.17, 0.7], [0.23, 0.54], [0.4, 0.6], [0.4, 0.42], [0.56, 0.38], [0.475, 0.28], [0.42, 0.21], [0.33, 0.36], [0.23, 0.22], [0.12, 0.37], [0.01, 0.2], [-0.07, 0.27], [-0.1, -0.14], [-0.19, 0.0], [-0.24, -0.26]], strands: [[[-0.44, 0.2], [-0.52, 0.22], [-0.585, 0.24]], [[-0.36, 0.42], [-0.44, 0.45], [-0.5, 0.47]], [[-0.13, 0.46], [-0.12, 0.56], [-0.11, 0.63]], [[0.17, 0.42], [0.2, 0.5], [0.18, 0.6]], [[-0.4, -0.12], [-0.48, -0.1], [-0.58, -0.06]]], shine: [[-0.24, 0.4], [-0.16, 0.455], [-0.05, 0.445]] },
  back: { outline: [[-0.36, -0.41], [-0.51, -0.39], [-0.53, -0.24], [-0.66, -0.16], [-0.56, 0.0], [-0.68, 0.14], [-0.55, 0.22], [-0.62, 0.4], [-0.46, 0.42], [-0.45, 0.6], [-0.28, 0.55], [-0.2, 0.71], [-0.06, 0.58], [0.06, 0.73], [0.17, 0.57], [0.32, 0.66], [0.35, 0.5], [0.51, 0.5], [0.49, 0.33], [0.63, 0.26], [0.55, 0.12], [0.66, 0.0], [0.55, -0.1], [0.6, -0.25], [0.49, -0.28], [0.45, -0.43], [0.31, -0.37], [0.21, -0.51], [0.09, -0.4], [-0.03, -0.53], [-0.15, -0.41], [-0.26, -0.51]], strands: [[[-0.44, 0.2], [-0.52, 0.2], [-0.6, 0.17]], [[-0.3, 0.42], [-0.37, 0.48], [-0.41, 0.55]], [[0.02, 0.46], [0.04, 0.56], [0.05, 0.64]], [[0.36, 0.36], [0.42, 0.41], [0.46, 0.46]], [[-0.14, -0.24], [-0.1, -0.34], [-0.05, -0.44]], [[0.2, -0.24], [0.22, -0.34], [0.21, -0.43]]], shine: [[-0.24, 0.4], [-0.16, 0.455], [-0.05, 0.445]] },
};
/** Spiky outline, every edge bulges a little. */
const spikePath = (g: Ctx, q: P[]) => {
  g.beginPath();
  q.forEach((a, i) => {
    if (!i) return g.moveTo(X(a[0]), Y(a[1]));
    const v = q[i - 1];
    g.quadraticCurveTo(X((a[0] + v[0]) / 2 + (a[1] - v[1]) * 0.09), Y((a[1] + v[1]) / 2 - (a[0] - v[0]) * 0.09), X(a[0]), Y(a[1]));
  });
  g.closePath();
};
export const spikes = (g: Ctx, view: keyof typeof SPIKES, color: string) => {
  const d = SPIKES[view];
  fillShape(g, () => spikePath(g, d.outline), color, 1, 0.9);
  for (const l of d.strands) inkLine(g, l, 0.0095);
  inkLine(g, d.shine, 0.028, tone(color, 0.55));
};

/** Start point, then curves with two handles each. */
type CurvePath = [P, ...[number, number, number, number, number, number][]];

const BOB: Record<"front" | "threeQuarter" | "side" | "back", { hair: CurvePath; behind: CurvePath; strands: P[][]; shine: P[] }> = {
  front: { hair: [[-0.435, -0.33], [-0.49, -0.385, -0.56, -0.37, -0.585, -0.29], [-0.645, 0.0, -0.61, 0.36, -0.36, 0.52], [-0.16, 0.64, 0.2, 0.64, 0.38, 0.51], [0.61, 0.35, 0.645, 0.0, 0.585, -0.29], [0.56, -0.37, 0.49, -0.385, 0.435, -0.33], [0.475, -0.16, 0.47, 0.03, 0.42, 0.14], [0.33, 0.29, 0.08, 0.31, -0.13, 0.455], [-0.2, 0.33, -0.36, 0.27, -0.42, 0.11], [-0.47, 0.0, -0.475, -0.16, -0.435, -0.33]], behind: [[-0.52, 0.0], [-0.62, -0.2, -0.54, -0.42, -0.36, -0.46], [-0.1, -0.52, 0.1, -0.52, 0.36, -0.46], [0.54, -0.42, 0.62, -0.2, 0.52, 0.0]], strands: [[[-0.13, 0.455], [-0.05, 0.52], [0.02, 0.565]], [[0.12, 0.4], [0.3, 0.38], [0.44, 0.25]], [[-0.53, -0.24], [-0.555, -0.02], [-0.52, 0.16]], [[0.53, -0.24], [0.555, -0.02], [0.52, 0.16]]], shine: [[0.06, 0.505], [0.22, 0.51], [0.36, 0.41]] },
  threeQuarter: { hair: [[-0.1, -0.31], [-0.17, -0.43, -0.3, -0.45, -0.42, -0.42], [-0.53, -0.39, -0.59, -0.32, -0.605, -0.2], [-0.67, 0.12, -0.6, 0.42, -0.34, 0.55], [-0.12, 0.65, 0.2, 0.63, 0.39, 0.46], [0.49, 0.37, 0.54, 0.26, 0.525, 0.14], [0.47, 0.27, 0.33, 0.33, 0.11, 0.455], [0.06, 0.33, -0.05, 0.25, -0.1, 0.09], [-0.145, -0.04, -0.145, -0.18, -0.1, -0.31]], behind: [[0.38, 0.22], [0.52, 0.2, 0.575, 0.05, 0.57, -0.1], [0.565, -0.2, 0.52, -0.28, 0.45, -0.29], [0.3, -0.45, -0.1, -0.52, -0.4, -0.44], [-0.4, -0.2, 0.0, 0.0, 0.38, 0.22]], strands: [[[0.11, 0.455], [0.12, 0.53], [0.07, 0.585]], [[-0.2, -0.36], [-0.27, -0.15], [-0.24, 0.1]], [[-0.4, -0.38], [-0.47, -0.12], [-0.42, 0.16]], [[0.27, 0.42], [0.4, 0.37], [0.48, 0.28]]], shine: [[-0.4, 0.36], [-0.28, 0.48], [-0.1, 0.52]] },
  side: { hair: [[0.1, -0.31], [0.04, -0.43, -0.12, -0.46, -0.27, -0.44], [-0.45, -0.41, -0.55, -0.34, -0.585, -0.21], [-0.67, 0.12, -0.6, 0.43, -0.33, 0.555], [-0.1, 0.65, 0.22, 0.63, 0.4, 0.44], [0.47, 0.36, 0.51, 0.27, 0.492, 0.17], [0.455, 0.28, 0.4, 0.34, 0.31, 0.415], [0.25, 0.32, 0.14, 0.24, 0.09, 0.09], [0.045, -0.04, 0.05, -0.18, 0.1, -0.31]], behind: [[0.2, -0.2], [0.1, -0.5, -0.2, -0.5, -0.4, -0.42], [-0.3, -0.2, 0.0, -0.1, 0.2, -0.2]], strands: [[[0.31, 0.415], [0.31, 0.49], [0.25, 0.555]], [[-0.02, -0.37], [-0.1, -0.15], [-0.07, 0.12]], [[-0.25, -0.41], [-0.35, -0.14], [-0.31, 0.15]], [[-0.44, -0.33], [-0.52, -0.1], [-0.48, 0.12]]], shine: [[-0.4, 0.36], [-0.28, 0.48], [-0.1, 0.52]] },
  back: { hair: [[-0.5, -0.36], [-0.2, -0.47, 0.18, -0.47, 0.46, -0.35], [0.56, -0.3, 0.615, -0.12, 0.605, 0.04], [0.59, 0.4, 0.32, 0.63, 0.0, 0.625], [-0.36, 0.62, -0.61, 0.38, -0.62, 0.02], [-0.625, -0.14, -0.6, -0.3, -0.5, -0.36]], behind: [[0, 0]], strands: [[[-0.36, -0.39], [-0.42, -0.1], [-0.3, 0.2]], [[-0.12, -0.435], [-0.14, -0.15], [-0.08, 0.12]], [[0.14, -0.43], [0.17, -0.14], [0.12, 0.16]], [[0.36, -0.36], [0.43, -0.1], [0.36, 0.18]]], shine: [[-0.38, 0.36], [-0.24, 0.49], [-0.02, 0.52]] },
};
const bobShape = (w: number) => BOB[w / RAD < 15 ? "front" : w / RAD < 50 ? "threeQuarter" : w / RAD < 100 ? "side" : "back"];
const traceCurves = (g: Ctx, z: CurvePath) => {
  const [m, ...r] = z;
  g.beginPath();
  g.moveTo(X(m[0]), Y(m[1]));
  for (const q of r) g.bezierCurveTo(X(q[0]), Y(q[1]), X(q[2]), Y(q[3]), X(q[4]), Y(q[5]));
  g.closePath();
};

/** A ring around the head at the height y(lo), only the part we can see. lo = way around, 0 = face, PI = back of the head. */
export const ringOnBall = (M: Sphere, y: (lo: number) => number): P[] => {
  const n = 200, o: P[] = [];
  let seen = false;
  for (let i = 0; i <= 2 * n; i++) {
    const lo = (i / n) * 2 * Math.PI, m = M(lo * 0.5, y(lo));
    if (m[2] >= 0) {
      if (!seen && o.length) break;
      seen = true;
      o.push([m[0], m[1]]);
    } else if (seen) {
      if (i < n && o.length && i / n < 0.5) {
        o.length = 0;
        seen = false;
      } else break;
    }
  }
  return o.sort((a, b) => a[0] - b[0]);
};
/** Everything above a hairline as one outline: the hairline, then over the top. out(a) = how far it stands off the head at the angle a. */
const capPath = (M: Sphere, y: (lo: number) => number, out: (a: number, t: number) => number): P[] => {
  const l = ringOnBall(M, y), a0 = Math.atan2(l[l.length - 1][1], l[l.length - 1][0]);
  let a1 = Math.atan2(l[0][1], l[0][0]);
  if (a1 < a0) a1 += 2 * Math.PI;
  const top = Array.from({ length: 91 }, (_, i): P => {
    const t = i / 90, a = a0 + (a1 - a0) * t, r = 0.5 + out(a, t);
    return [Math.cos(a) * r, Math.sin(a) * r];
  });
  return [...l, ...top];
};
/** Value between the points [a, value] of a table, a = way around from the face (0) to the back (PI). */
const table = (k: [number, number][], lo: number) => {
  const a = Math.abs(((lo + Math.PI) % (2 * Math.PI)) - Math.PI);
  let i = 0;
  while (i < k.length - 2 && a > k[i + 1][0]) i++;
  return k[i][1] + (k[i + 1][1] - k[i][1]) * smooth((a - k[i][0]) / (k[i + 1][0] - k[i][0]));
};
const HAIRLINE: [number, number][] = [[0, 0.24], [0.8, 0.22], [1.15, 0.02], [1.42, -0.03], [1.62, 0.04], [2.0, -0.26], [Math.PI, -0.33]];
const rise = (t: number) => Math.pow(Math.max(0, Math.sin(Math.PI * clamp(t))), 0.35); // 0 at both ends, so hair starts at the head

/** Bill of a cap that is worn backwards. w = how far the head is turned, so the bill points to the other side. */
const capBill = (g: Ctx, w: number, color: string) => {
  const edge = (r: number, y: number, n: number): P[] => Array.from({ length: n + 1 }, (_, i): P => {
    const a = Math.PI + (i / n - 0.5) * 1.75, k = r * (1 - 0.14 * Math.pow(Math.abs(i / n - 0.5) * 2, 2)), x = Math.sin(a) * k, z = Math.cos(a) * k;
    return [x * Math.cos(w) + z * Math.sin(w), y - 0.06 * (-(x * Math.sin(w)) + z * Math.cos(w))];
  });
  const inner = edge(0.47, 0.12, 14), outer = edge(0.84, 0.05, 14);
  fillShape(g, () => polygon(g, [...inner, ...outer.reverse()]), tone(color, -0.14), 1, 0.6);
};
/** Hair that lies behind the head. */
export const hairBehind = (g: Ctx, w: number, k: Look) => {
  if (k.hair?.style === "cap" && Math.cos(w) > 0.05) return capBill(g, w, k.hair.color);
  if (k.hair?.style !== "bob") return;
  const d = bobShape(w).behind;
  if (d.length > 1) fillShape(g, () => traceCurves(g, d), tone(k.hair.color, -0.25), 1, 0.5);
};
/** Hair on top of the face. w = how far the head is turned. */
export const hairInFront = (g: Ctx, w: number, M: Sphere, k: Look) => {
  if (!k.hair) return;
  const { style, color } = k.hair;
  if (style === "spikes") return spikes(g, w > 100 * RAD ? "back" : w > 40 * RAD ? "side" : w > 10 * RAD ? "threeQuarter" : "front", color);
  if (style === "bob") {
    const d = bobShape(w);
    fillShape(g, () => traceCurves(g, d.hair), color, 1, 1);
    for (const l of d.strands) inkLine(g, l, 0.0095, tone(color, -0.55));
    return inkLine(g, d.shine, 0.034, tone(color, 0.38));
  }
  const shine: P[] = [[-0.33, 0.33], [-0.2, 0.46], [0.0, 0.485]];
  if (style === "beanie") {
    const low = (lo: number) => 0.13 + 0.05 * Math.cos(lo), high = (lo: number) => low(lo) + 0.135;
    const top = M(0, 0.499);
    fillShape(g, () => { g.beginPath(); g.arc(X(top[0] * 1.1), Y(0.6), 0.1 * U, 0, 7); }, tone(color, 0.45), 1, 0.7);
    fillShape(g, () => polygon(g, capPath(M, (lo) => low(lo) + 0.06, (_, t) => 0.055 * rise(t))), color, 1, 1);
    const a = ringOnBall(M, low), b = ringOnBall(M, high), wide = (p: P[]): P[] => p.map(([x, y]) => [x * 1.045, y]);
    fillShape(g, () => polygon(g, [...wide(b), ...wide(a).reverse()]), tone(color, -0.16), 1, 0.6);
    for (let i = -20; i <= 20; i++) {
      const lo = i * 0.157, p = M(lo * 0.5, low(lo) + 0.03), q = M(lo * 0.5, low(lo) + 0.105);
      if (p[2] > 0.12 && q[2] > 0.12) line(g, [[p[0] * 1.045, p[1]], [q[0] * 1.045, q[1]]], 0.0065);
    }
    return inkLine(g, shine, 0.026, tone(color, 0.5));
  }
  if (style === "cap") {
    const low = (lo: number) => 0.16 + 0.05 * Math.cos(lo);
    fillShape(g, () => polygon(g, capPath(M, low, (_, t) => 0.045 * rise(t))), color, 1, 1);
    for (const lo of [-2.1, -1.05, 0, 1.05, 2.1, Math.PI]) {
      const p = [0, 0.25, 0.5, 0.75, 1].map((q) => M(lo * 0.5 * (1 - 0.0 * q), low(lo) + (0.47 - low(lo)) * q));
      if (p.every((q) => q[2] > 0.02)) line(g, p.map((q): P => [q[0] * 1.05, q[1] * 1.05]), 0.0085, tone(color, -0.45));
    }
    // the strap above the forehead
    const strap = (y: number) => Array.from({ length: 9 }, (_, i) => M((i / 8 - 0.5) * 0.42, low(0) + y)), a = strap(0.0), b = strap(0.075);
    if (a[0][2] > 0 && a[8][2] > 0) fillShape(g, () => polygon(g, [...a.map((q): P => [q[0], q[1]]), ...b.map((q): P => [q[0], q[1]]).reverse()]), tone(color, -0.3), 1, 0.5);
    if (Math.cos(w) <= 0.05) capBill(g, w, color);
    return inkLine(g, shine, 0.03, tone(color, 0.5));
  }
  const curls = style === "curls";
  const hairline = (lo: number) => table(HAIRLINE, lo) + (curls ? 0.035 * Math.abs(Math.sin(lo * 4.5)) - 0.02 : 0.028 * Math.sin(lo * 11 + 0.6) * clamp(1.6 - Math.abs(lo % (2 * Math.PI))));
  const out = curls ? (a: number, t: number) => (0.045 + 0.05 * Math.abs(Math.sin(a * 5.5))) * rise(t) : (a: number, t: number) => (0.04 + 0.012 * Math.sin(a * 9)) * rise(t);
  const cap = capPath(M, hairline, out);
  fillShape(g, () => polygon(g, cap), color, 1, 1);
  if (curls)
    for (const [lo, y, r] of [[-1.3, 0.3, 0.055], [-0.6, 0.38, 0.05], [0.2, 0.36, 0.055], [0.95, 0.33, 0.05], [1.7, 0.2, 0.055], [2.3, 0.05, 0.05], [2.9, 0.25, 0.055], [-2.4, 0.12, 0.05], [2.7, -0.12, 0.05]]) {
      const m = M(lo * 0.5, y);
      if (m[2] < 0.3) continue;
      g.beginPath();
      g.arc(X(m[0]), Y(m[1]), r * U, 0.4, 4.4);
      g.strokeStyle = tone(color, -0.5);
      g.lineWidth = OUTLINE * 0.42;
      g.lineCap = "round";
      g.stroke();
    }
  else
    for (const [lo, y, dl, dy] of [[-0.75, 0.28, 0.35, 0.12], [0.1, 0.3, 0.4, 0.1], [0.8, 0.27, 0.35, 0.12], [1.9, -0.02, 0.1, 0.2], [2.35, -0.14, 0.08, 0.24], [2.85, -0.16, 0.0, 0.24], [-2.6, -0.14, -0.05, 0.24]]) {
      const a = M(lo * 0.5, y), b = M((lo + dl / 2) * 0.5, y + dy * 0.6), c = M((lo + dl) * 0.5, y + dy);
      if (Math.min(a[2], c[2]) > 0.15) line(g, [[a[0], a[1]], [b[0], b[1]], [c[0], c[1]]], 0.0105, tone(color, -0.5));
    }
  inkLine(g, shine, 0.028, tone(color, 0.45));
};

/** The two loose ends of the headband start here. */
export const bandHeight = (lo: number, t: number) => 0.19 + 0.06 * Math.cos(lo) + t * (0.12 + 0.01 * Math.cos(lo));
/** Headband straight from the front. */
export const headbandFront = (g: Ctx, color: string) => {
  const p = () => {
    g.beginPath();
    g.moveTo(X(-0.462), Y(0.19));
    g.quadraticCurveTo(X(0.02), Y(0.31), X(0.462), Y(0.19));
    g.lineTo(X(0.402), Y(0.31));
    g.quadraticCurveTo(X(0.02), Y(0.45), X(-0.402), Y(0.31));
    g.closePath();
  };
  bandFill(g, p, () => inkLine(g, [[-0.47, 0.248], [0.02, 0.382], [0.47, 0.248]], 0.046, color));
};
/** Headband as a ring around the head ball. */
export const headbandOnBall = (g: Ctx, M: Sphere, color: string) => {
  const ring = (t: number) => ringOnBall(M, (lo) => bandHeight(lo, t)), u = ring(0), o = ring(1);
  bandFill(g, () => polygon(g, [...o, ...u.slice().reverse()]), () => line(g, ring(0.5), 0.046, color));
};
const bandFill = (g: Ctx, p: () => void, stripe: () => void) => {
  fillShape(g, p, "#ffffff", 0, 0.5);
  g.save();
  p();
  g.clip();
  stripe();
  g.restore();
  p();
  g.strokeStyle = INK;
  g.lineWidth = OUTLINE * 0.9;
  g.lineJoin = "round";
  g.stroke();
};
/** One loose end of the headband. at(t) = center line, wide(t) = half width. */
export const tail = (g: Ctx, o: P[], u: P[], color: string) => fillShape(g, () => path(g, [...o, ...u], 0.8), color, 1, 0.5);
