// Figures from the front.
import { handFist, handGrip, handOpen, handPhone, handRelaxed } from "./hands";
import { drawHead } from "./head";
import { type Face, type Look, SHOE, sidesOf, stripeOf } from "./look";
import { ANKLE, type Ctx, H, INK, LEG_EXTRA, OUTLINE, type P, RAD, SKIN, type Tube, U, W, type Widths, X, Y, arch, between, centerline, crease, creases, dir, fillShape, inkLine, limb, line, makeView, mark, offset, path, polygon, tone, tube, widthAt } from "./pen";
import { type Arm, type FrontPose, type Leg } from "./poses";

/** Width of the arm: normal and strong. */

export const SLEEVE: Widths = [[0, 0.128, 0], [0.5, 0.122, 0], [1, 0.117, 0], [1.45, 0.114, 0], [2, 0.1, 0]], SLEEVE_STRONG: Widths = [[0, 0.178, 0], [0.3, 0.188, 0.012], [0.72, 0.16, 0.0], [1, 0.14, 0], [1.38, 0.154, 0.006], [2, 0.098, 0]];

/** One arm in the front view. ahead = draw only forearm and hand once more, over the knees. */
export const drawArm = (g: Ctx, a0: Arm, k: Look, ahead = false) => {
  const wide = k.strong && Math.abs(a0.shoulder[0]) < 0.4 ? Math.sign(a0.shoulder[0]) * 0.09 : 0,
    a: Arm = { ...a0, shoulder: [a0.shoulder[0] + wide, a0.shoulder[1]], elbow: [a0.elbow[0] + wide, a0.elbow[1]] };
  const d0 = dir(a.elbow, a.hand),
    e: P = offset(a.hand, d0, -Math.max(0.37, Math.hypot(a.hand[0] - a.elbow[0], a.hand[1] - a.elbow[1]))),
    r = Math.atan2(d0[1], d0[0]),
    n: P = [-d0[1], d0[0]],
    grips = a.kind === "grip" ? 0.1 : 0, // the wrist sits lower when the hand closes around something
    v = (d: number, q = 0) => offset(a.hand, d0, -d - grips, n, q),
    sg = e[0] < a.shoulder[0] ? -1 : 1,
    across = sg * a.shoulder[0] < 0,
    wrist = v(0.212);
  const q = centerline(a.shoulder, e, wrist, k.strong ? SLEEVE_STRONG : SLEEVE, sg, k.strong ? 0.17 : 0.18);
  g.save();
  if (ahead) {
    g.beginPath();
    for (const p of q)
      if (p.u > 1.02) {
        g.moveTo(X(p.c[0]) + p.r * 1.15 * U, Y(p.c[1]));
        g.arc(X(p.c[0]), Y(p.c[1]), p.r * 1.15 * U, 0, 7);
      }
    g.moveTo(X(a.hand[0]) + 0.3 * U, Y(a.hand[1]));
    g.arc(X(a.hand[0]), Y(a.hand[1]), 0.3 * U, 0, 7);
    g.clip();
  }

  fillShape(g, () => path(g, [v(0.19, 0.056), v(0.02, 0.05), v(0.02, -0.05), v(0.19, -0.056)], 0.3), SKIN, 1, 0.4);
  const bw = k.strong ? 0.09 : 0.09,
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
  const top = across ? 0.42 : 0.02,
    bottom = across ? 0 : k.strong ? 0.12 : 0.02;

  const body = (c: Ctx) => {
    c.save();
    torsoPath(c, k);
    if (!across) c.fill();
    else {
      c.clip();
      tube(
        c,
        q.filter((p) => p.u < 0.42),
        OUTLINE,
        INK,
        0,
        sg,
      );
      const d = dir(a.shoulder, e),
        m: P = [-d[1] * sg, d[0] * sg];
      c.beginPath();
      [a.shoulder, offset(a.shoulder, d, -0.3), offset(a.shoulder, d, -0.3, m, 0.3), offset(a.shoulder, m, 0.3)].forEach((p, i) =>
        i ? c.lineTo(X(p[0]), Y(p[1])) : c.moveTo(X(p[0]), Y(p[1])),
      );
      c.fill();
    }
    c.restore();
  };
  limb(g, [{ q, cuff: 0.014 }], k.jacket, {
    body,
    openFrom: sg > 0 ? [top, bottom] : [bottom, top],
    folds: (c) => creases(c, q, a.shoulder, e, wrist, k.strong ? 1.15 : 1),
  });
  if (!ahead) mark("hand", g, a.hand, a0.shoulder[0] < 0 ? -1 : 1);
  if (a.kind === "grip") handGrip(g, a.hand, a.turn ?? 0, r, a.shoulder[0] < 0 ? 1 : -1, a.bend, a.holds);
  else if (a.kind === "relaxed") handRelaxed(g, a.hand, r + (a.turn ?? 0), sg);
  else if (a.kind === "phone") handPhone(g, a.hand, a.turn ?? 0, k);
  else if (a.kind === "fist") handFist(g, a.hand, r + (a.turn ?? 0), d0[0] < 0 ? -1 : 1);
  else handOpen(g, a.hand, r + (a.turn ?? 0), sg);
  g.restore();
};

/** Sneaker from the front, a little foreshortened. pointed shows more of the instep. */
export const drawShoe = (g: Ctx, f: P, turn: number, k: Look, s: number, pointed = 0) => {
  mark("foot", g, f, s < 0 ? -1 : 1);
  g.save();
  g.translate(X(f[0]), Y(f[1]));
  g.rotate(-turn);
  g.translate(-X(0), -Y(0));
  const o = s * 0.036,
    l = 1 + pointed * 0.6,
    v = (x: number, y: number): P => [x + o * Math.min(1, Math.max(0, 0.4 - y * 7)), y < 0 ? y * l : y],
    toward = (p: P) => g.lineTo(X(p[0]), Y(p[1])),
    curve = (a: P, b: P, c: P) => g.bezierCurveTo(X(a[0]), Y(a[1]), X(b[0]), Y(b[1]), X(c[0]), Y(c[1])),
    start = (p: P) => {
      g.beginPath();
      g.moveTo(X(p[0]), Y(p[1]));
    };
  fillShape(
    g,
    () => {
      start(v(-0.076, 0.044));
      curve(v(-0.04, 0.058), v(0.04, 0.058), v(0.076, 0.044));
      curve(v(0.084, 0.01), v(0.14, -0.02), v(0.138, -0.076));
      toward(v(-0.138, -0.076));
      curve(v(-0.14, -0.02), v(-0.084, 0.01), v(-0.076, 0.044));
      g.closePath();
    },
    k.shoe ?? SHOE,
    1,
    0.55,
  );
  fillShape(
    g,
    () => {
      start(v(-0.112, -0.072));
      curve(v(-0.092, -0.018), v(0.092, -0.018), v(0.112, -0.072));
      g.closePath();
    },
    "#ffffff",
    0.6,
    0.35,
  );
  fillShape(g, () => path(g, [v(-0.037, -0.012), v(-0.043, 0.07), v(0, 0.09), v(0.043, 0.07), v(0.037, -0.012)], 0.7), "#ffffff", 0.7, 0.3);
  for (let i = 0; i < 3; i++) {
    const y = 0.036 - i * 0.022,
      w = 0.05 + i * 0.006;
    inkLine(g, [v(-w, y + 0.005), v(0, y - 0.006), v(w, y + 0.005)], 0.0115);
  }
  const a = v(-0.15, -0.104),
    b = v(0.15, -0.104);
  fillShape(
    g,
    () => {
      g.beginPath();
      g.roundRect(X(a[0]), Y(a[1] + 0.045), (b[0] - a[0]) * U, 0.045 * U, [0.022 * U, 0.022 * U, 0.012 * U, 0.012 * U]);
    },
    k.sole ?? "#ffffff",
    1,
    0.3,
  );
  g.restore();
};

/** Width of the leg: normal and strong. */

export const LEG: Widths = [[0, 0.16, 0], [0.45, 0.158, 0], [1, 0.134, 0], [1.4, 0.13, 0.003], [2, 0.113, 0]], LEG_STRONG: Widths = [[0, 0.182, 0], [0.38, 0.184, 0.008], [1, 0.146, 0], [1.42, 0.153, 0.009], [2, 0.095, 0]];

/** Trousers in one piece: two legs and the arch between them, then socks and shoes that tilt at the ankle. ahead = the knees point at us and lie over the jacket. */
export const drawTrousers = (g: Ctx, legs: [Leg, number][], k: Look, ahead = false) => {
  const w = k.strong ? LEG_STRONG : LEG,
    parts = legs.map(([b, s]) => {
      const high = Math.min(1, Math.max(0, (b.ankle[1] - ANKLE) / 0.12)),
        up = dir(b.ankle, b.knee),
        kneeP = offset(b.ankle, up, Math.max(0.36, Math.hypot(b.knee[0] - b.ankle[0], b.knee[1] - b.ankle[1]))),
        slope = Math.atan2(-up[0], up[1]),
        turn = high * (slope + Math.max(-0.35, Math.min(0.35, b.foot ?? 0))),
        sa = offset(b.ankle, up, 0.128),
        hs: P = [-Math.sin(turn), Math.cos(turn)];
      limb(
        g,
        [
          {
            q: centerline(
              offset(b.ankle, up, 0.17),
              b.ankle,
              offset(b.ankle, hs, -0.02),
              [
                [0, 0.06, 0],
                [1, 0.06, 0],
                [2, 0.045, 0],
              ],
              1,
              0.06,
            ),
          },
        ],
        "#ffffff",
      );
      drawShoe(g, b.ankle, turn, k, s, b.pointed ?? 0);
      const h = ahead ? offset(kneeP, dir(kneeP, b.hip), Math.min(0.05, Math.hypot(b.hip[0] - kneeP[0], b.hip[1] - kneeP[1]))) : b.hip;
      return { h, h0: b.hip, kneeP, sa, up, s, q: centerline(h, kneeP, sa, w, s, 0.16) };
    });
  const tubes: Tube[] = parts.map((b) => ({ q: b.q, cuff: 0.014 })),
    [l, r] = parts,
    m = between(l.h, r ? r.h : l.h, 0.5);
  if (!ahead && r) {
    const T = 0.5;
    tubes.push({ q: arch(between(l.h, l.kneeP, T), l.h, r.h, between(r.h, r.kneeP, T), (t) => widthAt(w, T * Math.abs(1 - 2 * t), 1)) });
  }
  if (ahead && r) tubes.push({ q: arch(l.h0, between(l.h0, r.h0, 0.25), between(l.h0, r.h0, 0.75), r.h0, () => 0.135) });
  limb(g, tubes, k.trousers, {
    stripes: k.strong && sidesOf(k).length ? parts.map((b) => [ahead ? b.q.filter((p) => p.u > 1.12) : b.q, b.s]) : [],
    folds: (e) => {
      for (const b of parts) {
        if (!ahead) creases(e, b.q, b.h, b.kneeP, b.sa, 0.95);
        else {
          e.beginPath();
          for (const p of b.q)
            if (p.u > 1.25) {
              const c = offset(p.c, p.n, -b.s * p.r),
                d = OUTLINE * 0.5 * Math.min(1, (p.u - 1.2) / 0.35);
              e.moveTo(X(c[0]) + d, Y(c[1]));
              e.arc(X(c[0]), Y(c[1]), d, 0, 7);
            }
          e.fillStyle = INK;
          e.fill();
        }
        const z = offset(b.sa, b.up, 0.045),
          n: P = [b.up[1] * b.s, -b.up[0] * b.s];
        crease(e, offset(z, n, -0.072), offset(z, n, -0.035, b.up, -0.012), offset(z, n, 0.012, b.up, 0.008), 0.0095);
      }
    },
  });
  if (ahead || !r) return;
  const v = dir([0, 0], [(l.kneeP[0] + r.kneeP[0]) / 2 - m[0], Math.min(l.kneeP[1], r.kneeP[1]) - m[1] - 0.2]);
  let d = 0;
  while (d < 0.6 && tubes.some((x) => x.q.some((p) => Math.hypot(m[0] + v[0] * d - p.c[0], m[1] + v[1] * d - p.c[1]) < p.r))) d += 0.004;
  g.beginPath();
  for (let i = 0; i <= 30; i++) {
    const t = i / 30,
      p = offset(m, v, d - t * 0.2),
      b = OUTLINE * 0.5 * (0.95 - 0.7 * t);
    g.moveTo(X(p[0]) + b, Y(p[1]));
    g.arc(X(p[0]), Y(p[1]), b, 0, 7);
  }
  g.fillStyle = INK;
  g.fill();
};

/** Outline of the body from the front. */
export const torsoPath = (g: Ctx, k: Look) => {
  if (k.strong)
    return path(
      g,
      [
        [-0.16, 1.71],
        [-0.36, 1.68],
        [-0.545, 1.58],
        [-0.565, 1.38],
        [-0.48, 1.2],
        [-0.35, 1.055],
        [-0.365, 0.9],
        [0, 0.875],
        [0.365, 0.9],
        [0.35, 1.055],
        [0.48, 1.2],
        [0.565, 1.38],
        [0.545, 1.58],
        [0.36, 1.68],
        [0.16, 1.71],
        [0, 1.655],
      ],
      0.92,
    );
  g.beginPath();
  g.moveTo(X(-0.22), Y(1.78));
  g.lineTo(X(-0.24), Y(1.685));
  g.bezierCurveTo(X(-0.3), Y(1.675), X(-0.388), Y(1.63), X(-0.406), Y(1.5));
  g.bezierCurveTo(X(-0.412), Y(1.35), X(-0.415), Y(1.2), X(-0.42), Y(1.04));
  g.lineTo(X(0.42), Y(1.04));
  g.bezierCurveTo(X(0.415), Y(1.2), X(0.412), Y(1.35), X(0.408), Y(1.5));
  g.bezierCurveTo(X(0.388), Y(1.63), X(0.3), Y(1.675), X(0.24), Y(1.685));
  g.lineTo(X(0.22), Y(1.78));
  g.closePath();
};

export const drawTorso = (g: Ctx, k: Look, across: boolean) => {
  const p = () => torsoPath(g, k),
    flatShoulder = () => {
      g.save();
      p();
      g.clip();
      g.filter = "blur(14px)";
      g.fillStyle = k.jacket;
      g.fillRect(X(-0.46), Y(1.9), 0.92 * U, 0.38 * U);
      g.restore();
    };
  if (k.strong) {
    fillShape(
      g,
      () =>
        path(
          g,
          [
            [-0.12, 1.86],
            [0.12, 1.86],
            [0.15, 1.66],
            [-0.15, 1.66],
          ],
          0.5,
        ),
      SKIN,
      1,
      0.5,
    );
    inkLine(
      g,
      [
        [-0.1, 1.755],
        [0, 1.735],
        [0.1, 1.755],
      ],
      0.009,
    );
    inkLine(
      g,
      [
        [-0.1, 1.715],
        [0, 1.693],
        [0.1, 1.715],
      ],
      0.009,
    );
    fillShape(g, p, k.jacket, 1, 1.2);
    flatShoulder();
    g.save();
    p();
    g.clip();
    for (const s of sidesOf(k)) {
      g.beginPath();
      g.moveTo(X(s * 0.6), Y(1.4));
      g.bezierCurveTo(X(s * 0.43), Y(1.27), X(s * 0.275), Y(1.09), X(s * 0.295), Y(0.84));
      g.lineTo(X(s * 0.6), Y(0.84));
      g.closePath();
      g.fillStyle = stripeOf(k);
      g.fill();
      g.strokeStyle = INK;
      g.lineWidth = OUTLINE * 0.55;
      g.stroke();
    }
    g.restore();
    p();
    g.strokeStyle = INK;
    g.lineWidth = OUTLINE;
    g.stroke();
    inkLine(
      g,
      [
        [-0.4, 1.3],
        [-0.2, 1.215],
        [-0.02, 1.29],
      ],
      0.012,
    );
    inkLine(
      g,
      [
        [0.4, 1.3],
        [0.2, 1.215],
        [0.02, 1.29],
      ],
      0.012,
    );
    if (!across)
      inkLine(
        g,
        [
          [0, 1.6],
          [0, 1.31],
        ],
        0.0085,
      );
    inkLine(
      g,
      [
        [-0.345, 0.975],
        [0, 0.945],
        [0.345, 0.975],
      ],
      0.0125,
    );
  } else {
    fillShape(g, p, k.jacket, 1, 1.2);
    flatShoulder();
    g.save();
    p();
    g.clip();
    if (k.pattern === "band") {
      const band = (y: number): P[] => Array.from({ length: 13 }, (_, i) => [-0.45 + i * 0.075, y + 0.022 * ((i / 6 - 1) * (i / 6 - 1) - 1)]);
      polygon(g, [...band(1.335), ...band(1.215).reverse()]);
      g.fillStyle = stripeOf(k);
      g.fill();
      line(g, band(1.335), 0.013);
      line(g, band(1.215), 0.013);
    }
    for (const s of sidesOf(k)) {
      inkLine(
        g,
        [
          [s * 0.349, 1.47],
          [s * 0.355, 1.0],
        ],
        0.062,
        stripeOf(k),
        "butt",
      );
      inkLine(
        g,
        [
          [s * 0.315, 1.47],
          [s * 0.321, 1.0],
        ],
        0.0075,
      );
      inkLine(
        g,
        [
          [s * 0.383, 1.47],
          [s * 0.389, 1.0],
        ],
        0.0075,
      );
    }
    g.restore();
    p();
    g.strokeStyle = INK;
    g.lineWidth = OUTLINE;
    g.stroke();
    fillShape(
      g,
      () => {
        g.beginPath();
        g.moveTo(X(-0.42), Y(1.055));
        g.lineTo(X(0.42), Y(1.055));
        g.lineTo(X(0.448), Y(0.945));
        g.quadraticCurveTo(X(0), Y(0.919), X(-0.448), Y(0.945));
        g.closePath();
      },
      tone(k.jacket, -0.16),
      1,
      0.6,
    );
    for (let i = -5; i <= 5; i++)
      inkLine(
        g,
        [
          [i * 0.075, 1.028],
          [i * 0.079, 0.966],
        ],
        0.0062,
      );
  }
};

/** Start number with four pins. */
export const drawNumber = (g: Ctx, k: Look) => {
  if (!k.number) return;
  const y1 = k.strong ? 1.205 : 1.53,
    h = k.strong ? 0.3 : 0.43,
    w = k.strong ? 0.232 : 0.262;
  const q = () => {
    g.beginPath();
    g.moveTo(X(-w), Y(y1));
    g.quadraticCurveTo(X(0), Y(y1 - 0.012), X(w), Y(y1));
    g.lineTo(X(w * 0.985), Y(y1 - h));
    g.quadraticCurveTo(X(0), Y(y1 - h - 0.014), X(-w * 0.985), Y(y1 - h));
    g.closePath();
  };
  fillShape(g, q, "#fffdf8", 0, 0.35);
  g.save();
  q();
  g.clip();
  g.fillStyle = k.numberColor ?? k.headband ?? "#ffb400";
  g.fillRect(X(-w), Y(y1 + 0.02), 2 * w * U, 0.088 * U);
  g.restore();
  q();
  g.strokeStyle = INK;
  g.lineWidth = OUTLINE * 0.68;
  g.stroke();
  g.fillStyle = INK;
  g.font = `900 ${(k.strong ? 0.222 : 0.3) * U}px Arial`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.save();
  if (k.flipped) {
    g.translate(2 * X(0), 0);
    g.scale(-1, 1);
  }
  g.fillText(k.number, X(0), Y(y1 - h * 0.59));
  g.restore();
  for (const a of [-1, 1])
    for (const b of [0.028, h - 0.024]) {
      g.beginPath();
      g.arc(X(a * (w - 0.026)), Y(y1 - b), 3.4, 0, 7);
      g.fillStyle = "#8f93b5";
      g.fill();
    }
};

export const collar = (g: Ctx, k: Look) => {
  if (!k.strong)
    fillShape(
      g,
      () =>
        path(
          g,
          [
            [-0.29, 1.75],
            [0.29, 1.75],
            [0.26, 1.63],
            [0.03, 1.575],
            [0, 1.6],
            [-0.03, 1.575],
            [-0.26, 1.63],
          ],
          0.7,
        ),
      tone(k.jacket, -0.14),
      1,
      0.6,
    );
};

/** A whole figure from the front, for the flat poses (STAND_FRONT, RUN_FRONT, LEAP_FRONT ...). */
export const drawFront = (g: Ctx, p: FrontPose, k: Look, face: Face, dx = 0, wind = 0, pull = 0) => {
  g.clearRect(0, 0, W, H);
  const lift = p.lift + LEG_EXTRA,
    hb = (b: Leg): Leg => ({ ...b, hip: [b.hip[0], b.hip[1] + lift] }),
    legs: [Leg, number][] = [
      [hb(p.legL), -1],
      [hb(p.legR), 1],
    ],
    kneeP = !!p.legL.front && !!p.legR.front && Math.min(p.legL.knee[1], p.legR.knee[1]) > 0.95;
  const top = (fn: () => void) => {
      g.save();
      g.translate(X(0), Y(0.92 + lift));
      g.rotate(-p.lean);
      g.translate(-X(0), -Y(0.92));
      fn();
      g.restore();
    },
    arms = k.strong ? [p.armR, p.armL] : [p.armL, p.armR];
  if (!kneeP) drawTrousers(g, legs, k);
  top(() => {
    drawTorso(g, k, p.armL.elbow[0] > 0);
    if (k.strong) drawNumber(g, k);
    for (const a of arms) drawArm(g, a, k);
    if (!k.strong) drawNumber(g, k);
    collar(g, k);
  });
  if (kneeP) drawTrousers(g, legs, k, true);
  top(() => {
    if (kneeP) for (const a of arms) drawArm(g, a, k, true);
    drawHead(g, { c: p.head, w: dx * 40 * RAD, nod: 0.03, tilt: p.tilt, wind, pull, b: makeView(0, 0) }, k, face, dx, 0);
  });
};
