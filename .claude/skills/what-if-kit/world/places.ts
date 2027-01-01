// Houses, fences and people who watch.
import * as THREE from "three";
import { HEAD } from "../characters/figure";
import { crowdTextures, miniCard } from "../characters/crowd";
import { random } from "../characters/pen";
import { at, boards, box, color, group, rod, solid } from "./blocks";
import type { V3 } from "./film";
import type { World } from "./world";

/** Small house. The door looks to +z. Width x depth about 5 x 4 m, 4.6 m high. */
export const house = (wall = "#ffd9a0", roof = "#d9503f", door = "#3f7fd0", trim = "#fff6e6") => {
  const o = new THREE.Group(), W = 5, H = 2.7, D = 4, rise = 1.75;
  o.add(box([W, H, D], wall, [0, H / 2, 0], 0), box([W + 0.12, 0.3, D + 0.12], "#b9a58f", [0, 0.15, 0], 0.03));
  // gables
  const g = new THREE.Shape();
  g.moveTo(-D / 2, 0);
  g.lineTo(D / 2, 0);
  g.lineTo(0, rise * 0.94);
  const gable = new THREE.ExtrudeGeometry(g, { depth: W - 0.02, bevelEnabled: false });
  gable.rotateY(Math.PI / 2).translate(-W / 2 + 0.01, H, 0);
  o.add(solid(gable, wall));
  // roof: two slabs with an edge
  const L = Math.hypot(D / 2 + 0.45, rise), tilt = Math.atan2(rise, D / 2);
  for (const s of [-1, 1]) {
    const slab = box([W + 0.8, 0.17, L + 0.12], boards(roof, 9, false), [0, H + rise / 2 - 0.09, s * (D / 4 + 0.16)], 0.03);
    slab.rotation.x = s * tilt;
    o.add(slab);
  }
  o.add(box([W + 0.84, 0.14, 0.26], roof, [0, H + rise + 0.06, 0], 0.05), box([0.55, 1.3, 0.55], "#c9795a", [W * 0.27, H + rise - 0.1, -0.7]), box([0.68, 0.14, 0.68], trim, [W * 0.27, H + rise + 0.56, -0.7]));
  // door and windows
  o.add(box([1.12, 1.98, 0.1], trim, [0, 1.05, D / 2 + 0.02]), box([0.92, 1.84, 0.12], door, [0, 1.0, D / 2 + 0.04]), solid(new THREE.SphereGeometry(0.05, 12, 10), "#ffd54a", [0.33, 1.0, D / 2 + 0.13]), box([1.5, 0.18, 0.7], "#c9b7a0", [0, 0.09, D / 2 + 0.4]));
  const pane = (p: V3, turn = 0) => {
    const q = group(box([1.02, 1.1, 0.1], trim), box([0.84, 0.92, 0.12], color("#8fd0ee", 0.25)), box([0.05, 0.92, 0.14], trim), box([0.84, 0.05, 0.14], trim), box([1.16, 0.1, 0.26], trim, [0, -0.58, 0.06]));
    o.add(at(q, p, turn));
  };
  for (const s of [-1, 1]) {
    pane([s * 1.62, 1.5, D / 2 + 0.02]);
    pane([s * (W / 2 + 0.02), 1.5, 0], s * 90);
  }
  return o;
};
/** Fence from a to b on the ground. */
export const fence = (a: [number, number], b: [number, number], tint = "#fff4e2", high = 0.85) => {
  const o = new THREE.Group(), l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(l / 0.42));
  for (let i = 0; i <= n; i++) {
    const t = i / n, p = box([0.12, high, 0.05], tint, [a[0] + (b[0] - a[0]) * t, high / 2, a[1] + (b[1] - a[1]) * t], 0.03);
    p.rotation.y = -Math.atan2(b[1] - a[1], b[0] - a[0]);
    o.add(p);
  }
  for (const y of [0.3, 0.66]) o.add(rod([a[0], high * y, a[1]], [b[0], high * y, b[1]], 0.028, tint));
  return o;
};
/** Cheering people. rows go up like on a hill. at = left front corner, wide in meters. They hop by themselves. */
export const crowd = (w: World, o: { at: V3; wide: number; rows?: number; step?: number; gap?: number; seed?: number; turn?: number; wild?: number }) => {
  const { rows = 4, step = 0.33, gap = 0.62, seed = 21, turn = 0, wild = 1 } = o, z = random(seed), looks = crowdTextures(20, seed + 56), all = new THREE.Group();
  const people: { m: THREE.Mesh; y: number; a: number; s: number; h: number }[] = [];
  for (let r = 0; r < rows; r++)
    for (let x = (r % 2) * gap * 0.5; x < o.wide; x += gap) {
      const m = miniCard(looks[(people.length * 7 + r) % looks.length], HEAD * 0.86);
      m.scale.setScalar(0.92 + z() * 0.16);
      m.position.set(x + (z() - 0.5) * 0.18, r * step, -r * 0.85 + (z() - 0.5) * 0.2);
      all.add(m);
      people.push({ m, y: r * step, a: z() * 6.283, s: 8 + z() * 7, h: 0.03 + z() * 0.09 });
    }
  w.each((T) => {
    for (const p of people) {
      p.m.position.y = p.y + Math.abs(Math.sin(T * p.s * 0.5 + p.a)) * p.h * wild;
      p.m.rotation.z = Math.sin(T * p.s * 0.5 + p.a) * 0.07 * wild;
    }
  });
  return w.add(at(all, o.at, turn));
};
