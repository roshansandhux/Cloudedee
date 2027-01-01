// The land around the course: ground, cliff, valley, forest, mountains, sky.
import * as THREE from "three";
import { random } from "../../characters/pen";
import { painted as picture } from "../blocks";
import { boards, box, cells, fbm, forest, gableRoof, grassPicture, matte, mesh, noise, rock, rockMaterial, shingles, smoothstep, withPicture, type V } from "./parts";
export const GROUND = -1.5;
const clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));
/** Soft slope along the course: flat, then 20 degrees up below the treadmill, then flat again. */
export const slopeAt = (z: number) => {
  const s = 0.36, a = 8.9, b = 31.4, w = 1.1, f = (x: number) => (x < -w ? 0 : x > w ? x : ((x + w) * (x + w)) / (4 * w));
  return GROUND + s * (f(z - a) - f(z - b));
};
export const heightAt = (x: number, z: number) => {
  let y = slopeAt(z) + 0.45 * smoothstep(31, 37, z) * 0.9;
  const toward = Math.max(0, -26 - z), re = smoothstep(1, 16, x);
  y += toward * (0.05 + 0.2 * smoothstep(11, 26, x)) + 0.0016 * toward * toward * smoothstep(16, 42, x);
  void re; // hills at the back right
  y -= smoothstep(60, 80, -z) * (1 - smoothstep(10, 24, x)) * 9; // it falls away at the back left
  const li = Math.max(0, -x - 9);
  y -= 0.02 * li * smoothstep(12, 30, z) + 0.0016 * li * li * smoothstep(12, 30, z);
  const nearLog = Math.abs(x) < 5.6 && z > -16 && z < 38 ? 1 : 0;
  const square = smoothstep(5.4, 6.4, x) * smoothstep(8.5, 7, z) * smoothstep(-28.5, -27, z) * smoothstep(30, 28, x);
  if (!nearLog) y += (1 - square) * 0.16 * fbm(x * 0.11, z * 0.11, 3, 3) * smoothstep(5.6, 9, Math.max(Math.abs(x), z < 0 ? -z - 8 : 0));
  if (z > 30.5 && Math.abs(x) < 2.6) y = Math.min(y, 6.3 + 0.5 * smoothstep(2, 2.6, x));
  return y;
};
// Foot of the cliff: x, z, height of the wall
const CLIFF: [number, number, number][] = [[78, -74, 8], [60, -64, 24], [50, -54, 31], [47, -44, 33], [45, -33, 33], [43, -21, 33], [39, -10, 32], [34, 0, 32], [28, 5, 31], [25, 8, 30], [24, 11, 24], [23, 13, 11], [22, 16, 5], [21, 20, 4], [20, 24, 3], [19.5, 28, 2], [19.5, 32, 1.5], [20.5, 38, 1.5], [25, 47, 1.5], [36, 60, 2], [52, 74, 2]];
const cliffPath = (() => {
  const c = new THREE.CatmullRomCurve3(CLIFF.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, "centripetal");
  const n = 640;
  const P = c.getSpacedPoints(n);
  const h = P.map((p) => {
    let b = 0, bd = 1e9;
    CLIFF.forEach(([x, z], i) => {
      if (i > CLIFF.length - 2) return;
      const [x2, z2] = CLIFF[i + 1];
      const l = (x2 - x) ** 2 + (z2 - z) ** 2;
      const t = clamp(((p.x - x) * (x2 - x) + (p.z - z) * (z2 - z)) / l, 0, 1);
      const d = (x + (x2 - x) * t - p.x) ** 2 + (z + (z2 - z) * t - p.z) ** 2;
      if (d < bd) { bd = d; b = CLIFF[i][2] + (CLIFF[i + 1][2] - CLIFF[i][2]) * smoothstep(0, 1, t); }
    });
    return b;
  });
  const LENGTH = c.getLength();
  return { P, h, n, LENGTH };
})();
const grid = (nu: number, nv: number, f: (i: number, j: number) => { p: V; uv?: [number, number]; c?: number[] }) => {
  const P: number[] = [], U: number[] = [], C: number[] = [], I: number[] = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
    const q = f(i, j);
    P.push(...q.p);
    U.push(...(q.uv ?? [i / nu, j / nv]));
    if (q.c) C.push(...q.c);
    if (i < nu && j < nv) { const a = j * (nu + 1) + i; I.push(a, a + 1, a + nu + 1, a + 1, a + nu + 2, a + nu + 1); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2));
  if (C.length) g.setAttribute("color", new THREE.Float32BufferAttribute(C, 3));
  g.setIndex(I);
  g.computeVertexNormals();
  return g;
};
const cliffPoint = (i: number, v: number) => {
  const { P, h, n } = cliffPath;
  const p = P[i];
  const a = P[Math.max(0, i - 2)];
  const b = P[Math.min(n, i + 2)];
  const tx = b.x - a.x;
  const tz = b.z - a.z;
  const l = Math.hypot(tx, tz);
  const nx = tz / l;
  const nz = -tx / l; // points away from the square
  const H = h[i];
  const y = v * H;
  const s = (i / n) * cliffPath.LENGTH;
  const size = smoothstep(6, 16, H);
  const [f1, f2, zn] = cells(s * 0.16 + 0.4 * noise(s * 0.3, y * 0.3, 8), y * 0.2, 61);
  const rim = smoothstep(0, 0.22, f2 - f1);
  const back = smoothstep(2, -8, p.z);
  const dent = Math.abs(noise(s * 0.24 + 0.5 * noise(s * 0.1, y * 0.1, 3), y * 0.085, 21));
  const b2 = Math.abs(noise(s * 0.7, y * 0.36 + 7, 23));
  const b3 = Math.abs(noise(s * 1.5, y * 0.8 + 3, 27));
  let d = y * (0.09 + 0.16 * (1 - size)) + 0.8 * fbm(s * 0.09, y * 0.08, 25, 3) * (0.5 + size) - (1 - back) * (0.3 * rim + 0.45 * zn) * (0.35 + 0.7 * size) - back * (3.6 * Math.sqrt(dent) + 1.5 * Math.sqrt(b2) + 0.55 * Math.sqrt(b3)) - 0.16 * fbm(s * 0.6, y * 0.9, 9, 3);
  d += smoothstep(0.86, 1, v) * (0.5 + 0.05 * H);
  if (v > 0.999) d += 0.6;
  return { x: p.x + nx * d, y: heightAt(p.x, p.z) - 0.35 + y + (0.35 + 0.06 * H) * fbm(s * 0.14, 3.3, 5, 3) * v, z: p.z + nz * d, nx, nz, s, rim, deep: back * (smoothstep(0, 0.2, dent) * 0.42 + smoothstep(0, 0.22, b2) * 0.38 + smoothstep(0, 0.2, b3) * 0.2) + (1 - back) };
};
const greenTint = (x: number, z: number, y: number, snow: number) => {
  const a = 0.5 + 0.5 * fbm(x * 0.05, z * 0.05, 33, 3);
  const c = new THREE.Color("#ffffff").lerp(new THREE.Color("#d4ec9c"), a * 0.5).lerp(new THREE.Color("#8fc48a"), smoothstep(0.45, 0.9, 0.5 + 0.5 * fbm(x * 0.03 + 9, z * 0.03, 35, 3)) * 0.4);
  void y;
  return snow > 0 ? c.lerp(new THREE.Color(1.9, 1.6, 2.6), snow).toArray() : c.toArray();
};
export const land = () => {
  const o = new THREE.Group(), far = new THREE.Group();
  const z = random(4242);
  const grass = new THREE.MeshStandardMaterial({ map: grassPicture(), roughness: 0.96, vertexColors: true });
  grass.color.setRGB(0.76, 0.9, 0.66); /** same green as in the front world */
  const valleyGrass = grass.clone();
  valleyGrass.color.setRGB(0.7, 0.82, 0.58);
  valleyGrass.onBeforeCompile = (q) => {
    q.fragmentShader = q.fragmentShader.replace("#include <color_fragment>", "#include <color_fragment>\n{ float sn = clamp((vColor.b - 1.0) / 1.2, 0., 1.); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.93, .96, 1.), smoothstep(.15, .85, sn)); }");
  }; // snow lies over the grass
  // Ground around the course: fine mesh near, coarse mesh far.
  const ground = (x0: number, x1: number, z0: number, z1: number, d: number) => grid(Math.round((x1 - x0) / d), Math.round((z1 - z0) / d), (i, j) => {
    const x = x0 + i * d, zz = z1 - j * d;
    const inBasin = Math.abs(x) < 4.1 && zz < 1.6 && zz > -13.4 ? 0.4 : 0;
    const underLane = Math.abs(x) < 1.7 && zz > 9 && zz < 32 ? 0.35 : 0;
    return { p: [x, heightAt(x, zz) - inBasin - underLane, zz], uv: [x / 7, zz / 7], c: greenTint(x, zz, 0, 0) };
  });
  o.add(mesh(ground(-44, 44, -84, 76, 0.8), grass, [0, 0, 0], false));
  // Wide land on the left and behind, with forest at the edge.
  {
    const h2 = (x: number, zz: number) => Math.min(heightAt(Math.max(x, -44), Math.min(76, Math.max(zz, -84))), 7) + 0.055 * Math.max(0, -44 - x) + 1.6 * fbm(x * 0.03, zz * 0.03, 61, 3);
    o.add(mesh(grid(56, 120, (i, j) => {
      const x = -157 + i * 2, zz = 100 - j * 2.2;
      return { p: [x, h2(x, zz) - (x > -47 ? 0.6 : 0), zz], uv: [x / 9, zz / 9], c: greenTint(x, zz, 0, 0) };
    }), grass, [0, 0, 0], false), mesh(grid(110, 24, (i, j) => {
      const x = -110 + i * 2, zz = -83 - j * 3;
      return { p: [x, h2(x, -84) - 0.4 + 0.12 * j * 3 * (x < 10 ? 1 : 0.4), zz], uv: [x / 9, zz / 9], c: greenTint(x, zz, 0, 0) };
    }), grass, [0, 0, 0], false));
    const T: [number, number, number, number][] = [];
    for (let k = 0; k < 900; k++) {
      const left = z() > 0.45, x = left ? -78 - z() * 70 : -100 + z() * 120, zz = left ? 90 - z() * 200 : -96 - z() * 50;
      if (fbm(x * 0.03, zz * 0.03, 65, 2) < -0.12) continue;
      T.push([x, h2(x, zz) + (left ? -0.2 : 0.12 * (-83 - zz) - 0.6), zz, 6 + z() * 4]);
    }
    o.add(forest(T, false));
  }
  // The cliff.
  const lightRock = rockMaterial("wall", "#fbe3c6", "#e3bf9c", "#7d5a48", 7, 3.2);
  const light = rockMaterial("wall", "#efd6bd", "#d3af92", "#76564a", 7, 3.2);
  const yellowRock = rockMaterial("smooth", "#ffeccb", "#e2c49a", "#86603f", 11, 4);
  const violetRock = rockMaterial("wall", "#a06a66", "#7a4d4c", "#38222a", 17, 4);
  {
    const nv = 110;
    const piece = (a: number, b: number, m: THREE.Material) => {
      const g = grid(b - a, nv, (i, j) => {
        const q = cliffPoint(a + i, j / nv);
        return { p: [q.x, q.y, q.z], uv: [q.s / 9, (j / nv) * cliffPath.h[a + i] / 9], c: new THREE.Color("#6f4a34").lerp(new THREE.Color("#ffffff"), q.deep).toArray() };
      });
      m.vertexColors = true;
      const w = mesh(g, m);
      o.add(w);
    };
    const seam = cliffPath.P.findIndex((p) => p.z > -4);
    const n2 = cliffPath.P.findIndex((p) => p.z > 14.6);
    piece(0, seam, yellowRock);
    piece(seam, n2, light);
    piece(n2, cliffPath.n, rockMaterial("pebble", "#f4dcc3", "#d9b999", "#80604f", 31, 2.4));
  }
  // Valley behind the low wall: meadow, patches of snow, then hills with forest. Computed in a circle around the treadmill.
  {
    const MX = -6;
    const MZ = 14;
    const edge = (w: number) => {
      const X = Math.sin(w), Z = -Math.cos(w);
      let r = 24;
      for (let k = 0; k < 40; k++) {
        r = 18 + k * 1.2;
        const x = MX + X * r, zz = MZ + Z * r;
        let bd = 1e9, bi = 0;
        for (let i = 0; i <= cliffPath.n; i += 6) {
          const d = (cliffPath.P[i].x - x) ** 2 + (cliffPath.P[i].z - zz) ** 2;
          if (d < bd) { bd = d; bi = i; }
        }
        const p = cliffPath.P[bi], q = cliffPoint(bi, 1);
        if ((x - p.x) * q.nx + (zz - p.z) * q.nz > 0) return { r, y: Math.min(q.y, heightAt(p.x, p.z) + 5) };
      }
      return { r, y: 7 };
    };
    const W0 = (90 * Math.PI) / 180;
    const W1 = (164 * Math.PI) / 180;
    const nw = 150;
    const RA = Array.from({ length: nw + 1 }, (_, i) => edge(W0 + ((W1 - W0) * i) / nw));
    for (let k = 0; k < 160; k++) for (let i = 1; i < nw; i++) {
      RA[i].r = (RA[i - 1].r + RA[i].r * 2 + RA[i + 1].r) / 4;
      RA[i].y = (RA[i - 1].y + RA[i].y * 2 + RA[i + 1].y) / 4;
    }
    const valley = (u: number, d: number): V => {
      const f = u * nw;
      const i = Math.min(nw - 1, Math.floor(f));
      const t = f - i;
      const r = RA[i].r + (RA[i + 1].r - RA[i].r) * t;
      const y0 = RA[i].y + (RA[i + 1].y - RA[i].y) * t;
      const w = W0 + (W1 - W0) * u;
      const R = r + d - 0.8;
      const x = MX + Math.sin(w) * R;
      const zz = MZ - Math.cos(w) * R;
      const steep = 1 - 0.42 * smoothstep(0.3, 0.62, u);
      return [x, y0 + 0.12 + 0.1 * Math.min(d, 18) + steep * 0.27 * Math.max(0, d - 18) + 0.06 * Math.max(0, d - 80) + 2.6 * smoothstep(14, 40, d) * fbm(x * 0.03, zz * 0.03, 14, 2) + 7 * smoothstep(70, 120, d) * fbm(x * 0.018, zz * 0.018, 19, 2) + 0.16 * fbm(x * 0.3, zz * 0.3, 15, 2) * smoothstep(0, 4, d), zz];
    };
    const DS = [0, 1, 2.5, 4.5, 7, 10, 13, 17, 21, 26, 31, 37, 44, 52, 61, 71, 82, 95, 110, 130, 155, 190];
    const FL = Array.from({ length: DS.length * 3 - 2 }, (_, k) => {
      const a = Math.floor(k / 3), t = (k % 3) / 3;
      return a >= DS.length - 1 ? DS[DS.length - 1] : DS[a] + (DS[a + 1] - DS[a]) * t;
    });
    o.add(mesh(grid(260, FL.length - 1, (i, j) => {
      const u = i / 260;
      const d = FL[j];
      const p = valley(u, d);
      const g = fbm(u * 14 + 4, d * 0.1, 71, 3);
      const twin = smoothstep(0.1, 0.2, 0.5 * g + 0.46 - Math.abs(d - 9 - 4 * Math.sin(u * 9)) * 0.2) + smoothstep(0.1, 0.2, 0.6 * g + 0.4 - Math.abs(d - 47 + 30 * u - 4 * Math.sin(u * 13 + 1)) * 0.17) + smoothstep(0.2, 0.3, fbm(p[0] * 0.02, p[2] * 0.02, 77, 3)) * smoothstep(95, 125, d);
      return { p, uv: [p[0] / 9, p[2] / 9], c: greenTint(p[0], p[2], 0, Math.min(1, twin)) };
    }), valleyGrass, [0, 0, 0], false));
    const T: [number, number, number, number][] = [];
    for (let k = 0; k < 6000; k++) {
      const u = z();
      const d = 14 + 130 * Math.pow(z(), 0.85);
      const p = valley(u, d);
      const f = fbm(p[0] * 0.035, p[2] * 0.035, 91, 2);
      const v = 53 - 30 * smoothstep(0.26, 0.6, u) + 13 * fbm(u * 11, 2, 93, 2);
      const dense = smoothstep(v, v + 9, d) * smoothstep(97, 86, d) * smoothstep(-0.42, -0.2, f) * 0.62 + smoothstep(100, 112, d) * smoothstep(0.02, 0.16, f) * 0.6 + 0.022;
      if (z() > dense || Math.hypot(p[0] - 21, p[2] - 63) < 23 || Math.hypot(p[0] - 62, p[2] + 2) < 37) continue;
      T.push([p[0], p[1] - 0.2, p[2], 5 + z() * 2.8]);
    }
    o.add(forest(T));
  }
  // Hills at the back right: fir trees and huts.
  {
    const T: [number, number, number, number][] = [];
    for (let k = 0; k < 110; k++) {
      const x = 24 + z() * 26, zz = -52 - z() * 26;
      if (x < 30 && zz > -60) continue;
      T.push([x, heightAt(x, zz) - 0.1, zz, 4 + z() * 3.6]);
    }
    for (const [x, zz, h] of [[18, -33, 7.5], [21, -36, 6.5], [16, -38, 6], [24, -42, 7], [14, -43, 5.5], [14, -32, 4.5], [17, -30, 5.5], [15, -35, 6.5], [-14, -47, 4.5], [27, -47, 6.5], [25, -44, 5.5], [31, -47, 7], [-24, -52, 4], [-27, -50, 3.5], [-20, -58, 3.5], [10, -46, 5]] as number[][]) T.push([x, heightAt(x, zz) - 0.1, zz, h]);
    o.add(forest(T));
  }
  const wallH = withPicture(boards("#b5662f", 14, false), 1.6, 0.8);
  const roofH = withPicture(shingles("#a8604a"), 4, 2.4);
  const base = matte("#9b95a6");
  const chalet = (x: number, zz: number, s: number, turn: number) => {
    const h = new THREE.Group();
    h.add(box(7.4, 2.7, 5, wallH, [0, 2.2, 0], 0), box(7.5, 1.1, 5.1, base, [0, 0.35, 0], 0.05));
    const d = gableRoof(8.8, 6.6, 2.1, 0.16, roofH, matte("#6b3b26"));
    d.position.y = 3.4;
    h.add(d);
    const gi = new THREE.Shape();
    gi.moveTo(-2.5, 0);
    gi.lineTo(2.5, 0);
    gi.lineTo(0, 1.6);
    for (const q of [-1, 1]) {
      const g = mesh(new THREE.ShapeGeometry(gi), matte("#a35a29", 0.85, { side: THREE.DoubleSide }));
      g.rotation.y = Math.PI / 2;
      g.position.set(q * 3.69, 3.5, 0);
      h.add(g);
    }
    for (const q of [-2.5, -0.85, 0.85, 2.5]) for (const f of [-1, 1]) h.add(box(0.95, 1.05, 0.08, matte("#fff5e2"), [q, 2.35, f * 2.52], 0), box(0.76, 0.86, 0.1, matte("#58b7c9", 0.3), [q, 2.35, f * 2.53], 0));
    h.add(box(0.8, 1.7, 0.8, base, [1.6, 5.2, -0.9], 0.03), box(0.95, 0.16, 0.95, matte("#6a6472"), [1.6, 6.1, -0.9], 0.02));
    for (let i = 0; i < 9; i++) h.add(box(0.06, 0.6, 0.06, matte("#8a4a22"), [-3.4 + i * 0.85, 1.35, 3.1], 0));
    h.add(box(7.2, 0.1, 0.1, matte("#8a4a22"), [0, 1.66, 3.1], 0), box(7.4, 0.12, 0.8, matte("#8a4a22"), [0, 1.0, 2.85], 0));
    h.position.set(x, heightAt(x, zz), zz);
    h.scale.setScalar(s);
    h.rotation.y = turn;
    return h;
  };
  o.add(chalet(-20, -56, 0.7, 0.4), chalet(22, -45, 1.1, -0.4), chalet(15, -56, 0.8, -0.2));
  for (const [x, zz, r] of [[-13, -34, 0.55], [-18, -44, 0.8], [-9, -24, 0.4], [13, -29, 0.45], [20, -31, 0.6], [24, -37, 0.7]]) o.add(rock(r, lightRock, x + 40, [x, heightAt(x, zz) + r * 0.1, zz], 0.55));
  // Violet rock pillar behind the hut.
  {
    const nu = 90;
    const nv = 90;
    const g = grid(nu, nv, (i, j) => {
      const a = (i / nu) * 6.2832;
      const v = j / nv;
      const y = v * 30;
      const ridges = Math.sin(a * 4 + 1.2) * 0.35 + Math.sin(a * 7 + 2 + y * 0.12) * 0.22;
      const kn = smoothstep(0.16, 0.52, v);
      const r = (3.5 + 0.7 * smoothstep(0.12, 0, v) + 0.3 * Math.sin(v * 9 + 1)) * (1 + 0.2 * ridges) + 1.1 * fbm(Math.cos(a) * 1.4 + 5, y * 0.24 + Math.sin(a) * 1.4, 41, 4);
      const mx = 29.2 - 2.7 * kn + 5 * smoothstep(0.6, 1, v);
      const mz = 1.9 - 1.8 * kn;
      return { p: [mx + Math.cos(-a) * r, GROUND - 0.3 + y, mz + Math.sin(-a) * r * 1.15], uv: [i / nu * 3, v * 3.2] };
    });
    violetRock.side = THREE.DoubleSide;
    o.add(mesh(g, violetRock));
  }
  // Big boulders next to the upper station.
  for (const [x, y, zz, r] of [[40, 18, -28, 5], [42, 25, -27, 6], [37, 9, -31, 4], [41, 13, -20, 4.5], [44, 32, -30, 6], [38, 27, -14, 5]]) o.add(rock(r, yellowRock, x, [x, y, zz], 0.9));
  // Boulders on the meadow behind the crowd.
  for (const [x, zz, r] of [[18, 6, 0.95], [16.5, 9, 0.6], [15.5, 12, 0.85], [14.5, 27, 1.35], [22, -14, 0.5], [16.5, 30, 0.7], [15.5, 21, 0.45], [18, 36, 0.9]]) o.add(rock(r, lightRock, x + zz, [x, heightAt(x, zz) + r * 0.18, zz], 0.62));
  // Rocky hill behind the finish.
  const domeAt = (x: number, zz: number) => {
    const dx = x - 21;
    const dz = zz - 63;
    const w = Math.atan2(dz, dx);
    const r = Math.hypot(dx, dz) * (1 + 0.09 * Math.sin(w * 3 + 1) + 0.05 * Math.sin(w * 7));
    return 20.5 * Math.pow(Math.max(0, 1 - Math.pow(r / 21.5, 2.0)), 0.8);
  };
  {
    const bumpyRock = rockMaterial("pebble", "#fff0dc", "#ecd0b2", "#8a6452", 23, 2.4);
    const nu = 200;
    const nv = 90;
    const g = grid(nu, nv, (i, j) => {
      const a = (i / nu) * 6.2832;
      const r = 22 * Math.pow(1 - j / nv, 0.8);
      const x = 21 + Math.cos(-a) * r;
      const zz = 63 + Math.sin(-a) * r;
      const h = domeAt(x, zz);
      const [f1] = cells(x * 0.55 + h * 0.2, zz * 0.55 - h * 0.25, 51);
      const b = smoothstep(0, 6, h) * (0.75 * (1 - f1) + 0.5 * fbm(x * 0.3, zz * 0.3 + h * 0.2, 53, 3));
      return { p: [x + Math.cos(-a) * b * 0.8, 6.6 + h + b * 0.5 - 0.4, zz + Math.sin(-a) * b * 0.8], uv: [(i / nu) * 5, (j / nv) * 2] };
    });
    o.add(mesh(g, bumpyRock));
    const cap = grid(60, 14, (i, j) => {
      const a = (i / 60) * 6.2832;
      const r = 7.2 * (1 - j / 14) * (1 + 0.14 * Math.sin(a * 5) + 0.1 * Math.sin(a * 9 + 1));
      const x = 21 + Math.cos(-a) * r;
      const zz = 63 + Math.sin(-a) * r;
      return { p: [x, 6.75 + domeAt(x, zz) + 0.4 * smoothstep(0, 0.3, j / 14), zz], uv: [x / 7, zz / 7], c: [1.05, 1.0, 0.85] };
    });
    o.add(mesh(cap, grass));
  }
  {
    const up = (x: number, zz: number) => Math.max(heightAt(x, zz) - 0.2, 6.4 + domeAt(x, zz) * 0.96);
    o.add(forest(([[8, 49, 6.5], [6, 53, 5], [3, 60, 6], [1, 64, 4.5], [10.5, 46, 5.5], [32, 46, 6.5], [30, 43, 7], [35, 49, 6], [13.5, 60, 4], [12, 62, 3], [15, 71, 5.5], [17.5, 73, 4.5], [13, 69, 4.5], [26, 56, 5], [29, 57, 4.5], [30, 60, 5], [11, 74, 5], [34, 53, 5.5], [-3, 62, 9], [-6, 58, 11], [-8.5, 61, 9.5], [-1, 70, 8]]) .map(([x, zz, h]) => [x, up(x, zz), zz, h])));
  }
  // House on top of it.
  {
    const h = new THREE.Group();
    h.add(box(6, 1.6, 4.6, matte("#d8c7a8"), [0, 0.6, 0], 0.03), box(5.8, 3, 4.4, withPicture(boards("#d98f45", 16), 1, 1), [0, 2.9, 0], 0), box(7, 0.34, 5.8, matte("#ee2f1e"), [0, 4.6, 0], 0.05));
    h.position.set(18.5, 26, 60);
    h.rotation.y = 0.45;
    h.scale.setScalar(0.8);
    o.add(h);
  }
  // Mountains all around: a ring, edges from noise, colors from the steepness.
  {
    const E: [number, number][] = [[-60, 14], [-32, 13], [-20, 12], [-13, 18], [-7, 15], [0, 18], [10, 21], [24, 22], [40, 23], [60, 26], [90, 27], [110, 26], [130, 24], [140, 26], [145, 24], [150, 18], [160, 12], [168, 9], [173, 15], [177, 21], [182, 17], [187, 19], [192, 14], [197, 20], [200, 17], [203, 20], [208, 19], [222, 18], [250, 15], [300, 14]];
    const elev = (w: number) => {
      for (let i = 1; i < E.length; i++) if (w <= E[i][0]) return E[i - 1][1] + (E[i][1] - E[i - 1][1]) * smoothstep(E[i - 1][0], E[i][0], w);
      return 14;
    };
    /** calm large shapes in the north and west */
    const calm = (w: number) => smoothstep(158, 150, w) * (1 - smoothstep(80, 96, w)) + smoothstep(215, 226, w);
    const nu = 1100;
    const nv = 90;
    const R0 = 150;
    const R1 = 300;
    const H = (w: number, t: number) => {
      const a = (w * Math.PI) / 180, X = Math.sin(a), Z = -Math.cos(a), r = R0 + (R1 - R0) * t, x = X * r, zz = Z * r;
      let g = 0;
      const east = smoothstep(80, 96, w) * smoothstep(164, 152, w);
      const ru = calm(w);
      for (const [f, am, sd] of [[0.16 - 0.07 * ru, 0.5 + 0.08 * ru, 101], [0.31 - 0.11 * east - 0.13 * ru, 0.32 - 0.12 * ru, 102], [0.7 - 0.37 * east - 0.3 * ru, 0.1 * (1 - 0.5 * east - 0.55 * ru), 103]]) g += am * (1 - 2 * Math.abs(noise(w * f + 1.1 * noise(w * f * 0.5, t * 2.6, sd + 9) + (1.1 + 1.5 * ru) * t + 3, t * 2.4, sd)));
      const jag = 0.06 * (1 - 2 * Math.abs(noise(w * 0.21, 0.5, 141))) + 0.045 * (1 - 2 * Math.abs(noise(w * 0.55, 1.5, 143)));
      const top = Math.tan((elev(w) * Math.PI) / 180) * r * (1 + jag * smoothstep(0.45, 1, t));
      return { x, z: zz + 8, y: Math.max(-8, top * (Math.pow(t, 0.85) + (0.5 * g - 0.12) * 4 * t * (1 - t) * 0.8 * (0.35 + 0.65 * smoothstep(0.15, 0.6, t)))), g };
    };
    const lightGray = new THREE.Color("#e4ddd6");
    const deepGray = new THREE.Color("#7f8197");
    const gr = new THREE.Color("#79b24e");
    const gd = new THREE.Color("#3f7a45");
    const sn = new THREE.Color("#ffffff");
    const g = grid(nu, nv, (i, j) => {
      const w = -60 + (i / nu) * 360;
      const t = j / nv;
      const q = H(w, t);
      const f = 0.5 + 0.5 * fbm(w * 0.26 + 1.2 * noise(w * 0.2, q.y * 0.03, 8) + q.y * 0.012, q.y * 0.026, 131, 4);
      const streak = 0.5 + 0.5 * fbm(w * 1.5, q.y * 0.012, 133, 4);
      const brush = 0.5 + 0.5 * fbm(w * 0.13 + q.y * 0.02, q.y * 0.11 - w * 0.05, 137, 3);
      const ru = calm(w), flight = 0.5 + 0.5 * fbm(w * 0.085 + q.y * 0.02, q.y * 0.035 - w * 0.03, 171, 3);
      const c = deepGray.clone().lerp(lightGray, clamp((0.02 + f * 0.8 + streak * 0.18) * (1 - ru) + (0.12 + 0.76 * smoothstep(0.3, 0.72, flight)) * ru, 0, 1));
      const high = q.y / (Math.tan((elev(w) * Math.PI) / 180) * 260);
      const lawn = smoothstep(0.52, 0.4, high + (brush - 0.5) * 1.25) * (w > 158 && w < 215 ? 0 : 0.92);
      c.lerp(gr.clone().lerp(gd, Math.max(smoothstep(0.4, 0.6, brush + 0.3 * streak * (1 - ru) + 0.15 * ru - 0.15), smoothstep(0.34, 0.16, high + (brush - 0.5) * 0.4))), lawn * 0.95);
      c.lerp(sn, smoothstep(0.62, 0.8, f + 0.15 * high) * 0.5 * (1 - lawn) * (1 - ru));
      const east = smoothstep(80, 96, w) * smoothstep(164, 152, w);
      if (east > 0) {
        const smoothRock = 0.5 + 0.5 * fbm(q.x * 0.012, q.z * 0.012 + q.y * 0.03, 151, 3);
        c.lerp(new THREE.Color("#989497").lerp(new THREE.Color("#d6d0cb"), smoothRock).lerp(new THREE.Color("#69a83c"), smoothstep(0.52, 0.3, high + (smoothRock - 0.5) * 0.9) * 0.9), east * 0.9);
      }
      const north = smoothstep(70, 20, Math.abs(((w + 20 + 540) % 360) - 180));
      c.lerp(new THREE.Color("#5f6580"), north * 0.42 * (1 - lawn));
      c.multiplyScalar(1 + 1.1 * smoothstep(0.3, 0.02, t));
      return { p: [q.x, j === 0 ? -40 : q.y + 1, q.z], c: c.toArray() };
    });
    const b = mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: THREE.DoubleSide }), [0, 0, 0], false);
    b.receiveShadow = false;
    far.add(b);
  }
  // Gray brown mountain side behind the cliff.
  {
    const gray = rockMaterial("smooth", "#c9bbaf", "#b0a298", "#8a7d78", 29, 1.4);
    const g = grid(150, 90, (i, j) => {
      const a0 = Math.asin(8 / 31);
      const a = a0 + (i / 150) * 2.5;
      const v = j / 90;
      const y = v * 62;
      const k = fbm(a * 5 + y * 0.03, y * 0.06, 44, 4);
      const r = 31 - 0.3 * y + 2.6 * k + 1.2 * Math.abs(noise(a * 9 + y * 0.12, y * 0.05, 47));
      return { p: [62 - Math.cos(a) * r, 1 + y, -2 + Math.sin(a) * r], uv: [(i / 150) * 6 + v * 0.8, v * 5] };
    });
    gray.side = THREE.DoubleSide;
    o.add(mesh(g, gray));
  }
  // Far ground below the mountains.
  {
    const g = grid(120, 20, (i, j) => {
      const w = (i / 120) * 6.2832, r = 40 + (j / 20) * 150, x = Math.sin(w) * r, zz = -Math.cos(w) * r;
      return { p: [x, -9 + 0.02 * r + 2 * fbm(x * 0.02, zz * 0.02, 3, 2), zz], uv: [x / 14, zz / 14], c: [0.8, 0.95, 0.75] };
    });
    far.add(mesh(g, new THREE.MeshStandardMaterial({ map: grassPicture(), vertexColors: true, roughness: 1, side: THREE.DoubleSide }), [0, 0, 0], false));
  }
  return { near: o, /** softened, for w.addFar */ far, domeAt };
};
/** Sky and clouds. */
export const sky = () => {
  const o = new THREE.Group();
  const h = new THREE.Mesh(new THREE.SphereGeometry(700, 48, 32), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, vertexShader: "varying vec3 v; void main(){ v = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }", fragmentShader: "varying vec3 v; void main(){ float h = normalize(v).y; vec3 k = mix(vec3(.23,.52,1.), vec3(.092,.33,.98), smoothstep(.22,.42,h)); k = mix(k, vec3(.012,.155,.86), smoothstep(.38,.66,h)); gl_FragColor = vec4(k,1.); }" }));
  o.add(h);
  const w = (s: number) => picture(1024, 512, (g) => {
    const z = random(s);
    g.clearRect(0, 0, 1024, 512);
    g.filter = "blur(7px)";
    g.fillStyle = "#ffffff";
    g.beginPath();
    const n = 6;
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1), x = 180 + t * 640, r = 46 + 74 * Math.sin(Math.PI * (0.12 + t * 0.8)) * (0.75 + z() * 0.5);
      g.moveTo(x + r * 1.5, 330 - r * 0.45);
      g.ellipse(x, 330 - r * 0.45, r * 1.5, r * 0.8, 0, 0, 7);
    }
    g.fill();
    g.clearRect(0, 352, 1024, 200);
    g.beginPath();
    g.ellipse(520, 338, 420, 26, 0, 0, 7);
    g.fill();
    g.beginPath();
    g.ellipse(930, 250, 80, 22, 0, 0, 7);
    g.fill();
  });
  const clouds: [number, number, number, number, number][] = [[-168, 26, 130, 3, -0.1], [-155, 23, 120, 5, -0.3], [-180, 40, 100, 9, -0.1], [2, 20, 60, 4, 0], [-12, 21, 44, 6, 0]];
  for (const [yaw, el, gr, s, roll] of clouds) {
    const a = (yaw * Math.PI) / 180;
    const e = (el * Math.PI) / 180;
    const R = 600;
    const p = new THREE.Mesh(new THREE.PlaneGeometry(gr, gr / 2), new THREE.MeshBasicMaterial({ map: w(s), transparent: true, depthWrite: false, fog: false, toneMapped: false }));
    p.position.set(Math.sin(a) * Math.cos(e) * R, Math.sin(e) * R, -Math.cos(a) * Math.cos(e) * R);
    p.lookAt(0, 0, 0);
    p.rotateZ(-roll);
    p.userData.cloud = a;
    o.add(p);
  }
  return o;
};
