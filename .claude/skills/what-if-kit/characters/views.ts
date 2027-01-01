// Figures from any other angle: three-quarter, side, back. All of them look to the right in the picture.
import { barBetween, fistInside, fistOutside, handBack, handGrip, handOpen, handPhone, handRelaxed } from "./hands";
import { type HeadState, drawHead } from "./head";
import { type Face, type Look, SHOE, sidesOf, stripeOf } from "./look";
import { type Ctx, H, INK, OUTLINE, type P, RAD, SKIN, type Station, type Tube, U, type V3, type View, W, type Widths, X, Y, arch, between, centerline, clamp, crease, creases, depth, dir, fillShape, heap, hull, inkLine, joint, layer, light, limb, line, makeView, mark, offset, path, polygon, project, tone, tube, vAdd, vDot, vSub, vUnit, widthAt } from "./pen";
import { type Leg3, type Pose3 } from "./poses";
import { FOREARM, SHIN, THIGH, type Torso, UPPER_ARM, alongBar, handPoint, hipPoint, holdsBar, onRope, shoulderPoint, torso } from "./skeleton";

/** The upper body as rings: height, half width, depth in front, depth behind. */
export type Rings = [number, number, number, number][];


export const TORSO: Rings = [[0.952, 0.436, 0.332, 0.322], [1.055, 0.42, 0.315, 0.305], [1.2, 0.416, 0.305, 0.3], [1.36, 0.412, 0.295, 0.3], [1.5, 0.403, 0.272, 0.29], [1.6, 0.36, 0.24, 0.262], [1.67, 0.285, 0.205, 0.22], [1.78, 0.22, 0.17, 0.17]];


export const TORSO_STRONG: Rings = [[0.885, 0.365, 0.275, 0.275], [1.055, 0.35, 0.262, 0.258], [1.2, 0.465, 0.315, 0.29], [1.36, 0.56, 0.372, 0.335], [1.48, 0.565, 0.36, 0.35], [1.58, 0.51, 0.292, 0.33], [1.67, 0.36, 0.2, 0.255], [1.74, 0.17, 0.13, 0.15]];

/** Smooth ring at height y. */
export const ringAt = (r: Rings, y: number): [number, number, number] => {
  let i = 0;
  while (i < r.length - 2 && y > r[i + 1][0]) i++;
  const a = r[Math.max(0, i - 1)],
    b = r[i],
    c = r[i + 1],
    d = r[Math.min(r.length - 1, i + 2)],
    h = c[0] - b[0],
    t = clamp((y - b[0]) / h),
    t2 = t * t,
    t3 = t2 * t;
  return [1, 2, 3].map((n) => {
    const m0 = ((c[n] - a[n]) / (c[0] - a[0])) * h,
      m1 = ((d[n] - b[n]) / (d[0] - b[0])) * h;
    return b[n] * (2 * t3 - 3 * t2 + 1) + m0 * (t3 - 2 * t2 + t) + c[n] * (3 * t2 - 2 * t3) + m1 * (t3 - t2);
  }) as [number, number, number];
};

export type Body = {
  b: View;
  l: Torso;
  r: Rings;
  right: P[];
  left: P[];
  surface: (a: number, y: number, thick?: number) => V3;
  facing: (a: number, y: number) => number;
  rim: (y: number, thick?: number, dip?: (a: number) => number) => P[];
  silhouette: (g: Ctx) => void;
};

/** Turn the rings into an outline for this view. */
export const buildBody = (p: Pose3, k: Look, b: View): Body => {
  const l = torso(p),
    r = k.strong ? TORSO_STRONG : TORSO,
    up = (a: number, y: number, thick = 0): V3 => {
      const [x, v, h] = ringAt(r, y),
        c = Math.cos(a);
      return l((x + thick) * Math.sin(a), y, ((c > 0 ? v : h) + thick) * c);
    };
  const facing = (a: number, y: number) => {
    const e = 0.02,
      q = vSub(up(a + e, y), up(a - e, y)),
      o = vSub(up(a, y + e), up(a, y - e)),
      n: V3 = vUnit([q[1] * o[2] - q[2] * o[1], q[2] * o[0] - q[0] * o[2], q[0] * o[1] - q[1] * o[0]]),
      v = depth(b, n) + n[1] * b.high,
      m = up(a, y),
      c = l(0, y, 0);
    return vDot(n, vSub(m, c)) > 0 ? v : -v;
  };
  const N = 72,
    ends = (y: number, thick = 0): [number, number] => {
      const u = project(b, l(0, y - 0.04, 0)),
        o = project(b, l(0, y + 0.04, 0)),
        d = dir(u, o),
        n: P = [d[1], -d[0]];
      let re = -9,
        li = 9,
        ir = 0,
        il = 0;
      for (let i = 0; i < N; i++) {
        const q = project(b, up((i / N) * 6.28318, y, thick)),
          v = q[0] * n[0] + q[1] * n[1];
        if (v > re) {
          re = v;
          ir = i;
        }
        if (v < li) {
          li = v;
          il = i;
        }
      }
      return [il, ir];
    };
  const rim = (y: number, thick = 0, dip?: (a: number) => number): P[] => {
    const [il, ir] = ends(y, thick),
      v = (ir - il + N) % N,
      rest = N - v,
      m1 = up(((il + v / 2) / N) * 6.28318, y),
      m2 = up(((il - rest / 2) / N) * 6.28318, y),
      ahead = depth(b, m1) > depth(b, m2),
      n = ahead ? v : rest;
    return Array.from({ length: n + 1 }, (_, i) => {
      const a = ((il + (ahead ? i : -i)) / N) * 6.28318;
      return project(b, up(a, y + (dip ? dip(a) : 0), thick));
    });
  };
  const right: P[] = [],
    left: P[] = [];
  for (let i = 0; i <= 30; i++) {
    const y = r[0][0] + ((r[r.length - 1][0] - r[0][0]) * i) / 30,
      [il, ir] = ends(y);
    right.push(project(b, up((ir / N) * 6.28318, y)));
    left.push(project(b, up((il / N) * 6.28318, y)));
  }
  const silhouette = (g: Ctx) => {
    const u = rim(r[0][0]);
    g.beginPath();
    [...u, ...right.slice(1), ...left.slice(1).reverse()].forEach((q, i) => (i ? g.lineTo(X(q[0]), Y(q[1])) : g.moveTo(X(q[0]), Y(q[1]))));
    g.closePath();
  };
  return { b, l, r, right, left, surface: up, facing, rim, silhouette };
};

/** Line on the cloth, only where it faces us, thin at both ends. */
export const onCloth = (g: Ctx, r: Body, p: [number, number][], w: number, pointed = true, begin = 0.04) => {
  const n = 40,
    q = Array.from({ length: n + 1 }, (_, i) => {
      const t = i / n,
        m = p.length === 3 ? p : [p[0], [(p[0][0] + p[1][0]) / 2, (p[0][1] + p[1][1]) / 2], p[1]],
        u = 1 - t,
        a = u * u * m[0][0] + 2 * u * t * m[1][0] + t * t * m[2][0],
        y = u * u * m[0][1] + 2 * u * t * m[1][1] + t * t * m[2][1];
      return { p: project(r.b, r.surface(a, y)), v: r.facing(a, y) > begin, t };
    });
  g.fillStyle = INK;
  for (let i = 0; i < n; i++)
    if (q[i].v && q[i + 1].v)
      for (let j = 0; j < 4; j++) {
        const c = between(q[i].p, q[i + 1].p, j / 4),
          t = q[i].t + j / 4 / n,
          d = w * U * 0.5 * (pointed ? Math.max(0.3, Math.pow(Math.sin(Math.PI * (0.06 + 0.88 * t)), 0.6)) : 1);
        g.beginPath();
        g.arc(X(c[0]), Y(c[1]), d, 0, 7);
        g.fill();
      }
};

/** The start number is drawn flat once and then laid around the chest or the back. */
export const numberCache = new Map<string, HTMLCanvasElement>();

export const flatNumber = (k: Look) => {
  const s = `${k.number} ${!!k.strong} ${!!k.flipped}`;
  let c = numberCache.get(s);
  if (c) return c;
  c = document.createElement("canvas");
  c.width = 480;
  c.height = Math.round(480 * (k.strong ? 0.3 / 0.464 : 0.43 / 0.524));
  const g = c.getContext("2d")!,
    m = 480 / (k.strong ? 0.464 : 0.524);
  g.fillStyle = INK;
  g.font = `900 ${(k.strong ? 0.222 : 0.3) * m}px Arial`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  if (k.flipped) {
    g.translate(480, 0);
    g.scale(-1, 1);
  }
  g.fillText(k.number ?? "", 240, c.height * 0.59);
  numberCache.set(s, c);
  return c;
};

export const numberOn = (g: Ctx, r: Body, k: Look, back: boolean) => {
  const y1 = k.strong ? 1.205 : 1.53,
    h = k.strong ? 0.3 : 0.43,
    w = k.strong ? 0.232 : 0.262,
    y0 = y1 - h,
    wide = ringAt(r.r, (y0 + y1) / 2)[0],
    s = back ? -1 : 1,
    a = (t: number) => {
      const q = Math.asin((s * w * (2 * t - 1)) / wide);
      return back ? Math.PI - q : q;
    },
    place = (t: number, y: number) => project(r.b, r.surface(a(t), y, 0.004)),
    n = 40,
    c = flatNumber(k),
    top: P[] = [],
    bottom: P[] = [],
    seen = (t: number) => r.facing(a(t), (y0 + y1) / 2) > 0.03;
  if (!k.number) return;
  const ts = Array.from({ length: n + 1 }, (_, i) => i / n).filter(seen);
  if (ts.length < 2) return;
  const midY = y1 - (k.strong ? 0.068 : 0.068);
  for (const t of ts) {
    top.push(place(t, y1));
    bottom.push(place(t, y0));
  }
  const shapePath = () => polygon(g, [...top, ...bottom.slice().reverse()]);
  g.save();
  r.silhouette(g);
  g.clip();
  shapePath();
  g.fillStyle = "#fffdf8";
  g.fill();
  polygon(g, [...top, ...ts.map((t) => place(t, midY)).reverse()]);
  g.fillStyle = k.numberColor ?? k.headband ?? "#ffb400";
  g.fill();
  for (const t0 of ts.slice(0, -1)) {
    const t1 = t0 + 1 / n,
      p0 = place(t0, y1),
      p1 = place(t1, y1),
      q0 = place(t0, y0),
      sx = t0 * 480,
      sw = 480 / n,
      e = (X(p1[0]) - X(p0[0])) / sw,
      f = (Y(p1[1]) - Y(p0[1])) / sw,
      u = (X(q0[0]) - X(p0[0])) / c.height,
      v = (Y(q0[1]) - Y(p0[1])) / c.height,
      b = Math.min(sw + 1 / Math.max(0.2, e), 480 - sx);
    g.save();
    g.transform(e, f, u, v, X(p0[0]) - e * sx, Y(p0[1]) - f * sx);
    g.drawImage(c, sx, 0, b, c.height, sx, 0, b, c.height);
    g.restore();
  }
  g.save();
  shapePath();
  g.clip();
  g.globalCompositeOperation = "multiply";
  g.filter = "blur(9px)";
  g.translate(-9 * light.x, -9);
  shapePath();
  g.strokeStyle = "#cbbcf0";
  g.lineWidth = 18;
  g.globalAlpha = 0.55;
  g.stroke();
  g.restore();
  shapePath();
  g.strokeStyle = INK;
  g.lineWidth = OUTLINE * 0.68;
  g.lineJoin = "round";
  g.stroke();
  for (const t of [0.05, 0.95])
    for (const y of [y1 - 0.028, y0 + 0.024])
      if (r.facing(a(t), y) > 0.18) {
        const q = place(t, y);
        g.beginPath();
        g.arc(X(q[0]), Y(q[1]), 3.4, 0, 7);
        g.fillStyle = "#8f93b5";
        g.fill();
      }
  g.restore();
};

/** Vertical band on the cloth between two angles. */
export const strip = (g: Ctx, r: Body, a0: (y: number) => number, a1: (y: number) => number, y0: number, y1: number, f: string) => {
  const n = 18,
    m = 6,
    a = (i: number, j: number) => {
      const y = y0 + ((y1 - y0) * i) / n;
      return [a0(y) + ((a1(y) - a0(y)) * j) / m, y] as const;
    };
  g.fillStyle = f;
  g.beginPath();
  for (let i = 0; i < n; i++)
    for (let j = 0; j < m; j++) {
      const q = [a(i, j), a(i, j + 1), a(i + 1, j + 1), a(i + 1, j)];
      if (q.some(([w, y]) => r.facing(w, y) < 0)) continue;
      q.forEach(([w, y], o) => {
        const p = project(r.b, r.surface(w, y));
        if (o) g.lineTo(X(p[0]), Y(p[1]));
        else g.moveTo(X(p[0]), Y(p[1]));
      });
      g.closePath();
    }
  g.fill();
  g.strokeStyle = f;
  g.lineWidth = 1.2;
  g.stroke();
  for (const e of [a0, a1]) {
    let q: P[] = [];
    for (let i = 0; i <= n * 2; i++) {
      const y = y0 + ((y1 - y0) * i) / n / 2,
        w = e(y);
      if (r.facing(w, y) > 0) q.push(project(r.b, r.surface(w, y)));
      else {
        line(g, q, 0.009);
        q = [];
      }
    }
    line(g, q, 0.009);
  }
};

/** Upper body with its pattern. */
export const drawBody = (g: Ctx, r: Body, k: Look, nearShoulder: P) => {
  const p = () => r.silhouette(g),
    frame = () => {
      p();
      g.strokeStyle = INK;
      g.lineWidth = OUTLINE;
      g.lineJoin = "round";
      g.stroke();
    },
    w = (x: number, y: number) => Math.asin(clamp(x / ringAt(r.r, y)[0], -1, 1));
  fillShape(g, p, k.jacket, 1, 1.2);
  g.save();
  p();
  g.clip();
  g.filter = "blur(14px)";
  g.fillStyle = k.jacket;
  g.beginPath();
  g.arc(X(nearShoulder[0]), Y(nearShoulder[1]), 0.19 * U, 0, 7);
  g.fill();
  g.restore();
  g.save();
  p();
  g.clip();
  if (k.strong) {
    for (const s of [-1, 1]) {
      const midW = (y: number) => 1.46 + 0.08 * clamp((y - 0.93) / 0.36),
        half = (y: number) => 0.52 * Math.pow(1 - clamp((y - 0.93) / 0.36), 0.85),
        inner = (y: number) => s * (midW(y) - half(y)),
        outer = (y: number) => s * (midW(y) + half(y));
      if (sidesOf(k).length) strip(g, r, inner, outer, 0.885, 1.29, stripeOf(k));
    }
    for (const s of [-1, 1])
      onCloth(
        g,
        r,
        [
          [s * w(0.4, 1.3), 1.3],
          [s * w(0.2, 1.2), 1.2],
          [s * w(0.02, 1.29), 1.29],
        ],
        0.0125,
      );
    onCloth(
      g,
      r,
      [
        [0, 1.58],
        [0, 1.31],
      ],
      0.0095,
      true,
      0.45,
    );
    line(g, r.rim(0.955), 0.0125);
  } else if (sidesOf(k).length && r.b.c > -0.4)
    for (const s of [-1, 1]) {
      const closeUp = (y: number) => 0.6 * Math.pow(clamp((y - 1.05) / 0.4), 2.4);
      strip(
        g,
        r,
        (y) => s * (w(0.321, 1.3) + closeUp(y)),
        (y) => s * (w(0.383, 1.3) + closeUp(y) * 0.9),
        1.04,
        1.45,
        stripeOf(k),
      );
    }
  else if (k.pattern === "band") {
    const o = r.rim(1.335, 0.002),
      u = r.rim(1.215, 0.002);
    polygon(g, [...o, ...u.slice().reverse()]);
    g.fillStyle = stripeOf(k);
    g.fill();
    g.save();
    g.clip();
    g.globalCompositeOperation = "multiply";
    g.filter = "blur(9px)";
    g.translate(-10 * light.x, -6);
    p();
    g.strokeStyle = "#cbbcf0";
    g.lineWidth = 26;
    g.globalAlpha = 0.6;
    g.stroke();
    g.restore();
    line(g, o, 0.013);
    line(g, u, 0.013);
  }
  g.restore();
  frame();
};

/** Ribbed hem at the bottom, it runs around the body as a ring. */
export const hem = (g: Ctx, r: Body, k: Look) => {
  if (k.strong) return;
  const o = r.rim(1.058, 0.004),
    v = r.rim(0.945),
    u = v.slice(2, -2);
  fillShape(g, () => polygon(g, [...o, ...u.slice().reverse()]), tone(k.jacket, -0.16), 1, 0.6);
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * 6.28318;
    if (r.facing(a, 1.0) > 0.16) line(g, [project(r.b, r.surface(a, 1.03)), project(r.b, r.surface(a, 0.966))], 0.0062);
  }
};

/** Turtleneck collar. */
export const drawCollar3 = (g: Ctx, r: Body, k: Look) => {
  if (k.strong) return;
  const l = r.l,
    N = 60,
    shapePath = (y: number, x: number, v: number, h: number, dip: (a: number) => number): [P, number, number][] =>
      Array.from({ length: N }, (_, i) => {
        const a = (i / N) * 6.28318,
          c = Math.cos(a),
          q = l(x * Math.sin(a), y + dip(a), (c > 0 ? v : h) * c);
        return [project(r.b, q), depth(r.b, q), a];
      });
  const half = (q: [P, number, number][]) => {
    let il = 0,
      ir = 0;
    q.forEach((e, i) => {
      if (e[0][0] < q[il][0][0]) il = i;
      if (e[0][0] > q[ir][0][0]) ir = i;
    });
    const v = (ir - il + N) % N,
      ahead = q[(il + (v >> 1)) % N][1] > q[(il - ((N - v) >> 1) + N) % N][1],
      n = ahead ? v : N - v;
    return Array.from({ length: n + 1 }, (_, i) => q[(il + (ahead ? i : -i) + N) % N][0]);
  };
  const bottom = half(
      shapePath(
        1.632,
        0.285,
        0.235,
        0.25,
        (a) => (r.b.c < -0.4 ? 0.06 : -0.045) * Math.pow(Math.max(0, Math.cos(a)), 2) - 0.022 * Math.max(0, -Math.cos(a)),
      ),
    ),
    top = half(shapePath(1.77, 0.29, 0.25, 0.25, () => 0));
  fillShape(g, () => polygon(g, [...top, ...bottom.slice().reverse()]), tone(k.jacket, -0.14), 1, 0.6);
  const v0 = l(0, 1.587, 0.235),
    v1 = l(0, 1.626, 0.243);
  if (depth(r.b, vSub(l(0, 1.6, 0.3), l(0, 1.6, 0))) > 0.09) line(g, [project(r.b, v0), project(r.b, v1)], 0.0125);
};

/** The shoe is a small body: way along the shoe, half width, height of the instep. So every turn is right, even the sole from below. */

export const SHOE_PROFILE: [number, number, number][] = [[-0.117, 0.035, 0.012], [-0.103, 0.058, 0.038], [-0.075, 0.073, 0.053], [-0.03, 0.079, 0.053], [0.035, 0.078, 0.04], [0.09, 0.09, 0.008], [0.145, 0.1, -0.014], [0.2, 0.095, -0.028], [0.24, 0.072, -0.04], [0.258, 0.045, -0.05]];

export const SHOE_RINGS = (() => {
    const n = SHOE_PROFILE.length,
      o: [number, number, number][] = [];
    for (let i = 0; i < n - 1; i++) {
      const a = SHOE_PROFILE[Math.max(0, i - 1)],
        b = SHOE_PROFILE[i],
        c = SHOE_PROFILE[i + 1],
        d = SHOE_PROFILE[Math.min(n - 1, i + 2)];
      for (let j = 0; j < 4; j++) {
        const t = j / 4,
          t2 = t * t,
          t3 = t2 * t;
        o.push(
          [0, 1, 2].map(
            (q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t2 + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t3),
          ) as [number, number, number],
        );
      }
    }
    return [...o, SHOE_PROFILE[n - 1]];
  })(),
  TOECAP = SHOE_RINGS.findIndex((q) => q[0] >= 0.144),
  HEEL = SHOE_RINGS.findIndex((q) => q[0] >= 0.034);

/** Shoe in any direction. */
export const drawShoe3 = (g: Ctx, b: View, on: V3, foot: number, flush: number, k: Look) => {
  mark("foot", g, project(b, on));
  const cp = Math.cos(foot),
    sp = Math.sin(foot),
    cy = Math.cos(flush),
    sy = Math.sin(flush),
    f: V3 = [sy * cp, sp, cy * cp],
    u: V3 = [-sy * sp, cp, -cy * sp],
    r: V3 = [cy, 0, -sy],
    place = (x: number, y: number, z: number) => vAdd(vAdd(vAdd(on, r, x), u, y), f, z),
    p = (x: number, y: number, z: number) => project(b, place(x, y, z)),
    shut = (n: V3) => depth(b, n) + n[1] * b.high;
  const ringPoint = (z: number, w: number, h: number, t: number): [number, number, number] => [
      w * Math.sign(Math.cos(t)) * Math.pow(Math.abs(Math.cos(t)), 0.8),
      -0.066 + (h + 0.066) * Math.pow(Math.max(0, Math.sin(t)), 0.75),
      z,
    ],
    rings = SHOE_RINGS.map(([z, w, h]) => Array.from({ length: 19 }, (_, i) => p(...ringPoint(z, w, h, (Math.PI * i) / 18)))),
    pair = (i: number) => hull([...rings[i], ...rings[i + 1]]);
  const plan = (y: number, e = 1): P[] => {
      const o: P[] = [];
      for (let i = 0; i < 24; i++) {
        const t = (i / 24) * 6.28318;
        o.push(p(Math.sin(t) * 0.083 * e, y, -0.045 + Math.cos(t) * 0.078 * e), p(Math.sin(t) * 0.113 * e, y, 0.15 + Math.cos(t) * 0.122 * e));
      }
      return hull(o);
    },
    sole = () => heap(g, [hull([...plan(-0.066), ...plan(-0.106)])], k.sole ?? "#ffffff", 1, 0.7, 5),
    bottom = shut(u) < -0.03;
  if (!bottom) sole();
  heap(
    g,
    SHOE_RINGS.slice(1).map((_, i) => pair(i)),
    k.shoe ?? SHOE,
    1,
    0.9,
  );
  heap(
    g,
    SHOE_RINGS.slice(TOECAP + 1).map((_, i) => pair(i + TOECAP)),
    "#ffffff",
    0.62,
    0.7,
    6,
  );
  const away = depth(b, f) < -0.2;
  if (away) {
    heap(
      g,
      SHOE_RINGS.slice(0, HEEL + 4).map((_, i) => pair(i)),
      k.shoe ?? SHOE,
      0.62,
      0.8,
    );
    line(g, [p(-0.03, 0.03, -0.118), p(-0.034, -0.045, -0.128)], 0.011);
    line(g, [p(0.03, 0.03, -0.118), p(0.034, -0.045, -0.128)], 0.011);
  }
  if (!away)
    for (const [z, w, h] of [
      [0.03, 0.079, 0.041],
      [0.068, 0.085, 0.019],
      [0.104, 0.0925, 0.003],
    ] as [number, number, number][]) {
      let q: P[] = [];
      for (let i = 0; i <= 20; i++) {
        const t = (0.27 + 0.46 * (i / 20)) * Math.PI,
          n: V3 = vUnit(vAdd(vAdd([0, 0, 0], r, Math.cos(t)), u, Math.sin(t) * 0.9));
        if (shut(n) > -0.12) q.push(p(...ringPoint(z, w, h + 0.002, t)));
      }
      line(g, q, 0.0125);
      q = [];
    }
  if (bottom) {
    sole();
    const s = plan(-0.106);
    fillShape(g, () => polygon(g, s), "#e6defb", 0.7, 0.35);
    fillShape(g, () => polygon(g, plan(-0.106, 0.74)), "#c9bdf2", 0.45, 0.2);
    for (const [z, w] of [
      [-0.075, 0.042],
      [-0.03, 0.05],
      [0.09, 0.062],
      [0.14, 0.068],
      [0.19, 0.056],
    ])
      line(g, [p(-w, -0.106, z), p(w, -0.106, z)], 0.017);
  }
};

/** Width of the leg in the turned views. */
export const LEG3: Widths = [
    [0, 0.172, 0],
    [0.45, 0.163, 0],
    [1, 0.136, 0],
    [1.4, 0.13, 0.003],
    [2, 0.113, 0],
  ],
  LEG3_STRONG: Widths = [
    [0, 0.195, 0],
    [0.38, 0.19, 0.006],
    [1, 0.148, 0],
    [1.42, 0.154, 0.009],
    [2, 0.097, 0],
  ];

/** Both legs. The far one lies a little in the shade. */
export const drawLegs = (g: Ctx, b: View, p: Pose3, k: Look) => {
  const w = k.strong ? LEG3_STRONG : LEG3,
    tl = ([z, s]: [Leg3, 1 | -1]) => {
      const h = hipPoint(p, k, s),
        [kn, f] = joint(h, z.ankle, THIGH, SHIN, z.pole ?? [s * 0.12, 0, 1]),
        up = vUnit(vSub(kn, f)),
        sa = vAdd(f, up, 0.128),
        h2 = project(b, h),
        k2 = project(b, kn),
        s2 = project(b, sa),
        f2 = project(b, f),
        kr = clamp(((k2[0] - h2[0]) * (s2[1] - k2[1]) - (k2[1] - h2[1]) * (s2[0] - k2[0])) * 12, -1, 1),
        tilt = clamp((depth(b, f) - depth(b, kn)) / SHIN),
        near = tilt > 0.24 && !p.sits,
        a2 = dir(f2, project(b, vAdd(f, up, 0.2)));
      const q = centerline(h2, k2, s2, w, kr, 0.16),
        u: V3 = [0, Math.cos(z.foot), -Math.sin(z.foot)],
        bottom = () => {
          if (near)
            fillShape(
              g,
              () => {
                g.beginPath();
                g.ellipse(X(s2[0]), Y(s2[1]), w[4][1] * U * 0.96, w[4][1] * U * tilt * 0.8, -Math.atan2(-a2[0], a2[1]), 0, 7);
              },
              tone(k.trousers, -0.5),
              1,
              0.2,
            );
          limb(
            g,
            [
              {
                q: centerline(
                  near ? offset(s2, a2, -0.055 * (1 - tilt)) : project(b, vAdd(f, up, 0.17)),
                  project(b, vAdd(f, up, 0.045)),
                  project(b, vAdd(f, u, 0.0)),
                  [
                    [0, 0.062, 0],
                    [1, 0.062, 0],
                    [2, 0.055, 0],
                  ],
                  1,
                  0.05,
                ),
              },
            ],
            "#ffffff",
          );
          drawShoe3(g, b, f, z.foot, s * (z.toeOut ?? 0.12), k);
        };
      const cuff = (e: Ctx) => {
        const o = offset(s2, a2, 0.045),
          n: P = [a2[1], -a2[0]];
        crease(e, offset(o, n, -0.072), offset(o, n, -0.03, a2, -0.012), offset(o, n, 0.02, a2, 0.008), 0.0095);
      };
      return {
        q,
        h2,
        k2,
        s2,
        near,
        bottom,
        cuff,
        s,
        shinBehind: depth(b, f) < depth(b, h),
        folded:
          (k2[0] - h2[0]) * (s2[0] - k2[0]) + (k2[1] - h2[1]) * (s2[1] - k2[1]) <
          0.35 * Math.hypot(k2[0] - h2[0], k2[1] - h2[1]) * Math.hypot(s2[0] - k2[0], s2[1] - k2[1]),
      };
    },
    v = tl([p.legL, -1]),
    r = tl([p.legR, 1]),
    T = 0.45,
    hm = vAdd(hipPoint(p, k, 1), hipPoint(p, k, -1)).map((x) => x / 2) as V3,
    thick = k.strong ? 0.2 : 0.178,
    po = centerline(
      project(b, vAdd(hm, [0, 0.02, -0.085])),
      project(b, vAdd(hm, [0, 0.03, 0])),
      project(b, vAdd(hm, [0, 0.03, 0.05])),
      [
        [0, thick, 0],
        [1, thick, 0],
        [2, thick * 0.92, 0],
      ],
      1,
      0.02,
    );
  const raise: P = p.sits ? [0, 0.03] : [0, 0],
    across = arch(between(v.h2, v.k2, T), offset(v.h2, raise, 1), offset(r.h2, raise, 1), between(r.h2, r.k2, T), (t) =>
      widthAt(w, T * Math.abs(1 - 2 * t), 1),
    ),
    all: Tube[] = [{ q: r.q, cuff: 0.014 }, { q: v.q, cuff: 0.014 }, { q: po }, { q: across }],
    inner = (e: Ctx) => {
      for (const x of all) tube(e, x.q, 0, INK, 0, 0, x.cuff);
    };

  const sideStripe = (e: Ctx, t: typeof v, begin: number) => {
    if (t.s > 0 && b.s > 0.75) return;
    const shift = t.s * b.c * 0.9,
      m = e.getTransform(),
      part = (from: number, until: number) => t.q.filter((x) => x.u >= from && x.u <= until),
      lane = (l: Station[]) => l.map((x) => offset(x.c, x.n, shift * x.r * clamp(x.n[0] * 2.5, -1, 1))),
      paint = (l: Station[], away: Station[]) => {
        const h = layer(2, m),
          q = lane(l);
        if (t.folded && l === upperPart && q.length > 3) q.push(offset(q[q.length - 1], dir(t.h2, t.k2), 0.2));
        line(h, q, 0.098);
        line(h, q, 0.076, "#f7f1ff");
        if (away.length) {
          h.globalCompositeOperation = "destination-out";
          tube(h, away, 0, INK);
        }
        e.save();
        e.setTransform(1, 0, 0, 1, 0, 0);
        e.drawImage(h.canvas, 0, 0);
        e.restore();
      },
      upperPart = part(0, 1),
      lowerPart = part(1, 2);
    if (t.shinBehind) {
      if (!t.folded) paint(lowerPart, part(0, 0.6));
      paint(upperPart, []);
    } else {
      paint(upperPart, part(1.4, 2));
      if (!t.folded || b.c > 0) paint(lowerPart, []);
    }
    if (!t.folded) line(e, lane(part(0.86, 1.14)), 0.076, "#f7f1ff");
    const h = layer(2, m);
    tube(h, t.q, OUTLINE / 2, INK, begin, 0, 0.014);
    h.globalCompositeOperation = "destination-out";
    tube(h, t.q, -OUTLINE / 2, INK, 0, 0, 0.014);
    e.save();
    e.setTransform(1, 0, 0, 1, 0, 0);
    e.drawImage(h.canvas, 0, 0);
    e.restore();
  };
  if (!r.near) r.bottom();
  if (p.sits) v.bottom();
  limb(g, all, k.trousers, {
    folds: (e) => {
  if (k.strong && sidesOf(k).length) sideStripe(e, r, 0);
      creases(e, r.q, r.h2, r.k2, r.s2, 0.95);
      r.cuff(e);
      const m = e.getTransform(),
        h = layer(2, m),
        l = h.createLinearGradient(X(r.h2[0]), Y(r.h2[1]), X(r.k2[0]), Y(r.k2[1]));
      l.addColorStop(0.15, "#12064a00");
      l.addColorStop(1, "#12064a");
      tube(h, r.q, 0, "#12064a", 0, 0, 0.014);
      h.globalCompositeOperation = "source-in";
      h.fillStyle = l;
      h.save();
      h.setTransform(1, 0, 0, 1, 0, 0);
      h.setTransform(m);
      h.fillRect(-W, -H, 3 * W, 3 * H);
      h.restore();
      e.save();
      e.setTransform(1, 0, 0, 1, 0, 0);
      e.globalAlpha = 0.17;
      e.drawImage(h.canvas, 0, 0);
      e.restore();
    },
  });
  if (r.near) r.bottom();
  if (p.sits) return;
  if (!v.near) v.bottom();
  limb(g, [{ q: v.q, cuff: 0.014 }], k.trousers, {
    body: inner,
    openFrom: [0.36, 0.36],
    folds: (e) => {
  if (k.strong && sidesOf(k).length) sideStripe(e, v, 0.36);
      creases(e, v.q, v.h2, v.k2, v.s2, 0.95);
      v.cuff(e);
    },
  });
  if (v.near) v.bottom();
};

/** Width of the arm in the turned views. */
export const SLEEVE3: Widths = [
    [0, 0.132, 0],
    [0.5, 0.124, 0],
    [1, 0.117, 0],
    [1.45, 0.114, 0],
    [2, 0.1, 0],
  ],
  SLEEVE3_STRONG: Widths = [
    [0, 0.182, 0],
    [0.3, 0.19, 0.008],
    [0.72, 0.16, 0],
    [1, 0.14, 0],
    [1.38, 0.154, 0.006],
    [2, 0.098, 0],
  ];

/** s = -1 near arm (over the body, open shoulder), 1 far arm (behind the body). handOnly = forearm and hand once more, over head and legs. */
export const drawArm3 = (g: Ctx, b: View, p: Pose3, k: Look, s: 1 | -1, r: Body, handOnly = false, open = s < 0) => {
  const a = s < 0 ? p.armL : p.armR,
    s3 = shoulderPoint(p, k, s),
    la = (a.reach ?? 1) * (k.strong ? 1.1 : 1),
    e3 = vAdd(s3, vUnit(a.upper), UPPER_ARM * la),
    h3 = vAdd(e3, vUnit(a.lower), FOREARM * la),
    s2 = project(b, s3),
    h2 = project(b, h3),
    e0 = project(b, e3),
    d0 = dir(e0, h2),
    e: P = offset(h2, d0, -Math.max(0.36, Math.hypot(h2[0] - e0[0], h2[1] - e0[1]))),
    w = Math.atan2(d0[1], d0[0]),
    n: P = [-d0[1], d0[0]],
    grips = a.kind === "grip" ? 0.1 : 0,
    v = (d: number, q = 0) => offset(h2, d0, -d - grips, n, q),
    wrist = v(0.212),
    o1 = dir(s2, e),
    kr = clamp((o1[0] * d0[1] - o1[1] * d0[0]) * 3, -1, 1),
    jacket = !open ? tone(k.jacket, -0.07) : k.jacket;
  const q = centerline(s2, e, wrist, k.strong ? SLEEVE3_STRONG : SLEEVE3, kr, k.strong ? 0.17 : 0.18);
  g.save();
  if (handOnly) {
    g.beginPath();
    for (const x of q)
      if (x.u > 1.3) {
        g.moveTo(X(x.c[0]) + x.r * 1.15 * U, Y(x.c[1]));
        g.arc(X(x.c[0]), Y(x.c[1]), x.r * 1.15 * U, 0, 7);
      }
    g.moveTo(X(h2[0]) + 0.34 * U, Y(h2[1]));
    g.arc(X(h2[0]), Y(h2[1]), 0.34 * U, 0, 7);
    g.clip();
  }
  fillShape(g, () => path(g, [v(0.19, 0.056), v(0.02, 0.05), v(0.02, -0.05), v(0.19, -0.056)], 0.3), SKIN, 1, 0.4);
  const bw = 0.09,
    c0 = [v(0.25, bw), v(0.25, -bw)],
    c1 = [v(0.15, bw * 0.96), v(0.122, 0), v(0.15, -bw * 0.96)];
  fillShape(
    g,
    () => {
      g.beginPath();
      g.moveTo(X(c0[0][0]), Y(c0[0][1]));
      g.lineTo(X(c1[0][0]), Y(c1[0][1]));
      g.quadraticCurveTo(X(c1[1][0]), Y(c1[1][1]), X(c1[2][0]), Y(c1[2][1]));
      g.lineTo(X(c0[1][0]), Y(c0[1][1]));
      g.closePath();
    },
    k.strong ? "#f7f1ff" : tone(k.jacket, -0.22),
    1,
    0.5,
  );
  for (const t of [-0.5, 0, 0.5]) inkLine(g, [v(0.192, bw * t), v(0.158 - 0.01 * (1 - t * t), bw * t)], 0.0065);
  const steep = Math.max(0, -o1[1]),
    on = (k.strong ? 0.2 : 0.08) + steep * 0.1;
  limb(g, [{ q, cuff: 0.014 }], jacket, {
    ...(open
      ? {
          body: (c: Ctx) => {
            r.silhouette(c);
            c.fill();
          },
          openFrom: [on, on] as [number, number],
        }
      : {}),
    folds: (c) => creases(c, q, s2, e, wrist, k.strong ? 1.15 : 1),
  });
  const d = a.turn ?? 0;
  if (!handOnly) mark("hand", g, h2, s);
  if (a.kind === "grip") handGrip(g, h2, d, w, s < 0 ? 1 : -1, 0, a.holds);
  else if (a.kind === "phone") handPhone(g, h2, d, k, clamp(Math.abs(b.c) + 0.12, 0.45, 1), b.c < -0.3);
  else if (a.kind === "relaxed") handRelaxed(g, h2, w + d, s);
  else if (a.kind === "open") (b.c < -0.25 ? handBack : handOpen)(g, h2, w + d, s);
  else if (Math.abs(b.s) < 0.2) fistInside(g, h2, w + d, d0[0] < 0 ? -1 : 1);
  else (s < 0 ? fistOutside : fistInside)(g, h2, w + d, 1);
  g.restore();
};

/** The head turns less than the body, so we still see both eyes in the three-quarter view. */
export const headTurn = (w: number) =>
  w < 55
    ? w * 0.6
    : w < 90
      ? 33 + (w - 55) * 0.95
      : w < 112
        ? 66.25 + (w - 90) * 0.55
        : w < 135
          ? 78.35 + (w - 112) * 2.5
          : 135.85 + (w - 135) * 0.95;

/** A whole figure from any angle. */
export const drawView = (g: Ctx, p0: Pose3, k: Look, angle0: number, face: Face, dx = 0, wind = 0, pull = 0, high = 0.08) => {
  g.clearRect(0, 0, W, H);
  const angle = p0.sits ? 0 : angle0,
    b = makeView(angle, p0.sits ? 0 : high),
    p = p0.rope === undefined ? alongBar(p0, k, b) : onRope(p0, k, b, p0.rope, p0.ropeSlope),
    r = buildBody(p, k, b),
    back = angle > 112,
    c = project(b, r.l(...p.head)),
    headState: HeadState = { c, w: (headTurn(angle) + dx * 40) * RAD, nod: p.nod, tilt: p.tilt, wind, pull, b };
  const front = angle < 42;
  if (!front) drawArm3(g, b, p, k, 1, r);
  if (!p.sits) drawLegs(g, b, p, k);
  if (k.strong) {
    const u = project(b, r.l(0, 1.6, -0.03)),
      d = dir(u, c),
      n: P = [d[1], -d[0]];
    fillShape(
      g,
      () => polygon(g, [offset(u, n, 0.15), offset(u, n, 0.125, d, 0.3), offset(u, n, -0.125, d, 0.3), offset(u, n, -0.15)]),
      SKIN,
      1,
      0.5,
    );
  }
  drawBody(g, r, k, project(b, shoulderPoint(p, k, -1)));
  numberOn(g, r, k, back);
  r.silhouette(g);
  g.strokeStyle = INK;
  g.lineWidth = OUTLINE;
  g.lineJoin = "round";
  g.stroke();
  hem(g, r, k);
  if (p.sits) drawLegs(g, b, p, k);
  if (front) drawArm3(g, b, p, k, 1, r, false, true);
  if (holdsBar(p)) barBetween(g, project(b, handPoint(p, k, -1)), project(b, handPoint(p, k, 1)), p.armL.holds!);
  drawArm3(g, b, p, k, -1, r);
  if (front && !k.strong) {
    g.save();
    g.beginPath();
    for (const s of [-1, 1] as (1 | -1)[]) {
      const q = project(b, shoulderPoint(p, k, s));
      g.moveTo(X(q[0]) + 0.2 * U, Y(q[1]));
      g.arc(X(q[0]), Y(q[1]), 0.2 * U, 0, 7);
    }
    g.clip();
    numberOn(g, r, k, back);
    g.restore();
  }
  drawCollar3(g, r, k);
  drawHead(g, headState, k, face, dx, angle);
  if (!p.armL.behindHead) drawArm3(g, b, p, k, -1, r, true);
};
