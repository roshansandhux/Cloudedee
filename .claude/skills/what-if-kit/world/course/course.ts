// The obstacle course: basin, logs, scaffold, slide, ramp, treadmill, finish, cable car station, crowd.
import * as THREE from "three";
import { crowdTexture, miniCard, type MiniPose } from "../../characters/crowd";
import { random, smooth } from "../../characters/pen";
import { HEAD } from "../../characters/figure";
import { ROPE_HANDS } from "../../characters/poses";
import { cord, painted as picture } from "../blocks";
import { rope } from "../rope";
import { basin, jet } from "./jets";
import { GROUND, heightAt } from "./land";
import { Bars, bar, boards, box, bunting, cloth, concrete, fbm, gableRoof, log, matte, mesh, orb, shingles, sign, tent, v3, withPicture, type V } from "./parts";
// The plan. x = to the right, y = up, 0 = top of the logs, z = the way they run, 0 = the last log. All in meters. Everything is the same on the left and on the right.
export const SP = 3, R = 0.45, LENGTH = 2.6, XN = -1.8, XF = 1.8; // distance between the rows, radius and length of a log, middle of the two lanes
/** middle of the logs in row 1 to 5: -12, -9, -6, -3, 0 */
export const row = (k: number) => (k - 5) * SP;
/** the ropes run outside of both lanes, so they are behind the runners when the camera stands between the lanes */
export const ROPE_AT = { x: 2.2, y: 1.2 };
/** start platform: front edge and height */
export const START = { z: -13.4, y: -0.4 };
/** the slide goes from here down to there */
export const SLIDE: { top: V; bottom: V } = { top: [XN, 7.3, -21.6], bottom: [XN, -0.3, -15.4] };
/** Where the treadmill is and how it climbs. */
export const BELT = { z0: 9.5, z1: 31.5, y0: -1.2, y1: 6.7, x0: -1.6, x1: 1.6 };
export const beltY = (z: number) => BELT.y0 + ((z - BELT.z0) / (BELT.z1 - BELT.z0)) * (BELT.y1 - BELT.y0);
/** height of the ground at the finish, place of the arch and of the tape */
export const FINISH_Y = 6.5, ARCH = 35.5, TAPE = 36;
/** the four nozzles stand between the rows: x, z. Two on the left, two on the right. */
export const NOZZLES: [number, number][] = [[-4.6, -7.5], [-4.6, -1.5], [4.6, -10], [4.6, -4]];
const white = matte("#fbf8f3", 0.6);
const navy = matte("#262b55", 0.55);
const steel = matte("#e4e2de", 0.45);
const yellow = matte("#f5b81c", 0.55);
const teal = matte("#04b493", 0.5);
const red = matte("#f0301e", 0.55);
const orange = matte("#ff8f1c", 0.55);
const lane = matte("#ea754f", 0.9);
/** What the scene decides. shot = name of the shot, T = seconds of the whole film. */
export type Plan = {
  /** the four NOZZLES. w = how far it reaches, 0 to 1, on = strength */
  jets: (shot: string, T: number, nozzle: number) => { w: number; on: number };
  /** two strong jets across the picture */
  crossJets: { a: V; z: V; high: number }[];
  crossJet: (shot: string, T: number, i: number) => number;
  /** way of the belt in meters */
  beltWay: (shot: string, T: number) => number;
  /** how wild the crowd is, 1 = normal */
  cheer: (shot: string, T: number) => number;
  /** row in which somebody hangs on the rope of the far lane, 0 = nobody */
  hangs: (shot: string) => number;
  /** moment when the finish tape tears */
  tear: number;
};
type Mover = (t: number) => void;
/** Builds everything. eye = the living position of the camera. */
export const course = (eye: THREE.Vector3, plan: Plan) => {
  const o = new THREE.Group();
  const z = random(77);
  const movers: Mover[] = [];
  const scaffold = new Bars(12);
  const rails = new Bars(8);
  /** the thin cables, each one alone, so a shot can leave out what hangs right in front of the lens */
  const cables: { o: THREE.Object3D; x: number; z: number }[] = [];
  const cable = (a: V, b: V, r: number, m: THREE.Material) => { const c = bar(a, b, r, m, 8); o.add(c); cables.push({ o: c, x: a[0], z: a[2] }); };
  // ---- basin ----
  const water = basin(8.4, 15, 0, -1.2, -6);
  o.add(water);
  movers.push(water.userData.move);
  o.add(box(8.6, 0.12, 15.6, matte("#0c8fb0"), [0, -1.6, -6], 0));
  for (const x of [-4.2, 4.2]) for (let i = 0; i < 8; i++) o.add(mesh(new THREE.CapsuleGeometry(0.225, 1.62, 10, 28).rotateX(Math.PI / 2), i % 2 ? teal : white, [x, -1.25, -12.5 + i * 1.9]));
  for (const x of [-4.2, 4.2]) o.add(box(0.3, 0.14, 15.4, matte("#0a7f86"), [x, -1.45, -6], 0.05));
  for (const x of [-4, 4]) o.add(box(1, 0.34, 0.36, matte("#079b86", 0.5), [x, -1.3, 1.7], 0.08));
  // ---- logs on bars ----
  const st: { h: THREE.Group; k: number; f: number }[] = [];
  const ST = [2.2, 2.3, 2.75, 2.45, 2.55, 2.4, 2.7, 2.5, 2.35, 2.6];
  for (let k = 1; k <= 5; k++) for (const f of [0, 1]) {
    const x = f ? XF : XN, s = log(LENGTH, R, 5 + k * 3 + f * 40, ST[(k - 1) * 2 + f] + 0.5);
    s.position.set(x, -R, row(k));
    o.add(s);
    st.push({ h: s, k, f });
    for (const e of [-1, 1]) cable([x + e * (LENGTH / 2 + 0.2), -R, row(k)], [x + e * 1.1, 3.5, row(k)], 0.019, steel);
  }
  // ---- scaffold ----
  for (const zz of [-10.5, -4.5, 1.5]) {
    scaffold.truss([-5, 3.6, zz], [5, 3.6, zz], 0.32, steel, 1.5, 0.032);
    for (const x of [-5, 5]) {
      scaffold.truss([x, GROUND, zz], [x, 3.8, zz], 0.36, steel, 0.95, 0.033);
      o.add(box(0.78, 0.12, 0.78, navy, [x, GROUND + 0.06, zz], 0.02));
    }
  }
  for (const x of [XN - 1.1, XN + 1.1, XF - 1.1, XF + 1.1]) scaffold.s([x, 3.5, -12.5], [x, 3.5, 2.5], 0.062, steel);
  // A pale cord next to the near lane, a strong rope next to the far lane. Thin cables hold them.
  o.add(cord([[-ROPE_AT.x, ROPE_AT.y, -13], [-ROPE_AT.x, ROPE_AT.y, 2]], 0.022, "#c9b48c", 1.5));
  for (const [x, zz] of [[-1, -13], [-1, -7.5], [-1, 2], [1, -13], [1, -7.5]]) cable([x * ROPE_AT.x, ROPE_AT.y, zz], [x * ROPE_AT.x, 3.5, zz], 0.014, matte("#c9b48c"));
  /** The strong rope while somebody hangs in row k (0 = nobody): tied to the post of the scaffold, through both hands, behind the head and back to its line. */
  const ropes: THREE.Object3D[] = [];
  const ropeFor = (k: number) => {
    if (ropes[k]) return ropes[k];
    const { x, y } = ROPE_AT, q = k ? row(k) : 0, size = HEAD * 1.05, hands = k ? ROPE_HANDS.map(([a, h]): V => [XF + a * size, h * size, q]) : [];
    const post: V[] = [[4.8, 1.6, q + 1.5], [3.8, 1.4, q + 1]];
    ropes[k] = rope(k ? [...post, [2.9, 1.25, q + 0.3], hands[1], hands[0], [1.8, y - 0.02, q - 0.1], [1.4, y, q - 0.25], [1.4, y + 0.05, q - 0.6], [x, y, q - 1.8], [x, y, -13]] : [...post, [2.5, 1.25, 0], [x, y, -1.5], [x, y, -13]], { radius: 0.06, knots: 1, fists: hands });
    o.add(ropes[k]);
    return ropes[k];
  };
  // ---- nozzles and jets ----
  const nozzle = (x: number, zz: number, s: number) => {
    const d = new THREE.Group();
    d.add(bar([x, GROUND, zz], [x, 0.5, zz], 0.066, matte("#c3c6cf", 0.4)), mesh(new THREE.CylinderGeometry(0.22, 0.24, 0.12, 24), navy, [x, GROUND + 0.06, zz]));
    const k = new THREE.Group();
    k.add(orb(0.178, teal, [0, 0, 0]), mesh(new THREE.CylinderGeometry(0.09, 0.12, 0.2, 24), teal, [0, 0.19, 0]), mesh(new THREE.CylinderGeometry(0.092, 0.106, 0.17, 24), yellow, [0, 0.33, 0]), mesh(new THREE.CylinderGeometry(0.066, 0.066, 0.02, 20), matte("#8a5a08"), [0, 0.42, 0]));
    k.position.set(x, 0.63, zz);
    k.rotation.z = -s * 1.12;
    d.add(k);
    o.add(d);
  };
  let shot = "favorite";
  // The plan of the scene says how far and how strong.
  NOZZLES.forEach(([x, zz], i) => {
    const s = x < 0 ? 1 : -1, sa = 3 + i * 6;
    nozzle(x, zz, s);
    const j = jet([x + s * 0.4, 0.8, zz], (t) => {
      const q = plan.jets(shot, t, i), w = q.w + 0.04 * Math.sin(t * 7 + sa);
      return { p: [x + s * (2.5 + w * 4), -1.1 + 0.5 * w, zz + 0.12 * Math.sin(t * 1.3 + sa)], high: 0.42 + 0.62 * w, on: q.on };
    }, 0.25, eye, sa, 1.15);
    o.add(j);
    movers.push(j.userData.move);
  });
  // Two strong jets right across the picture.
  plan.crossJets.forEach((q, i) => {
    const j = jet(q.a, (t) => ({ p: q.z, high: q.high + 0.05 * Math.sin(t * 8 + i), on: 1.9 * plan.crossJet(shot, t, i) }), 0.5, eye, 51 + i, 1.35);
    o.add(j);
    movers.push((t) => { j.visible = plan.crossJet(shot, t, i) > 0; if (j.visible) (j.userData.move as Mover)(t); });
  });
  // ---- start platform ----
  const planks = (() => picture(1024, 1024, (g) => {
    const q = random(6), n = 12, w = 1024 / n;
    for (let i = 0; i < n; i++) {
      let y = -q() * 500;
      while (y < 1024) {
        const h = 300 + q() * 330;
        g.fillStyle = ["#eab36a", "#e2a55a", "#f0bd78", "#dd9d52"][(q() * 4) | 0];
        g.fillRect(i * w, y, w, h);
        g.strokeStyle = "rgba(120,66,24,.72)";
        g.lineWidth = 3.4;
        g.strokeRect(i * w, y, w, h);
        for (let k = 0; k < 4; k++) {
          g.fillStyle = "rgba(150,90,40,.12)";
          g.fillRect(i * w + q() * w * 0.8, y, 3 + q() * 6, h);
        }
        y += h;
      }
    }
  }))();
  {
    const { y } = START, m = START.z - 1;
    o.add(box(7, 0.95, 2, teal, [0, y - 0.62, m], 0), mesh(new THREE.PlaneGeometry(7, 2).rotateX(-Math.PI / 2), withPicture(planks, 2.3, 0.8), [0, y, m], false), box(7.1, 0.13, 2.1, white, [0, y - 0.07, m], 0));
  }
  // ---- slide and tower ----
  {
    const P0 = SLIDE.bottom, P1 = SLIDE.top;
    const len = v3(P0).distanceTo(v3(P1));
    const g = new THREE.Group();
    const rt = picture(64, 1024, (c) => {
      for (let i = 0; i < 16; i++) { c.fillStyle = i % 2 ? "#f8b81a" : "#eda50e"; c.fillRect(0, i * 64, 64, 64); }
    });
    g.add(mesh(new THREE.PlaneGeometry(3, len), new THREE.MeshStandardMaterial({ map: rt, roughness: 0.5, side: THREE.DoubleSide }), [0, len / 2, 0]), box(3, 0.17, 0.12, matte("#c21f1a"), [0, 0.02, 0.06], 0.02));
    for (const x of [-1.6, 1.6]) g.add(mesh(new THREE.CylinderGeometry(0.33, 0.33, len + 0.5, 36), white, [x, len / 2 + 0.1, 0.16]), mesh(new THREE.SphereGeometry(0.33, 28, 18), white, [x, len + 0.35, 0.16]));
    g.position.set(...P0);
    g.rotation.x = -Math.atan2(P0[2] - P1[2], P1[1] - P0[1]);
    o.add(g);
  }
  const wall = picture(1024, 1024, (g) => {
    g.fillStyle = "#cdb28a";
    g.fillRect(0, 0, 1024, 1024);
    const q = random(8);
    for (let i = 0; i < 90; i++) {
      const x = q() * 1024, y = q() * 1024, r = 60 + q() * 150, k = g.createRadialGradient(x, y, 0, x, y, r);
      k.addColorStop(0, q() > 0.5 ? "rgba(255,240,210,.16)" : "rgba(140,104,66,.13)");
      k.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = k;
      g.fillRect(x - r, y - r, 2 * r, 2 * r);
    }
    g.strokeStyle = "rgba(108,80,52,.8)";
    g.lineWidth = 5;
    for (let i = 0; i <= 3; i++) {
      g.beginPath();
      g.moveTo(i * 341, 0);
      g.lineTo(i * 341, 1024);
      g.stroke();
    }
    for (let i = 0; i <= 5; i++) {
      g.beginPath();
      g.moveTo(0, i * 204.8);
      g.lineTo(1024, i * 204.8);
      g.stroke();
    }
    g.fillStyle = "rgba(76,54,38,.8)";
    for (let i = 0; i < 12; i++) for (let j = 0; j < 20; j++) {
      g.beginPath();
      g.arc(43 + i * 85, 26 + j * 51, 3.6, 0, 7);
      g.fill();
    }
  });
  const T0 = -20.5, T1 = -25.5;
  o.add(mesh(new THREE.BoxGeometry(4.2, 8.3, 0.16), new THREE.MeshStandardMaterial({ map: wall, roughness: 0.85 }), [1.9, 2.7, T1]), box(0.12, 8.3, T0 - T1 - 0.3, matte("#fdfcfa", 0.7, { emissive: "#cfd6e2", emissiveIntensity: 0.38 }), [4, 2.7, (T0 + T1) / 2], 0));
  for (const [x, zz] of [[4, T0], [4, T1], [-0.1, T1], [-0.1, T0 - 1.5], [-3.5, T1], [-3.5, T0 - 1.5]]) o.add(box(0.2, 8.6, 0.2, navy, [x, 2.8, zz], 0.02));
  for (const y of [1.34, 4.1]) { o.add(box(4.2, 0.1, 0.1, navy, [1.85, y, T0], 0)); }
  o.add(bar([-0.2, 1.3, T0], [3.95, 4.1, T0], 0.055, navy), bar([-0.2, 1.36, T0], [3.6, -1.4, T0], 0.055, navy));
  o.add(box(4.5, 0.75, 5.4, navy, [2.05, 6.98, (T0 + T1) / 2 - 0.2], 0.03), box(8.4, 0.4, 3.6, navy, [0.1, 7.1, T1 + 1.55], 0.03), box(0.8, 0.4, 5.2, navy, [-3.95, 7.1, (T0 + T1) / 2 - 0.3], 0.03), box(8.2, 0.06, 3.5, matte("#8c90a6"), [0.1, 7.32, T1 + 1.55], 0));
  const railing = (a: V, b: V, n: number) => {
    for (const y of [0.62, 1.22]) rails.s([a[0], a[1] + y, a[2]], [b[0], b[1] + y, b[2]], 0.035, yellow);
    for (let i = 0; i <= n; i++) {
      const p = v3(a).lerp(v3(b), i / n);
      rails.s(p, p.clone().setY(p.y + 1.22), 0.035, yellow);
    }
  };
  railing([0.1, 7.3, T0 - 0.1], [4.3, 7.3, T0 - 0.1], 3);
  railing([4.3, 7.3, T0 - 0.1], [4.3, 7.3, T1 - 0.4], 3);
  railing([-3.85, 7.3, T0 - 0.2], [-3.85, 7.3, T1 - 0.4], 3);
  railing([-4.3, 7.3, T0 - 0.2], [-3.6, 7.3, T0 - 0.2], 1);
  railing([-3.85, 7.3, T1 - 0.4], [4.3, 7.3, T1 - 0.4], 6);
  for (const x of [-3.3, 3.6]) o.add(bar([x, 7.3, T1 - 0.2], [x, 9.5, T1 - 0.2], 0.04, steel));
  { const w = bunting([-3.3, 9.4, T1 - 0.2], [3.6, 9.4, T1 - 0.2], 0.22, 15, 0.42); o.add(w); }
  const gripColors = ["#7a3fe0", "#0fae98", "#ea3a30", "#f7a41f", "#ff7fa0", "#3fa83c", "#f27d28", "#5a49d8"];
  for (let i = 0; i < 46; i++) {
    const h = mesh(new THREE.SphereGeometry(0.11 + z() * 0.1, 18, 14), matte(gripColors[(z() * 8) | 0], 0.6), [0.1 + z() * 3.4, -1.0 + z() * 7.4, T1 + 0.12]);
    h.scale.set(1.2, 0.85, 0.7);
    h.rotation.z = z() * 3;
    o.add(h);
  }
  // Stairs on the left.
  {
    const st2 = matte("#4b5180", 0.55);
    const move = (a: V, b: V, n: number, half: number) => {
      for (const s of [-1, 1]) for (const tz of [-0.5, 0.5]) {
        const q = (p: V, h = 0): V => [p[0] + s * half, p[1] + h, p[2] + tz];
        rails.s(q(a), q(b), 0.05, navy);
        if (tz > 0) {
          rails.s(q(a, 0.95), q(b, 0.95), 0.036, yellow);
          rails.s(q(a, 0.5), q(b, 0.5), 0.026, yellow);
          for (let i = 0; i <= 4; i++) {
            const p = v3(q(a)).lerp(v3(q(b)), i / 4);
            rails.s(p, p.clone().setY(p.y + 0.95), 0.026, yellow);
          }
        }
      }
      for (let i = 0; i < n; i++) {
        const p = v3(a).lerp(v3(b), (i + 0.5) / n);
        o.add(box(half * 2, 0.045, 1.0, st2, [p.x, p.y, p.z], 0));
      }
    };
    move([-4.55, GROUND, -21.4], [-6.3, 2.3, -21.4], 16, 0.34);
    move([-5.7, 2.3, -22.7], [-4.0, 7.3, -22.7], 20, 0.34);
    o.add(box(2.9, 0.14, 2.7, matte("#8c90a6"), [-5.9, 2.3, -22.0], 0.02));
    railing([-7.3, 2.35, -20.7], [-4.5, 2.35, -20.7], 2);
    for (const [x, zz] of [[-7.25, -20.75], [-7.25, -23.3], [-4.45, -20.75], [-4.45, -23.3]]) o.add(box(0.13, zz < -22 ? 5.7 : 3.8, 0.13, navy, [x, zz < -22 ? 1.4 : 0.45, zz], 0));
  }
  // ---- ramp and lane ----
  const ramp = (() => {
    const s = new THREE.Shape();
    s.moveTo(1.5, GROUND);
    s.lineTo(1.5, -0.5);
    s.lineTo(3, -0.5);
    s.lineTo(5.5, GROUND);
    s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: 7, bevelEnabled: false });
    g.rotateY(-Math.PI / 2);
    return mesh(g, teal, [3.5, 0, 0]);
  })();
  o.add(ramp);
  {
    const d = mesh(new THREE.PlaneGeometry(7, 1.6).rotateX(-Math.PI / 2), withPicture(planks, 2.3, 0.72), [0, -0.4, 2.25], false);
    o.add(d, box(7.1, 0.1, 1.6, white, [0, -0.455, 2.25], 0));
    const len = Math.hypot(2.5, 1.04), twin = new THREE.Group();
    twin.add(mesh(new THREE.BoxGeometry(7, 0.05, len), new THREE.MeshStandardMaterial({ color: new THREE.Color("#ea754f").multiplyScalar(1.3), roughness: 0.9 })));
    for (const x of [-3.3, 3.3]) twin.add(mesh(new THREE.BoxGeometry(0.13, 0.052, len), white, [x, 0.003, 0], false));
    for (const q of [-0.7, 0.7]) twin.add(mesh(new THREE.BoxGeometry(0.09, 0.052, 0.8), white, [0, 0.003, q], false));
    twin.position.set(0, -0.95, 4.25);
    twin.rotation.x = Math.atan2(1.04, 2.5);
    o.add(twin);
  }
  const lanePiece = (z0: number, z1: number, y: number) => {
    o.add(mesh(new THREE.BoxGeometry(BELT.x1 - BELT.x0, 0.14, z1 - z0), lane, [(BELT.x0 + BELT.x1) / 2, y - 0.03, (z0 + z1) / 2]), box(0.12, 0.2, z1 - z0, white, [BELT.x0 - 0.05, y - 0.05, (z0 + z1) / 2], 0.02), box(0.12, 0.2, z1 - z0, white, [BELT.x1 + 0.05, y - 0.05, (z0 + z1) / 2], 0.02));
  };
  lanePiece(5.5, 9, GROUND + 0.06);
  o.add(box(3.2, 0.1, 0.8, matte("#34385c", 0.6), [0, GROUND + 0.06, 9.3], 0.02));
  for (const q of [6.3, 8]) o.add(mesh(new THREE.BoxGeometry(0.08, 0.012, 1), white, [0, GROUND + 0.108, q], false));
  // ---- treadmill ----
  const bt = picture(512, 1024, (g) => {
    g.fillStyle = "#474b72";
    g.fillRect(0, 0, 512, 1024);
    const q = random(5);
    for (let i = 0; i < 60; i++) {
      g.fillStyle = q() > 0.5 ? "rgba(255,255,255,.025)" : "rgba(20,20,60,.05)";
      g.fillRect(0, q() * 1024, 512, 6 + q() * 40);
    }
    g.fillStyle = "#ffffff";
    g.beginPath();
    g.moveTo(52, 270);
    g.lineTo(256, 520);
    g.lineTo(460, 270);
    g.lineTo(460, 500);
    g.lineTo(256, 750);
    g.lineTo(52, 500);
    g.closePath();
    g.fill();
    g.fillStyle = "rgba(24,24,60,.5)";
    g.fillRect(0, 1016, 512, 4);
  });
  const bl = Math.hypot(BELT.z1 - BELT.z0, BELT.y1 - BELT.y0);
  const bw = Math.atan2(BELT.y1 - BELT.y0, BELT.z1 - BELT.z0);
  const bm = (BELT.x0 + BELT.x1) / 2;
  const FIELD = 1.86;
  bt.wrapT = THREE.RepeatWrapping;
  bt.repeat.set(1, bl / FIELD);
  {
    const b = new THREE.Group();
    const wide = BELT.x1 - BELT.x0 - 0.54;
    const belt = mesh(new THREE.PlaneGeometry(wide - 0.5, bl).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: bt, roughness: 0.75 }), [0, -0.06, 0], false);
    belt.rotation.y = Math.PI;
    b.add(belt, box(wide + 0.3, 0.5, bl, matte("#33375e", 0.7), [0, -0.33, 0], 0));
    for (const s of [-1, 1]) {
      const x = s * (wide / 2 + 0.13);
      b.add(box(0.27, 0.13, bl + 0.1, matte("#ffd91f", 0.5), [x, 0.0, 0], 0.05), box(0.3, 0.9, bl, matte("#3a3f6b", 0.6), [x, -0.52, 0], 0.03), box(0.03, 0.02, bl, matte("#ffd91f", 0.5), [s * (wide / 2 - 0.24), -0.05, 0], 0));
      for (let i = 0; i < 9; i++) b.add(box(0.31, 0.5, 0.04, matte("#171b3c"), [x, -0.36, -bl / 2 + 1.2 + i * 2.6], 0));
    }
    b.position.set(bm, (BELT.y0 + BELT.y1) / 2, (BELT.z0 + BELT.z1) / 2);
    b.rotation.x = -bw;
    o.add(b);
    movers.push((t) => { bt.offset.y = (plan.beltWay(shot, t) / FIELD) % 1; });
    for (const [zz, y, rr] of [[BELT.z0 + 0.1, BELT.y0, 0.2], [BELT.z1, BELT.y1, 0.32]]) {
      for (const s of [-1, 1]) {
        const w = mesh(new THREE.CylinderGeometry(rr, rr, 0.4, 32), orange, [bm + s * (wide / 2 + 0.15), y - rr * 0.75, zz]);
        w.rotation.z = Math.PI / 2;
        o.add(w);
      }
      const w = mesh(new THREE.CylinderGeometry(rr * 0.83, rr * 0.83, wide, 32), matte("#34385c", 0.6), [bm, y - rr, zz]);
      w.rotation.z = Math.PI / 2;
      o.add(w);
    }
  }
  // ---- finish ----
  lanePiece(BELT.z1 + 0.4, 62, FINISH_Y);
  {
    const y = FINISH_Y + 0.05;
    // a line for every meter to the tape
    for (const m of [1, 2, 3]) o.add(mesh(new THREE.BoxGeometry(3.2, 0.012, 0.1), white, [bm, y, TAPE - m], false));
    const number = (s: string, zz: number) => {
      const t = picture(512, 256, (g) => {
        g.clearRect(0, 0, 512, 256);
        g.font = '800 190px "Open Sans", Arial';
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.fillStyle = "#ffffff";
        g.fillText(s, 256, 136);
      });
      const m = mesh(new THREE.PlaneGeometry(0.9, 0.45), new THREE.MeshStandardMaterial({ map: t, transparent: true }), [-1.1, y + 0.008, zz], false);
      m.rotation.set(-Math.PI / 2, 0, -Math.PI / 2);
      o.add(m);
    };
    for (const m of [1, 2, 3]) number(`${m} m`, TAPE - m + 0.5);
    const kt = picture(512, 256, (g) => {
      for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) {
        g.fillStyle = (i + j) % 2 ? "#ffffff" : "#1d1170";
        g.fillRect(i * 102.4, (j * 256) / 3, 103, 86);
      }
    });
    const k = mesh(new THREE.PlaneGeometry(3.2, 1.2), new THREE.MeshStandardMaterial({ map: kt, roughness: 0.8 }), [bm, y + 0.004, TAPE + 0.6], false);
    k.rotation.x = -Math.PI / 2;
    o.add(k);
  }
  // Finish tape: two posts and a red and white tape in two halves. It tears in the middle and flutters.
  const TEAR = plan.tear;
  const tapeHalves: ((T: number) => void)[] = [];
  {
    const bt2 = picture(1024, 64, (g) => {
      for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? "#f7f3ee" : "#f0301e"; g.fillRect(i * 64, 0, 64, 64); }
    });
    const a: V = [-1.9, FINISH_Y + 1.25, TAPE];
    const b: V = [1.9, FINISH_Y + 1.25, TAPE];
    const n = 24;
    const middle: V = [0, FINISH_Y + 1, TAPE];
    const HALF = 0.185;
    for (const [q, s] of [[a, 1], [b, -1]] as [V, number][]) {
      const g = new THREE.BufferGeometry(), P = new Float32Array((n + 1) * 6), U: number[] = [], I: number[] = [];
      for (let i = 0; i <= n; i++) {
        const t = (i / n) * 0.5, uu = s > 0 ? t : 1 - t;
        U.push(uu, 1, uu, 0);
        if (i < n) I.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
      }
      g.setAttribute("position", new THREE.BufferAttribute(P, 3));
      g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2));
      g.setIndex(I);
      const m = mesh(g, new THREE.MeshStandardMaterial({ map: bt2, side: THREE.DoubleSide, roughness: 0.6, emissive: "#ffffff", emissiveMap: bt2, emissiveIntensity: 0.42 }));
      m.frustumCulled = false;
      o.add(m);
      tapeHalves.push((T) => {
        const d = Math.max(0, T - TEAR);
        const shut = d <= 0;
        const e = Math.max(0, d - 0.1);
        const k = smooth(e / 0.5);
        const LENGTH = Math.abs(middle[0] - q[0]) * (shut ? 1 : 1 - 0.12 * smooth(d / 0.15));
        const w = d < 0.1 ? 3.4 * d : 0.34 + 1.05 * smooth(e / 0.32) + 0.28 * Math.sin(e * 11) * Math.exp(-e * 2);
        for (let i = 0; i <= n; i++) {
          const t = i / n;
          let x: number, y: number, z: number;
          if (shut) {
            x = q[0] + (middle[0] - q[0]) * t;
            y = q[1] - (q[1] - middle[1]) * Math.sin(t * 1.5708);
            z = q[2] + (middle[2] - q[2]) * t;
          } else {
            const r = LENGTH * t, bow = w * (0.55 + 0.45 * t), ripple = t * Math.exp(-d * 0.6);
            x = q[0] + s * r * Math.cos(bow);
            z = q[2] + r * Math.sin(bow) + 0.12 * Math.sin(t * 7 - d * 16) * ripple;
            y = q[1] - 0.22 * Math.sin(t * 1.5708) * (1 - k) - 0.55 * k * t * t + 0.17 * Math.sin(t * 8 - d * 19) * ripple;
          }
          P.set([x, y + HALF, z, x, y - HALF, z], i * 6);
        }
        g.attributes.position.needsUpdate = true;
        g.computeVertexNormals();
      });
    }
    for (const p of [a, b]) o.add(bar([p[0], FINISH_Y - 0.1, p[2]], [p[0], p[1] + 0.12, p[2]], 0.055, white), orb(0.1, red, [p[0], p[1] + 0.2, p[2]]), mesh(new THREE.CylinderGeometry(0.24, 0.26, 0.1, 28), navy, [p[0], FINISH_Y - 0.02, p[2]]));
  }
  const SCRAPS = 70;
  const scraps = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.13, 0.08), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), SCRAPS);
  const scrapData = Array.from({ length: SCRAPS }, () => ({ v: [(z() - 0.5) * 9, 1.4 + z() * 4.2, 3.4 + z() * 5.5] as V, w: [z() * 9, z() * 9, z() * 9] as V, y: (z() - 0.5) * 0.3, x: (z() > 0.5 ? 1 : -1) * (0.45 + z() * 0.6), g: 0.6 + z() * 0.9 }));
  const FM = new THREE.Matrix4();
  const FQ = new THREE.Quaternion();
  const FE = new THREE.Euler();
  scraps.frustumCulled = false;
  scraps.castShadow = true;
  for (let i = 0; i < SCRAPS; i++) scraps.setColorAt(i, new THREE.Color(i % 2 ? "#fffaf2" : "#f0301e"));
  o.add(scraps);
  const tearTape = (T: number) => {
    tapeHalves.forEach((f) => f(T));
    const d = T - TEAR;
    scraps.visible = d > 0 && d < 2;
    if (scraps.visible) {
      scrapData.forEach((q, i) => {
        const b = (1 - Math.exp(-d * 2.4)) / 2.4;
        scraps.setMatrixAt(i, FM.compose(new THREE.Vector3(q.x + (Math.sign(q.x) * Math.abs(q.v[0]) * 0.5 + q.x * 2.2) * b, FINISH_Y + 1 + q.y + q.v[1] * b - 1.5 * d * d, TAPE + q.v[2] * b), FQ.setFromEuler(FE.set(q.w[0] * d, q.w[1] * d + i, q.w[2] * d)), new THREE.Vector3(q.g, q.g, q.g).multiplyScalar(smooth(d / 0.1))));
      });
      scraps.instanceMatrix.needsUpdate = true;
    }
  };
  // Inflatable arch.
  {
    const red = matte("#f0301e", 0.55, { emissive: "#f0301e", emissiveIntensity: 0.3 });
    const white = matte("#fbf8f3", 0.6, { emissive: "#dfe4f2", emissiveIntensity: 0.3 });
    const Z = ARCH, xl = -5, xr = 5, r = 0.7, ro = 0.9, top = 12, g = new THREE.Group();
    for (const [x, s] of [[xl, 1], [xr, -1]] as [number, number][]) {
      const y0 = heightAt(x, Z) - 0.1;
      let y = y0;
      const end = top - ro, h = [1.1, 1.36, 1.36, 9];
      h.forEach((q, i) => {
        const e = Math.min(q, end - y);
        if (e <= 0) return;
        g.add(mesh(new THREE.CylinderGeometry(r, r, e, 48, 1, true), i % 2 ? white : red, [x, y + e / 2, Z]));
        y += e;
      });
      const arch = mesh(new THREE.TorusGeometry(ro, r, 32, 40, Math.PI / 2), red, [x + s * ro, top - ro, Z]);
      arch.rotation.y = s > 0 ? Math.PI : 0;
      g.add(arch, mesh(new THREE.CylinderGeometry(r * 1.32, r * 1.38, 0.22, 48), navy, [x, y0 + 0.08, Z]));
    }
    const bx0 = -3.5, bx1 = 3.5;
    const pipe = (a: number, b: number, m: THREE.Material, q = 1) => g.add(mesh(new THREE.CylinderGeometry(r * q, r * q, b - a, 48, 1, true).rotateZ(Math.PI / 2), m, [(a + b) / 2, top, Z]));
    pipe(xl + ro, bx0, red);
    pipe(bx1, xr - ro, red);
    pipe(bx0 - 0.24, bx0, white, 1.03);
    pipe(bx1, bx1 + 0.24, white, 1.03);
    g.add(box(bx1 - bx0, 1.46, 1.32, red, [(bx0 + bx1) / 2, top, Z], 0.12));
    for (const s of [-1, 1]) {
      const q = sign(4.7, 1.2, "FINISH", "rgba(0,0,0,0)", "#ffffff", { weight: 900, gr: 0.9, outline: "#22106e", glow: s > 0 ? 0.5 : 0.12 });
      (q.material as THREE.MeshStandardMaterial).transparent = true;
      q.castShadow = false;
      q.position.set((bx0 + bx1) / 2, top, Z + s * 0.668);
      if (s < 0) q.rotation.y = Math.PI;
      g.add(q);
    }
    o.add(g);
    const w = bunting([xl + 0.6, 10.8, Z], [xr - 0.6, 10.8, Z], 0.22, 24, 0.24);
    o.add(w);
  }
  // ---- barrier ----
  // Posts with a cord on the left, only along the lower half of the treadmill. Farther up the camera looks from that side.
  const redCord = matte("#f0301e", 0.5);
  {
    const P = Array.from({ length: 4 }, (_, k): V => [-2.5, heightAt(-2.5, 9 + k * 3), 9 + k * 3]);
    P.forEach((a, k) => {
      o.add(mesh(new THREE.CylinderGeometry(0.235, 0.255, 0.085, 28), navy, [a[0], a[1] + 0.03, a[2]]));
      o.add(bar([a[0], a[1], a[2]], [a[0], a[1] + 0.86, a[2]], 0.05, white), orb(0.102, red, [a[0], a[1] + 0.92, a[2]]));
      const b = P[k + 1];
      if (!b) return;
      const c = new THREE.CatmullRomCurve3(Array.from({ length: 11 }, (_, i) => {
        const t = i / 10;
        return new THREE.Vector3(a[0] + (b[0] - a[0]) * t, a[1] + 0.8 + (b[1] - a[1]) * t - 0.075 * 4 * t * (1 - t), a[2] + (b[2] - a[2]) * t);
      }));
      o.add(mesh(new THREE.TubeGeometry(c, 30, 0.026, 8), redCord));
    });
  }
  // Fence in front of the crowd.
  const fence = (a: V, b: V) => {
    const A = v3(a);
    const B = v3(b);
    const n = Math.round(A.distanceTo(B) / 0.2);
    const h = new THREE.Vector3(0, 1.08, 0);
    const u = new THREE.Vector3(0, 0.14, 0);
    rails.s(A, A.clone().add(h), 0.032, steel2);
    rails.s(B, B.clone().add(h), 0.032, steel2);
    rails.s(A.clone().add(h), B.clone().add(h), 0.032, steel2);
    rails.s(A.clone().add(u), B.clone().add(u), 0.026, steel2);
    for (let i = 1; i < n; i++) {
      const p = A.clone().lerp(B, i / n);
      rails.s(p.clone().add(u), p.clone().add(h), 0.0125, steel2);
    }
    const d = B.clone().sub(A).normalize(), q = new THREE.Vector3(d.z, 0, -d.x).multiplyScalar(0.3);
    for (const p of [A.clone().addScaledVector(d, 0.25), B.clone().addScaledVector(d, -0.25)]) rails.s(p.clone().sub(q).setY(p.y + 0.03), p.clone().add(q).setY(p.y + 0.03), 0.028, steel2);
  };
  const steel2 = matte("#c2c6d0", 0.4);
  const zp = (x: number, zz: number): V => [x, heightAt(x, zz), zz];
  for (let k = 0; k < 14; k++) fence(zp(2.4, 6 + k * 3), zp(2.4, 6 + (k + 1) * 3 - 0.06));
  fence([-2.4, FINISH_Y, 38], [-2.4, FINISH_Y, 41]);
  {
    const ban = (c: string, b: string, w: number) => picture(1024, 256, (g) => {
      g.fillStyle = c;
      g.fillRect(0, 0, 1024, 256);
      for (let i = 0; i < 7; i++) {
        g.fillStyle = i % 2 ? "#ffffff" : b;
        g.beginPath();
        g.moveTo(i * 150 - 20, 250);
        g.lineTo(i * 150 + 70, 50 + (i % 3) * 24);
        g.lineTo(i * 150 + 160, 250);
        g.fill();
        g.fillStyle = "#ffffff";
        g.beginPath();
        g.moveTo(i * 150 + 48, 98 + (i % 3) * 20);
        g.lineTo(i * 150 + 70, 50 + (i % 3) * 24);
        g.lineTo(i * 150 + 94, 98 + (i % 3) * 20);
        g.lineTo(i * 150 + 72, 84 + (i % 3) * 22);
        g.fill();
      }
      void w;
    });
    for (let k = 0; k < 5; k++) {
      const p = mesh(new THREE.PlaneGeometry(2.7, 0.82), new THREE.MeshStandardMaterial({ map: ban(["#f2b51c", "#12a894", "#e9e4da"][k % 3], ["#e8681c", "#0b7c86", "#3a72c8"][k % 3], 1), side: THREE.DoubleSide }), [2.3, FINISH_Y + 0.6, 38 + k * 3]);
      p.rotation.y = -Math.PI / 2;
      o.add(p);
    }
  }
  // ---- square with puddles ----
  {
    const edge: [number, number][] = [[6.5, 1.5], [7, 3.5], [7.5, 5], [10, 5.5], [12.5, 5], [15, 4], [18, 4.5], [21, 5.5], [24, 4.5], [27, -3], [26, -14], [21, -16], [20.5, -26], [15, -27], [11.5, -22], [9.5, -19], [8, -17], [9, -14], [9.5, -10.5], [8.5, -7], [7.5, -3.5], [7, -1]];
    const c = new THREE.CatmullRomCurve3(edge.map(([x, q]) => new THREE.Vector3(x, 0, q)), true);
    const P = c.getPoints(420);
    const s = new THREE.Shape(P.map((p, i) => {
      const k = 1 + 0.03 * fbm(i * 0.55, 0.3, 12, 2) + 0.018 * fbm(i * 1.7, 5, 13, 2), mx = 15, mz = -7;
      return new THREE.Vector2(mx + (p.x - mx) * k, -(mz + (p.z - mz) * k));
    }));
    const g = new THREE.ShapeGeometry(s, 1);
    const uv = g.attributes.uv, pp = g.attributes.position;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, pp.getX(i) / 7.2, pp.getY(i) / 7.2);
    g.rotateX(-Math.PI / 2);
    const pt = concrete("#d6c9c4", [2, 2], 9);
    pt.wrapS = pt.wrapT = THREE.RepeatWrapping;
    const p = mesh(g, new THREE.MeshStandardMaterial({ map: pt, roughness: 0.9 }), [0, GROUND + 0.035, 0], false);
    p.rotation.y = 0;
    o.add(p);
    const puddlePic = picture(256, 256, (g2) => {
      const k = g2.createLinearGradient(0, 0, 256, 256);
      k.addColorStop(0, "#8f8e9a");
      k.addColorStop(0.35, "#8fbdd2");
      k.addColorStop(0.5, "#b4d9e6");
      k.addColorStop(0.68, "#7f9fb4");
      k.addColorStop(1, "#8b8794");
      g2.fillStyle = k;
      g2.fillRect(0, 0, 256, 256);
      g2.strokeStyle = "rgba(235,248,255,.5)";
      g2.lineWidth = 7;
      for (let i = 0; i < 4; i++) {
        g2.beginPath();
        g2.moveTo(30 + i * 60, 0);
        g2.lineTo(i * 60 - 40, 256);
        g2.stroke();
      }
    });
    for (const [x, q, a, b, w] of [[11, -4, 1.7, 0.45, 0.5], [13, 2, 1.4, 0.4, 0.2], [9.5, -8, 1.3, 0.5, 0.9], [15, -11, 1.8, 0.5, 0.4], [11, -15, 1.5, 0.45, 1.2], [16, -7, 1.2, 0.35, 0.1], [9.5, 1, 0.9, 0.3, 0.6], [18, -17, 1.6, 0.5, 0.3]]) {
      const sh = new THREE.Shape(Array.from({ length: 60 }, (_, i) => {
        const n = (i / 60) * 6.2832, k = 1 + 0.16 * Math.sin(n * 3 + x) + 0.1 * Math.sin(n * 5 + q);
        return new THREE.Vector2(Math.cos(n) * a * k, Math.sin(n) * b * 0.8 * k);
      }));
      const gg = new THREE.ShapeGeometry(sh);
      const u = gg.attributes.uv;
      for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) / 3, u.getY(i) / 1.4);
      const m = mesh(gg, new THREE.MeshStandardMaterial({ map: puddlePic, roughness: 0.2, transparent: true, opacity: 0.82, polygonOffset: true, polygonOffsetFactor: -2 }), [x, GROUND + 0.045, q], false);
      m.rotation.set(-Math.PI / 2, 0, w);
      o.add(m);
    }
  }
  // ---- engine house and cable car station, the front looks at the basin ----
  const S = new THREE.Group();
  S.position.set(20, GROUND, -22);
  S.rotation.y = (-80 * Math.PI) / 180;
  o.add(S); // x = right, z = toward the square
  const slats = boards("#e08f43", 26);
  const slatsM = (a: number, b: number) => withPicture(slats, a, b);
  const concretePic = concrete("#f0dfc0", [3, 3]);
  const concreteM = (a: number, b: number) => withPicture(concretePic, a, b);
  {
    const windowW = 4.76, h0 = 3.62;
    S.add(box(7.85, 1.26, 7, concreteM(2.2, 0.45), [1.3, 0.63, -3.5], 0)); // The front is made of pieces, so the window is a real hole.
    S.add(box(0.3, h0 - 1.26, 0.3, concreteM(0.1, 0.6), [-2.5, 2.44, -0.15], 0), box(5.22 - 2.36, h0 - 1.26, 0.3, concreteM(0.8, 0.6), [3.79, 2.44, -0.15], 0), box(0.3, 7.4 - h0, 0.3, slatsM(0.08, 1), [-2.5, 5.5, -0.15], 0), box(5.22 - 2.36, 7.4 - h0, 0.3, slatsM(0.75, 1), [3.79, 5.51, -0.15], 0), box(4.9, 7.4 - 4.95, 0.3, slatsM(1.25, 0.7), [0, 6.18, -0.15], 0));
    S.add(box(0.3, h0 - 1.26, 6.8, concreteM(1.8, 0.6), [5.07, 2.44, -3.6], 0), box(0.3, 3.8, 6.8, slatsM(1.7, 1), [5.07, 5.5, -3.6], 0), box(0.3, 6.2, 6.8, slatsM(1.7, 1.5), [-2.48, 4.3, -3.6], 0), box(7.6, 6.2, 0.3, matte("#6b5a66"), [1.3, 4.3, -6.9], 0));
    for (const [w, h, x, y] of [[windowW + 0.3, 0.2, 0, 5.0], [windowW + 0.3, 0.2, 0, 1.2], [0.2, 3.9, -2.42, 3.1], [0.2, 3.9, 2.42, 3.1]]) S.add(box(w, h, 0.4, white, [x, y, 0], 0.03));
    S.add(box(5.2, 4, 0.1, matte("#5c4d5e"), [0, 3.1, -2.6], 0));
    // Drive wheel behind the window.
    const wheel = new THREE.Group();
    wheel.add(mesh(new THREE.TorusGeometry(1.55, 0.115, 18, 60), red));
    const hub = mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.5, 24).rotateX(Math.PI / 2), matte("#3a3a44"));
    wheel.add(hub);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * 6.2832;
      wheel.add(bar([0, 0, 0], [Math.cos(a) * 1.5, Math.sin(a) * 1.5, 0], 0.075, i === 0 ? matte("#ffe11f") : white));
    }
    wheel.position.set(0.55, 3.05, -0.55);
    S.add(wheel);
    movers.push((t) => { wheel.rotation.z = -t * 2.4; });
    const tr = mesh(new THREE.CylinderGeometry(0.95, 0.95, 2.6, 40).rotateZ(Math.PI / 2), matte("#12a588", 0.45), [1.1, 2.6, -1.6]);
    S.add(tr);
    for (const x of [0.1, 0.9, 1.7]) S.add(mesh(new THREE.TorusGeometry(0.97, 0.05, 10, 40).rotateY(Math.PI / 2), matte("#0c7f6a"), [x, 2.6, -1.6]));
    const s = sign(3.64, 1.06, "ENGINE", "#2a2a4a", "#ffdf1e", { gr: 0.66 });
    s.position.set(-0.05, 5.87, 0.08);
    S.add(box(3.74, 1.14, 0.1, matte("#23233f"), [-0.05, 5.87, 0.02], 0.02), s);
    S.add(box(1.66, 2.62, 0.08, red, [3.74, 1.42, 0.03], 0.02), box(1.86, 2.76, 0.05, matte("#c21f14"), [3.74, 1.44, 0.01], 0), orb(0.07, matte("#ffd9a0"), [4.3, 1.35, 0.1]));
    const d = gableRoof(9.9, 8.2, 1.9, 0.16, withPicture(shingles("#7d7f9b"), 6, 3), matte("#f3ead8"));
    d.position.set(0.95, 7.36, -3.4);
    S.add(d);
    const gi = new THREE.Shape();
    gi.moveTo(-3.6, 0);
    gi.lineTo(3.6, 0);
    gi.lineTo(0, 1.66);
    for (const x of [5.2, -2.6]) {
      const g = mesh(new THREE.ShapeGeometry(gi), matte("#d98a40", 0.85, { side: THREE.DoubleSide }));
      g.rotation.y = Math.PI / 2;
      g.position.set(x, 7.36, -3.4);
      S.add(g);
    }
    S.add(bar([-0.4, 8.4, -2.2], [-0.4, 9.6, -2.2], 0.34, matte("#4d4a5e")), bar([-0.4, 9.6, -2.2], [-0.4, 9.75, -2.2], 0.5, matte("#4d4a5e")));
    const ro = mesh(new THREE.CylinderGeometry(0.17, 0.17, 1.4, 20).rotateZ(Math.PI / 2), matte("#ffd91f", 0.5), [5.8, 3.0, -0.4]);
    S.add(ro);
  }
  {
    const pl = 11.9, pm = 6.43 + pl / 2;
    S.add(box(pl, 3.5, 9, concreteM(3, 1.1), [pm, 1.75, -4.6], 0), box(pl + 0.1, 0.56, 9.1, red, [pm, 3.72, -4.6], 0.02), box(pl + 0.3, 0.14, 9.3, matte("#efe4d0"), [pm, 4.05, -4.6], 0.02), box(0.3, 3.4, 0.3, matte("#8c8a92"), [10.6, 1.7, 0.02], 0));
    const n = 13;
    for (let i = 0; i < n; i++) {
      const x = 15.3 - (i * 6.1) / n, y = 3.9 - ((i + 1) * 3.75) / n;
      S.add(box(0.5, y, 1.5, concreteM(0.2, 0.6), [x, y / 2, 0.72], 0));
    }
    rails.l;
    const g2 = new Bars(10);
    g2.s([15.1, 5.0, 1.45], [9.1, 1.2, 1.45], 0.06, red);
    for (let i = 0; i < 6; i++) g2.s([15.1 - i * 1.18, 5.0 - i * 0.747, 1.45], [15.1 - i * 1.18, 3.9 - i * 0.747, 1.45], 0.035, steel);
    for (const y of [0.55, 1.05]) {
      g2.s([6.45, 4.1 + y, -0.05], [18.3, 4.1 + y, -0.05], y > 1 ? 0.055 : 0.035, y > 1 ? red : steel);
      g2.s([6.45, 4.1 + y, -0.05], [6.45, 4.1 + y, -4], y > 1 ? 0.055 : 0.035, y > 1 ? red : steel);
    }
    for (let i = 0; i <= 9; i++) g2.s([6.45 + i * 1.3, 4.1, -0.05], [6.45 + i * 1.3, 5.15, -0.05], 0.035, steel);
    S.add(g2.finish());
    for (const [x, q] of [[6.84, -0.35], [16.15, -0.35], [16.15, -8.2], [6.84, -8.2]]) S.add(box(0.36, 8.9, 0.36, red, [x, 8.45, q], 0.03), box(0.52, 0.5, 0.52, navy, [x, 4.35, q], 0.03));
    for (const [x, s] of [[6.84, 1], [16.15, -1]]) S.add(bar([x, 11.4, -0.35], [x + s * 1.2, 12.8, -0.35], 0.11, red));
    const w = slatsM(1.5, 1.1), ka: V = [15.3, 7.45, -5.1];
    S.add(box(6.6, 6.7, 6, w, ka, 0), box(1.7, 2.7, 0.14, white, [16.6, 8.1, -2.06], 0.02), box(1.44, 2.4, 0.16, matte("#5d6f80", 0.25), [16.6, 8.1, -2.05], 0), box(0.08, 2.4, 0.2, white, [16.6, 8.1, -2.04], 0), box(0.14, 2.7, 1.7, white, [18.62, 8.1, -4.2], 0.02), box(0.16, 2.4, 1.44, matte("#5d6f80", 0.25), [18.63, 8.1, -4.2], 0), box(2.4, 2.9, 1.7, matte("#b9b6bd"), [11.4, 5.5, -1.7], 0.04), box(1.3, 1.5, 0.12, matte("#c8342a"), [13.4, 5.1, -2.05], 0.02));
    const winch = new THREE.Group();
    winch.add(mesh(new THREE.TorusGeometry(0.62, 0.1, 14, 40), matte("#ffd01e", 0.5)), mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.4, 20).rotateX(Math.PI / 2), navy));
    for (let i = 0; i < 3; i++) winch.add(bar([Math.cos(i * 1.047) * 0.6, Math.sin(i * 1.047) * 0.6, 0], [-Math.cos(i * 1.047) * 0.6, -Math.sin(i * 1.047) * 0.6, 0], 0.045, matte("#ffd01e", 0.5)));
    winch.position.set(14.2, 7.7, -1.0);
    S.add(winch, box(0.42, 3.4, 0.42, navy, [14.2, 5.8, -1.4], 0.03), bar([12.6, 4.2, -1.3], [14.1, 7.2, -1.3], 0.13, navy));
    movers.push((t) => { winch.rotation.z = t * 3; });
    const roof = gableRoof(13.4, 11.4, 1.95, 0.2, matte("#ff3a26", 0.6), matte("#e9e4dc"));
    roof.position.set(10.75, 12.95, -4.2);
    S.add(roof, box(13.2, 0.1, 11.2, matte("#8d7f78"), [10.75, 12.86, -4.2], 0));
    const gi = new THREE.Shape();
    gi.moveTo(-5.5, 0);
    gi.lineTo(5.5, 0);
    gi.lineTo(0, 1.8);
    for (const x of [17.3, 4.2]) {
      const g = mesh(new THREE.ShapeGeometry(gi), matte("#9a6b4a", 0.85, { side: THREE.DoubleSide }));
      g.rotation.y = Math.PI / 2;
      g.position.set(x, 12.95, -4.2);
      S.add(g);
    }
    const s = sign(5.9, 1.42, "CABLE CAR", "#e02a1c", "#ffffff", { edge: "#ffffff", gr: 0.56 });
    s.position.set(9.85, 13.1, 1.72);
    S.add(box(6.0, 1.52, 0.1, matte("#c21f14"), [9.85, 13.1, 1.66], 0.02), s);
  }
  // Cables and the cable car.
  const mast: V = [28, 32, 54], cableA: V = [23, 6.5, -9];
  {
    const c = matte("#2b2b38", 0.6);
    for (const d of [-0.28, 0.28]) {
      const k = new THREE.CatmullRomCurve3(Array.from({ length: 24 }, (_, i) => {
        const t = i / 23;
        return new THREE.Vector3(cableA[0] + (mast[0] - cableA[0]) * t + d, cableA[1] + (mast[1] - cableA[1]) * t - 2.4 * 4 * t * (1 - t), cableA[2] + (mast[2] - cableA[2]) * t);
      }));
      o.add(mesh(new THREE.TubeGeometry(k, 120, 0.04, 6), c));
    }
    o.add(bar(mast, [20, 33.5, 61], 0.035, c, 6));
    const rg = picture(16, 512, (g) => {
      g.fillStyle = "#ffd42a";
      g.fillRect(0, 0, 16, 512);
      g.fillStyle = "#ee3a22";
      for (let i = 0; i < 4; i++) g.fillRect(0, i * 128, 16, 34);
    });
    const tm = (l: number) => new THREE.MeshStandardMaterial({ map: (() => {
      const q = rg.clone();
      q.wrapT = THREE.RepeatWrapping;
      q.repeat.set(1, l / 4.2);
      q.needsUpdate = true;
      return q;
    })(), roughness: 0.6 });
    const lin = (a: V, b: V, r: number) => o.add(bar(a, b, r, tm(v3(a).distanceTo(v3(b))), 10));
    const pk = S.localToWorld(new THREE.Vector3(8.0, 11.0, 0.7));
    S.updateMatrixWorld();
    const p2 = S.localToWorld(new THREE.Vector3(8.0, 11.0, 0.7));
    void pk;
    lin([p2.x, p2.y, p2.z], [11.6, 1.5, -1], 0.05);
    const p3 = S.localToWorld(new THREE.Vector3(14.2, 8.0, -0.9));
    lin([p2.x, p2.y, p2.z], [p3.x, p3.y, p3.z], 0.05);
    lin([p3.x, p3.y, p3.z], [mast[0] + 0.7, mast[1] - 1.2, mast[2]], 0.05);
  }
  // Mast.
  {
    const m = new Bars(10), [mx, my, mz] = mast, y0 = 9;
    const e = (k: number, y: number) => {
      const w = 1.25 - 0.8 * ((y - y0) / (my - y0)), a = k * 1.5708 + 0.785;
      return new THREE.Vector3(mx + Math.cos(a) * w, y, mz + Math.sin(a) * w);
    };
    const n = 7;
    for (let i = 0; i < n; i++) {
      const a = y0 + ((my - y0) * i) / n, b = y0 + ((my - y0) * (i + 1)) / n, c = i % 2 ? white : red;
      for (let k = 0; k < 4; k++) {
        m.s(e(k, a), e(k, b), 0.1, c);
        m.s(e(k, a), e(k + 1, b), 0.05, c);
        m.s(e(k + 1, a), e(k, b), 0.05, c);
      }
    }
    o.add(m.finish(), box(2.6, 0.4, 0.8, matte("#2b2b38"), [mx, my + 0.1, mz], 0.05));
  }
  // ---- first aid hut ----
  {
    const h = new THREE.Group(), cr = withPicture(boards("#fbe9c2", 20), 1.6, 1);
    h.position.set(0, GROUND, -1);
    o.add(h);
    h.add(box(5.0, 3.2, 5.75, cr, [19.0, 1.6, 0], 0));
    const d = gableRoof(6.7, 7.6, 2.62, 0.17, withPicture(shingles("#5a3424"), 4, 3), matte("#f7efdf"));
    d.position.set(18.4, 2.98, 0);
    h.add(d);
    const gi = new THREE.Shape();
    gi.moveTo(-3.3, 0);
    gi.lineTo(3.3, 0);
    gi.lineTo(0, 2.3);
    const g1 = mesh(new THREE.ShapeGeometry(gi), matte("#e02c1c"));
    g1.rotation.y = -Math.PI / 2;
    g1.position.set(16.35, 3.2, 0);
    h.add(g1);
    const g2 = mesh(new THREE.ShapeGeometry(gi), matte("#fbe9c2", 0.85, { side: THREE.DoubleSide }));
    g2.rotation.y = Math.PI / 2;
    g2.position.set(21.52, 3.05, 0);
    h.add(g2);
    for (const q of [-2.83, 2.83]) h.add(box(0.2, 3.3, 0.2, red, [15.42, 1.65, q], 0.02));
    h.add(box(0.2, 0.24, 6.1, red, [15.42, 3.22, 0], 0.02));
    const s = sign(3.35, 0.82, "FIRST AID", "#fffdf6", "#0f8a5a", { cross: true, gr: 0.6 });
    s.rotation.y = -Math.PI / 2;
    s.position.set(15.5, 4.02, 0);
    h.add(box(0.08, 0.88, 3.42, matte("#f3efe2"), [15.56, 4.02, 0], 0.02), s);
    const on = (w: number, hh: number, m: THREE.Material, y: number, q: number, t = 16.46) => h.add(box(0.1, hh, w, m, [t, y, q], 0.02));
    on(1.98, 1.42, white, 1.88, 1.34);
    on(1.72, 1.16, matte("#34608f", 0.2), 1.88, 1.34, 16.42);
    on(0.09, 1.16, white, 1.88, 1.34, 16.38);
    on(1.72, 0.08, white, 1.88, 1.34, 16.38);
    on(0.55, 1.45, red, 1.88, 0.06);
    on(0.55, 1.45, red, 1.88, 2.62);
    on(1.2, 2.55, red, 1.28, -0.98);
    on(0.72, 0.95, matte("#34608f", 0.2), 1.85, -0.98, 16.4);
    on(0.62, 2.5, matte("#f59a2c"), 1.25, -2.35, 16.2);
    const ringAt = mesh(new THREE.TorusGeometry(0.27, 0.085, 14, 32), matte("#ffb45a"));
    ringAt.rotation.y = Math.PI / 2;
    ringAt.position.set(16.3, 1.95, -0.2);
    h.add(ringAt);
    h.add(box(7.4, 0.12, 6.8, matte("#c9bcb8"), [18.6, 0.03, 0], 0.02));
  }
  // Pulley with its stand.
  {
    const r = new THREE.Group(), dr = new THREE.Group();
    dr.add(mesh(new THREE.TorusGeometry(1.42, 0.125, 18, 64), matte("#2f2b45", 0.5)), mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.6, 24).rotateX(Math.PI / 2), matte("#ffd42a", 0.5)));
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * 6.2832;
      dr.add(bar([Math.cos(a) * 0.12, Math.sin(a) * 0.12, 0], [Math.cos(a) * 1.38, Math.sin(a) * 1.38, 0], 0.05, matte("#ffd42a", 0.5)));
    }
    r.add(dr, mesh(new THREE.CylinderGeometry(0.78, 0.78, 0.6, 36).rotateX(Math.PI / 2), matte("#8a8798", 0.5), [0, 0, -0.55]), mesh(new THREE.TorusGeometry(0.8, 0.09, 12, 40), matte("#ffd42a", 0.5), [0, 0, -0.85]));
    for (const s of [-1, 1]) for (const q of [0.28, -1.0]) r.add(bar([s * 1.1, -1.6, q], [0, 0, q], 0.1, matte("#2f2b45", 0.5)));
    r.add(box(3.6, 0.14, 2.3, matte("#8f887a"), [0, -1.66, -0.4], 0.02), box(0.5, 0.5, 0.7, matte("#33334a"), [1.3, -1.35, 0.2], 0.04), bar([1.3, -1.2, 0.2], [1.75, 0.0, 0.2], 0.04, matte("#8a8798")));
    const wt = picture(512, 32, (g) => {
      g.fillStyle = "#ffcf2a";
      g.fillRect(0, 0, 512, 32);
      g.fillStyle = "#2b2638";
      for (let i = 0; i < 22; i++) {
        g.beginPath();
        g.moveTo(i * 24, 32);
        g.lineTo(i * 24 + 12, 32);
        g.lineTo(i * 24 + 24, 0);
        g.lineTo(i * 24 + 12, 0);
        g.fill();
      }
    });
    r.add(mesh(new THREE.BoxGeometry(3.64, 0.16, 0.12), new THREE.MeshStandardMaterial({ map: wt }), [0, -1.65, 0.78]));
    r.position.set(11.5, 0.25, -1);
    r.rotation.y = -Math.PI / 2 + 0.12;
    o.add(r);
    movers.push((t) => { dr.rotation.z = -t * 1.6; });
    const crateColor = matte("#e08a2c");
    o.add(box(0.9, 0.7, 1.1, crateColor, [13.5, GROUND + 0.35, -3.5], 0.03));
    for (let i = 0; i < 3; i++) {
      const q = mesh(new THREE.TorusGeometry(0.34, 0.07, 10, 28), matte("#ffcf6a"), [13.5, GROUND + 0.78 + i * 0.13, -3.5]);
      q.rotation.x = Math.PI / 2;
      o.add(q);
    }
  }
  // Bench.
  {
    const b = new THREE.Group(), h = matte("#f5a02c");
    for (const [y, q] of [[0.5, -0.18], [0.5, 0.05], [0.5, 0.28], [0.86, 0.46], [1.1, 0.5]]) b.add(box(2.1, q > 0.4 ? 0.18 : 0.07, q > 0.4 ? 0.06 : 0.2, h, [0, y, q], 0.02));
    for (const x of [-0.8, 0.8]) b.add(box(0.09, 0.5, 0.5, matte("#8e2f22"), [x, 0.25, 0.05], 0), box(0.09, 0.7, 0.08, matte("#8e2f22"), [x, 0.85, 0.52], 0));
    b.position.set(19, GROUND + 0.04, 4);
    b.rotation.y = -0.75;
    o.add(b);
  }
  // ---- tents and flags ----
  {
    const t1 = tent(2.1, 2.5, 2.0, ["#ffd021", "#fffaf0"]);
    t1.position.set(12.5, heightAt(12.5, -26.5), -26.5);
    t1.rotation.y = 0.35;
    o.add(t1);
    const t2 = tent(2.2, 2.3, 1.9, ["#f0301e", "#fffaf0"]);
    t2.position.set(6, 6.9, 50);
    t2.rotation.y = 0.4;
    o.add(t2);
    const t3 = tent(2.4, 2.4, 2.1, ["#0fae98", "#fffaf0"]);
    t3.position.set(0.5, 6.7, 51);
    t3.rotation.y = 0.2;
    o.add(t3);
    const t4 = tent(1.9, 2.2, 1.7, ["#12a58c", "#fffaf0"]);
    t4.position.set(9.5, GROUND, -34);
    o.add(t4);
  }
  const flag = (x: number, q: number, h: number, w: number, hh: number, c: string, a: number, dir = 0, y = heightAt(x, q)) => {
    o.add(bar([x, y, q], [x, y + h, q], 0.045, steel), orb(0.1, matte("#e8a51e", 0.4), [x, y + h + 0.06, q]));
    const f = cloth(w, hh, c, a);
    f.position.set(x, y + h - hh / 2 - 0.08, q);
    f.rotation.y = dir;
    o.add(f);
    movers.push(f.userData.wave);
  };
  flag(5, -17, 6.4, 1.6, 1.45, "#ffc81e", 0.3, -0.84);
  flag(6, -21, 5.6, 0.8, 1.5, "#ffc81e", 1.4);
  flag(9, -29, 6, 0.8, 1.5, "#ffc81e", 2.2);
  flag(12.5, -29.5, 7, 1.0, 1.6, "#ffc81e", 0.8);
  flag(7.5, -31, 5.6, 0.6, 1.1, "#0fae98", 3);
  flag(10, -36, 5.8, 0.6, 1.1, "#f0301e", 4);
  flag(7.5, 44, 6.2, 1.5, 1.0, "#ff8a1e", 1, -0.8);
  flag(5.5, 45.5, 6.4, 1.5, 1.5, "#0fae98", 2, -0.8);
  flag(2, 48.5, 6.6, 1.5, 1.2, "#f0301e", 3, -0.8);
  flag(0, 49, 5, 1.3, 1.4, "#0fae98", 4, -0.8);
  flag(-6.5, 36.5, 6, 0.9, 1.5, "#ffb81e", 5.4, 1.25);
  o.add(bunting([-7.5, 12, 43], [6, 13.5, 60], 1.6, 40, 0.42), bunting([5, 4.6, -17], [12.5, 5.4, -25], 0.7, 20, 0.4), bunting([6, 3.6, -21], [15, 4.6, -30], 0.6, 24, 0.36));
  // ---- flowers and grass ----
  {
    const tuft = (() => {
      const P: number[] = [];
      for (let i = 0; i < 5; i++) {
        const a = i * 1.3, l = 0.7 + (i % 3) * 0.2, x = Math.cos(a) * 0.12, y = Math.sin(a) * 0.12;
        P.push(x - 0.05, 0, y, x + 0.05, 0, y, x * 2.6, l, y * 2.6);
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3));
      const n = new Float32Array(P.length);
      for (let i = 1; i < n.length; i += 3) n[i] = 1;
      g.setAttribute("normal", new THREE.BufferAttribute(n, 3));
      return g;
    })();
    const M4 = new THREE.Matrix4();
    const Q = new THREE.Quaternion();
    const E = new THREE.Euler();
    const strew = (n: number, f: () => [number, number] | null, geo: THREE.BufferGeometry, m: THREE.Material, h: () => number, y0 = 0, tilt = 0.1) => {
      const l: THREE.Matrix4[] = [];
      for (let i = 0; i < n * 4 && l.length < n; i++) {
        const p = f();
        if (!p) continue;
        const s = h();
        l.push(M4.compose(new THREE.Vector3(p[0], heightAt(p[0], p[1]) + y0 * s, p[1]), Q.setFromEuler(E.set((z() - 0.5) * tilt, z() * 6.28, (z() - 0.5) * tilt)), new THREE.Vector3(s, s, s)).clone());
      }
      const q = new THREE.InstancedMesh(geo, m, l.length);
      l.forEach((x, i) => q.setMatrixAt(i, x));
      q.castShadow = false;
      q.receiveShadow = true;
      q.frustumCulled = false;
      o.add(q);
      return l;
    };
    const meadow = (): [number, number] | null => {
      const x = -26 + z() * 46, q = -26 + z() * 66;
      return (Math.abs(x) < 5.4 && q > -16 && q < 9) || (Math.abs(x) < 2.8 && q > 5) || (x > 6.5 && q < 7) ? null : [x, q];
    };
    strew(3600, meadow, tuft, matte("#4c8a26", 0.95, { side: THREE.DoubleSide }), () => 0.09 + z() * 0.1);
    const nests = Array.from({ length: 30 }, () => [-6 - z() * 12, 10 + z() * 25, 0.8 + z() * 2.2] as V);
    const flowerSpot = (): [number, number] | null => {
      const c = nests[(z() * 30) | 0], a = z() * 6.28, r = Math.sqrt(z()) * c[2];
      const x = c[0] + Math.cos(a) * r, q = c[1] + Math.sin(a) * r;
      return x > -4.2 ? null : [x, q];
    };
    const head = new THREE.CircleGeometry(0.5, 11).rotateX(-Math.PI / 2 + 0.35);
    {
      const n = head.attributes.position.count, c = new Float32Array(n * 3).fill(1);
      c.set([1, 0.62, 0.05], 0);
      head.setAttribute("color", new THREE.BufferAttribute(c, 3));
    }
    const stem = new THREE.CylinderGeometry(0.05, 0.05, 1, 4).translate(0, 0.5, 0);
    for (const [c, n] of [["#fffbe0", 260], ["#ffe45a", 190], ["#fff2c0", 170], ["#e9dcff", 60]] as [string, number][]) {
      const m = matte(c, 0.9, { side: THREE.DoubleSide, vertexColors: true });
      const l = strew(n, z() > 2 ? meadow : flowerSpot, head, m, () => 0.085 + z() * 0.06, 0.8, 0.5);
      const s = new THREE.InstancedMesh(stem, matte("#5c9a30"), l.length);
      const pp = new THREE.Vector3();
      const qq = new THREE.Quaternion();
      const ss = new THREE.Vector3();
      l.forEach((x, i) => {
        x.decompose(pp, qq, ss);
        s.setMatrixAt(i, new THREE.Matrix4().makeScale(0.35, ss.y * 0.8, 0.35).setPosition(pp.x, pp.y - ss.y * 0.8, pp.z));
      });
      s.frustumCulled = false;
      o.add(s);
    }
  }
  // ---- crowd ----
  const people = audience(o);
  movers.push(people);
  o.add(scaffold.finish(), rails.finish());
  const gondola = new THREE.Group();
  {
    const w = matte("#fdf6ee", 0.6);
    gondola.add(box(3.4, 1.5, 2.4, matte("#ee2f1e", 0.5), [0, 0.75, 0], 0.18), box(3.2, 0.3, 2.2, matte("#2a2432"), [0, -0.08, 0], 0.12), box(3.5, 0.3, 2.5, matte("#ee2f1e", 0.5), [0, 3.2, 0], 0.12));
    for (const x of [-1.6, -0.55, 0.55, 1.6]) for (const q of [-1.1, 1.1]) gondola.add(box(0.13, 1.8, 0.13, w, [x, 2.3, q], 0.02));
    for (const x of [-1.6, 1.6]) gondola.add(box(0.13, 1.8, 0.13, w, [x, 2.3, 0], 0.02));
    gondola.add(bar([0, 3.3, 0], [0, 5.0, 0], 0.09, matte("#c21f14")), bar([-1.0, 5.0, 0], [1.0, 5.0, 0], 0.1, matte("#2a2432")));
    for (let i = 0; i < 9; i++) {
      const k = miniCard(people.far[(i * 5) % people.far.length]);
      k.scale.setScalar(0.8);
      k.position.set(-1.25 + (i % 5) * 0.62 + (i > 4 ? 0.3 : 0), 0.75, i > 4 ? -0.4 : 0.5);
      gondola.add(k);
    }
  }
  o.add(gondola);
  movers.push((t) => {
    {
      const p = 0.63 + (t - 24) * 0.004;
      gondola.position.set(cableA[0] + (mast[0] - cableA[0]) * p, cableA[1] + (mast[1] - cableA[1]) * p - 9.6 * p * (1 - p) - 5.05, cableA[2] + (mast[2] - cableA[2]) * p);
    }
    ;
    gondola.rotation.set(0, 0.5, Math.sin(t * 1.4) * 0.02);
  });
  /** Leave out the cables that hang closer than 2.5 m to one of these camera places. */
  const clear = (places: V[]) => cables.forEach((c) => (c.o.visible = places.every((p) => Math.hypot(p[0] - c.x, p[2] - c.z) > 2.5)));
  return { o, clear, log: (k: number, f: number, w: number) => { const q = st.find((s) => s.k === k && s.f === f)!; q.h.userData.roll(w); }, logs: st, move: (t: number, s: string) => {
    shot = s;
    const held = ropeFor(plan.hangs(s));
    ropes.forEach((r) => (r.visible = r === held));
    people.wild = plan.cheer(s, t);
    movers.forEach((b) => b(t));
    tearTape(s === "finish" ? t : s === "lookBack" ? 99 : 0);
  }, turnTo: (yaw: number) => people.turnTo(yaw) };
};
/** The crowd: people at the fence, a stand at the back, guests at the platform. */
const audience = (o: THREE.Group) => {
  const z = random(91);
  const JACKETS = ["#7b4fc9", "#f08a2c", "#e2453c", "#3f7fd0", "#4a5470", "#2f9e6b", "#f2c230", "#e9e4ee", "#e07a96", "#3aa6a0", "#8db83a", "#c9b08a"];
  const HAIRS = ["#2b1a24", "#6b3a1e", "#e2662a", "#d9b25a", "#8a4a2a", "#5a5468"];
  const TROUSERS = ["#3b4468", "#4a4058", "#2f4a78", "#8a6a4a", "#33303f", "#d14a78"];
  const A = ["short", "long", "curls", "beanie"] as const;
  const w = <T,>(l: readonly T[]) => l[(z() * l.length) | 0];
  const person = (i: number, small: number) => {
    const kind = i % 5;
    const h = z() * 0.42;
    const foot: MiniPose["legL"] = [[-0.165, 0.94], [-0.17, 0.55], [-0.17, 0.13]];
    const bR: MiniPose["legR"] = [[0.165, 0.94], [0.17, 0.55], [0.17, 0.13]];
    const high = (s: number): MiniPose["armL"] => ({ shoulder: [s * 0.34, 1.55], elbow: [s * 0.68, 1.82 + h * 0.4], hand: [s * (0.56 + z() * 0.28), 2.34 + h], kind: z() > 0.5 ? "open" : "fist" });
    const bottom = (s: number): MiniPose["armL"] => ({ shoulder: [s * 0.34, 1.55], elbow: [s * 0.6, 1.2], hand: [s * 0.55, 0.82], kind: "fist" });
    const chestArm = (s: number): MiniPose["armL"] => ({ shoulder: [s * 0.34, 1.55], elbow: [s * 0.7, 1.22], hand: [s * 0.22, 1.42], kind: "fist" });
    const p: MiniPose = { head: [(z() - 0.5) * 0.06, 2.14], armL: kind === 1 ? bottom(-1) : kind === 2 ? chestArm(-1) : high(-1), armR: kind === 3 ? bottom(1) : kind === 2 ? chestArm(1) : high(1), legL: foot, legR: bR };
    const ha = A[(i * 3 + ((z() * 2) | 0)) % 4];
    return crowdTexture(p, { jacket: JACKETS[(i * 5) % JACKETS.length], trousers: w(TROUSERS), shoe: "#5a4a68", hair: { color: ha === "beanie" ? w(JACKETS) : w(HAIRS), style: ha }, collar: i % 3 === 0 }, i % 9 === 4 ? "scared" : i % 11 === 7 ? "cool" : "happy", -0.05 + (z() - 0.5) * 0.14, small);
  };
  const T = Array.from({ length: 30 }, (_, i) => person(i, 0.62)), far = Array.from({ length: 26 }, (_, i) => person(i + 40, 0.26));
  type P = { g: THREE.Group; y: number; a: number; w: number; h: number };
  const LENGTH: P[] = [];
  const FLAG_COLORS = ["#ff8a1e", "#f0301e", "#2f6fd0", "#ffc81e", "#0fae98"];
  const flags: { m: THREE.Object3D; a: number }[] = [];
  const put = (t: THREE.CanvasTexture, x: number, y: number, q: number, s: number, flight: boolean, twin = true) => {
    const g = new THREE.Group(), k = miniCard(t);
    k.castShadow = twin;
    g.add(k);
    g.position.set(x, y, q);
    g.scale.setScalar(s);
    o.add(g);
    LENGTH.push({ g, y, a: z() * 6.28, w: 8 + z() * 6, h: (0.02 + z() * 0.06) * s });
    if (flight) {
      const f = new THREE.Group();
      const st = mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.8, 6), matte("#c98a4a"), [0, 0.32, 0]);
      const c = w(FLAG_COLORS);
      const tu = cloth(0.42, 0.28, c, z() * 6);
      tu.position.y = 0.58;
      f.add(st, tu);
      const r = z() > 0.5 ? 1 : -1;
      f.position.set(r * 0.4, 1.5, 0.03);
      f.rotation.z = -r * (0.1 + z() * 0.35);
      g.add(f);
      flags.push({ m: tu, a: 0 });
    }
  };
  // at the fence, one person almost every meter, a few children between them
  const kids = [9, 16, 22];
  for (let i = 0; i < 31; i++) {
    const x = 3.6 + (i % 2) * 0.2, q = 11 + i * 0.95 + (i % 3) * 0.1;
    put(T[i % 30], x, heightAt(x, q), q, kids.includes(i) ? 0.78 : 1.1 + z() * 0.08, [1, 2, 4, 5, 11, 17, 20, 22, 23, 27].includes(i));
  }
  // behind the finish
  for (let i = 0; i < 9; i++) {
    const x = -4.5 - i * 0.9, q = 46 + (i % 3) * 0.7;
    put(T[(i * 7 + 3) % 30], x, heightAt(x, q), q, 1, i % 3 === 0);
  }
  for (let i = 0; i < 6; i++) {
    const x = 4.5 + i * 0.95, q = 46 + (i % 2) * 0.8;
    put(T[(i * 11 + 5) % 30], x, heightAt(x, q), q, 1, i % 3 === 0);
  }
  // on the left, right behind the tape
  for (let i = 0; i < 13; i++) {
    const x = -3.5 - (i % 2) * 0.75 - (i % 3) * 0.1, q = 37 + i * 0.6;
    put(T[(i * 5 + 2) % 30], x, heightAt(x, q), q, 1.05 + z() * 0.08, i % 3 === 1);
  }
  // stand behind the climbing wall
  for (let r = 0; r < 15; r++) {
    const q = -27 - r * 1.5, y = GROUND + r * 0.21, x0 = 5.2 + r * 0.05, n = Math.floor((3.3 + r * 1.12) / 0.62);
    o.add(box(n * 0.62 + 0.5, 0.5, 1.5, matte("#558f2b"), [x0 + (n * 0.62) / 2 - 0.3, y - 0.26, q], 0.03));
    for (let i = 0; i < n; i++) {
      const x = x0 + i * 0.62 + (r % 2) * 0.3 + (z() - 0.5) * 0.2;
      if (Math.abs(x - 12.5) < 2.3 && q > -29) continue;
      put(far[(r * 7 + i * 3) % 26], x, y, q + (z() - 0.5) * 0.3, 0.92 + z() * 0.1, z() > 0.8, false);
    }
  }
  // three guests at the platform
  const guest = (jacket: string, trousers: string, color: string, kind: "short" | "long" | "curls" | "beanie", high: number) => crowdTexture({ head: [0, 2.14], armL: { shoulder: [-0.34, 1.55], elbow: [-0.62, 1.2], hand: [-0.42, 0.95], kind: "fist" }, armR: { shoulder: [0.34, 1.55], elbow: [0.72, 1.8 + high * 0.2], hand: [0.5, 2.32 + high * 0.3], kind: "open" }, legL: [[-0.165, 0.94], [-0.17, 0.55], [-0.17, 0.13]], legR: [[0.165, 0.94], [0.17, 0.55], [0.17, 0.13]] }, { jacket, trousers, shoe: "#5a4a68", hair: { color, style: kind } }, "happy", 0.05, 0.62);
  put(guest("#ffd873", "#3f6fb0", "#1f9e8e", "beanie", 1), 5, GROUND, -20, 1.02, false);
  put(guest("#6f8fd8", "#4a4058", "#3a2430", "short", 0), 9, GROUND, -21.5, 1.06, false);
  put(guest("#f08a2c", "#4a5470", "#6b3a1e", "curls", 1), 8, GROUND, -21, 0.74, true);
  const move = (t: number) => {
    const wild = move.wild;
    for (const p of LENGTH) {
      p.g.position.y = p.y + Math.abs(Math.sin(t * p.w * 0.5 + p.a)) * p.h * wild;
      p.g.rotation.z = Math.sin(t * p.w * 0.5 + p.a) * 0.045;
    }
    for (const f of flags) f.m.userData.wave(t);
  };
  move.wild = 1;
  move.turnTo = (yaw: number) => { for (const p of LENGTH) p.g.rotation.y = -yaw; };
  move.far = far;
  return move as Mover & { turnTo: (yaw: number) => void; far: THREE.CanvasTexture[]; wild: number };
};
