// Faces. Narrow eyes for the cool ones, round eyes for all big feelings.
import { type Face } from "./look";
import { type Ctx, INK, OUTLINE, type P, type Sphere, type SpherePen, U, X, Y, inkLine, polygon, sweatDrop, teeth } from "./pen";

const NARROW: Face[] = ["cool", "smirk", "closed", "strained"];
/** These five have an extra drawing straight from the front. */
export const FRONT_FACES: Face[] = ["cool", "smirk", "closed", "scared", "hurt"];
const GLINT = "#b9a4ee", IRIS = "#4a34a8", TONGUE = "#ee86b4";

/** Face straight from the front. dx = where it looks, -0.15 to 0.15. */
export const faceFront = (g: Ctx, face: Face, dx: number) => {
  const x = dx;
  const oval = (a: number, b: number, rx: number, ry: number, f: string) => {
    g.beginPath();
    g.ellipse(X(a), Y(b), rx * U, ry * U, 0, 0, 7);
    g.fillStyle = f;
    g.fill();
  };
  for (const s of [-1, 1]) {
    const n = x + s * 0.182, e = x + s * 0.17; // middle of a narrow and of a round eye
    if (face === "cool" || face === "smirk") {
      if (face === "smirk" && s > 0) inkLine(g, [[n - 0.12, 0.105], [n + 0.01, 0.2], [n + 0.13, 0.125]], 0.047);
      else inkLine(g, [[n - 0.128, s < 0 ? 0.122 : 0.062], [n, 0.11], [n + 0.128, s < 0 ? 0.062 : 0.122]], 0.047);
      inkLine(g, [[n - 0.125, -0.02], [n + 0.125, -0.02]], 0.036);
      g.beginPath();
      g.ellipse(X(n + dx * 0.25), Y(-0.02), 0.09 * U, 0.106 * U, 0, 0, Math.PI);
      g.fillStyle = INK;
      g.fill();
      g.beginPath();
      g.arc(X(n + dx * 0.25 - 0.03), Y(-0.052), 0.0135 * U, 0, 7);
      g.fillStyle = GLINT;
      g.fill();
    } else if (face === "closed") {
      inkLine(g, [[n - 0.128, s < 0 ? 0.112 : 0.05], [n, 0.095], [n + 0.128, s < 0 ? 0.05 : 0.112]], 0.047);
      inkLine(g, [[n - 0.115, -0.03], [n, -0.062], [n + 0.115, -0.03]], 0.036);
    } else if (face === "hurt") {
      inkLine(g, [[e - 0.09, s < 0 ? 0.075 : 0.15], [e, 0.145], [e + 0.09, s < 0 ? 0.15 : 0.075]], 0.045);
      inkLine(g, [[e + s * 0.07, 0.045], [e - s * 0.07, -0.005], [e + s * 0.07, -0.055]], 0.034);
    } else {
      inkLine(g, [[e - 0.095, s < 0 ? 0.165 : 0.235], [e, 0.235], [e + 0.095, s < 0 ? 0.235 : 0.165]], 0.044);
      oval(e, 0.005, 0.082, 0.152, INK);
      g.save();
      g.beginPath();
      g.ellipse(X(e), Y(0.005), 0.082 * U, 0.152 * U, 0, 0, 7);
      g.clip();
      oval(e, -0.1, 0.075, 0.07, IRIS);
      g.restore();
      oval(e - 0.018, 0.076, 0.036, 0.044, "#ffffff");
      oval(e + 0.026, -0.072, 0.016, 0.018, "#ffffff");
    }
  }
  if (face === "smirk") inkLine(g, [[x - 0.07, -0.238], [x + 0.02, -0.252], [x + 0.085, -0.2]], 0.036);
  else if (face === "hurt") {
    const y = -0.245;
    g.beginPath();
    g.roundRect(X(x - 0.09), Y(y + 0.045), 0.18 * U, 0.09 * U, 0.03 * U);
    g.fillStyle = "#ffffff";
    g.fill();
    g.strokeStyle = INK;
    g.lineWidth = OUTLINE * 0.8;
    g.stroke();
    inkLine(g, [[x - 0.085, y], [x + 0.085, y]], 0.01);
    for (const q of [-0.03, 0.03]) inkLine(g, [[x + q, y + 0.04], [x + q, y - 0.04]], 0.008);
  } else if (face === "scared") {
    g.beginPath();
    g.ellipse(X(x), Y(-0.245), 0.064 * U, 0.076 * U, 0, 0, 7);
    g.fillStyle = INK;
    g.fill();
    g.save();
    g.clip();
    oval(x, -0.245 - 0.062, 0.05, 0.04, TONGUE);
    g.restore();
  } else inkLine(g, [[x - 0.066, -0.236], [x + 0.066, -0.228]], 0.036);
};

/** Face on the head ball, for every angle. All points are written as seen from the front. */
export const faceOnBall = (g: Ctx, s: SpherePen, face: Face, dx: number, lashes = false) => {
  const clipTo = (p: P[]) => {
    polygon(g, p.map((d): P => { const m = s.M(d[0], d[1]); return [m[0], m[1]]; }));
    g.clip();
  };
  const narrow = NARROW.includes(face);
  for (const q of [-1, 1]) {
    const e = q * (narrow ? 0.182 : 0.17), x = (d: number) => e - q * d; // x(+) = toward the nose
    if (!s.seen(e, 0, narrow ? 0.34 : 0.36)) continue;
    if (face === "closed") {
      s.inkLine([[x(-0.128), 0.112], [e, 0.095], [x(0.128), 0.05]], 0.047);
      s.inkLine([[x(-0.115), -0.03], [e, -0.062], [x(0.115), -0.03]], 0.036);
    } else if (face === "strained") {
      s.inkLine([[x(-0.135), 0.128], [e, 0.1], [x(0.128), 0.03]], 0.052);
      s.inkLine([[x(-0.12), 0.012], [x(0.12), -0.04]], 0.038);
      s.solid(s.oval(e + dx * 0.25, -0.018, 0.08, 0.09, Math.PI, 2 * Math.PI), INK);
      s.solid(s.oval(e + dx * 0.25 - 0.026, -0.05, 0.013, 0.013), GLINT);
      s.inkLine([[x(-0.07), -0.128], [e, -0.142], [x(0.075), -0.128]], 0.02);
    } else if (narrow) {
      if (face === "smirk" && q > 0) s.inkLine([[e - 0.12, 0.105], [e + 0.01, 0.2], [e + 0.13, 0.125]], 0.047);
      else s.inkLine([[x(-0.128), 0.122], [e, 0.11], [x(0.128), 0.062]], 0.047);
      s.inkLine([[e - 0.125, -0.02], [e + 0.125, -0.02]], 0.036);
      s.solid(s.oval(e + dx * 0.25, -0.02, 0.09, 0.106, Math.PI, 2 * Math.PI), INK);
      s.solid(s.oval(e + dx * 0.25 - 0.03, -0.052, 0.0135, 0.0135), GLINT);
    } else {
      const eye = (lid?: P[]) => {
        const o = s.oval(e, 0.005, 0.082, 0.152);
        g.save();
        if (lid) clipTo(lid);
        s.solid(o, INK);
        g.save();
        clipTo(o);
        s.solid(s.oval(e, -0.1, 0.075, 0.07), IRIS);
        g.restore();
        s.solid(s.oval(e - 0.018, 0.062, 0.034, 0.042), "#ffffff");
        s.solid(s.oval(e + 0.026, -0.072, 0.016, 0.018), "#ffffff");
        g.restore();
      };
      if (face === "hurt") {
        s.inkLine([[x(-0.09), 0.075], [e, 0.145], [x(0.09), 0.15]], 0.045);
        s.inkLine([[x(-0.07), 0.045], [x(0.07), -0.005], [x(-0.07), -0.055]], 0.034);
        continue;
      }
      if (face === "angry") {
        eye([[x(-0.16), 0.13], [x(0.16), 0.03], [x(0.16), -0.3], [x(-0.16), -0.3]]);
        s.inkLine([[x(-0.115), 0.135], [x(0.1), 0.065]], 0.034);
        s.inkLine([[x(-0.13), 0.24], [x(-0.02), 0.215], [x(0.125), 0.105]], 0.054);
      } else if (face === "scared") {
        s.inkLine([[x(-0.095), 0.165], [e, 0.235], [x(0.095), 0.235]], 0.044);
        eye();
      } else {
        eye();
        if (face === "sad") s.inkLine([[x(-0.1), 0.185], [x(-0.01), 0.225], [x(0.085), 0.285]], 0.036);
        else if (face === "surprised") s.inkLine([[x(-0.085), 0.25], [e, 0.31], [x(0.085), 0.275]], 0.034);
        else s.inkLine([[x(-0.09), 0.205], [e, 0.265], [x(0.085), 0.235]], 0.032);
      }
      if (lashes && face !== "angry" && face !== "scared") {
        s.inkLine([[x(-0.075), 0.105], [x(-0.115), 0.135]], 0.018);
        s.inkLine([[x(-0.085), 0.06], [x(-0.13), 0.075]], 0.018);
      }
    }
  }
  // ---- mouth ----
  if (face === "strained") teeth(g, s, 0, -0.235, 0.098, 0.042, -0.06);
  else if (face === "hurt") teeth(g, s, 0, -0.245, 0.09, 0.045);
  else if (face === "angry") teeth(g, s, 0, -0.25, 0.13, 0.062);
  else if (face === "smirk") s.inkLine([[-0.07, -0.238], [0.02, -0.252], [0.085, -0.2]], 0.036);
  else if (face === "sad") s.inkLine([[-0.08, -0.262], [0, -0.2], [0.08, -0.262]], 0.036);
  else if (narrow) s.inkLine([[-0.066, -0.236], [0.066, -0.228]], 0.036);
  else if (face === "scared" || face === "surprised") {
    const k = face === "surprised" ? 0.8 : 1, o = s.oval(0, -0.245, 0.064 * k, 0.076 * k);
    s.solid(o, INK);
    g.save();
    clipTo(o);
    s.solid(s.oval(0, -0.245 - 0.062 * k, 0.05 * k, 0.04 * k), TONGUE);
    g.restore();
  } else {
    const open = face === "cheer" ? 1 : face === "happy" ? 0.55 : 0.3, y = -0.165, b = 0.1 + 0.02 * open;
    const m: P[] = [[-b, y], ...s.oval(0, y, b, 0.19 * open, Math.PI, 2 * Math.PI), [b, y]];
    s.solid(m, INK);
    g.save();
    clipTo(m);
    s.solid(s.oval(0, y - 0.17 * open, 0.075, 0.07), TONGUE);
    s.solid([[-b, y + 0.02], [b, y + 0.02], [b, y - 0.04 * open], [-b, y - 0.04 * open]], "#ffffff");
    g.restore();
    s.solid(m, "#00000000", OUTLINE * 0.7);
  }
};

// place on the head, size
const FEAR = [[-0.39, 0.0, 0.031], [0.37, 0.07, 0.034], [0.3, -0.16, 0.03], [0.4, -0.13, 0.025], [-0.31, -0.24, 0.027], [-0.5, -0.12, 0.028]];
/** Drops of sweat that belong to a face. */
export const sweatFront = (g: Ctx, face: Face) => {
  if (face === "scared" || face === "hurt") for (const [a, b, r] of FEAR.slice(0, 5)) sweatDrop(g, a, b, r);
};
export const sweatOnBall = (g: Ctx, M: Sphere, face: Face, wind: number) => {
  const drop = (a: number, b: number, r: number, from: number) => {
    const m = M(a, b);
    if (m[2] > from) sweatDrop(g, m[0], m[1], r);
  };
  if (face === "scared" || face === "hurt") for (const [a, b, r] of FEAR) drop(a, b, r, 0.5);
  if (face === "angry") drop(-0.36, 0.02, 0.03, 0.25);
  if (face === "strained") for (const [a, b, r, f] of [[-0.43, 0.13, 0.034, 0], [0.02, 0.17, 0.027, 0.4], [-0.33, -0.15, 0.03, 0.7]]) drop(a, b - 0.05 * ((wind * 0.35 + f) % 1), r, 0.2);
};
