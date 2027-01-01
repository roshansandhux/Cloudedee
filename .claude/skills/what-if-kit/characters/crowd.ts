// The crowd: small, simple people with their arms up. They are drawn once and then used many times.
import * as THREE from "three";
import { INK, P, card, random } from "./pen";

const U = 300, BX = 650, BY = 1440, W = 1300, H = 1500, OUTLINE = 0.0235 * U, SKIN = "#fdf9ff", SKIN_SHADE = "#dccdf6";
type Ctx = CanvasRenderingContext2D;
type MiniArm = { shoulder: P; elbow: P; hand: P; kind: "open" | "fist" };
export type MiniPose = { armL: MiniArm; armR: MiniArm; legL: [P, P, P]; legR: [P, P, P]; head: P };
export type MiniLook = { jacket: string; trousers: string; shoe: string; hair: { color: string; style: "short" | "long" | "curls" | "beanie" }; collar?: boolean };
export type MiniFace = "scared" | "happy" | "cool";

const X = (x: number) => BX + x * U, Y = (y: number) => BY - y * U;
const tone = (c: string, k: number) => "#" + new THREE.Color(c).lerp(new THREE.Color(k > 0 ? "#ffffff" : "#12063c"), Math.abs(k)).getHexString();

const softPath = (g: Ctx, pts: P[], round = 0.5) => {
  const n = pts.length, t = round / 3;
  g.beginPath();
  for (let i = 0; i < n; i++) {
    const a = pts[(i - 1 + n) % n], b = pts[i], c = pts[(i + 1) % n], d = pts[(i + 2) % n];
    if (!i) g.moveTo(X(b[0]), Y(b[1]));
    g.bezierCurveTo(X(b[0] + (c[0] - a[0]) * t), Y(b[1] + (c[1] - a[1]) * t), X(c[0] - (d[0] - b[0]) * t), Y(c[1] - (d[1] - b[1]) * t), X(c[0]), Y(c[1]));
  }
  g.closePath();
};
const limbPath = (g: Ctx, p: P[]) => {
  g.beginPath();
  g.moveTo(X(p[0][0]), Y(p[0][1]));
  if (p.length === 3) {
    const m = (a: P, b: P, t: number): P => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], a = m(p[1], p[0], 0.34), b = m(p[1], p[2], 0.34);
    g.lineTo(X(a[0]), Y(a[1]));
    g.quadraticCurveTo(X(p[1][0]), Y(p[1][1]), X(b[0]), Y(b[1]));
    g.lineTo(X(p[2][0]), Y(p[2][1]));
  } else for (const q of p.slice(1)) g.lineTo(X(q[0]), Y(q[1]));
};
const filled = (g: Ctx, shape: () => void, color: string, dark = -0.24) => {
  shape();
  g.fillStyle = color;
  g.fill();
  g.save();
  shape();
  g.clip();
  g.lineJoin = "round";
  g.filter = "blur(14px)";
  g.translate(16, 6);
  shape();
  g.strokeStyle = tone(color, dark);
  g.lineWidth = 38;
  g.globalAlpha = 0.75;
  g.stroke();
  g.restore();
  shape();
  g.strokeStyle = INK;
  g.lineWidth = OUTLINE;
  g.lineJoin = "round";
  g.stroke();
};
const limb = (g: Ctx, p: P[], w: number, color: string, cap: CanvasLineCap = "round") => {
  const line = (c: string, width: number) => {
    limbPath(g, p);
    g.strokeStyle = c;
    g.lineWidth = width;
    g.stroke();
  };
  g.lineJoin = "round";
  g.lineCap = cap;
  line(INK, w * U + OUTLINE);
  line(color, w * U - OUTLINE);
  g.save();
  g.filter = "blur(9px)";
  g.globalAlpha = 0.55;
  g.translate(-w * U * 0.13, -w * U * 0.13);
  line(tone(color, 0.24), w * U * 0.3);
  g.translate(w * U * 0.38, w * U * 0.38);
  line(tone(color, -0.3), w * U * 0.16);
  g.restore();
};
const drawHand = (g: Ctx, h: P, a: number, kind: MiniArm["kind"], s: number) => {
  const o = OUTLINE / U;
  g.save();
  g.translate(X(h[0]), Y(h[1]));
  g.rotate(-a);
  g.scale(U, U * -s);
  g.lineCap = g.lineJoin = "round";
  if (kind === "open") {
    // angle, root, length, width of each finger
    const fingers = [[0.52, 0.055, 0.175, 0.078], [0.17, 0.03, 0.222, 0.082], [-0.16, -0.012, 0.222, 0.082], [-0.5, -0.052, 0.18, 0.074]];
    const hand = (w: number, f: string) => {
      g.strokeStyle = g.fillStyle = f;
      for (const [q, y0, l, b] of fingers) {
        g.lineWidth = b + w;
        g.beginPath();
        g.moveTo(0.035, y0);
        g.lineTo(0.035 + Math.cos(q) * l, y0 + Math.sin(q) * l);
        g.stroke();
      }
      g.lineWidth = 0.084 + w;
      g.beginPath();
      g.moveTo(-0.05, 0.05);
      g.quadraticCurveTo(-0.03, 0.13, 0.045, 0.19);
      g.stroke();
      g.lineWidth = w;
      g.beginPath();
      g.moveTo(-0.125, -0.045);
      g.bezierCurveTo(-0.09, -0.09, 0.0, -0.105, 0.06, -0.085);
      g.bezierCurveTo(0.1, -0.05, 0.1, 0.05, 0.06, 0.088);
      g.bezierCurveTo(0.0, 0.11, -0.09, 0.095, -0.125, 0.045);
      g.closePath();
      g.fill();
      if (w > 0) g.stroke();
    };
    hand(o, INK);
    hand(-o, SKIN);
    g.save();
    g.filter = "blur(4px)";
    g.strokeStyle = SKIN_SHADE;
    g.globalAlpha = 0.9;
    g.lineWidth = 0.022;
    g.beginPath();
    g.moveTo(-0.06, -0.062);
    g.quadraticCurveTo(0.0, -0.085, 0.045, -0.066);
    g.stroke();
    g.restore();
    g.strokeStyle = INK;
    g.lineWidth = o * 0.45;
    g.beginPath();
    g.moveTo(-0.022, 0.07);
    g.quadraticCurveTo(0.02, 0.02, -0.025, -0.035);
    g.stroke();
  } else {
    const fist = () => {
      g.beginPath();
      g.moveTo(-0.115, -0.075);
      g.bezierCurveTo(-0.12, -0.12, -0.03, -0.142, 0.05, -0.136);
      g.bezierCurveTo(0.135, -0.13, 0.14, -0.075, 0.128, -0.068);
      g.bezierCurveTo(0.152, -0.05, 0.152, -0.012, 0.132, -0.002);
      g.bezierCurveTo(0.152, 0.012, 0.15, 0.052, 0.128, 0.064);
      g.bezierCurveTo(0.142, 0.082, 0.126, 0.132, 0.05, 0.134);
      g.bezierCurveTo(-0.03, 0.14, -0.12, 0.12, -0.115, 0.075);
      g.closePath();
    };
    fist();
    g.fillStyle = SKIN;
    g.fill();
    g.save();
    fist();
    g.clip();
    g.filter = "blur(5px)";
    g.fillStyle = SKIN_SHADE;
    g.fillRect(-0.14, -0.15, 0.3, 0.05);
    g.fillRect(-0.02, -0.15, 0.028, 0.3);
    g.restore();
    fist();
    g.strokeStyle = INK;
    g.lineWidth = o;
    g.stroke();
    g.lineWidth = o * 0.72;
    for (const y of [-0.068, -0.002, 0.064]) {
      g.beginPath();
      g.moveTo(0.128, y);
      g.quadraticCurveTo(0.07, y + 0.004, 0.012, y);
      g.stroke();
    }
    for (const [w, c] of [[0.08 + o, INK], [0.08 - o, SKIN]] as [number, string][]) {
      g.beginPath();
      g.moveTo(-0.07, 0.1);
      g.quadraticCurveTo(-0.045, 0.045, 0.04, 0.03);
      g.strokeStyle = c;
      g.lineWidth = w;
      g.stroke();
    }
  }
  g.restore();
};
const drawArm = (g: Ctx, a: MiniArm, k: MiniLook) => {
  const r = Math.atan2(a.hand[1] - a.elbow[1], a.hand[0] - a.elbow[0]);
  const v = (d: number): P => [a.hand[0] - Math.cos(r) * d, a.hand[1] - Math.sin(r) * d];
  limb(g, [v(0.16), v(0.02)], 0.105, SKIN); // the wrist really sits in the sleeve
  limb(g, [a.shoulder, a.elbow, v(0.17)], 0.235, k.jacket);
  limb(g, [v(0.2), v(0.115)], 0.225, tone(k.jacket, -0.2), "butt");
  const n: P = [-Math.sin(r) * 0.112, Math.cos(r) * 0.112];
  for (const e of [v(0.115), v(0.2)]) {
    g.beginPath();
    g.moveTo(X(e[0] + n[0]), Y(e[1] + n[1]));
    g.lineTo(X(e[0] - n[0]), Y(e[1] - n[1]));
    g.strokeStyle = INK;
    g.lineWidth = OUTLINE * 0.9;
    g.lineCap = "round";
    g.stroke();
  }
  drawHand(g, a.hand, r, a.kind, a.hand[0] < a.shoulder[0] ? 1 : -1);
};
const drawLeg = (g: Ctx, p: [P, P, P], k: MiniLook, s: number) => {
  const f = p[2], o = s * 0.022, b = f[1] - 0.13;
  const bar = (y: number, dx: number, w: number) => {
    g.beginPath();
    g.moveTo(X(f[0] - 0.15 + dx), Y(y));
    g.lineTo(X(f[0] + 0.15 + dx), Y(y));
    g.strokeStyle = INK;
    g.lineWidth = w;
    g.lineCap = "round";
    g.stroke();
  };
  limb(g, p, 0.3, k.trousers, "butt");
  bar(f[1], 0, OUTLINE);
 
  filled(g, () => softPath(g, [[f[0] - 0.135 + o, f[1] - 0.012], [f[0] + 0.135 + o, f[1] - 0.012], [f[0] + 0.168 + o, b + 0.05], [f[0] + 0.12 + o, b + 0.006], [f[0] - 0.12 + o, b + 0.006], [f[0] - 0.168 + o, b + 0.05]], 0.7), k.shoe, -0.16);
  bar(b + 0.042, o, OUTLINE * 0.6);
};
const stroke = (g: Ctx, p: P[], w: number) => {
  g.beginPath();
  g.moveTo(X(p[0][0]), Y(p[0][1]));
  if (p.length === 3) g.quadraticCurveTo(X(p[1][0]), Y(p[1][1]), X(p[2][0]), Y(p[2][1]));
  else g.lineTo(X(p[1][0]), Y(p[1][1]));
  g.strokeStyle = INK;
  g.lineWidth = w * U;
  g.lineCap = "round";
  g.stroke();
};
// hair shapes around the middle of the head

const HAIR: Record<string, [P[], number]> = {
  beanie: [[[-0.51, 0.16], [-0.36, 0.47], [0, 0.6], [0.36, 0.47], [0.51, 0.16], [0, 0.25]], 0.8],
  curls: [[[-0.53, 0.02], [-0.56, 0.26], [-0.4, 0.42], [-0.24, 0.56], [0, 0.57], [0.24, 0.56], [0.42, 0.42], [0.56, 0.26], [0.53, 0.02], [0.4, 0.26], [0, 0.33], [-0.4, 0.26]], 0.75],
  short: [[[-0.515, -0.06], [-0.5, 0.24], [-0.28, 0.49], [-0.1, 0.5], [0.04, 0.58], [0.22, 0.5], [0.45, 0.32], [0.52, -0.06], [0.42, 0.17], [0.1, 0.3], [-0.42, 0.17]], 0.75],
  long: [[[-0.52, 0.02], [-0.36, 0.44], [0, 0.54], [0.36, 0.44], [0.52, 0.02], [0.3, 0.27], [-0.2, 0.3]], 0.8],
  longBehind: [[[-0.55, 0.1], [-0.3, 0.52], [0.3, 0.52], [0.55, 0.1], [0.52, -0.5], [-0.52, -0.5]], 0.9],
};
const drawHead = (g: Ctx, c: P, face: MiniFace, k: MiniLook, dx: number) => {
  const circle = () => {
    g.beginPath();
    g.arc(X(c[0]), Y(c[1]), 0.5 * U, 0, 7);
  };
  const hair = (name: string) => filled(g, () => softPath(g, HAIR[name][0].map(([a, b]): P => [c[0] + a, c[1] + b]), HAIR[name][1]), k.hair.color);
  const glow = (dx0: number, dy: number, r0: number, r1: number, stops: [number, string][]) => {
    const v = g.createRadialGradient(X(c[0] + dx0), Y(c[1] + dy), r0 * U, X(c[0] + dx0), Y(c[1] + dy), r1 * U);
    for (const [t, col] of stops) v.addColorStop(t, col);
    g.fillStyle = v;
    g.fillRect(0, 0, W, H);
  };
  if (k.hair.style === "long") hair("longBehind");
  circle();
  g.fillStyle = SKIN;
  g.fill();
  g.save();
  circle();
  g.clip();
  glow(0.1, -0.06, 0.5, 0.63, [[0, "#efe5fd00"], [0.16, "#ece0fc"], [1, "#d6c3f5"]]);
  glow(-0.05, 0.06, 0.47, 0.59, [[0, "#e9defa00"], [1, "#dfd0f6aa"]]);
  g.restore();
  circle();
  g.strokeStyle = INK;
  g.lineWidth = OUTLINE * 1.1;
  g.stroke();
  const x = c[0] + dx, y = c[1];
  const oval = (a: number, b: number, rx: number, ry: number, f: string) => {
    g.beginPath();
    if (rx === ry) g.arc(X(a), Y(b), rx * U, 0, 7);
    else g.ellipse(X(a), Y(b), rx * U, ry * U, 0, 0, 7);
    g.fillStyle = f;
    g.fill();
  };
  for (const s of [-1, 1])
    if (face === "scared") {
      const e = x + s * 0.165;
      stroke(g, [[e - 0.09, y + (s < 0 ? 0.17 : 0.225)], [e, y + 0.225], [e + 0.09, y + (s < 0 ? 0.225 : 0.17)]], 0.042);
      oval(e, y + 0.005, 0.078, 0.152, INK);
      oval(e - 0.016, y + 0.078, 0.034, 0.042, "#ffffff");
      oval(e + 0.024, y - 0.076, 0.015, 0.015, "#ffffff");
    } else if (face === "cool") {
      const e = x + s * 0.182;
      stroke(g, [[e - 0.128, y + (s < 0 ? 0.122 : 0.066)], [e, y + 0.112], [e + 0.128, y + (s < 0 ? 0.066 : 0.122)]], 0.046);
      stroke(g, [[e - 0.125, y - 0.022], [e + 0.125, y - 0.022]], 0.036);
      g.beginPath();
      g.ellipse(X(e + 0.004), Y(y - 0.022), 0.088 * U, 0.104 * U, 0, 0, Math.PI);
      g.fillStyle = INK;
      g.fill();
    } else {
      const e = x + s * 0.17;
      stroke(g, [[e - 0.075, y - 0.012], [e, y + 0.09], [e + 0.075, y - 0.012]], 0.04);
      stroke(g, [[e - 0.08, y + 0.15], [e, y + 0.195], [e + 0.08, y + 0.15]], 0.036);
    }
  if (face === "cool") stroke(g, [[x - 0.064, y - 0.232], [x + 0.064, y - 0.226]], 0.036);
  else {
    const o = face === "scared", w = o ? 0.062 : 0.13, h = o ? 0.075 : 0.13, my = y - (o ? 0.25 : 0.16);
    g.beginPath();
    if (o) g.ellipse(X(x), Y(my), w * U, h * U, 0, 0, 7);
    else {
      g.moveTo(X(x - w), Y(my));
      g.lineTo(X(x + w), Y(my));
      g.quadraticCurveTo(X(x + w * 0.8), Y(my - h * 1.5), X(x), Y(my - h * 1.5));
      g.quadraticCurveTo(X(x - w * 0.8), Y(my - h * 1.5), X(x - w), Y(my));
    }
    g.fillStyle = INK;
    g.fill();
    g.save();
    g.clip();
    oval(x, my - h * (o ? 0.85 : 1.45), w * 0.75, h * 0.55, "#e77fb0");
    g.restore();
  }
  hair(k.hair.style);
};
export const drawMini = (g: Ctx, p: MiniPose, k: MiniLook, face: MiniFace, dx = 0) => {
  g.clearRect(0, 0, W, H);
  drawLeg(g, p.legL, k, -1);
  drawLeg(g, p.legR, k, 1);
 
  filled(g, () => { g.beginPath(); g.moveTo(X(-0.36), Y(1.7)); g.bezierCurveTo(X(-0.43), Y(1.62), X(-0.43), Y(1.3), X(-0.445), Y(0.96)); g.lineTo(X(0.445), Y(0.96)); g.bezierCurveTo(X(0.43), Y(1.3), X(0.43), Y(1.62), X(0.36), Y(1.7)); g.closePath(); }, k.jacket);
 
  filled(g, () => { g.beginPath(); g.moveTo(X(-0.445), Y(0.97)); g.lineTo(X(0.445), Y(0.97)); g.lineTo(X(0.485), Y(0.86)); g.quadraticCurveTo(X(0), Y(0.835), X(-0.485), Y(0.86)); g.closePath(); }, tone(k.jacket, -0.12));
  if (k.collar) filled(g, () => softPath(g, [[-0.33, 1.74], [0.33, 1.74], [0.27, 1.62], [0, 1.56], [-0.27, 1.62]], 0.7), tone(k.jacket, -0.1), -0.2);
  drawArm(g, p.armL, k);
  drawArm(g, p.armR, k);
  drawHead(g, p.head, face, k, dx);
};

/** One of these people standing in the world. head = size of a head in meters. */
export const miniCard = (t: THREE.CanvasTexture, head = 0.637) => card(t, head, W / U, H / U, (H - BY) / U);

let big: HTMLCanvasElement | undefined;
/** Draw one person once. shrink = 1 is 300 pixels per head, 0.3 is enough for people in the back. */
export const crowdTexture = (pose: MiniPose, look: MiniLook, face: MiniFace, gaze = 0, shrink = 0.34): THREE.CanvasTexture => {
  if (!big) {
    big = document.createElement("canvas");
    big.width = W;
    big.height = H;
  }
  drawMini(big.getContext("2d")!, pose, look, face, gaze);
  const small = document.createElement("canvas"), g = small.getContext("2d")!;
  small.width = W * shrink;
  small.height = H * shrink;
  g.imageSmoothingQuality = "high";
  g.drawImage(big, 0, 0, small.width, small.height);
  const t = new THREE.CanvasTexture(small);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 16;
  return t;
};

const JACKETS = ["#7b4fc9", "#f08a2c", "#e2453c", "#3f7fd0", "#5a6275", "#2f9e6b", "#f2c230", "#c9d3e0", "#9a5fb8"];
const HAIRS = ["#2b1a24", "#6b3a1e", "#e07a2a", "#d9b25a", "#8a4a2a", "#4a3a5a"];
const TROUSERS = ["#3b4468", "#4a4058", "#2f4a78", "#8a6a4a"];
const STYLES = ["short", "long", "curls", "beanie"] as const;
/** n different cheering people, each as a small texture. */
export const crowdTextures = (n: number, seed = 77, jackets = JACKETS): THREE.CanvasTexture[] => {
  const z = random(seed), pick = (l: readonly string[]) => l[(z() * l.length) | 0];
  return Array.from({ length: n }, (_, i) => {
    const up = z() * 0.5;
    const pose: MiniPose = {
      head: [0, 2.14],
      armL: { shoulder: [-0.34, 1.55], elbow: [-0.66, 1.8 + up * 0.4], hand: [-0.56 - z() * 0.3, 2.3 + up], kind: i % 3 ? "open" : "fist" },
      armR: { shoulder: [0.34, 1.55], elbow: i % 4 ? [0.66, 1.75] : [0.62, 1.2], hand: i % 4 ? [0.6 + z() * 0.25, 2.25 + z() * 0.4] : [0.42, 1.05], kind: "open" },
      legL: [[-0.165, 0.94], [-0.17, 0.55], [-0.17, 0.13]],
      legR: [[0.165, 0.94], [0.17, 0.55], [0.17, 0.13]],
    };
    const style = STYLES[i % 4];
    const look: MiniLook = { jacket: pick(jackets), trousers: pick(TROUSERS), shoe: "#5a4a68", hair: { color: pick(style === "beanie" ? jackets : HAIRS), style } };
    return crowdTexture(pose, look, i % 5 === 0 ? "scared" : "happy", (z() - 0.5) * 0.16);
  });
};
