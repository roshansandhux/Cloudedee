// Simple solid things. The world has NO ink lines, only soft light and saturated colors. Lines belong to the characters.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { random } from "../characters/pen";
import type { V3 } from "./film";

const vec = (p: V3) => new THREE.Vector3(...p);
const cache = new Map<string, THREE.MeshStandardMaterial>();
/** Plain color. rough = 1 like chalk, 0.4 like plastic. */
export const color = (c: string, rough = 0.85) => {
  let m = cache.get(c + rough);
  if (!m) cache.set(c + rough, (m = new THREE.MeshStandardMaterial({ color: c, roughness: rough })));
  return m;
};
type Paint = string | THREE.Material;
const paint = (c: Paint) => (typeof c === "string" ? color(c) : c);
/** Any geometry with a color or a material. */
export const solid = (g: THREE.BufferGeometry, c: Paint, at: V3 = [0, 0, 0], casts = true) => {
  const o = new THREE.Mesh(g, paint(c));
  o.position.set(...at);
  o.castShadow = casts;
  o.receiveShadow = true;
  return o;
};
/** size = width, height, depth. round = radius of the edges. */
export const box = (size: V3, c: Paint, at: V3 = [0, 0, 0], round = 0.03) => {
  const r = Math.min(round, ...size.map((s) => s / 2.1));
  return solid(r > 0 ? new RoundedBoxGeometry(...size, 3, r) : new THREE.BoxGeometry(...size), c, at);
};
export const ball = (r: number, c: Paint, at: V3 = [0, 0, 0]) => solid(new THREE.SphereGeometry(r, 32, 22), c, at);
/** Round bar between two points. Keep bars thin: 0.02 to 0.05 m. Thicker ones look like toys. */
export const rod = (a: V3, b: V3, r: number, c: Paint) => {
  const o = solid(new THREE.CylinderGeometry(1, 1, 1, 14), c);
  moveRod(o, a, b, r);
  return o;
};
/** Move a rod every frame: strings, handles, levers. */
export const moveRod = (o: THREE.Mesh, a: V3, b: V3, r: number) => {
  const A = vec(a), B = vec(b), way = B.clone().sub(A), l = way.length() || 1e-6;
  o.position.copy(A).lerp(B, 0.5);
  o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), way.divideScalar(l));
  o.scale.set(r, l, r);
};
/** Plain cord through several points, with knots every `knots` meters (0 = none). For a rope that somebody holds, use rope(). */
export const cord = (points: V3[], r = 0.02, c: Paint = "#c9b48c", knots = 0) => {
  const o = new THREE.Group(), curve = new THREE.CatmullRomCurve3(points.map(vec));
  o.add(solid(new THREE.TubeGeometry(curve, 90, r, 12), c));
  const n = knots ? Math.floor(curve.getLength() / knots) : 0;
  for (let i = 1; i < n; i++) o.add(ball(r * 1.9, c, curve.getPointAt(i / n).toArray() as V3));
  return o;
};
/** Several things as one. */
export const group = (...o: THREE.Object3D[]) => {
  const g = new THREE.Group();
  for (const q of o) g.add(q);
  return g;
};
/** Put something somewhere: at(tree(3), [4, 0, -6], 30) */
export const at = <T extends THREE.Object3D>(o: T, p: V3, turn = 0, size = 1): T => {
  o.position.set(...p);
  o.rotation.y = (turn * Math.PI) / 180;
  o.scale.multiplyScalar(size);
  return o;
};
/** Picture painted by code, used as a surface. repeat = how often it repeats. */
export const painted = (w: number, h: number, fn: (g: CanvasRenderingContext2D) => void, repeat?: [number, number]) => {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  fn(c.getContext("2d")!);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 16;
  if (repeat) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(...repeat);
  }
  return t;
};
export const surface = (map: THREE.Texture, rough = 0.9) => new THREE.MeshStandardMaterial({ map, roughness: rough });
/** Wooden boards. n = number of boards. */
export const boards = (c: string, n = 8, upright = true, repeat: [number, number] = [1, 1]) =>
  surface(
    painted(
      512,
      512,
      (g) => {
        const z = random(n * 7 + 1), base = new THREE.Color(c), w = 512 / n;
        for (let i = 0; i < n; i++) {
          const rect = (a: number, b: number, l: number, d: number) => (upright ? g.fillRect(a, b, d, l) : g.fillRect(b, a, l, d));
          g.fillStyle = "#" + base.clone().multiplyScalar(0.93 + z() * 0.12).getHexString();
          rect(i * w, 0, 512, w + 1);
          for (let k = 0; k < 6; k++) {
            g.fillStyle = z() > 0.5 ? "rgba(110,54,16,.12)" : "rgba(255,220,160,.14)";
            rect(i * w + z() * w, z() * 512, 60 + z() * 200, 1.5 + z() * 2);
          }
          g.fillStyle = "rgba(70,30,8,.4)";
          rect(i * w, 0, 512, 2.4);
        }
      },
      repeat,
    ),
  );
/** Flat sign with text, seen from the front. */
export const sign = (text: string, w: number, h: number, back = "#ffffff", ink = "#1d0a66") =>
  solid(
    new THREE.PlaneGeometry(w, h),
    surface(
      painted(1024, Math.round((1024 * h) / w), (g) => {
        const H = (1024 * h) / w;
        g.fillStyle = back;
        g.fillRect(0, 0, 1024, H);
        g.fillStyle = ink;
        g.textAlign = "center";
        g.textBaseline = "middle";
        let size = H * 0.7;
        do g.font = `900 ${(size *= 0.95)}px Arial`;
        while (g.measureText(text).width > 920);
        g.fillText(text, 512, H * 0.53);
      }),
      0.7,
    ),
  );
