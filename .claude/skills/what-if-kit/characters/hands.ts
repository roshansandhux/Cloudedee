// Hands. Fingers, thumb and palm are one shape with one outline. Only a hand that holds something (handGrip) is drawn in layers, so the thing can go through it.
import { type Look } from "./look";
import { type Ctx, INK, OUTLINE, type P, SKIN, SKIN_SHADE, U, X, Y, between, dir, offset, tone } from "./pen";

/** Open palm, thumb up. a = direction of the fingers, s = +1 right side of the picture, -1 left side. */
export const handOpen = (g: Ctx, h: P, a: number, s: number) => {
  g.save();
  g.translate(X(h[0]), Y(h[1]));
  g.rotate(-a);
  g.scale(U, U * s * -1);
  g.lineCap = g.lineJoin = "round";
  const o = OUTLINE / U;
  const fi: [number, number, number, number, number][] = [
    [0.36, 0.062, 0.058, 0.158, 0.078],
    [0.1, 0.078, 0.02, 0.198, 0.082],
    [-0.16, 0.074, -0.022, 0.188, 0.08],
    [-0.46, 0.056, -0.06, 0.142, 0.07],
  ];
  const thumb = (w: number, f: string) => {
    g.strokeStyle = f;
    g.lineWidth = 0.09 + w;
    g.beginPath();
    g.moveTo(-0.045, 0.045);
    g.bezierCurveTo(-0.04, 0.11, -0.012, 0.15, 0.012, 0.212);
    g.stroke();
  };
  const ball = (w: number, f: string) => {
    g.fillStyle = g.strokeStyle = f;
    g.lineWidth = Math.max(w, 0.0001);
    g.beginPath();
    g.moveTo(-0.135, -0.05);
    g.bezierCurveTo(-0.1, -0.1, -0.01, -0.118, 0.07, -0.095);
    g.bezierCurveTo(0.118, -0.05, 0.12, 0.055, 0.075, 0.098);
    g.bezierCurveTo(0.0, 0.118, -0.1, 0.1, -0.135, 0.05);
    g.closePath();
    g.fill();
    if (w > 0) g.stroke();
  };
  const fingers = (w: number, f: string) => {
    g.strokeStyle = f;
    for (const [q, x0, y0, l, b] of fi) {
      g.lineWidth = b + w;
      g.beginPath();
      g.moveTo(x0, y0);
      g.lineTo(x0 + Math.cos(q) * l, y0 + Math.sin(q) * l);
      g.stroke();
    }
  };
  fingers(o, INK);
  thumb(o, INK);
  ball(o, INK);
  fingers(-o, SKIN);
  thumb(-o, SKIN);
  ball(-1, SKIN);
  g.save();
  g.filter = "blur(5px)";
  g.strokeStyle = SKIN_SHADE;
  g.globalAlpha = 0.85;
  g.lineWidth = 0.026;
  g.beginPath();
  g.moveTo(-0.09, -0.07);
  g.quadraticCurveTo(0.0, -0.1, 0.075, -0.068);
  g.stroke();
  g.lineWidth = 0.02;
  g.beginPath();
  g.moveTo(0.03, 0.036);
  g.quadraticCurveTo(-0.005, -0.004, -0.03, -0.045);
  g.stroke();
  g.restore();
  g.strokeStyle = INK;
  g.lineWidth = o * 0.44;
  g.beginPath();
  g.moveTo(0.05, 0.056);
  g.bezierCurveTo(0.01, 0.045, -0.026, 0.0, -0.046, -0.045);
  g.stroke();
  g.beginPath();
  g.moveTo(0.078, -0.035);
  g.quadraticCurveTo(0.05, -0.012, 0.012, -0.016);
  g.stroke();
  for (const [q, x0, y0, l, b] of fi) {
    const x = x0 + Math.cos(q) * l * 0.42,
      y = y0 + Math.sin(q) * l * 0.42;
    g.lineWidth = o * 0.3;
    g.beginPath();
    g.moveTo(x + Math.sin(q) * b * 0.2, y - Math.cos(q) * b * 0.2);
    g.lineTo(x - Math.sin(q) * b * 0.2, y + Math.cos(q) * b * 0.2);
    g.stroke();
  }
  g.restore();
};

/** What a hand holds. radius = half the thickness in heads. twisted = a rope with strands and an ink line, otherwise a plain bar. */
export type Held = { color: string; radius: number; twisted?: boolean };
/** The rope of the kit: the piece in the hand and the rope in the world use the same numbers. */
export const ROPE = { radius: 0.09, light: "#ffe04a", color: "#ffc61a", dark: "#f0a008", groove: "#a85f00", twisted: true };
/** Size of the holding hand. */
const GRIP = 1.1;

/**
 * A hand that closes around something, in real layers from back to front:
 * 1. palm and ball of the thumb, 2. the thing itself, 3. four fingers with small gaps in which you see the thing, 4. the thumb.
 * h = middle of the thing in the hand, turn = tilt of the thing, w = direction of the forearm, s = side of the thumb (1 = right in the picture, -1 = left),
 * bend = how much a rope rises to both sides of the fist. The drawn piece ends below the outer fingers, there the thing in the world goes on without a visible seam.
 */
export const handGrip = (g: Ctx, h: P, turn: number, w = Math.PI / 2, s = 1, bend = 0, thing?: Held) => {
  g.save();
  g.translate(X(h[0]), Y(h[1]));
  g.rotate(-turn);
  g.scale(U * GRIP * s, -U * GRIP); // mirrored from here on: the thumb is always on the right, y goes up
  g.lineCap = g.lineJoin = "round";
  const o = OUTLINE / U / GRIP,
    v = w - turn,
    d: P = [Math.cos(v) * s, Math.sin(v)],
    n: P = [d[1], -d[0]],
    wrist: P = [-d[0] * 0.214, -d[1] * 0.214],
    right: P = offset(wrist, n, 0.056),
    left: P = offset(wrist, n, -0.056),
    R = ROPE.radius / GRIP;
  const soft = (draw: () => void, wide: number, px = 5, color = SKIN_SHADE, alpha = 1) => {
    g.save();
    g.filter = `blur(${px}px)`;
    g.globalAlpha = alpha;
    g.strokeStyle = color;
    g.lineWidth = wide;
    g.beginPath();
    draw();
    g.stroke();
    g.restore();
  };

  // The thumb is a chain of circles: root in the ball of the hand, joint outside, short round tip.
  const END = 0.93,
    p: P[] = [offset(right, d, 0.02, n, -0.04), offset(between(right, [0.15, -0.2], 0.86), d, 0.02), [0.226, -0.1], [0.022, -0.03]],
    place = (t: number): P => {
      const q = 1 - t,
        c = (i: 0 | 1) => q * q * q * p[0][i] + 3 * q * q * t * p[1][i] + 3 * q * t * t * p[2][i] + t * t * t * p[3][i];
      return [c(0), c(1)];
    },
    thick = (t: number) => 0.047 - 0.009 * Math.min(1, t * 1.9) + 0.0035 * Math.sin(Math.PI * Math.max(0, (t / END) * 2 - 1));
  /** from = where it begins, growing = the outline grows out of the ball of the hand */
  const thumb = (wide: number, color: string, from: number, growing = false) => {
    g.fillStyle = color;
    g.beginPath();
    for (let i = 0; i <= 60; i++) {
      const t = (i / 60) * END;
      if (t < from) continue;
      const c = place(t),
        k = growing ? Math.min(1, (t - from) / 0.24) : 1,
        q = thick(t) + (wide * k - (o + 0.005) * (1 - k)) / 2;
      g.moveTo(c[0] + q, c[1]);
      g.arc(c[0], c[1], q, 0, -6.2832, true);
    }
    g.fill();
  };

  // 1. palm and ball of the thumb, behind the thing
  const B = 0.13,
    palm = () => {
      g.beginPath();
      g.moveTo(left[0], left[1]);
      g.bezierCurveTo(left[0] + d[0] * 0.08, left[1] + d[1] * 0.08, -B - 0.012, -0.13, -B, -0.04);
      g.lineTo(-B, 0.07);
      g.bezierCurveTo(-B, 0.108, -0.115, 0.088, -0.09, 0.09);
      g.lineTo(0.09, 0.09);
      g.bezierCurveTo(0.115, 0.09, B, 0.085, B, 0.07);
      g.lineTo(B, -0.04);
    },
    closedPalm = () => {
      palm();
      g.bezierCurveTo(B - 0.004, -0.1, p[0][0] + 0.06, p[0][1] + 0.03, p[0][0], p[0][1]);
      g.lineTo(right[0] - n[0] * 0.012, right[1] - n[1] * 0.012);
      g.closePath();
    },
    palmLine = () => {
      palm();
      g.strokeStyle = INK;
      g.lineWidth = o;
      g.stroke();
    };
  thumb(o, INK, 0);
  closedPalm();
  g.fillStyle = SKIN;
  g.fill();
  palmLine();
  thumb(-o, SKIN, 0);
  g.save();
  closedPalm();
  g.clip();
  g.fillStyle = "#d8caf6"; // the upper part lies in the shade of the fingers
  g.fillRect(-0.2, 0.0, 0.4, 0.2);
  soft(
    () => {
      g.moveTo(-0.14, -R - 0.012);
      g.lineTo(0.14, -R - 0.012);
    },
    0.05,
    5,
    "#a08bdc",
  );
  g.restore();
  g.save();
  closedPalm();
  g.clip();
  palmLine();
  g.restore();

  // Fingers from left to right: little, ring, middle, index. Knuckle, tip, half width at both ends. They touch at the knuckles and spread toward the tips.
  const fi: [P, P, number, number][] = [
    [[-0.102, 0.09], [-0.128, -0.066], 0.0355, 0.032],
    [[-0.035, 0.103], [-0.044, -0.081], 0.0395, 0.037],
    [[0.037, 0.106], [0.049, -0.038], 0.0405, 0.038],
    [[0.107, 0.094], [0.138, -0.045], 0.0385, 0.036],
  ];
  const fingers = (wide: number, dx = 0, dy = 0) => {
    g.beginPath();
    fi.forEach(([a, u, r0, r1], k) => {
      const m: P = [(a[0] + u[0]) / 2 + (k - 1.4) * 0.006, (a[1] + u[1]) / 2];
      for (let i = 0; i <= 40; i++) {
        const t = i / 40,
          c = between(between(a, m, t), between(m, u, t), t),
          q = r0 + (r1 - r0) * t + 0.0022 * Math.sin(t * 9.4) + wide;
        g.moveTo(c[0] + dx + q, c[1] + dy);
        g.arc(c[0] + dx, c[1] + dy, q, 0, 7);
      }
    });
  };
  g.fillStyle = INK;
  fingers(0.0045);
  g.fill(); // strong outline of the whole hand, in the gaps the thing covers it

  // 2. the thing, right through the hand
  if (thing) {
    const L = 0.14,
      half = thing.radius / GRIP,
      my = (x: number) => (Math.tan(bend) * x * x) / 0.157,
      edge = (y: number) => {
        for (let i = 0; i <= 16; i++) {
          const x = -L + (2 * L * i) / 16;
          if (i) g.lineTo(x, my(x) + y);
          else g.moveTo(x, my(x) + y);
        }
      };
    g.beginPath();
    edge(half);
    for (let i = 16; i >= 0; i--) {
      const x = -L + (2 * L * i) / 16;
      g.lineTo(x, my(x) - half);
    }
    g.closePath();
    const f = g.createLinearGradient(0, half, 0, -half),
      main = thing.color;
    f.addColorStop(0, main);
    f.addColorStop(0.22, thing.twisted ? ROPE.light : tone(main, 0.25));
    f.addColorStop(0.55, main);
    f.addColorStop(1, thing.twisted ? ROPE.dark : tone(main, -0.25));
    g.fillStyle = f;
    g.fill();
    g.save();
    g.clip();
    if (thing.twisted) {
      const st = 2.25 * R;
      g.strokeStyle = ROPE.groove;
      g.lineWidth = 0.011;
      g.lineCap = "butt";
      for (let i = -3; i <= 3; i++) {
        const x = i * st + 0.02;
        g.beginPath();
        g.moveTo(x - s * 1.15 * R, my(x) + R * 1.05);
        g.bezierCurveTo(x - s * 0.25 * R, my(x) + R * 0.75, x + s * 0.25 * R, my(x) - R * 0.75, x + s * 1.15 * R, my(x) - R * 1.05);
        g.stroke();
      }
    }
    g.save();
    g.filter = "blur(4px)";
    g.globalAlpha = 0.42;
    g.fillStyle = thing.twisted ? "#9a4c00" : tone(main, -0.6);
    fingers(0.002, 0.008 * s, -0.006);
    g.fill(); // shadow of the fingers on the thing
    g.restore();
    g.restore();
    g.lineCap = "round";
    if (thing.twisted) {
      g.save();
      g.lineCap = "butt";
      g.strokeStyle = INK;
      g.lineWidth = o * 0.9;
      for (const y of [half, -half]) {
        g.beginPath();
        edge(y);
        g.stroke();
      }
      g.restore();
    }
  }

  // 3. four single fingers: they come from behind the thing at the knuckles, lie in front of it and curl in below it
  g.fillStyle = INK;
  fingers(0);
  g.fill();
  g.fillStyle = SKIN;
  fingers(-o * 0.5);
  g.fill();
  g.beginPath(); // row of knuckles out of which all four fingers grow
  for (let k = 0; k < 3; k++) {
    const c = between(fi[k][0], fi[k + 1][0], 0.5),
      q = 0.032 - o * 0.5;
    g.moveTo(c[0] + q, c[1] - 0.004);
    g.arc(c[0], c[1] - 0.004, q, 0, 7);
  }
  g.fill();
  g.save();
  fingers(-o * 0.5);
  g.clip();
  soft(
    () => {
      for (const [, u, , q] of fi) {
        g.moveTo(u[0] - q, u[1] - 0.012);
        g.lineTo(u[0] + q, u[1] - 0.012);
      }
    },
    0.034,
    4,
  );
  soft(
    () => {
      for (const [a, , q] of fi) {
        g.moveTo(a[0] - q, a[1] + 0.031);
        g.lineTo(a[0] + q, a[1] + 0.031);
      }
    },
    0.012,
    4,
  );
  g.restore();
  g.strokeStyle = INK;
  g.lineWidth = o * 0.4;
  for (const [a, u, q] of fi) {
    const c = between(a, u, 0.1); // fold at the knuckle
    g.beginPath();
    g.moveTo(c[0] - q * 0.36, c[1] - 0.004);
    g.quadraticCurveTo(c[0], c[1] + 0.006, c[0] + q * 0.36, c[1] - 0.004);
    g.stroke();
  }

  // 4. the thumb, in front of everything
  thumb(o, INK, 0.26, true);
  thumb(-o, SKIN, 0.25);
  const c = place(0.23),
    e = place(0.33),
    k = dir(c, e);
  soft(() => {
    g.moveTo(c[0] - k[1] * 0.014, c[1] + k[0] * 0.014);
    g.lineTo(c[0] + k[1] * 0.012, c[1] - k[0] * 0.012);
  }, 0.03);
  soft(
    () => {
      for (let i = 6; i <= 16; i++) {
        const q = place((i / 20) * END);
        if (i === 6) g.moveTo(q[0], q[1] - 0.02);
        else g.lineTo(q[0], q[1] - 0.02);
      }
    },
    0.018,
    4,
  );
  const j = place(0.55); // fold at the joint
  g.strokeStyle = INK;
  g.lineWidth = o * 0.42;
  g.beginPath();
  g.moveTo(j[0] - 0.002, j[1] + 0.021);
  g.quadraticCurveTo(j[0] + 0.011, j[1] + 0.013, j[0] + 0.013, j[1]);
  g.stroke();
  g.restore();
};

/** The part of a bar between two hands. It is drawn too, so the body never hides it. */
export const barBetween = (g: Ctx, a: P, b: P, thing: Held) => {
  const d = dir(a, b),
    n: P = d[0] < 0 ? [d[1], -d[0]] : [-d[1], d[0]],
    r = thing.radius,
    from = offset(a, d, 0.14),
    to = offset(b, d, -0.14);
  if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 0.3) return;
  g.save();
  g.lineCap = "butt";
  for (const [q, wide, color] of [
    [0, 2 * r, tone(thing.color, -0.25)],
    [0.2 * r, 1.6 * r, thing.color],
    [0.45 * r, 0.6 * r, tone(thing.color, 0.25)],
  ] as [number, number, string][]) {
    const s = offset(from, n, q),
      e = offset(to, n, q);
    g.strokeStyle = color;
    g.lineWidth = wide * U;
    g.beginPath();
    g.moveTo(X(s[0]), Y(s[1]));
    g.lineTo(X(e[0]), Y(e[1]));
    g.stroke();
  }
  g.restore();
};

/** Fist from the front. */
export const handFist = (g: Ctx, h: P, a: number, s: number) => {
  g.save();
  g.translate(X(h[0]), Y(h[1]));
  g.rotate(-a);
  g.scale(U, U * s * -1);
  g.lineCap = g.lineJoin = "round";
  const o = OUTLINE / U,
    shapePath = () => {
      g.beginPath();
      g.moveTo(-0.11, -0.075);
      g.bezierCurveTo(-0.1, -0.13, 0.05, -0.145, 0.1, -0.11);
      g.bezierCurveTo(0.145, -0.06, 0.145, 0.05, 0.1, 0.1);
      g.bezierCurveTo(0.04, 0.135, -0.1, 0.12, -0.11, 0.07);
      g.closePath();
    };
  shapePath();
  g.fillStyle = SKIN;
  g.fill();
  g.strokeStyle = INK;
  g.lineWidth = o;
  g.stroke();
  g.lineWidth = o * 0.7;
  for (const y of [-0.055, 0.0, 0.052]) {
    g.beginPath();
    g.moveTo(0.125, y);
    g.quadraticCurveTo(0.07, y, 0.03, y + 0.005);
    g.stroke();
  }
  const d = () => {
    g.beginPath();
    g.moveTo(-0.05, 0.085);
    g.quadraticCurveTo(0.0, 0.05, 0.062, 0.05);
  };
  d();
  g.strokeStyle = INK;
  g.lineWidth = 0.076 + o;
  g.stroke();
  d();
  g.strokeStyle = SKIN;
  g.lineWidth = 0.076 - o;
  g.stroke();
  g.restore();
};

/** Fist from outside: back of the hand with knuckles, the thumb peeks out on top. */
export const fistOutside = (g: Ctx, h: P, a: number, s: number) => {
  g.save();
  g.translate(X(h[0]), Y(h[1]));
  g.rotate(-a);
  g.scale(U, U * s * -1);
  g.lineCap = g.lineJoin = "round";
  const o = OUTLINE / U,
    d = (w: number, f: string) => {
      g.beginPath();
      g.moveTo(-0.045, 0.085);
      g.quadraticCurveTo(0.01, 0.128, 0.068, 0.098);
      g.strokeStyle = f;
      g.lineWidth = 0.08 + w;
      g.stroke();
    };
  d(o, INK);
  d(-o, SKIN);
  const shapePath = () => {
    g.beginPath();
    g.moveTo(-0.115, -0.07);
    g.bezierCurveTo(-0.09, -0.125, 0.03, -0.142, 0.085, -0.122);
    g.bezierCurveTo(0.122, -0.112, 0.128, -0.072, 0.118, -0.062);
    g.bezierCurveTo(0.148, -0.048, 0.15, -0.008, 0.132, 0.0);
    g.bezierCurveTo(0.155, 0.014, 0.148, 0.058, 0.122, 0.062);
    g.bezierCurveTo(0.12, 0.1, 0.07, 0.108, 0.02, 0.1);
    g.bezierCurveTo(-0.05, 0.1, -0.1, 0.09, -0.115, 0.065);
    g.closePath();
  };
  shapePath();
  g.fillStyle = SKIN;
  g.fill();
  g.save();
  g.clip();
  g.filter = "blur(5px)";
  g.strokeStyle = SKIN_SHADE;
  g.globalAlpha = 0.9;
  g.lineWidth = 0.04;
  g.beginPath();
  g.moveTo(-0.1, -0.1);
  g.quadraticCurveTo(0.03, -0.15, 0.12, -0.09);
  g.stroke();
  g.restore();
  shapePath();
  g.strokeStyle = INK;
  g.lineWidth = o;
  g.stroke();
  g.lineWidth = o * 0.62;
  for (const [y, l] of [
    [-0.062, 0.05],
    [0.0, 0.058],
    [0.062, 0.05],
  ]) {
    g.beginPath();
    g.moveTo(0.124, y);
    g.quadraticCurveTo(0.1, y - 0.003, 0.128 - l, y + 0.002);
    g.stroke();
  }
  g.restore();
};

/** Fist from inside: curled fingers, the thumb lies across. */
export const fistInside = (g: Ctx, h: P, a: number, s: number) => {
  g.save();
  g.translate(X(h[0]), Y(h[1]));
  g.rotate(-a);
  g.scale(U, U * s * -1);
  g.lineCap = g.lineJoin = "round";
  const o = OUTLINE / U,
    shapePath = () => {
      g.beginPath();
      g.moveTo(-0.115, -0.07);
      g.bezierCurveTo(-0.09, -0.125, 0.04, -0.142, 0.09, -0.115);
      g.bezierCurveTo(0.142, -0.07, 0.145, 0.045, 0.108, 0.088);
      g.bezierCurveTo(0.05, 0.118, -0.08, 0.112, -0.115, 0.066);
      g.closePath();
    };
  shapePath();
  g.fillStyle = SKIN;
  g.fill();
  g.save();
  g.clip();
  g.filter = "blur(5px)";
  g.strokeStyle = SKIN_SHADE;
  g.globalAlpha = 0.9;
  g.lineWidth = 0.04;
  g.beginPath();
  g.moveTo(-0.1, -0.1);
  g.quadraticCurveTo(0.03, -0.15, 0.12, -0.09);
  g.stroke();
  g.restore();
  shapePath();
  g.strokeStyle = INK;
  g.lineWidth = o;
  g.stroke();
  g.lineWidth = o * 0.62;
  for (const [y, l] of [
    [-0.066, 0.05],
    [-0.016, 0.036],
    [0.034, 0.05],
  ]) {
    g.beginPath();
    g.moveTo(0.13, y);
    g.quadraticCurveTo(0.09, y - 0.003, l, y + 0.004);
    g.stroke();
  }
  const d = (w: number, f: string) => {
    g.beginPath();
    g.moveTo(-0.075, 0.072);
    g.quadraticCurveTo(0.0, 0.098, 0.066, 0.052);
    g.strokeStyle = f;
    g.lineWidth = 0.08 + w;
    g.stroke();
  };
  d(o, INK);
  d(-o, SKIN);
  g.restore();
};

/** Open hand from behind. */
export const handBack = (g: Ctx, h: P, a: number, s: number) => {
  handOpen(g, h, a, -s);
  g.save();
  g.translate(X(h[0]), Y(h[1]));
  g.rotate(-a);
  g.scale(U, U * s);
  g.lineCap = "round";
  const o = OUTLINE / U;
  g.fillStyle = SKIN;
  g.beginPath();
  g.ellipse(-0.008, 0.0, 0.085, 0.078, 0, 0, 7);
  g.fill();
  for (const [q, x, y, l] of [
    [0.36, 0.062, 0.058, 0.158],
    [0.1, 0.078, 0.02, 0.198],
    [-0.16, 0.074, -0.022, 0.188],
    [-0.46, 0.056, -0.06, 0.142],
  ]) {
    g.save();
    g.translate(x + Math.cos(q) * l * 0.42, y + Math.sin(q) * l * 0.42);
    g.rotate(q);
    g.fillStyle = SKIN;
    g.fillRect(-0.014, -0.026, 0.028, 0.052);
    g.restore();
    g.strokeStyle = INK;
    g.lineWidth = o * 0.34;
    g.beginPath();
    g.moveTo(x + 0.012, y - 0.013);
    g.quadraticCurveTo(x + 0.024, y, x + 0.012, y + 0.013);
    g.stroke();
  }
  g.restore();
};

/** Hand that just hangs. */
export const handRelaxed = (g: Ctx, h: P, a: number, s: number) => {
  g.save();
  g.translate(X(h[0]), Y(h[1]));
  g.rotate(-a);
  g.scale(U, U * s * -1);
  g.lineCap = g.lineJoin = "round";
  const o = OUTLINE / U,
    fi: [number, number, number, number][] = [
      [-0.068, 0.122, 0.06, 0.016],
      [-0.024, 0.158, 0.066, 0.02],
      [0.022, 0.16, 0.066, 0.024],
      [0.064, 0.132, 0.062, 0.028],
    ];
  const thumb = (w: number, f: string) => {
      g.strokeStyle = f;
      g.lineWidth = 0.08 + w;
      g.beginPath();
      g.moveTo(-0.04, 0.05);
      g.quadraticCurveTo(0.02, 0.115, 0.085, 0.118);
      g.stroke();
    },
    ball = (w: number, f: string) => {
      g.fillStyle = g.strokeStyle = f;
      g.lineWidth = Math.max(0.0001, w);
      g.beginPath();
      g.moveTo(-0.125, -0.05);
      g.bezierCurveTo(-0.08, -0.096, 0.0, -0.102, 0.05, -0.096);
      g.lineTo(0.05, 0.092);
      g.bezierCurveTo(0.0, 0.1, -0.08, 0.09, -0.125, 0.05);
      g.closePath();
      g.fill();
      if (w > 0) g.stroke();
    },
    fingers = (w: number, f: string) => {
      g.strokeStyle = f;
      for (const [y, l, b, k] of fi) {
        g.lineWidth = b + w;
        g.beginPath();
        g.moveTo(0.02, y);
        g.quadraticCurveTo(l * 0.7, y, l, y + k);
        g.stroke();
      }
    };
  thumb(o, INK);
  thumb(-o, SKIN);
  fingers(o, INK);
  fingers(-o, SKIN);
  ball(-1, SKIN);
  g.strokeStyle = INK;
  g.lineWidth = o;
  for (const q of [-1, 1]) {
    g.beginPath();
    g.moveTo(-0.125, q * 0.05);
    g.bezierCurveTo(-0.08, q * 0.1, 0.0, q * 0.104, 0.06, q * 0.1);
    g.stroke();
  }
  g.save();
  g.filter = "blur(5px)";
  g.strokeStyle = SKIN_SHADE;
  g.globalAlpha = 0.85;
  g.lineWidth = 0.026;
  g.beginPath();
  g.moveTo(-0.09, -0.045);
  g.quadraticCurveTo(0.0, -0.068, 0.09, -0.052);
  g.stroke();
  g.restore();
  g.restore();
};

/** Phone held in the fist. narrow = width for the turn (1 = we see the whole back), back = we stand behind the person and see the screen. */
export const handPhone = (g: Ctx, h: P, a: number, k: Look, narrow = 1, back = false) => {
  g.save();
  g.translate(X(h[0]), Y(h[1]));
  g.rotate(-a);
  g.scale(U * 1.08, -U * 1.08);
  g.lineCap = g.lineJoin = "round";
  const o = OUTLINE / U,
    b = 0.1 * narrow,
    deep = 0.045 * Math.sqrt(Math.max(0, 1 - narrow * narrow));
  const palm = () => {
    const p = () => {
      g.beginPath();
      g.moveTo(-0.055, -0.165);
      g.bezierCurveTo(-0.118, -0.12, -b - 0.055, 0.0, -b - 0.028, 0.06);
      g.lineTo(b + 0.03, 0.06);
      g.bezierCurveTo(b + 0.055, 0.0, 0.11, -0.12, 0.055, -0.165);
      g.closePath();
    };
    p();
    g.strokeStyle = INK;
    g.lineWidth = o * 2;
    g.stroke();
    g.fillStyle = SKIN;
    g.fill();
  };
  const device = () => {
    if (deep > 0.004) {
      g.fillStyle = tone(k.phone!, -0.35);
      g.strokeStyle = INK;
      g.lineWidth = o;
      g.beginPath();
      g.roundRect(-b - deep, -0.12, 2 * b, 0.38, 0.03);
      g.fill();
      g.stroke();
    }
    g.fillStyle = k.phone!;
    g.strokeStyle = INK;
    g.lineWidth = o;
    g.beginPath();
    g.roundRect(-b, -0.12, 2 * b, 0.38, 0.034);
    g.fill();
    g.save();
    g.clip();
    g.fillStyle = "#ffffff50";
    g.fillRect(-b, -0.2, 2 * b * 0.2, 0.5);
    g.restore();
    g.stroke();
    if (back) {
      g.fillStyle = "#bfe6ff";
      g.beginPath();
      g.roundRect(-b * 0.78, -0.085, b * 1.56, 0.31, 0.018);
      g.fill();
      g.lineWidth = o * 0.45;
      g.stroke();
    } else {
      g.fillStyle = INK;
      g.beginPath();
      g.roundRect(-b * 0.72, 0.135, b * 0.86, 0.1, 0.02);
      g.fill();
      g.fillStyle = "#cfe8ff";
      for (const y of [0.161, 0.208]) {
        g.beginPath();
        g.ellipse(-b * 0.29, y, 0.0145 * Math.max(0.6, narrow), 0.0145, 0, 0, 7);
        g.fill();
      }
    }
  };
  const fi: [number, number][] = [
      [0.07, 0.0],
      [0.014, -0.02],
      [-0.042, -0.018],
      [-0.094, 0.004],
    ],
    fingers = () => {
      for (const [w, c] of [
        [o * 0.95, INK],
        [-o * 0.78, SKIN],
      ] as [number, string][]) {
        g.strokeStyle = c;
        for (const [y, x] of fi) {
          g.lineWidth = 0.062 + w;
          g.beginPath();
          g.moveTo(b + 0.016, y - 0.008);
          g.quadraticCurveTo(b * 0.4, y + 0.004, x - b * 0.25, y + 0.002);
          g.stroke();
        }
      }
    };
  const thumb = () => {
    for (const [w, c] of [
      [o, INK],
      [-o, SKIN],
    ] as [number, string][]) {
      g.beginPath();
      if (back) {
        g.moveTo(-b - 0.02, -0.06);
        g.quadraticCurveTo(-b * 0.7, 0.03, b * 0.1, 0.045);
      } else {
        g.moveTo(-b - deep - 0.008, -0.07);
        g.quadraticCurveTo(-b - deep - 0.03, 0.02, -b - deep + 0.004, 0.1);
      }
      g.strokeStyle = c;
      g.lineWidth = 0.07 + w;
      g.stroke();
    }
  };
  palm();
  if (back) {
    for (const [w, c] of [
      [o, INK],
      [-o, SKIN],
    ] as [number, string][]) {
      g.strokeStyle = c;
      g.lineWidth = 0.06 + w;
      for (const y of [0.05, -0.008, -0.062]) {
        g.beginPath();
        g.moveTo(b + 0.026, y);
        g.lineTo(b - 0.02, y);
        g.stroke();
      }
    }
    device();
    thumb();
  } else {
    thumb();
    device();
    fingers();
  }
  g.restore();
};
