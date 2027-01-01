// Tools for drawing: soft light, one ink line, limbs in one piece, and a small 3D helper for turned views.
import * as THREE from "three";

/** The one line color. Every outline of every figure uses it. */
export const INK = "#1d0a66";

/** A drawing standing in the 3D world. It cuts itself out along the ink line and throws a real shadow in its own shape. */
export const card = (t: THREE.CanvasTexture, headMeters: number, wide: number, tall: number, below: number) => {
  const w = wide * headMeters,
    h = tall * headMeters,
    g = new THREE.PlaneGeometry(w, h);
  g.translate(0, h / 2 - below * headMeters, 0);
  const m = new THREE.Mesh(
    g,
    new THREE.MeshBasicMaterial({ map: t, alphaTest: 0.5, alphaToCoverage: true, side: THREE.DoubleSide, toneMapped: false }),
  );
  m.castShadow = true;
  m.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: t, alphaTest: 0.5, side: THREE.DoubleSide });
  m.userData.card = true; // the stage gives cards their drawn outline when it computes contact shadows
  return m;
};

export type P = [number, number];

export type V3 = [number, number, number];

export type Ctx = CanvasRenderingContext2D;

/** Canvas of one figure: U pixels are one head. (BX, BY) is the point between the shoes, y goes up. OUTLINE is the line width. */
export const U = 340,
  W = 1500,
  H = 1640,
  BX = 750,
  BY = 1540,
  OUTLINE = 0.0225 * U,
  SKIN = "#fdfaff",
  SKIN_SHADE = "#d9caf5";

/** Head units to canvas pixels. */
export const X = (x: number) => BX + x * U,
  Y = (y: number) => BY - y * U;

/** Where the light comes from: 1 = upper left, -1 = upper right. The stage turns it for flipped figures, so all of them share one sun. */
export const light = { x: 1 };

/** Where faces, hands and shoes are in the last drawing (canvas pixels). The close-up command and hand() use this. side: -1 = left arm or leg of the pose, 1 = right. */
export type Mark = { name: "face" | "hand" | "foot"; side: -1 | 0 | 1; x: number; y: number };
export const marks: Mark[] = [];
export const mark = (name: Mark["name"], g: Ctx, at: P, side: Mark["side"] = 0) => {
  const q = g.getTransform().transformPoint(new DOMPoint(X(at[0]), Y(at[1])));
  marks.push({ name, side, x: q.x, y: q.y });
};

/** Lighter (k > 0) or darker (k < 0) version of a color. Dark means toward deep violet, never toward black. */
export const tone = (c: string, k: number) =>
  "#" + new THREE.Color(c).lerp(new THREE.Color(k > 0 ? "#ffffff" : "#0d0436"), Math.abs(k)).getHexString();

/** Smooth closed shape through points. round = 0 gives corners, 1 a soft curve. */
export const path = (g: Ctx, pts: P[], round = 1) => {
  const n = pts.length;
  g.beginPath();
  for (let i = 0; i < n; i++) {
    const a = pts[(i - 1 + n) % n],
      b = pts[i],
      c = pts[(i + 1) % n],
      d = pts[(i + 2) % n],
      t = round / 6;
    if (!i) g.moveTo(X(b[0]), Y(b[1]));
    g.bezierCurveTo(
      X(b[0] + (c[0] - a[0]) * t),
      Y(b[1] + (c[1] - a[1]) * t),
      X(c[0] - (d[0] - b[0]) * t),
      Y(c[1] - (d[1] - b[1]) * t),
      X(c[0]),
      Y(c[1]),
    );
  }
  g.closePath();
};

/** A filled shape with soft light from the upper left, shade on the lower right and an ink outline. o = outline width (0 = none), shade = strength of the light. */
export const fillShape = (g: Ctx, p: () => void, f: string, o = 1, deep = 1) => {
  p();
  g.fillStyle = f;
  g.fill();
  g.save();
  p();
  g.clip();
  g.lineJoin = "round";
  g.filter = "blur(11px)";
  g.save();
  g.translate(-13 * light.x, -13);
  p();
  g.strokeStyle = tone(f, -0.42);
  g.lineWidth = 30 * deep;
  g.globalAlpha = 0.62;
  g.stroke();
  g.restore();
  g.save();
  g.translate(17 * light.x, 17);
  p();
  g.strokeStyle = tone(f, 0.3);
  g.lineWidth = 17 * deep;
  g.globalAlpha = 0.55;
  g.stroke();
  g.restore();
  g.restore();
  if (o > 0) {
    p();
    g.strokeStyle = INK;
    g.lineWidth = OUTLINE * o;
    g.lineJoin = "round";
    g.stroke();
  }
};

/** Ink line through 2 points, or a curve when 3 points are given (the middle one pulls). */
export const inkLine = (g: Ctx, p: P[], w: number, f = INK, cap: CanvasLineCap = "round") => {
  g.beginPath();
  g.moveTo(X(p[0][0]), Y(p[0][1]));
  if (p.length === 3) g.quadraticCurveTo(X(p[1][0]), Y(p[1][1]), X(p[2][0]), Y(p[2][1]));
  else for (const q of p.slice(1)) g.lineTo(X(q[0]), Y(q[1]));
  g.strokeStyle = f;
  g.lineWidth = w * U;
  g.lineCap = cap;
  g.lineJoin = "round";
  g.stroke();
};

/** Everything above the hips sits this much higher, so the legs look a little longer. */
export const LEG_EXTRA = 0.07;

/** Point between a and b. */
export const between = (a: P, b: P, t: number): P => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

/** a, moved d along r and q along n. */
export const offset = (a: P, r: P, d: number, n: P = [0, 0], q = 0): P => [a[0] + r[0] * d + n[0] * q, a[1] + r[1] * d + n[1] * q];

/** Unit direction from a to b. */
export const dir = (a: P, b: P): P => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1e-6;
  return [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
};

/** One station on the center line of a limb: center, normal, half width, u (0 = root, 1 = joint, 2 = end) and z = way left to the end. */
export type Station = { c: P; n: P; r: number; u: number; z: number };

/** Width profile of a limb: [u, half width, sideways push for muscles]. */
export type Widths = [number, number, number][];

/** Smooth value from a width profile. s = 1 half width, s = 2 sideways push. */
export const widthAt = (k: Widths, u: number, s: 1 | 2) => {
  let i = 0;
  while (i < k.length - 2 && u > k[i + 1][0]) i++;
  const a = k[Math.max(0, i - 1)],
    b = k[i],
    c = k[i + 1],
    d = k[Math.min(k.length - 1, i + 2)],
    h = c[0] - b[0],
    t = Math.min(1, Math.max(0, (u - b[0]) / h)),
    m0 = ((c[s] - a[s]) / (c[0] - a[0])) * h,
    m1 = ((d[s] - b[s]) / (d[0] - b[0])) * h,
    t2 = t * t,
    t3 = t2 * t;
  return b[s] * (2 * t3 - 3 * t2 + 1) + m0 * (t3 - 2 * t2 + t) + c[s] * (3 * t2 - 2 * t3) + m1 * (t3 - t2);
};

/** Center line of a limb from root a over joint j to end b, with a rounded joint. */
export const centerline = (a: P, j: P, b: P, k: Widths, side: number, round: number): Station[] => {
  const l1 = Math.hypot(j[0] - a[0], j[1] - a[1]) || 1e-6,
    l2 = Math.hypot(b[0] - j[0], b[1] - j[1]) || 1e-6,
    d1 = Math.min(round, l1 * 0.6),
    d2 = Math.min(round, l2 * 0.6),
    p = between(j, a, d1 / l1),
    q = between(j, b, d2 / l2),
    o: Station[] = [];
  const addStation = (c: P, r: P, u: number) => {
      const n: P = [-r[1], r[0]];
      o.push({ c: offset(c, n, widthAt(k, u, 2) * side), n, r: widthAt(k, u, 1), u, z: 0 });
    },
    r1 = dir(a, j),
    r2 = dir(j, b),
    N = 34;
  for (let i = 0; i < N; i++) addStation(between(a, p, i / N), r1, (i / N) * (1 - d1 / l1));
  for (let i = 0; i < N; i++) {
    const t = i / N,
      x = between(p, j, t),
      y = between(j, q, t);
    addStation(between(x, y, t), Math.hypot(y[0] - x[0], y[1] - x[1]) < 1e-5 ? r2 : dir(x, y), 1 - d1 / l1 + (d1 / l1 + d2 / l2) * t);
  }
  for (let i = 0; i <= N; i++) addStation(between(q, b, i / N), r2, 1 + d2 / l2 + (1 - d2 / l2) * (i / N));
  for (let i = o.length - 2; i >= 0; i--) o[i].z = o[i + 1].z + Math.hypot(o[i].c[0] - o[i + 1].c[0], o[i].c[1] - o[i + 1].c[1]);
  return o;
};

/** Arch that runs into both thighs without a kink. This is what makes trousers one piece. */
export const arch = (a: P, l: P, r: P, b: P, w: (t: number) => number): Station[] =>
  Array.from({ length: 61 }, (_, i) => {
    const t = i / 60,
      s = 1 - t,
      c = (n: 0 | 1) => s * s * s * a[n] + 3 * s * s * t * l[n] + 3 * s * t * t * r[n] + t * t * t * b[n],
      d = (n: 0 | 1) => s * s * (l[n] - a[n]) + 2 * s * t * (r[n] - l[n]) + t * t * (b[n] - r[n]),
      v = dir([0, 0], [d(0), d(1)]);
    return { c: [c(0), c(1)] as P, n: [-v[1], v[0]] as P, r: w(t), u: t * 2, z: 9 };
  });

/** Fill a limb along its center line. d makes it thicker (pixels), begin = start at this station, side = only the left (1) or right (-1) half, cuff = curve of the open end (without it the end is round). */
export const tube = (g: Ctx, q: Station[], d: number, f: string, begin = 0, side = 0, cuff?: number) => {
  const e = q[q.length - 1],
    dd = d / U;
  g.fillStyle = f;
  g.beginPath();
  for (const p of q)
    if (p.u >= begin && (cuff === undefined || p.z >= p.r)) {
      const r = Math.max(0.5, (side ? 0.5 : 1) * p.r * U + d),
        x = X(p.c[0] + p.n[0] * p.r * 0.5 * side),
        y = Y(p.c[1] + p.n[1] * p.r * 0.5 * side);
      g.moveTo(x + r, y);
      g.arc(x, y, r, 0, 7);
    }
  g.fill();
  if (cuff === undefined) return;
  const st = q.filter((p) => p.z < p.r + 0.02 && p.u >= begin),
    v: P = [e.n[1], -e.n[0]],
    ll = side < 0 ? 0 : 1,
    rr = side > 0 ? 0 : 1,
    li = (p: Station, w = 0) => offset(p.c, v, w, p.n, (p.r + dd) * ll),
    re = (p: Station, w = 0) => offset(p.c, v, w, p.n, -(p.r + dd) * rr);
  for (let i = 0; i < st.length - 1; i++) {
    const a = st[i],
      b = st[Math.min(st.length - 1, i + 2)];
    g.beginPath();
    [li(a), li(b), re(b), re(a)].forEach((p, n) => (n ? g.lineTo(X(p[0]), Y(p[1])) : g.moveTo(X(p[0]), Y(p[1]))));
    g.closePath();
    g.fill();
  }
  const z = st[Math.max(0, st.length - 3)],
    a = offset(li(e), v, dd, e.n, -dd * 0.8 * ll),
    b = offset(re(e), v, dd, e.n, dd * 0.8 * rr),
    m = offset(e.c, v, dd + cuff * 2);
  g.beginPath();
  [li(z), li(e), a].forEach((p, n) => (n ? g.lineTo(X(p[0]), Y(p[1])) : g.moveTo(X(p[0]), Y(p[1]))));
  if (side) g.lineTo(X(b[0]), Y(b[1]));
  else g.quadraticCurveTo(X(m[0]), Y(m[1]), X(b[0]), Y(b[1]));
  for (const p of [re(e), re(z)]) g.lineTo(X(p[0]), Y(p[1]));
  g.closePath();
  g.fill();
};

/** Helper canvases, reused for every limb. */
export const layers: Ctx[] = [],
  layer = (i: number, t: DOMMatrix): Ctx => {
    if (!layers[i]) {
      const c = document.createElement("canvas");
      c.width = W;
      c.height = H;
      layers[i] = c.getContext("2d")!;
    }
    const g = layers[i];
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.globalCompositeOperation = "source-over";
    g.globalAlpha = 1;
    g.filter = "none";
    g.clearRect(0, 0, W, H);
    g.setTransform(t);
    return g;
  };

export type Tube = { q: Station[]; cuff?: number };

export type LimbOptions = { openFrom?: [number, number]; body?: (e: Ctx) => void; stripes?: [Station[], number][]; folds?: (g: Ctx) => void };

/** ONE shape out of one or several tubes: one outline, one color, one light. Several tubes melt into each other (trousers = two legs and the arch between them).
 *  With openFrom the outline inside the body starts only at that station, before it the limb flows into the body. That is why a shoulder has no seam. */
export const limb = (g: Ctx, tubes: Tube[], f: string, o: LimbOptions = {}) => {
  const t = g.getTransform(),
    e = layer(0, t),
    i = layer(1, t),
    on = o.openFrom ? 0.34 : 0,
    all = (c: Ctx, d: number, col: string, begin = 0, side = 0) => {
      for (const x of tubes) tube(c, x.q, d, col, begin, side, x.cuff);
    };
  all(e, OUTLINE / 2, INK);
  if (o.body) {
    e.globalCompositeOperation = "destination-out";
    o.body(e);
    e.globalCompositeOperation = "source-over";
  }
  if (o.openFrom) {
    all(e, OUTLINE / 2, INK, o.openFrom[0], 1);
    all(e, OUTLINE / 2, INK, o.openFrom[1], -1);
    all(e, OUTLINE / 2, INK, 1.5);
  }

  all(i, -OUTLINE / 2 + 0.6, f);
  i.globalCompositeOperation = "source-atop";
  const rim = (b: number, dx: number, c: string, alpha: number) => {
    const h = layer(2, t);
    all(h, b / 2, c, on);
    h.globalCompositeOperation = "destination-out";
    all(h, -b / 2, c);
    if (on) {
      const q = tubes[0].q,
        w = q[0],
        v = q.find((p) => p.u >= on)!;
      h.beginPath();
      h.arc(X(w.c[0]), Y(w.c[1]), Math.max(Math.hypot(v.c[0] - w.c[0], v.c[1] - w.c[1]), w.r * 0.9) * U, 0, 7);
      h.fill();
    }
    i.save();
    i.setTransform(1, 0, 0, 1, 0, 0);
    i.filter = "blur(11px)";
    i.globalAlpha = alpha;
    i.drawImage(h.canvas, dx * light.x, dx);
    i.restore();
  };
  rim(30, -13, tone(f, -0.42), 0.62);
  rim(17, 17, tone(f, 0.3), 0.55);
  for (const [q, s] of o.stripes ?? []) {
    const lane = (d: number, w: number, c: string) => {
      i.beginPath();
      q.forEach((p, n) => {
        const m = offset(p.c, p.n, s * (p.r - d), [p.n[1], -p.n[0]], n === q.length - 1 ? 0.04 : 0);
        if (n) i.lineTo(X(m[0]), Y(m[1]));
        else i.moveTo(X(m[0]), Y(m[1]));
      });
      i.strokeStyle = c;
      i.lineWidth = w * U;
      i.lineJoin = "round";
      i.stroke();
    };
    lane(0.026, 0.078, INK);
    lane(0.018, 0.076, "#f7f1ff");
  }
  e.save();
  e.setTransform(1, 0, 0, 1, 0, 0);
  e.drawImage(i.canvas, 0, 0);
  e.restore();
  if (o.folds) {
    e.globalCompositeOperation = "source-atop";
    o.folds(e);
  }
  g.save();
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.drawImage(e.canvas, 0, 0);
  g.restore();
};

/** Short fold in the cloth, pointed at both ends. */
export const crease = (g: Ctx, a: P, m: P, b: P, w: number) => {
  g.beginPath();
  for (let i = 0; i <= 40; i++) {
    const t = i / 40,
      c = between(between(a, m, t), between(m, b, t), t),
      r = Math.max(0.35, w * U * 0.5 * Math.pow(Math.sin(Math.PI * (0.06 + 0.9 * t)), 0.7));
    g.moveTo(X(c[0]) + r, Y(c[1]));
    g.arc(X(c[0]), Y(c[1]), r, 0, 7);
  }
  g.fillStyle = INK;
  g.fill();
};

/** Inner side of a joint: where the cloth folds, which way, and how far it is bent (0 straight, 1 closed). */
export const innerBend = (q: Station[], a: P, j: P, b: P) => {
  const r1 = dir(j, a),
    r2 = dir(j, b),
    bend = 1 - Math.acos(Math.max(-1, Math.min(1, r1[0] * r2[0] + r1[1] * r2[1]))) / Math.PI,
    m: P = bend < 0.02 ? [r1[1], -r1[0]] : dir([0, 0], [r1[0] + r2[0], r1[1] + r2[1]]);
  let d = 0;
  while (d < 0.5 && q.some((p) => Math.hypot(j[0] + m[0] * d - p.c[0], j[1] + m[1] * d - p.c[1]) < p.r)) d += 0.004;
  return { bend, m, p: offset(j, m, d), r1, r2 };
};

/** One or two folds that run out of a bent joint. */
export const creases = (g: Ctx, q: Station[], a: P, j: P, b: P, size = 1) => {
  const k = innerBend(q, a, j, b),
    s = Math.min(1, k.bend * 2.4) * size;
  if (k.bend < 0.09) return;
  const v = (d: number, r: P, e: number): P => offset(k.p, k.m, -d, r, e);
  crease(g, v(0.012, k.r2, 0.0), v(0.05 * s, k.r2, 0.012 * s), v(0.095 * s, k.r2, 0.045 * s), 0.0125);
  if (k.bend > 0.2) crease(g, v(0.045, k.r1, 0.05), v(0.075 * s, k.r1, 0.05), v(0.11 * s, k.r1, 0.075 * s), 0.0095);
};

/** Small helpers. */
export const RAD = Math.PI / 180,
  ANKLE = 0.115,
  clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x)),
  smooth = (x: number) => {
    const q = clamp(x);
    return q * q * (3 - 2 * q);
  };

/** 3D vectors. */
export const vAdd = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k],
  vSub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
  vLen = (a: V3) => Math.hypot(a[0], a[1], a[2]) || 1e-6,
  vUnit = (a: V3): V3 => {
    const l = vLen(a);
    return [a[0] / l, a[1] / l, a[2] / l];
  },
  vDot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

/** How we look at a figure: angle (0 front, 90 side, 180 back) and high = sine of the camera's angle from above. */
export type View = { w: number; c: number; s: number; high: number };

export const makeView = (angle: number, high: number): View => ({ w: angle * RAD, c: Math.cos(angle * RAD), s: Math.sin(angle * RAD), high });

/** depth = how close a point is to the viewer. project = where a 3D point lands in the drawing. From above, the far foot stands higher. */
export const depth = (b: View, p: V3) => -p[0] * b.s + p[2] * b.c,
  project = (b: View, p: V3): P => [p[0] * b.c + p[2] * b.s, p[1] + (0.2 + 0.25 * b.high - depth(b, p)) * b.high];

/** Knee or elbow from two lengths. pole = the side the joint points to. Returns [joint, end]. */
export const joint = (a: V3, b: V3, l1: number, l2: number, pole: V3): [V3, V3] => {
  const r = vSub(b, a),
    d = Math.min(vLen(r), l1 + l2 - 0.002),
    n = vUnit(r),
    q = vAdd(pole, n, -vDot(pole, n)),
    m = vUnit(q),
    c = clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1),
    h = l1 * Math.sqrt(1 - c * c);
  return [vAdd(vAdd(a, n, l1 * c), m, h), vAdd(a, n, d)];
};

/** Ink line through many points. */
export const line = (g: Ctx, p: P[], w: number, f = INK) => {
  if (p.length < 2) return;
  g.beginPath();
  p.forEach((q, i) => (i ? g.lineTo(X(q[0]), Y(q[1])) : g.moveTo(X(q[0]), Y(q[1]))));
  g.strokeStyle = f;
  g.lineWidth = w * U;
  g.lineCap = g.lineJoin = "round";
  g.stroke();
};

/** Path through points with straight edges. */
export const polygon = (g: Ctx, p: P[]) => {
  g.beginPath();
  p.forEach((q, i) => (i ? g.lineTo(X(q[0]), Y(q[1])) : g.moveTo(X(q[0]), Y(q[1]))));
  g.closePath();
};

/** Convex outline around a cloud of points. */
export const hull = (p: P[]): P[] => {
  const q = p.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]),
    kr = (o: P, a: P, b: P) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]),
    h = (l: P[]) => {
      const s: P[] = [];
      for (const x of l) {
        while (s.length > 1 && kr(s[s.length - 2], s[s.length - 1], x) <= 0) s.pop();
        s.push(x);
      }
      s.pop();
      return s;
    };
  return [...h(q), ...h(q.reverse())];
};

/** Several polygons as ONE shape with one outline and the same soft light. */
export const heap = (g: Ctx, t: P[][], f: string, o = 1, shade = 1, soft = 7) => {
  const m = g.getTransform(),
    e = layer(0, m),
    i = layer(1, m),
    id = (c: Ctx) => c.setTransform(1, 0, 0, 1, 0, 0);
  for (const c of [e, i]) c.lineJoin = "round";
  for (const p of t) {
    polygon(e, p);
    e.fillStyle = e.strokeStyle = INK;
    e.lineWidth = OUTLINE * 1.7 * o;
    e.stroke();
    e.fill();
    polygon(i, p);
    i.fillStyle = i.strokeStyle = f;
    i.lineWidth = 1;
    i.stroke();
    i.fill();
  }
  i.globalCompositeOperation = "source-atop";
  for (const [d, c, alpha] of [
    [-soft, tone(f, -0.42), 0.5 * shade],
    [soft, tone(f, 0.3), 0.5 * shade],
  ] as [number, string, number][]) {
    const h = layer(2, m);
    id(h);
    h.fillStyle = c;
    h.fillRect(0, 0, W, H);
    h.globalCompositeOperation = "destination-out";
    h.filter = `blur(${soft}px)`;
    h.drawImage(i.canvas, d * light.x, d);
    i.save();
    id(i);
    i.globalAlpha = alpha;
    i.drawImage(h.canvas, 0, 0);
    i.restore();
  }
  e.save();
  id(e);
  e.drawImage(i.canvas, 0, 0);
  e.restore();
  g.save();
  id(g);
  g.drawImage(e.canvas, 0, 0);
  g.restore();
};

/** A point on the head: x and y as seen from the front. Returns the place in the head circle and how far it faces us. */
export type Sphere = (x: number, y: number) => [number, number, number];

export const sphere = (w: number, nod: number): Sphere => {
  const cw = Math.cos(w),
    sw = Math.sin(w),
    cn = Math.cos(nod),
    sn = Math.sin(nod);
  return (x, y) => {
    const lo = x / 0.5,
      la = Math.asin(clamp(y / 0.5, -1, 1)),
      a = Math.cos(la) * Math.sin(lo),
      b = Math.sin(la),
      c = Math.cos(la) * Math.cos(lo),
      h = b * cn - c * sn,
      t = b * sn + c * cn;
    return [(a * cw + t * sw) * 0.5, h * 0.5, -a * sw + t * cw];
  };
};

/** 17 points along a curve through 2 or 3 points. */
export const curve = (p: P[]): P[] => {
  const m = p.length === 3 ? p : [p[0], between(p[0], p[1], 0.5), p[1]];
  return Array.from({ length: 17 }, (_, i) => between(between(m[0], m[1], i / 16), between(m[1], m[2], i / 16), i / 16));
};

/** Pen that draws on the head ball, so a face turns with the head. */
export type SpherePen = {
  M: Sphere;
  inkLine: (p: P[], w: number, f?: string) => void;
  solid: (p: P[], f: string, rim?: number) => void;
  oval: (x: number, y: number, rx: number, ry: number, from?: number, until?: number) => P[];
  seen: (x: number, y: number, begin?: number) => boolean;
};

export const spherePen = (g: Ctx, M: Sphere): SpherePen => {
  const lin = (p: P[], w: number, f = INK) => {
    let q: P[] = [];
    const flush = () => {
      line(g, q, w, f);
      q = [];
    };
    for (const x of p) {
      const m = M(x[0], x[1]);
      if (m[2] > 0.0) q.push([m[0], m[1]]);
      else flush();
    }
    flush();
  };
  return {
    M,
    inkLine: (p, w, f) => lin(curve(p), w, f),
    solid: (p, f, rim = 0) => {
      const q = p
        .map((x) => M(x[0], x[1]))
        .filter((m) => m[2] > -0.02)
        .map((m): P => [m[0], m[1]]);
      if (q.length < 3) return;
      polygon(g, q);
      g.fillStyle = f;
      g.fill();
      if (rim) {
        g.strokeStyle = INK;
        g.lineWidth = rim;
        g.lineJoin = "round";
        g.stroke();
      }
    },
    oval: (x, y, rx, ry, from = 0, until = 6.28318) =>
      Array.from({ length: 33 }, (_, i) => {
        const t = from + ((until - from) * i) / 32;
        return [x + Math.cos(t) * rx, y + Math.sin(t) * ry] as P;
      }),
    seen: (x, y, begin = 0.16) => M(x, y)[2] > begin,
  };
};

/** One drop of sweat. */
export const sweatDrop = (g: Ctx, x: number, y: number, r: number) => {
  const e = X(x),
    f = Y(y),
    z = r * U;
  g.beginPath();
  g.moveTo(e, f - z * 1.9);
  g.bezierCurveTo(e + z * 0.9, f - z * 0.3, e + z, f + z, e, f + z);
  g.bezierCurveTo(e - z, f + z, e - z * 0.9, f - z * 0.3, e, f - z * 1.9);
  g.fillStyle = "#cfe8ff";
  g.fill();
  g.strokeStyle = INK;
  g.lineWidth = 3.4;
  g.stroke();
  g.beginPath();
  g.arc(e - z * 0.3, f + z * 0.2, z * 0.26, 0, 7);
  g.fillStyle = "#fff";
  g.fill();
};

/** Clenched teeth. b, h = half size. */
export const teeth = (g: Ctx, s: SpherePen, x: number, y: number, b: number, h: number, slant = 0) => {
  const p: P[] = [];
  for (let i = 0; i < 40; i++) {
    const t = (i / 40) * 6.28318,
      c = Math.cos(t),
      q = Math.sin(t),
      u = Math.sign(c) * Math.pow(Math.abs(c), 0.45) * b;
    p.push([x + u, y + Math.sign(q) * Math.pow(Math.abs(q), 0.45) * h + u * slant]);
  }
  s.solid(p, "#ffffff", OUTLINE * 0.85);
  const n = Math.max(2, Math.round(b / 0.034));
  s.inkLine(
    [
      [x - b, y - b * slant],
      [x + b, y + b * slant],
    ],
    0.0105,
  );
  for (let i = 1; i < n; i++) {
    const u = -b + (2 * b * i) / n;
    s.inkLine(
      [
        [x + u, y + h * 0.93 + u * slant],
        [x + u, y - h * 0.93 + u * slant],
      ],
      0.0085,
    );
  }
};

/** Random numbers that are the same in every run. Never use Math.random in a scene, every frame would look different. */
export const random = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};
