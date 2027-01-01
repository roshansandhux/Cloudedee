// Sky, ground, trees, rocks, mountains, clouds. Smooth shapes, saturated colors, no lines.
import * as THREE from "three";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { random } from "../characters/pen";
import { ball, color, group, painted, solid } from "./blocks";
import type { V3 } from "./film";

/** Sky as a big ball. Put it into the far world: w.addFar(sky()) */
export const sky = (low = "#9eccf5", high = "#1a5cdb") => {
  const m = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: { a: { value: new THREE.Color(low) }, b: { value: new THREE.Color(high) } },
    vertexShader: "varying vec3 v; void main(){ v = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
    fragmentShader: "uniform vec3 a, b; varying vec3 v; void main(){ gl_FragColor = vec4(mix(a, b, smoothstep(.0, .5, normalize(v).y)), 1.); }",
  });
  const o = new THREE.Mesh(new THREE.SphereGeometry(900, 40, 24), m);
  o.renderOrder = -10;
  return o;
};

// ---- soft noise, always the same ----
const hash = (x: number, y: number, s: number) => {
  let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(s, 1274126177);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
};
/** Smooth hills and dents, -1 to 1 */
export const noise = (x: number, y: number, s = 1) => {
  const X = Math.floor(x), Y = Math.floor(y), a = x - X, b = y - Y, u = a * a * (3 - 2 * a), w = b * b * (3 - 2 * b);
  const q = (i: number, j: number) => hash(X + i, Y + j, s);
  return ((q(0, 0) * (1 - u) + q(1, 0) * u) * (1 - w) + (q(0, 1) * (1 - u) + q(1, 1) * u) * w) * 2 - 1;
};
export const rough = (x: number, y: number, s = 1, steps = 4) => {
  let v = 0;
  for (let i = 0, a = 0.5, f = 1; i < steps; i++, a /= 2, f *= 2) v += a * noise(x * f, y * f, s + i * 17);
  return v;
};

let grassPicture: THREE.CanvasTexture | undefined;
const grass = () =>
  (grassPicture ??= painted(
    1024,
    1024,
    (g) => {
      const z = random(12), N = 1024;
      // everything near an edge is drawn again on the other side, so the picture repeats without a seam
      const all = (x: number, y: number, fn: (x: number, y: number) => void) => {
        for (const a of [-N, 0, N]) for (const b of [-N, 0, N]) if (x + a > -140 && x + a < N + 140 && y + b > -140 && y + b < N + 140) fn(x + a, y + b);
      };
      g.fillStyle = "#f0f0f0";
      g.fillRect(0, 0, N, N);
      for (let i = 0; i < 230; i++) {
        const x = z() * N, y = z() * N, r = 40 + z() * 120, c = z() > 0.5 ? "rgba(255,255,255,.5)" : "rgba(150,165,140,.2)";
        all(x, y, (a, b) => {
          const k = g.createRadialGradient(a, b, 0, a, b, r);
          k.addColorStop(0, c);
          k.addColorStop(1, "rgba(200,200,200,0)");
          g.fillStyle = k;
          g.fillRect(a - r, b - r, 2 * r, 2 * r);
        });
      }
      g.lineWidth = 1.7;
      for (let i = 0; i < 9000; i++) {
        const x = z() * N, y = z() * N, l = 4 + z() * 9, w = (z() - 0.5) * 9, c = z() > 0.55 ? "rgba(90,120,70,.26)" : "rgba(255,255,220,.3)";
        all(x, y, (a, b) => {
          g.strokeStyle = c;
          g.beginPath();
          g.moveTo(a, b);
          g.lineTo(a + w, b - l);
          g.stroke();
        });
      }
    },
    [1, 1],
  ));
export type Hill = (x: number, z: number) => number;
/** Ground with grass, or sand, or snow: change the color. hill gives the height, so put things on hill(x, z). */
export const ground = (size: number, tint = "#7cb937", hill: Hill = () => 0, center: [number, number] = [0, 0], step = 1) => {
  const n = Math.round(size / step), g = new THREE.PlaneGeometry(size, size, n, n).rotateX(-Math.PI / 2), p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) + center[0], z = p.getZ(i) + center[1];
    p.setXYZ(i, x, hill(x, z), z);
    uv.setXY(i, x / 6, z / 6);
  }
  g.computeVertexNormals();
  return solid(g, new THREE.MeshStandardMaterial({ map: grass(), color: tint, roughness: 0.96 }), [0, 0, 0], false);
};
/** Flat ribbon on the ground: path, road, river bed. */
export const path = (points: [number, number][], width: number, tint = "#e2c48f", hill: Hill = () => 0) => {
  const c = new THREE.CatmullRomCurve3(points.map(([x, z]) => new THREE.Vector3(x, 0, z))), n = 120, P: number[] = [], U: number[] = [], I: number[] = [];
  for (let i = 0; i <= n; i++) {
    const p = c.getPointAt(i / n), t = c.getTangentAt(i / n);
    for (const s of [-1, 1]) {
      const w = (width / 2) * (1 + 0.12 * noise(i * 0.35, s * 9, 5)), x = p.x - t.z * s * w, z = p.z + t.x * s * w;
      P.push(x, hill(x, z) + 0.015, z);
      U.push(x / 6, z / 6);
    }
    if (i < n) I.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2));
  g.setIndex(I);
  g.computeVertexNormals();
  return solid(g, new THREE.MeshStandardMaterial({ map: grass(), color: tint, roughness: 0.96, side: THREE.DoubleSide }), [0, 0, 0], false);
};

/** Round tree made of balls. h = height in meters. */
export const tree = (h = 4, seed = 1, leaf = "#3fa34a", wood = "#8a5a36") => {
  const z = random(seed * 7919 + 3), o = new THREE.Group(), base = new THREE.Color(leaf), r = h * 0.24;
  const trunk = solid(new THREE.CylinderGeometry(h * 0.032, h * 0.05, h * 0.5, 12), wood, [0, h * 0.25, 0]);
  o.add(trunk);
  const puff = (x: number, y: number, d: number, s: number) =>
    o.add(ball(r * s, "#" + base.clone().multiplyScalar(0.9 + z() * 0.22).getHexString(), [x * r, h * 0.62 + y * r, d * r]));
  puff(0, 0.35, 0, 1.15);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * 6.283 + z();
    puff(Math.cos(a) * 0.85, -0.25 + z() * 0.35, Math.sin(a) * 0.85, 0.62 + z() * 0.24);
  }
  for (let i = 0; i < 3; i++) puff((z() - 0.5) * 1.1, 0.95 + z() * 0.35, (z() - 0.5) * 1.1, 0.55 + z() * 0.2);
  return o;
};
export const bush = (size = 0.6, seed = 1, leaf = "#4fae4d") => {
  const z = random(seed * 5209 + 7), o = new THREE.Group(), base = new THREE.Color(leaf);
  for (let i = 0; i < 5; i++) {
    const r = size * (0.55 + z() * 0.3);
    o.add(ball(r, "#" + base.clone().multiplyScalar(0.92 + z() * 0.18).getHexString(), [(i - 2) * size * 0.5, r * 0.6, (z() - 0.5) * size * 0.6]));
  }
  return o;
};
/** Many fir trees at once: [x, y, z, height] */
export const firs = (list: [number, number, number, number][], leaf = "#2f9a4b", casts = true) => {
  const cones = Array.from({ length: 6 }, (_, i) => {
    const t = i / 5, g = new THREE.ConeGeometry(0.22 * (1 - t * 0.78), 0.28 - t * 0.05, 18, 1).toNonIndexed(), p = g.attributes.position;
    for (let j = 0; j < p.count; j++) {
      const a = Math.atan2(p.getZ(j), p.getX(j)), low = p.getY(j) < 0;
      const k = low ? 1 + 0.16 * Math.cos(a * 9) : 1;
      p.setXYZ(j, p.getX(j) * k, p.getY(j) - (low ? 0.012 * Math.cos(a * 9) : 0), p.getZ(j) * k);
    }
    g.translate(0, 0.26 + t * 0.62, 0);
    g.computeVertexNormals();
    return g;
  });
  const o = new THREE.Group(), M = new THREE.Matrix4(), S = new THREE.Vector3(), dark = new THREE.Color(leaf).multiplyScalar(0.72), light = new THREE.Color(leaf);
  const many = (g: THREE.BufferGeometry, c: THREE.Material) => {
    const m = new THREE.InstancedMesh(g, c, list.length);
    list.forEach(([x, y, z, h], i) => m.setMatrixAt(i, M.makeRotationY(x * 7.3 + z * 3.1).scale(S.set(h, h, h)).setPosition(x, y, z)));
    m.castShadow = casts;
    m.receiveShadow = true;
    m.frustumCulled = false;
    o.add(m);
  };
  many(new THREE.CylinderGeometry(0.024, 0.034, 0.2, 8).translate(0, 0.1, 0), color("#7a4a2a"));
  cones.forEach((g, i) => many(g, color("#" + dark.clone().lerp(light, i / 5).getHexString())));
  return o;
};
/** Round rock. flat below 1 = lower. */
export const rock = (r = 0.5, seed = 1, tint = "#cdbfae", flat = 0.65) => {
  const g = mergeVertices(new THREE.IcosahedronGeometry(r, r > 2 ? 18 : 9).deleteAttribute("normal").deleteAttribute("uv")), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const n = new THREE.Vector3().fromBufferAttribute(p, i).normalize(), k = 1 + 0.42 * rough(n.x * 1.4 + seed, n.y * 1.6 + n.z * 1.3, seed, 3);
    p.setXYZ(i, n.x * r * k * 1.15, n.y * r * k * flat, n.z * r * k);
  }
  g.computeVertexNormals();
  return solid(g, tint);
};
/** Mountains all around, for the far world. */
export const mountains = (distance = 220, height = 60, low = "#7fb06a", stone = "#8f96b3", snow = "#ffffff") => {
  const nu = 360, nv = 24, P: number[] = [], C: number[] = [], I: number[] = [];
  const [a, b, c] = [low, stone, snow].map((x) => new THREE.Color(x));
  for (let j = 0; j <= nv; j++)
    for (let i = 0; i <= nu; i++) {
      const w = ((i % nu) / nu) * Math.PI * 2, t = j / nv, X = Math.cos(w), Z = Math.sin(w);
      const peak = 0.55 + 0.45 * rough(X * 4 + 9, Z * 4, 3, 2) * 2 + 0.22 * (1 - 2 * Math.abs(noise(X * 13, Z * 13, 7)));
      const r = distance * (1 + 0.5 * t), y = height * Math.max(0.12, peak) * Math.pow(t, 0.9) + 5 * noise(X * 30 + t * 4, Z * 30, 11) * t * (1 - t) * 4;
      P.push(X * r, y - 3, Z * r);
      const h = y / height + 0.12 * noise(X * 40, Z * 40 + t * 9, 13), col = a.clone().lerp(b, THREE.MathUtils.smoothstep(h, 0.14, 0.34)).lerp(c, THREE.MathUtils.smoothstep(h, 0.58, 0.68));
      C.push(...col.toArray());
      if (i < nu && j < nv) {
        const q = j * (nu + 1) + i;
        I.push(q, q + nu + 1, q + 1, q + 1, q + nu + 1, q + nu + 2);
      }
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(C, 3));
  g.setIndex(I);
  g.computeVertexNormals();
  return solid(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: THREE.DoubleSide }), [0, 0, 0], false);
};
/** Cloud made of balls. */
export const cloud = (size = 3, seed = 1, tint = "#ffffff") => {
  const z = random(seed * 3571 + 11), o = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: tint, roughness: 1, emissive: tint, emissiveIntensity: 0.55 });
  for (let i = 0; i < 7; i++) {
    const t = i / 6, r = size * (0.16 + 0.2 * Math.sin(Math.PI * (0.12 + t * 0.76)) * (0.8 + z() * 0.4));
    const p = ball(r, m, [(t - 0.5) * size * 1.5, r * 0.55, (z() - 0.5) * size * 0.3]);
    p.scale.y = 0.8;
    o.add(p);
  }
  return o;
};
/** Scatter: calls make(x, z, i) for n places that keep a distance to each other. keep() can forbid places. */
export const scatter = (n: number, area: [number, number, number, number], seed: number, make: (x: number, z: number, i: number) => THREE.Object3D, apart = 1, keep: (x: number, z: number) => boolean = () => true) => {
  const z = random(seed * 104729 + 17), o = group(), used: [number, number][] = [], [x0, z0, x1, z1] = area;
  for (let k = 0; k < n * 30 && used.length < n; k++) {
    const x = x0 + z() * (x1 - x0), y = z0 + z() * (z1 - z0);
    if (!keep(x, y) || used.some(([a, b]) => Math.hypot(a - x, b - y) < apart)) continue;
    const q = make(x, y, used.length);
    if (q.position.lengthSq() === 0) q.position.set(x, 0, y);
    used.push([x, y]);
    o.add(q);
  }
  return o;
};
export const flower = (tint = "#ffd84a", h = 0.28): THREE.Object3D =>
  group(solid(new THREE.CylinderGeometry(0.008, 0.008, h, 6), "#4b9a3c", [0, h / 2, 0]), ball(0.045, tint, [0, h, 0]), ball(0.022, "#fff6c9", [0, h + 0.03, 0.025]));
export type { V3 };
