// Parts of the obstacle course: materials, bars, logs, trees, rocks, roofs, signs, flags. No lines in the world.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries, mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { random } from "../../characters/pen";
import { painted as picture } from "../blocks";
export type V = [number, number, number];
export const v3 = (p: V) => new THREE.Vector3(...p);
const cache = new Map<string, THREE.MeshStandardMaterial>();
export const matte = (c: string, r = 0.85, extra: THREE.MeshStandardMaterialParameters = {}) => {
  const k = c + r + Object.keys(extra).join() + (extra.map?.uuid ?? "");
  let m = cache.get(k);
  if (!m) {
    m = new THREE.MeshStandardMaterial({ color: c, roughness: r, ...extra });
    cache.set(k, m);
  }
  return m;
};
export const mesh = (g: THREE.BufferGeometry, m: THREE.Material | THREE.Material[], p: V = [0, 0, 0], casts = true) => {
  const o = new THREE.Mesh(g, m);
  o.position.set(...p);
  o.castShadow = casts;
  o.receiveShadow = true;
  return o;
};
export const box = (w: number, h: number, d: number, m: THREE.Material, p: V, r = 0.02) => mesh(r > 0 ? new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.1, h / 2.1, d / 2.1)) : new THREE.BoxGeometry(w, h, d), m, p);
export const orb = (r: number, m: THREE.Material, p: V) => mesh(new THREE.SphereGeometry(r, 28, 20), m, p);
export const bar = (a: V, b: V, r: number, m: THREE.Material, seg = 14) => {
  const A = v3(a), B = v3(b), o = mesh(new THREE.CylinderGeometry(r, r, A.distanceTo(B), seg), m);
  o.position.copy(A).lerp(B, 0.5);
  o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.sub(A).normalize());
  return o;
};
/** Collects hundreds of bars per color and draws them at once. */
export class Bars {
  l = new Map<THREE.Material, THREE.Matrix4[]>(); constructor(public seg = 12) {}
  s(a: V | THREE.Vector3, b: V | THREE.Vector3, r: number, m: THREE.Material) {
  const A = Array.isArray(a) ? v3(a) : a.clone();
  const B = Array.isArray(b) ? v3(b) : b.clone();
  const L = A.distanceTo(B);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize());
  (this.l.get(m) ?? this.l.set(m, []).get(m)!).push(new THREE.Matrix4().compose(A.lerp(B, 0.5), q, new THREE.Vector3(r, L, r)));
}
  /** Truss made of three tubes and a zigzag. */
  truss(a: V, b: V, w: number, m: THREE.Material, field = 1.0, r = 0.034) {
  const A = v3(a);
  const B = v3(b);
  const L = A.distanceTo(B);
  const d = B.clone().sub(A).normalize();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d);
  const e = [0, 1, 2].map((i) => new THREE.Vector3(Math.cos(i * 2.0944 + 0.5236) * w * 0.577, 0, Math.sin(i * 2.0944 + 0.5236) * w * 0.577));
  const p = (i: number, y: number) => e[i].clone().setY(y).applyQuaternion(q).add(A);
  for (let i = 0; i < 3; i++) this.s(p(i, 0), p(i, L), r, m);
  const n = Math.max(1, Math.round(L / field));
  for (let k = 0; k < n; k++) for (let i = 0; i < 3; i++) {
    const j = (i + 1) % 3, y0 = (k * L) / n, y1 = ((k + 0.5) * L) / n, y2 = ((k + 1) * L) / n;
    this.s(p(i, y0), p(j, y1), r * 0.55, m);
    this.s(p(j, y1), p(i, y2), r * 0.55, m);
  }
}
  finish() {
  const g = new THREE.Group(), geo = new THREE.CylinderGeometry(1, 1, 1, this.seg);
  for (const [m, L] of this.l) {
    const o = new THREE.InstancedMesh(geo, m, L.length);
    L.forEach((x, i) => o.setMatrixAt(i, x));
    o.castShadow = o.receiveShadow = true;
    o.frustumCulled = false;
    g.add(o);
  }
  return g;
}
}
// ---- noise ----
const h2 = (x: number, y: number, s: number) => {
  let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(s, 1274126177);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
};
/** Smooth noise from -1 to 1. p = after how many steps it repeats (0 = never). */
export const noise = (x: number, y: number, s = 1, p = 0) => {
  const X = Math.floor(x);
  const Y = Math.floor(y);
  const a = x - X;
  const b = y - Y;
  const u = a * a * (3 - 2 * a);
  const w = b * b * (3 - 2 * b);
  const q = (i: number, j: number) => (p ? h2((((X + i) % p) + p) % p, (((Y + j) % p) + p) % p, s) : h2(X + i, Y + j, s));
  return (q(0, 0) * (1 - u) + q(1, 0) * u) * (1 - w) * 2 + (q(0, 1) * (1 - u) + q(1, 1) * u) * w * 2 - 1;
};
export const fbm = (x: number, y: number, s = 1, o = 4, p = 0) => {
  let v = 0, a = 0.5, f = 1;
  for (let i = 0; i < o; i++) {
    v += a * noise(x * f, y * f, s + i * 17, p * f);
    a *= 0.5;
    f *= 2;
  }
  return v;
};
/** Cells: distance to the nearest and second nearest center, and a number for the cell. p = repeat. */
export const cells = (x: number, y: number, s: number, p = 0): [number, number, number] => {
  const X = Math.floor(x), Y = Math.floor(y);
  let a = 9, b = 9, n = 0;
  for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) {
    const cx = p ? (((X + i) % p) + p) % p : X + i;
    const cy = p ? (((Y + j) % p) + p) % p : Y + j;
    const d = Math.hypot(X + i + 0.12 + 0.76 * h2(cx, cy, s) - x, Y + j + 0.12 + 0.76 * h2(cx, cy, s + 7) - y);
    if (d < a) {
      b = a;
      a = d;
      n = h2(cx, cy, s + 3);
    } else if (d < b) b = d;
  }
  return [a, b, n];
};
export const smoothstep = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const color = (c: string) => { const n = parseInt(c.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
/** Picture from a formula per pixel. */
export const pixelPicture = (n: number, f: (u: number, v: number) => number[], data = false) => {
  const c = document.createElement("canvas");
  c.width = c.height = n;
  const g = c.getContext("2d")!, d = g.createImageData(n, n);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const q = f(i / n, j / n), k = (j * n + i) * 4;
    d.data[k] = q[0];
    d.data[k + 1] = q[1];
    d.data[k + 2] = q[2];
    d.data[k + 3] = q[3] ?? 255;
  }
  g.putImageData(d, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = data ? THREE.NoColorSpace : THREE.SRGBColorSpace;
  t.anisotropy = 16;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
};
/** Painted rock: wall = blocks with fine cracks, smooth = soft, pebble = bumpy, streaks = diagonal strokes. */
export const rockMaterial = (kind: "wall" | "smooth" | "pebble" | "streaks", light: string, mid: string, dark: string, s: number, bump = 3) => {
  const N = 1024;
  const t = picture(N, N, (g) => {
    const z = random(s * 97 + 3);
    const wrap = (x: number, y: number, r: number, fn: (x: number, y: number) => void) => {
      for (const a of [-N, 0, N]) for (const b of [-N, 0, N]) if (x + a > -r && x + a < N + r && y + b > -r && y + b < N + r) fn(x + a, y + b);
    };
    const H = color(light);
    const D = color(dark);
    const rgba = (c: number[], a: number) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
    g.fillStyle = mid;
    g.fillRect(0, 0, N, N);
    g.lineCap = "round";
    for (let i = 0; i < 260; i++) {
      const x = z() * N;
      const y = z() * N;
      const r = 40 + z() * 150;
      const h = z() > 0.46;
      const st = kind === "wall" ? [2.2, 0.7] : kind === "smooth" ? [0.7, 1.5] : [1, 1];
      wrap(x, y, r * 2.3, (a, b) => {
        const k = g.createRadialGradient(0, 0, 0, 0, 0, r);
        k.addColorStop(0, rgba(h ? H : D, h ? 0.3 : 0.13));
        k.addColorStop(1, rgba(h ? H : D, 0));
        g.save();
        g.translate(a, b);
        g.scale(st[0], st[1]);
        g.fillStyle = k;
        g.fillRect(-r, -r, 2 * r, 2 * r);
        g.restore();
      });
    }
    const crack = (x: number, y: number, l: number, w: number, thick: number, alpha: number) => {
      const P: [number, number][] = [[0, 0]];
      let q = w;
      for (let k = 0; k < 7; k++) {
        q = w + (z() - 0.5) * 1.1;
        const p = P[k];
        P.push([p[0] + (Math.cos(q) * l) / 7, p[1] + (Math.sin(q) * l) / 7]);
      }
      wrap(x, y, l + 20, (a, b) => {
        for (let k = 0; k < 7; k++) {
          g.strokeStyle = rgba(D, alpha);
          g.lineWidth = thick * (0.35 + Math.sin((Math.PI * (k + 0.5)) / 7));
          g.beginPath();
          g.moveTo(a + P[k][0], b + P[k][1]);
          g.lineTo(a + P[k + 1][0], b + P[k + 1][1]);
          g.stroke();
          g.strokeStyle = rgba(H, alpha * 0.55);
          g.lineWidth = thick * 0.9;
          g.beginPath();
          g.moveTo(a + P[k][0], b + P[k][1] + thick * 1.3);
          g.lineTo(a + P[k + 1][0], b + P[k + 1][1] + thick * 1.3);
          g.stroke();
        }
      });
    };
    if (kind === "wall") {
      const rows = 11;
      for (let r = 0; r < rows; r++) {
        const y0 = (r * N) / rows, h = N / rows;
        let x = -z() * 120;
        while (x < N - 40) {
          const w = 90 + z() * 190, tone = z();
          g.save();
          g.filter = "blur(9px)";
          g.fillStyle = tone > 0.5 ? rgba(H, 0.16 + 0.14 * z()) : rgba(D, 0.03 + 0.05 * z());
          for (const a of [0, N]) {
            g.beginPath();
            g.roundRect(x + a - (x + w > N ? N : 0) + 6, y0 + 6, w - 12, h - 12, 18);
            g.fill();
            g.beginPath();
            g.roundRect(x + a + 6, y0 + 6, w - 12, h - 12, 18);
            g.fill();
          }
          g.filter = "blur(4px)";
          g.strokeStyle = rgba(D, 0.2);
          g.lineWidth = 7;
          g.beginPath();
          g.moveTo(x, y0 + 8);
          g.lineTo(x + (z() - 0.5) * 14, y0 + h - 8);
          g.stroke();
          g.restore();
          if (z() > 0.35) crack(x + z() * 30, y0 + (z() - 0.5) * 16, w * (0.35 + z() * 0.6), (z() - 0.5) * 0.24, 2.6 + z() * 2.6, 0.62);
          if (z() > 0.72) crack(x, y0 + 10, h * 0.7, 1.4 + z() * 0.4, 2.6, 0.5);
          x += w;
        }
      }
      for (let i = 0; i < 70; i++) crack(z() * N, z() * N, 24 + z() * 60, (z() - 0.5) * 0.9, 1.8 + z() * 2, 0.5);
    }
    if (kind === "smooth") for (let i = 0; i < 110; i++) crack(z() * N, z() * N, 40 + z() * 150, 0.7 + z() * 1.5, 2 + z() * 3.4, 0.4);
    if (kind === "pebble") {
      for (let i = 0; i < 900; i++) {
        const x = z() * N, y = z() * N, r = 13 + z() * 25;
        wrap(x, y, r * 2, (a, b) => {
          const k = g.createRadialGradient(a - r * 0.3, b - r * 0.45, r * 0.1, a, b, r);
          k.addColorStop(0, rgba(H, 0.62));
          k.addColorStop(0.7, rgba(H, 0.1));
          k.addColorStop(0.9, rgba(D, 0.2));
          k.addColorStop(1, rgba(D, 0));
          g.fillStyle = k;
          g.fillRect(a - r, b - r, 2 * r, 2 * r);
        });
      }
      for (let i = 0; i < 420; i++) {
        g.fillStyle = rgba(D, 0.28 + z() * 0.35);
        const x = z() * N, y = z() * N, r = 1.6 + z() * 3.6;
        wrap(x, y, 10, (a, b) => {
          g.beginPath();
          g.ellipse(a, b, r * 1.5, r, 0, 0, 7);
          g.fill();
        });
      }
    }
    if (kind === "streaks") for (let i = 0; i < 2600; i++) {
      const x = z() * N, y = z() * N, l = 60 + z() * 220, h = z() > 0.5;
      wrap(x, y, l + 10, (a, b) => {
        g.strokeStyle = rgba(h ? H : D, 0.12 + z() * 0.16);
        g.lineWidth = 1.5 + z() * 6;
        g.beginPath();
        g.moveTo(a, b);
        g.lineTo(a + l * 0.32, b + l);
        g.stroke();
      });
    }
  }, [1, 1]);
  return new THREE.MeshStandardMaterial({ map: t, bumpMap: t, bumpScale: bump, roughness: 0.95 });
};
export const grassPicture = (() => {
  let t: THREE.CanvasTexture | null = null;
  return () => t ?? (t = picture(1024, 1024, (g) => {
    const z = random(12);
    const N = 1024;
    const wrap = (x: number, y: number, fn: (x: number, y: number) => void) => {
      for (const a of [-N, 0, N]) for (const b of [-N, 0, N]) if (x + a > -140 && x + a < N + 140 && y + b > -140 && y + b < N + 140) fn(x + a, y + b);
    };
    g.fillStyle = "#7cb937";
    g.fillRect(0, 0, N, N);
    for (let i = 0; i < 230; i++) {
      const x = z() * N, y = z() * N, r = 40 + z() * 120, h = z() > 0.5;
      wrap(x, y, (a, b) => {
        const k = g.createRadialGradient(a, b, 0, a, b, r);
        k.addColorStop(0, h ? "rgba(166,214,74,.17)" : "rgba(74,150,40,.2)");
        k.addColorStop(1, "rgba(0,0,0,0)");
        g.fillStyle = k;
        g.fillRect(a - r, b - r, 2 * r, 2 * r);
      });
    }
    for (let i = 0; i < 9000; i++) {
      const x = z() * N, y = z() * N, l = 4 + z() * 9, w = (z() - 0.5) * 9, h = z();
      wrap(x, y, (a, b) => {
        g.strokeStyle = h > 0.55 ? "rgba(70,140,36,.26)" : "rgba(190,228,92,.2)";
        g.lineWidth = 1.7;
        g.beginPath();
        g.moveTo(a, b);
        g.lineTo(a + w, b - l);
        g.stroke();
      });
    }
  }, [1, 1]));
})();
// ---- the rolling log ----
const BARK = (s: number) => picture(1024, 1024, (g) => {
  const z = random(s), N = 1024;
  g.fillStyle = "#c87d3a";
  g.fillRect(0, 0, N, N);
  for (let i = 0; i < 190; i++) {
    const x = z() * N, y = z() * N, r = 40 + z() * 130, k = g.createRadialGradient(0, 0, 0, 0, 0, r);
    k.addColorStop(0, z() > 0.5 ? "rgba(206,136,66,.26)" : "rgba(92,48,18,.26)");
    k.addColorStop(1, "rgba(0,0,0,0)");
    g.save();
    g.translate(x, y);
    g.scale(1.9, 0.5);
    g.fillStyle = k;
    g.fillRect(-r, -r, 2 * r, 2 * r);
    g.restore();
  }
  g.lineCap = "round";
  for (let i = 0; i < 210; i++) {
    const x = z() * N, y = z() * N, l = 24 + z() * 110, b = 1.8 + z() * 3.6, d = z() > 0.4;
    g.strokeStyle = d ? `rgba(92,46,16,${0.22 + z() * 0.36})` : `rgba(224,156,84,${0.18 + z() * 0.24})`;
    g.lineWidth = b;
    g.beginPath();
    g.moveTo(x, y);
    g.quadraticCurveTo(x + l / 2, y + (z() - 0.5) * 12, x + l, y + (z() - 0.5) * 8);
    g.stroke();
  }
  for (let i = 0; i < 6; i++) {
    const x = 90 + z() * 840, y = z() * N;
    g.fillStyle = "#4f2911";
    g.beginPath();
    g.ellipse(x, y, 15, 19, 0, 0, 7);
    g.fill();
    g.strokeStyle = "#c98a4a";
    g.lineWidth = 5;
    g.beginPath();
    g.ellipse(x, y, 13, 17, 0, 0, 7);
    g.stroke();
    g.fillStyle = "#5e3316";
    g.beginPath();
    g.ellipse(x, y, 7, 10, 0, 0, 7);
    g.fill();
  }
  // the red stripe runs along the log, with one bright edge
  const y0 = 700;
  g.fillStyle = "#fbf3ea";
  g.fillRect(0, y0 - 16, N, 16);
  g.fillStyle = "#f0301e";
  g.fillRect(0, y0, N, 172);
  for (let i = 0; i < 120; i++) {
    g.strokeStyle = z() > 0.5 ? "rgba(170,16,8,.16)" : "rgba(255,120,80,.16)";
    g.lineWidth = 2 + z() * 6;
    const y = y0 + 8 + z() * 156, x = z() * N;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + 100 + z() * 260, y);
    g.stroke();
  }
});
const TREE_RINGS = (s: number) => picture(512, 512, (g) => {
  const z = random(s);
  g.fillStyle = "#9a5a26";
  g.fillRect(0, 0, 512, 512);
  g.fillStyle = "#f3c888";
  g.beginPath();
  g.arc(256, 256, 226, 0, 7);
  g.fill();
  for (let i = 11; i > 0; i--) {
    const r = i * 20.5, a = z() * 6;
    g.strokeStyle = i % 2 ? "rgba(208,150,86,.7)" : "rgba(226,176,112,.55)";
    g.lineWidth = 8 + z() * 5;
    g.beginPath();
    for (let k = 0; k <= 60; k++) {
      const w = (k / 60) * 6.2832, q = r + 4 * Math.sin(w * 3 + a) + 3 * Math.sin(w * 5 + a * 2);
      k ? g.lineTo(256 + Math.cos(w) * q, 256 + Math.sin(w) * q) : g.moveTo(256 + q, 256);
    }
    g.closePath();
    g.stroke();
  }
});
/** Log across the lane. userData.roll(angle) turns it. */
export const log = (l: number, r: number, s: number, start: number) => {
  const o = new THREE.Group();
  const t = BARK(s);
  const white = matte("#fbf7f2", 0.6);
  const navy = matte("#262b55", 0.5);
  const gray = matte("#c9ccd6", 0.4);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.rotation = Math.PI / 2;
  const c = new THREE.CylinderGeometry(r, r, l, 72, 1, true);
  o.add(mesh(c, new THREE.MeshStandardMaterial({ map: t, roughness: 0.8, color: new THREE.Color(1.28, 1.24, 1.2) })));
  const rt = TREE_RINGS(s + 1);
  for (const q of [-1, 1]) {
    const k = mesh(new THREE.CircleGeometry(r, 56), new THREE.MeshStandardMaterial({ map: rt, roughness: 0.85 }));
    k.rotation.x = (-q * Math.PI) / 2;
    k.position.y = (q * l) / 2;
    o.add(k, mesh(new THREE.CylinderGeometry(r * 1.03, r * 1.03, 0.19, 72, 1, true), white, [0, q * (l / 2 - 0.2), 0]));
    const ri = mesh(new THREE.RingGeometry(r * 0.99, r * 1.03, 72), white);
    ri.rotation.x = (-q * Math.PI) / 2;
    ri.position.y = q * (l / 2 - 0.105);
    o.add(ri, mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.07, 8), navy, [0, q * (l / 2 + 0.035), 0]), mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.2, 8), gray, [0, q * (l / 2 + 0.1), 0]));
  }
  const h = new THREE.Group();
  h.add(o);
  h.rotation.z = Math.PI / 2;
  h.userData.roll = (w: number) => { o.rotation.y = start + w; };
  h.userData.roll(0);
  return h;
};
// ---- trees ----
const firGeometry = (s: number) => {
  const z = random(s), T: THREE.BufferGeometry[] = [], tiers = 7;
  const tint = (g: THREE.BufferGeometry, f: (y: number, r: number) => number[]) => {
    const p = g.attributes.position, c = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) c.set(f(p.getY(i), Math.hypot(p.getX(i), p.getZ(i))), i * 3);
    g.setAttribute("color", new THREE.BufferAttribute(c, 3));
    g.deleteAttribute("uv");
    return g;
  };
  T.push(tint(new THREE.CylinderGeometry(0.022, 0.032, 0.16, 8).toNonIndexed().translate(0, 0.08, 0), () => new THREE.Color("#7a4a2a").toArray()));
  const light = new THREE.Color("#43b552"), deepGray = new THREE.Color("#1f8a42");
  for (let i = 0; i < tiers; i++) {
    const t = i / (tiers - 1), r = 0.215 * (1 - t * 0.8), h = 0.27 - t * 0.05, y = 0.12 + t * 0.66, n = 18, a0 = z() * 6;
    const P: number[] = [];
    const rim = (k: number) => {
      const a = a0 + (k / n) * 6.2832, jag = k % 2 ? 1 : 0.76;
      return [Math.cos(a) * r * jag, y - (k % 2 ? 0.03 : 0), Math.sin(a) * r * jag];
    };
    for (let k = 0; k < n; k++) {
      const a = rim(k), b = rim(k + 1);
      P.push(0, y + h, 0, ...b, ...a, 0, y + 0.03, 0, ...a, ...b);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3));
    g.computeVertexNormals();
    T.push(tint(g, (yy) => deepGray.clone().lerp(light, smoothstep(y - 0.03, y + h * 0.75, yy) * 0.75 + 0.25 * t).toArray()));
  }
  return mergeGeometries(T)!;
};
let TG: THREE.BufferGeometry[] | null = null;
/** Many fir trees at once: [x, y, z, height] */
export const forest = (l: [number, number, number, number][], casts = true) => {
  TG ??= [31, 47, 83].map(firGeometry);
  const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 });
  TG.forEach((geo, k) => {
    const q = l.filter((_, i) => i % 3 === k), o = new THREE.InstancedMesh(geo, m, q.length), M4 = new THREE.Matrix4();
    q.forEach(([x, y, z, h], i) => {
      M4.makeRotationY(x * 7.3 + z * 3.1).scale(new THREE.Vector3(h * 1.05, h, h * 1.05)).setPosition(x, y, z);
      o.setMatrixAt(i, M4);
      const f = 0.86 + 0.28 * h2(Math.round(x * 9), Math.round(z * 9), 5);
      o.setColorAt(i, new THREE.Color(f, f, f * 0.97));
    });
    o.castShadow = casts;
    o.receiveShadow = true;
    o.frustumCulled = false;
    g.add(o);
  });
  return g;
};
/** Round rock. */
export const rock = (r: number, m: THREE.Material, s: number, p: V, flat = 0.6) => {
  const g = mergeVertices(new THREE.IcosahedronGeometry(r, r > 2 ? 28 : 10).deleteAttribute("normal").deleteAttribute("uv"));
  const q = g.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < q.count; i++) {
    v.fromBufferAttribute(q, i);
    const n = v.clone().normalize();
    const k = 1 + 0.32 * fbm(n.x * 1.5 + s, n.y * 1.7 + n.z * 1.4, s, 3) - 0.12 * (1 - smoothstep(0, 0.2, cells(n.x * 1.6 + s, n.z * 1.6 + n.y, s)[1] - cells(n.x * 1.6 + s, n.z * 1.6 + n.y, s)[0]));
    q.setXYZ(i, v.x * k * 1.2, v.y * k * flat, v.z * k);
  }
  g.computeVertexNormals();
  {
    const U = new Float32Array(q.count * 2);
    for (let i = 0; i < q.count; i++) {
      U[i * 2] = (q.getX(i) + q.getZ(i) * 0.7) / 7;
      U[i * 2 + 1] = (q.getY(i) + q.getZ(i) * 0.3) / 7;
    }
    g.setAttribute("uv", new THREE.BufferAttribute(U, 2));
    g.setAttribute("color", new THREE.BufferAttribute(new Float32Array(q.count * 3).fill(1), 3));
  }
  return mesh(g, m, p);
};
// ---- signs and flags ----
export const sign = (w: number, h: number, text: string, back: string, ink: string, o: { edge?: string; weight?: number; gr?: number; cross?: boolean; outline?: string; glow?: number } = {}) => {
  const px = 900 / w;
  const t = picture(900, Math.round(h * px), (g) => {
    const H = h * px;
    g.fillStyle = back;
    g.fillRect(0, 0, 900, H);
    if (o.edge) {
      g.strokeStyle = o.edge;
      g.lineWidth = H * 0.07;
      g.strokeRect(H * 0.08, H * 0.08, 900 - H * 0.16, H * 0.84);
    }
    g.font = `${o.weight ?? 800} ${H * (o.gr ?? 0.62)}px "Open Sans", Arial`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    const x = o.cross ? 450 + H * 0.33 : 450;
    if (o.outline) {
      g.strokeStyle = o.outline;
      g.lineWidth = H * 0.13;
      g.lineJoin = "round";
      g.strokeText(text, x, H * 0.53);
    }
    g.fillStyle = ink;
    g.fillText(text, x, H * 0.53);
    if (o.cross) {
      const b = g.measureText(text).width, a = H * 0.27, m = x - b / 2 - H * 0.42;
      g.fillRect(m - a, H / 2 - a * 0.34, a * 2, a * 0.68);
      g.fillRect(m - a * 0.34, H / 2 - a, a * 0.68, a * 2);
    }
  });
  return mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, roughness: 0.6, ...(o.glow ? { emissive: "#ffffff", emissiveMap: t, emissiveIntensity: o.glow } : {}) }));
};
/** Flag in the wind: userData.wave(t) */
export const cloth = (w: number, h: number, c: string | THREE.Texture, a: number) => {
  const g = new THREE.PlaneGeometry(w, h, 14, 6);
  g.translate(w / 2, 0, 0);
  const p = g.attributes.position;
  const x0 = Float32Array.from(p.array);
  const o = mesh(g, new THREE.MeshStandardMaterial({ ...(typeof c === "string" ? { color: c } : { map: c }), side: THREE.DoubleSide, roughness: 0.85, ...(typeof c === "string" ? { emissive: c, emissiveIntensity: 0.42 } : {}) }));
  o.userData.wave = (t: number) => {
    for (let i = 0; i < p.count; i++) {
      const x = x0[i * 3], y = x0[i * 3 + 1];
      p.setXYZ(i, x * 0.97, y - 0.05 * x + 0.03 * w * Math.sin((x / w) * 4 - t * 6 + a), 0.14 * w * (x / w) * Math.sin((x / w) * 5.2 - t * 7.5 + a + y));
    }
    p.needsUpdate = true;
    g.computeVertexNormals();
  };
  o.userData.wave(0);
  return o;
};
export const bunting = (a: V, b: V, hangs: number, n: number, gr = 0.26) => {
  const o = new THREE.Group();
  const A = v3(a);
  const B = v3(b);
  const f = ["#f0301e", "#ffd21e", "#ffffff", "#2f7be0", "#2fae5b", "#ff8a1e"];
  const q = (t: number) => A.clone().lerp(B, t).add(new THREE.Vector3(0, -hangs * 4 * t * (1 - t), 0));
  const c = new THREE.CatmullRomCurve3(Array.from({ length: 9 }, (_, i) => q(i / 8)));
  o.add(mesh(new THREE.TubeGeometry(c, 40, 0.012, 5), matte("#e8e8ee")));
  const d = B.clone().sub(A).normalize();
  for (let i = 1; i < n; i++) {
    const s = new THREE.Shape();
    s.moveTo(-gr / 2, 0);
    s.lineTo(gr / 2, 0);
    s.lineTo(0, -gr * 1.15);
    const m = mesh(new THREE.ShapeGeometry(s), matte(f[i % 6], 0.8, { side: THREE.DoubleSide }));
    m.position.copy(q(i / n));
    m.rotation.y = Math.atan2(-d.z, d.x);
    m.userData.a = i;
    o.add(m);
  }
  return o;
};
/** Tent with a striped roof. */
export const tent = (r: number, h: number, roof: number, f: [string, string]) => {
  const o = new THREE.Group(), n = 16, P: number[] = [], C: number[] = [], K = f.map((c) => new THREE.Color(c));
  const e = (k: number, q: number): V => {
    const a = ((k / n) * 2 - 0.25) * Math.PI, m = Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a)));
    return [(Math.cos(a) / m) * r * q, 0, (Math.sin(a) / m) * r * q];
  };
  const quad = (a: V, b: V, c: V, d: V, k: number) => {
    P.push(...a, ...b, ...c, ...a, ...c, ...d);
    for (let i = 0; i < 6; i++) C.push(...K[k % 2].toArray());
  };
  const prof: [number, number][] = [[0.02, h + roof], [0.3, h + roof * 0.58], [0.62, h + roof * 0.27], [1, h]];
  for (let k = 0; k < n; k++) {
    for (let j = 0; j < 3; j++) {
      const [q0, y0] = prof[j], [q1, y1] = prof[j + 1], a = e(k, q0), b = e(k + 1, q0), c = e(k + 1, q1), d = e(k, q1);
      a[1] = b[1] = y0;
      c[1] = d[1] = y1;
      quad(b, a, d, c, k);
    }
    const c = e(k + 1, 1), d = e(k, 1), c2 = e(k + 1, 1), d2 = e(k, 1);
    c[1] = d[1] = h;
    c2[1] = d2[1] = h - 0.42;
    quad(c, d, d2, c2, k);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(C, 3));
  g.computeVertexNormals();
  const st = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.8 });
  st.onBeforeCompile = (q) => {
    q.fragmentShader = q.fragmentShader.replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\ntotalEmissiveRadiance += vColor.rgb * .38;");
  };
  o.add(mesh(g, st));
  for (const a of [-1, 1]) for (const b of [-1, 1]) o.add(bar([a * r * 0.94, 0, b * r * 0.94], [a * r * 0.94, h, b * r * 0.94], 0.05, matte("#e9e9ee")));
  return o;
};
/** Gable roof, the ridge runs along x. */
export const gableRoof = (l: number, t: number, h: number, thick: number, m: THREE.Material, trim: THREE.Material) => {
  const o = new THREE.Group();
  for (const s of [-1, 1]) {
    const L = Math.hypot(t / 2, h), p = mesh(new THREE.BoxGeometry(l, thick, L), m, [0, h / 2, (s * t) / 4]);
    p.rotation.x = s * Math.atan2(h, t / 2);
    o.add(p);
    const e = mesh(new THREE.BoxGeometry(l + 0.06, thick * 2.4, 0.14), trim, [0, -thick * 0.2, (s * t) / 2]);
    o.add(e);
    for (const q of [-1, 1]) {
      const b = mesh(new THREE.BoxGeometry(0.16, thick * 2.6, L + 0.12), trim, [(q * l) / 2, h / 2, (s * t) / 4]);
      b.rotation.x = p.rotation.x;
      o.add(b);
    }
  }
  return o;
};
export const boards = (c: string, n: number, upright = true) => picture(1024, 1024, (g) => {
  const z = random(n * 7 + 1), C = new THREE.Color(c);
  for (let i = 0; i < n; i++) {
    const f = 0.93 + z() * 0.12, w = 1024 / n;
    g.fillStyle = "#" + C.clone().multiplyScalar(f).getHexString();
    upright ? g.fillRect(i * w, 0, w + 1, 1024) : g.fillRect(0, i * w, 1024, w + 1);
    g.fillStyle = "rgba(70,30,8,.42)";
    upright ? g.fillRect(i * w, 0, 3.4, 1024) : g.fillRect(0, i * w, 1024, 3.4);
    for (let k = 0; k < 7; k++) {
      g.strokeStyle = z() > 0.5 ? "rgba(110,54,16,.13)" : "rgba(255,214,150,.14)";
      g.lineWidth = 2 + z() * 4;
      const a = i * w + z() * w, b = z() * 1024, l = 100 + z() * 400;
      g.beginPath();
      if (upright) { g.moveTo(a, b); g.lineTo(a, b + l); } else { g.moveTo(b, a); g.lineTo(b + l, a); }
      g.stroke();
    }
  }
}, [1, 1]);
export const concrete = (c: string, joints: [number, number], s = 4) => picture(1024, 1024, (g) => {
  const z = random(s);
  g.fillStyle = c;
  g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 160; i++) {
    const x = z() * 1024, y = z() * 1024, r = 30 + z() * 140, k = g.createRadialGradient(x, y, 0, x, y, r);
    k.addColorStop(0, z() > 0.5 ? "rgba(255,255,255,.1)" : "rgba(150,110,80,.045)");
    k.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = k;
    g.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  g.fillStyle = "rgba(100,70,50,.36)";
  const [a, b] = joints;
  for (let i = 0; i < a; i++) g.fillRect((i * 1024) / a, 0, 3, 1024);
  for (let i = 0; i < b; i++) g.fillRect(0, (i * 1024) / b, 1024, 3);
  for (let i = 0; i < 70; i++) {
    g.fillStyle = "rgba(90,60,44,.3)";
    g.beginPath();
    g.arc(z() * 1024, z() * 1024, 2 + z() * 2.4, 0, 7);
    g.fill();
  }
}, [1, 1]);
export const shingles = (c: string, s = 5) => picture(512, 512, (g) => {
  const z = random(s), C = new THREE.Color(c);
  g.fillStyle = "#" + C.clone().multiplyScalar(0.55).getHexString();
  g.fillRect(0, 0, 512, 512);
  for (let r = 0; r < 8; r++) for (let i = -1; i < 9; i++) {
    const x = i * 64 + (r % 2 ? 32 : 0), y = r * 64;
    g.fillStyle = "#" + C.clone().multiplyScalar(0.86 + z() * 0.3).getHexString();
    g.beginPath();
    g.roundRect(x + 2, y + 1, 60, 56, [0, 0, 10, 10]);
    g.fill();
    g.fillStyle = "rgba(255,255,255,.12)";
    g.fillRect(x + 4, y + 2, 56, 5);
  }
}, [1, 1]);
export const withPicture = (t: THREE.Texture, rx: number, ry: number, r = 0.88) => {
  const q = t.clone();
  q.wrapS = q.wrapT = THREE.RepeatWrapping;
  q.repeat.set(rx, ry);
  q.needsUpdate = true;
  return new THREE.MeshStandardMaterial({ map: q, roughness: r });
};
