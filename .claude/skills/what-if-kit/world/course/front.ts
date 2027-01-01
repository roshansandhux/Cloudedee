// The first four logs seen from the front: water, scaffold, slide, climbing wall, crowd. Used for the shots straight from the front.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { crowdTextures, miniCard } from "../../characters/crowd";
import { random } from "../../characters/pen";
import { color, cord, painted as picture } from "../blocks";
type V = [number, number, number];
const matte = (c: string, rough = 0.92) => color(c, rough);
const v3 = (p: V) => new THREE.Vector3(...p);
const mesh = (g: THREE.BufferGeometry, m: THREE.Material, p: V = [0, 0, 0], casts = true) => {
  const o = new THREE.Mesh(g, m);
  o.position.set(...p);
  o.castShadow = casts;
  o.receiveShadow = true;
  return o;
};
const box = (w: number, h: number, d: number, m: THREE.Material, p: V, r = 0.02) => mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.1, h / 2.1, d / 2.1)), m, p);
const bar = (a: V, b: V, r: number, m: THREE.Material, seg = 12) => {
  const A = v3(a), B = v3(b), o = mesh(new THREE.CylinderGeometry(r, r, A.distanceTo(B), seg), m);
  o.position.copy(A).lerp(B, 0.5);
  o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.sub(A).normalize());
  return o;
};
const steel = matte("#c3c7d2", 0.45);
const navy = matte("#262a52", 0.6);
const white = matte("#f6f4f2", 0.7);
const yellow = matte("#f0b62a", 0.6);
const teal = matte("#0f8f86", 0.55);
/** Truss between two points. */
const truss = (a: V, b: V, w = 0.3, m = steel) => {
  const o = new THREE.Group();
  const A = v3(a);
  const B = v3(b);
  const l = A.distanceTo(B);
  const r = 0.026;
  const n = Math.max(2, Math.round(l / 0.42));
  const e: V[] = [[-1, 0, -1], [1, 0, -1], [1, 0, 1], [-1, 0, 1]].map(([x, , z]) => [(x * w) / 2, 0, (z * w) / 2]);
  e.forEach((c, i) => {
    o.add(bar([c[0], 0, c[2]], [c[0], l, c[2]], r, m, 8));
    const d = e[(i + 1) % 4];
    for (let j = 0; j < n; j++) {
      const y = (j / n) * l, y2 = ((j + 1) / n) * l;
      o.add(j % 2 ? bar([c[0], y, c[2]], [d[0], y2, d[2]], r * 0.62, m, 6) : bar([d[0], y, d[2]], [c[0], y2, c[2]], r * 0.62, m, 6));
    }
  });
  o.position.copy(A);
  o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.sub(A).normalize());
  return o;
};
const wood = (() => {
  const make = (s: number) => picture(1024, 1024, (g) => {
    const z = random(s);
    g.fillStyle = "#b06a30";
    g.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 1500; i++) {
      const y = z() * 1024, x = z() * 1024, l = 60 + z() * 330;
      g.strokeStyle = z() > 0.5 ? `rgba(94,48,20,${0.14 + z() * 0.3})` : `rgba(222,154,88,${0.1 + z() * 0.22})`;
      g.lineWidth = 1.5 + z() * 6;
      g.beginPath();
      g.moveTo(x, y);
      g.bezierCurveTo(x + l * 0.3, y + (z() - 0.5) * 9, x + l * 0.6, y + (z() - 0.5) * 9, x + l, y);
      g.stroke();
    }
    for (let i = 0; i < 9; i++) {
      const x = z() * 1024, y = z() * 1024;
      for (let q = 4; q > 0; q--) {
        g.strokeStyle = "rgba(80,40,18,.55)";
        g.lineWidth = 3;
        g.beginPath();
        g.ellipse(x, y, q * 7, q * 4.6, 0, 0, 7);
        g.stroke();
      }
    }
    // the paint runs along the log: white line, red field, white line
    const f = (y: number, h: number, c: string) => { g.fillStyle = c; g.fillRect(0, y, 1024, h); };
    f(372, 18, "#fff4ea");
    f(390, 172, "#d92f1c");
    f(562, 18, "#fff4ea");
    for (let i = 0; i < 260; i++) {
      g.strokeStyle = z() > 0.5 ? "rgba(150,20,10,.14)" : "rgba(255,130,90,.13)";
      g.lineWidth = 2 + z() * 4;
      const y = 394 + z() * 160, x = z() * 1024;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x + 120 + z() * 200, y);
      g.stroke();
    }
  });
  return make;
})();
const rings = picture(512, 512, (g) => {
  g.fillStyle = "#e9bd7c";
  g.fillRect(0, 0, 512, 512);
  for (let i = 12; i > 0; i--) {
    g.strokeStyle = i % 2 ? "#c58d4a" : "#d8a663";
    g.lineWidth = 7;
    g.beginPath();
    g.ellipse(256 + i, 256 - i, i * 20, i * 19.4, 0, 0, 7);
    g.stroke();
  }
  g.strokeStyle = "#8a5226";
  g.lineWidth = 26;
  g.beginPath();
  g.arc(256, 256, 246, 0, 7);
  g.stroke();
});
export const log = (l: number, r: number, turn: number, s: number) => {
  const o = new THREE.Group(), t = wood(s);
  const z = mesh(new THREE.CylinderGeometry(r, r, l, 64, 1, true), new THREE.MeshStandardMaterial({ map: t, roughness: 0.85 }));
  t.rotation = Math.PI / 2;
  t.center.set(0.5, 0.5);
  o.add(z);
  for (const q of [-1, 1]) {
    const c = mesh(new THREE.CircleGeometry(r, 48), new THREE.MeshStandardMaterial({ map: rings, roughness: 0.9 }));
    c.rotation.x = (-q * Math.PI) / 2;
    c.position.y = (q * l) / 2;
    o.add(c, mesh(new THREE.CylinderGeometry(r * 1.035, r * 1.035, 0.17, 64), white, [0, q * (l / 2 - 0.17), 0]), mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.2, 20), navy, [0, q * (l / 2 + 0.06), 0]));
  }
  const h = new THREE.Group();
  o.rotation.set(0, turn, 0);
  h.add(o);
  h.rotation.z = Math.PI / 2;
  return h;
};
const fir = (h: number, s: number) => {
  const o = new THREE.Group(), z = random(s);
  o.add(mesh(new THREE.CylinderGeometry(h * 0.028, h * 0.036, h * 0.2, 8), matte("#6b4226"), [0, h * 0.1, 0]));
  for (let i = 0; i < 5; i++) {
    const t = i / 4, r = h * (0.23 - t * 0.15), hh = h * 0.3, g = new THREE.ConeGeometry(r, hh, 11, 2), p = g.attributes.position;
    for (let j = 0; j < p.count; j++) if (p.getY(j) < -hh * 0.4) {
      const k = Math.atan2(p.getZ(j), p.getX(j)), e = 1 + 0.14 * Math.sin(k * 5.5 + i * 2);
      p.setXYZ(j, p.getX(j) * e, p.getY(j) - 0.02 * h * Math.sin(k * 5.5 + i), p.getZ(j) * e);
    }
    const gg = g.toNonIndexed();
    gg.computeVertexNormals();
    const c = mesh(gg, matte(["#1f7a3c", "#1a6e38", "#238444"][(z() * 3) | 0], 0.95), [0, h * (0.26 + t * 0.6), 0]);
    c.rotation.y = z() * 6;
    o.add(c);
  }
  return o;
};
const grassPicture = picture(1024, 1024, (g) => {
  const z = random(12);
  g.fillStyle = "#6fb52f";
  g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 260; i++) {
    const x = z() * 1024, y = z() * 1024, r = 40 + z() * 120, k = g.createRadialGradient(x, y, 0, x, y, r);
    k.addColorStop(0, z() > 0.5 ? "rgba(150,205,60,.2)" : "rgba(50,130,40,.2)");
    k.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = k;
    g.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  for (let i = 0; i < 5200; i++) {
    const x = z() * 1024, y = z() * 1024;
    g.strokeStyle = z() > 0.5 ? "rgba(40,110,30,.32)" : "rgba(190,230,90,.26)";
    g.lineWidth = 1.6;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + (z() - 0.5) * 9, y - 5 - z() * 9);
    g.stroke();
  }
}, [1, 1]);
/** Water jet: many soft shreds fly along the arc and get wider, a cool shade behind them, spray at the end. */
const shred = (s: number, fiber = 1) => picture(512, 192, (g) => {
  const z = random(s);
  g.clearRect(0, 0, 512, 192);
  g.lineCap = "round";
  for (let i = 0; i < 26; i++) {
    const a = z() * 6.28;
    const q = Math.sqrt(z());
    const x = 256 + Math.cos(a) * q * 170;
    const y = 96 + Math.sin(a) * q * 44;
    const r = 16 + z() * 34 * (1.1 - q);
    const k = g.createRadialGradient(0, 0, 0, 0, 0, r);
    k.addColorStop(0, `rgba(255,255,255,${0.08 + z() * 0.12})`);
    k.addColorStop(1, "rgba(255,255,255,0)");
    g.save();
    g.translate(x, y);
    g.scale(2.3, 0.8);
    g.fillStyle = k;
    g.fillRect(-r, -r, 2 * r, 2 * r);
    g.restore();
  }
  for (let i = 0; i < 74 * fiber; i++) {
    const q = z() + z() - 1;
    const y = 96 + q * 74;
    const l = (60 + z() * 200) * (1.15 - Math.abs(q));
    const x = 256 + (z() - 0.5) * (470 - l) * (1 - Math.abs(q) * 0.45) - l / 2;
    const b = (z() - 0.5) * 16;
    const w = 1.2 + z() * z() * 8;
    const alpha = 0.16 + z() * 0.5;
    const v = g.createLinearGradient(x, 0, x + l, 0);
    v.addColorStop(0, "rgba(255,255,255,0)");
    v.addColorStop(0.35, `rgba(255,255,255,${alpha})`);
    v.addColorStop(1, "rgba(255,255,255,0)");
    g.strokeStyle = v;
    g.lineWidth = w;
    g.beginPath();
    g.moveTo(x, y);
    g.quadraticCurveTo(x + l / 2, y + b, x + l, y + b * 0.4);
    g.stroke();
  }
});
const cloud = shred(71, 0.35), shreds = [shred(5, 0.3), shred(23), shred(47, 1.5)];
const shift = (n: number, tex: THREE.Texture, color: string) => {
  const g = new THREE.PlaneGeometry(1, 1), alpha = new THREE.InstancedBufferAttribute(new Float32Array(n), 1);
  alpha.setUsage(THREE.DynamicDrawUsage);
  g.setAttribute("al", alpha);
  const m = new THREE.InstancedMesh(g, new THREE.ShaderMaterial({ uniforms: { t: { value: tex }, c: { value: new THREE.Color(color) } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, vertexShader: "attribute float al; varying float a; varying vec2 u; void main(){ a = al; u = uv; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }", fragmentShader: "uniform sampler2D t; uniform vec3 c; varying float a; varying vec2 u; void main(){ gl_FragColor = vec4(c, texture2D(t, u).a * a); }" }), n);
  m.frustumCulled = false;
  return { m, alpha };
};
export const jet = (a: V, b: V, high: number, half: number, eye: THREE.Vector3, s: number, pace = 1) => {
  const o = new THREE.Group(), z = random(s * 31 + 7), A0 = v3(a), B0 = v3(b);
  let hh = high;
  const f = (t: number, q: THREE.Vector3) => q.copy(A0).lerp(B0, t).setY(a[1] + (b[1] - a[1]) * t + 4 * hh * t * (1 - t));
  const reach = A0.distanceTo(B0);
  const n = Math.round(reach * 17);
  const p = new THREE.Vector3();
  const p1 = new THREE.Vector3();
  const p2 = new THREE.Vector3();
  const d = new THREE.Vector3();
  const up = new THREE.Vector3();
  const bl = new THREE.Vector3();
  const M4 = new THREE.Matrix4();
  const LENGTH = [{ ...shift(n, shreds[0], "#7fb4d8"), k: 0 }, { ...shift(n, shreds[1], "#eaf6ff"), k: 1 }, { ...shift(Math.round(n * 0.8), shreds[2], "#ffffff"), k: 2 }];
  LENGTH.forEach((l, i) => { l.m.renderOrder = 6 + i; o.add(l.m); });
  const D = LENGTH.map((l) => Array.from({ length: l.m.count }, () => ({ p: z(), v: 0.92 + z() * 0.16, q: z() + z() - 1, l: 0.7 + z() * 0.7, f: z() > 0.5 ? 1 : -1, alpha: 0.5 + z() * 0.5 })));
  const nt = 80;
  const tr = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 8, 6), new THREE.MeshBasicMaterial({ color: "#ffffff", toneMapped: false }), nt);
  const T = Array.from({ length: nt }, () => ({ p: z(), x: z() - 0.5, y: z() - 0.4, q: z() - 0.5, r: 0.006 + z() * 0.009 }));
  tr.frustumCulled = false;
  o.add(tr);
  const gi = Array.from({ length: 16 }, (_, i) => {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: cloud, transparent: true, depthWrite: false, toneMapped: false }));
    sp.renderOrder = 9;
    o.add(sp);
    return { sp, p: i / 16, x: z() - 0.5, y: z(), r: 0.32 + z() * 0.3 };
  });
  o.userData.move = (t: number) => {
    hh = high * (1 + 0.05 * Math.sin(t * 5.1 + s));
    LENGTH.forEach((l, i) => {
      D[i].forEach((e, j) => {
        const u = (e.p + t * e.v * pace * 1.12) % 1;
        f(u, p);
        f(Math.min(1, u + 0.012), p1);
        f(Math.max(0, u - 0.012), p2);
        d.copy(p1).sub(p2).normalize();
        bl.copy(eye).sub(p).normalize();
        up.crossVectors(bl, d).normalize();
        if (up.y < 0) up.negate();
        const w = half * (0.3 + 0.95 * Math.pow(u, 0.75));
        p.addScaledVector(up, e.q * w * 0.44 - (l.k === 0 ? w * 0.13 : l.k === 2 ? -w * 0.07 : 0));
        M4.makeBasis(d.clone().multiplyScalar(e.l * (0.6 + u * 0.6)), up.clone().multiplyScalar(w * (l.k === 2 ? 0.7 : 0.95) * e.f), bl).setPosition(p);
        l.m.setMatrixAt(j, M4);
        l.alpha.array[j] = e.alpha * [0.42, 0.62, 0.95][l.k] * Math.min(1, u * 16) * (1 - Math.pow(u, 5) * 0.55);
      });
      l.m.instanceMatrix.needsUpdate = true;
      l.alpha.needsUpdate = true;
    });
    T.forEach((e, i) => {
      const u = (e.p + t * pace * 1.2) % 1.2, v = Math.max(0, u - 1);
      f(Math.min(1, u), p);
      p.x += e.x * (half * 1.6 * u + v * 3.4);
      p.y += e.y * half * 1.5 * u + v * (2.2 + e.y * 2.4) - v * v * 15;
      p.z += e.q * (half * u + v * 2);
      const r = u < 0.06 ? 0 : e.r;
      tr.setMatrixAt(i, M4.makeScale(r, r * 1.3, r).setPosition(p));
    });
    tr.instanceMatrix.needsUpdate = true;
    f(1, p1);
    for (const e of gi) {
      const u = (e.p + t * 1.7) % 1;
      e.sp.position.set(p1.x + e.x * (0.3 + u * 0.8), p1.y + 0.03 + u * (0.16 + e.y * 0.32), p1.z + 0.04);
      e.sp.scale.set(e.r * (0.8 + u * 1.5), e.r * (0.6 + u * 0.9), 1);
      (e.sp.material as THREE.SpriteMaterial).opacity = 0.85 * (1 - u) * Math.min(1, u * 8);
    }
  };
  o.userData.noShade = true;
  o.userData.move(0);
  return o;
};
const nozzle = (p: V, r: number) => {
  const o = new THREE.Group(), k = new THREE.Group();
  o.add(bar([p[0], -1.2, p[2]], [p[0], p[1] - 0.05, p[2]], 0.045, steel), mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.09, 24), navy, [p[0], p[1] - 0.13, p[2]]));
  k.add(mesh(new THREE.SphereGeometry(0.115, 32, 24), teal));
  const s = mesh(new THREE.CylinderGeometry(0.043, 0.06, 0.17, 24), yellow, [0, 0.16, 0]);
  const e = mesh(new THREE.TorusGeometry(0.047, 0.014, 12, 28), matte("#c98a12"), [0, 0.245, 0]);
  e.rotation.x = Math.PI / 2;
  k.add(s, e);
  k.position.set(...p);
  k.rotation.z = -r * 1.02;
  o.add(k);
  return o;
};
export const frontCourse = (eye: THREE.Vector3) => {
  const o = new THREE.Group(), z = random(21), TOP = 0, R = 0.45, LENGTH = 2.6, SP = 1.7, xm = 1.8;
  // Basin.
  const wt = picture(1024, 1024, (g) => {
    const q = random(3);
    g.fillStyle = "#17bde8";
    g.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 420; i++) {
      const x = q() * 1024, y = q() * 1024, l = 30 + q() * 120;
      g.strokeStyle = q() > 0.45 ? `rgba(150,240,255,${0.16 + q() * 0.35})` : `rgba(0,110,180,${0.1 + q() * 0.18})`;
      g.lineWidth = 2 + q() * 7;
      g.lineCap = "round";
      g.beginPath();
      g.moveTo(x, y);
      g.bezierCurveTo(x + l * 0.3, y - 9, x + l * 0.6, y + 9, x + l, y);
      g.stroke();
    }
  }, [3, 5]);
  const wa = mesh(new THREE.PlaneGeometry(9.5, 15), new THREE.MeshStandardMaterial({ map: wt, roughness: 0.18, emissive: "#0a6f96", emissiveIntensity: 0.25 }), [0, -1, -3.5], false);
  wa.rotation.x = -Math.PI / 2;
  o.add(wa);
  for (let i = 0; i < 9; i++) for (const s of [-1, 1]) o.add(box(0.42, 0.42, 1.66, i % 2 ? white : teal, [s * 4.9, -0.95, 3.5 - i * 1.7], 0.18));
  const roll: { o: THREE.Object3D; i: number; s: number; b: number }[] = [];
  // Logs in two lanes, hanging on bars.
  for (let i = -1; i < 5; i++) for (const s of [-1, 1]) {
    const zz = -i * SP - (i < 0 ? -0.35 : 0);
    const t = log(LENGTH, R, [-1.75, -2.28, -1.62, -1.72, -1.56, -1.68][i + 1] + (s > 0 ? 0.1 : 0), 5 + i * 2 + (s > 0 ? 40 : 0));
    t.position.set(s * xm, TOP - R, zz);
    o.add(t);
    roll.push({ o: t.children[0], i, s, b: t.children[0].rotation.y });
    for (const e of [-1, 1]) if (i >= 0 && !(s > 0 && e > 0 && i > 0)) o.add(bar([s * xm + e * (LENGTH / 2 + 0.1), TOP - R, zz], [s * xm + e * (LENGTH / 2 + 0.1) - s * 0.12, 4.4, zz - 0.5], 0.0165, steel, 10));
  }
  // Scaffold and towers.
  for (const s of [-1, 1]) {
    o.add(truss([s * 5.5, -1.1, -4.5], [s * 5.5, 4.2, -4.5], 0.34));
    o.add(box(0.7, 0.1, 0.7, navy, [s * 5.5, -1.05, -4.5]));
    o.add(bar([s * 3.2, 4, -4.5], [s * 3, 4.2, 3], 0.045, steel), bar([s * 0.5, 4, -4.5], [s * 0.6, 4.2, 3], 0.03, steel));
  }
  o.add(truss([-5.6, 4, -4.5], [5.6, 4, -4.5], 0.26));
  for (let i = 0; i < 4; i++) o.add(bar([-4.2, 4.4, -i * SP], [4.2, 4.4, -i * SP], 0.032, steel));
  // Start platform.
  o.add(box(9, 1.36, 1.7, teal, [0, -0.7, -9.5], 0.04));
  const dt = picture(1024, 256, (g) => {
    const q = random(6);
    for (let i = 0; i < 16; i++) {
      g.fillStyle = ["#e0a15a", "#d6954c", "#e8ad68"][(q() * 3) | 0];
      g.fillRect(i * 64, 0, 64, 256);
      g.fillStyle = "rgba(110,60,24,.5)";
      g.fillRect(i * 64, 0, 3, 256);
    }
  });
  o.add(mesh(new THREE.BoxGeometry(9, 0.09, 1.76), new THREE.MeshStandardMaterial({ map: dt, roughness: 0.8 }), [0, 0, -9.5]));
  // Slide on the left.
  const rt = picture(256, 1024, (g) => {
    for (let i = 0; i < 12; i++) { g.fillStyle = i % 2 ? "#a87204" : "#946302"; g.fillRect(0, i * 86, 256, 86); }
    const k = g.createLinearGradient(0, 0, 256, 0);
    k.addColorStop(0, "rgba(90,50,0,.42)");
    k.addColorStop(0.25, "rgba(90,50,0,0)");
    k.addColorStop(1, "rgba(90,50,0,.12)");
    g.fillStyle = k;
    g.fillRect(0, 0, 256, 1024);
  });
  const ru = new THREE.Group();
  const rf = mesh(new THREE.PlaneGeometry(4.0, 9.5), new THREE.MeshStandardMaterial({ map: rt, roughness: 0.6, side: THREE.DoubleSide }), [0, 4.75, 0]);
  ru.add(rf, mesh(new THREE.CapsuleGeometry(0.33, 9.3, 12, 28), white, [-2.2, 4.75, 0.1]), mesh(new THREE.CapsuleGeometry(0.33, 9.3, 12, 28), white, [2.2, 4.75, 0.1]));
  ru.position.set(-2.5, 0, -10.5);
  ru.rotation.x = -0.2;
  o.add(ru);
  // Back of the climbing wall with its steel frame.
  const kt = picture(1024, 1024, (g) => {
    g.fillStyle = "#8b7558";
    g.fillRect(0, 0, 1024, 1024);
    g.strokeStyle = "rgba(84,64,44,.75)";
    g.lineWidth = 5;
    for (let i = 0; i <= 3; i++) {
      g.beginPath();
      g.moveTo(i * 341, 0);
      g.lineTo(i * 341, 1024);
      g.moveTo(0, i * 341);
      g.lineTo(1024, i * 341);
      g.stroke();
    }
    g.fillStyle = "rgba(60,44,34,.8)";
    for (let i = 0; i < 12; i++) for (let j = 0; j < 12; j++) {
      g.beginPath();
      g.arc(43 + i * 85, 43 + j * 85, 4.2, 0, 7);
      g.fill();
    }
  }, [1, 1.7]);
  o.add(mesh(new THREE.BoxGeometry(5.0, 8.4, 0.2), new THREE.MeshStandardMaterial({ map: kt, roughness: 0.9 }), [2.8, 4.1, -12.5]));
  for (const x of [0.3, 5.3]) o.add(box(0.13, 8.6, 0.13, navy, [x, 4.1, -12.2]));
  for (const y of [1.5, 5]) o.add(box(5, 0.13, 0.13, navy, [2.8, y, -12.2]));
  o.add(bar([0.3, 1.5, -12.2], [5.3, 5, -12.2], 0.065, navy), bar([0.3, 1.5, -12.2], [3, -0.4, -12.2], 0.065, navy));
  o.add(mesh(new THREE.CylinderGeometry(0.36, 0.36, 9, 32), white, [5.8, 4.1, -12]));
  const gripColors = ["#7a4fd0", "#17a08e", "#e2453c", "#f2b81f", "#ff7fa6", "#4ca93c", "#ef7d28"];
  for (let i = 0; i < 24; i++) {
    const h = mesh(new THREE.SphereGeometry(0.13 + z() * 0.07, 18, 14), matte(gripColors[(z() * 7) | 0], 0.7), [0.65 + z() * 4.3, 0.5 + z() * 5.4, -12.3]);
    h.scale.set(1.15, 0.9, 0.7);
    h.rotation.z = z() * 3;
    o.add(h);
  }
  // Stairs at the back left.
  const tr = new THREE.Group();
  for (let i = 0; i < 15; i++) tr.add(box(1.25, 0.06, 0.32, navy, [0.0 + (i - 7) * 0.09, i * 0.36, -i * 0.1]));
  for (const s of [-1, 1]) {
    tr.add(bar([-0.63 + s * 0.62, -0.1, 0.1], [0.63 + s * 0.62, 5.2, -1.4], 0.06, navy), bar([-0.63 + s * 0.62, 0.9, 0.1], [0.63 + s * 0.62, 6.1, -1.4], 0.038, yellow));
    for (let i = 0; i < 5; i++) tr.add(bar([-0.5 + s * 0.62 + i * 0.26, 0.1 + i * 1.05, 0.05 - i * 0.3], [-0.5 + s * 0.62 + i * 0.26, 1.05 + i * 1.05, 0.05 - i * 0.3], 0.03, yellow));
  }
  tr.position.set(-6.3, -1, -11);
  o.add(tr);
  for (const x of [-7.4, -5.2]) o.add(bar([x, -1.2, -11.6], [x, 6, -11.6], 0.075, navy));
  o.add(box(2.6, 0.14, 1.4, matte("#8d93a8"), [-6.3, 3.4, -12]));
  // Pale cord next to the runner. The rope of the rival belongs to the scene, because it goes through his hands.
  o.add(cord([[-0.6, 1.2, -1], [-0.6, 1.1, -4.5], [-0.6, 1.4, -8.5]], 0.022, "#c9b48c", 0.9));
  for (const [x, y, q] of [[-0.6, 1.2, -1], [-0.6, 1.2, -6.4]]) o.add(bar([x, y, q], [x, 4.4, q], 0.011, matte("#c9b48c")));
  // Nozzles and jets.
  for (const [p, r] of [[[-4.2, 1, -2.5], 1], [[4.4, 1, -1.5], -1], [[-4.3, 1, -6], 1]] as [V, number][]) o.add(nozzle(p, r));
  const ST = [jet([-4, 1.1, -2.5], [2.5, -0.4, -2.5], 0.3, 0.36, eye, 3), jet([4.2, 1.1, -1.5], [-1, -0.6, -0.9], 0.7, 0.36, eye, 9), jet([-4.3, 1.2, 0.8], [-2.6, 0, 0.2], 0.12, 0.24, eye, 15, 1.7)];
  o.add(...ST);
  const FAR = new THREE.Group();
  // Meadow, slope, fir trees, huts.
  const rm = (x: number, y: number) => {
    const t = grassPicture.clone();
    t.repeat.set(x, y);
    return new THREE.MeshStandardMaterial({ map: t, roughness: 0.95 });
  };
  const heightAt = (x: number, zz: number) => {
    const h = Math.max(0, -zz - 9), s = Math.max(0, Math.abs(x) - 6.2);
    return -1.22 + Math.pow(h, 1.32) * 0.115 + Math.min(4.2, s * 0.17 * Math.min(1, Math.max(0, 5 - zz) / 8)) + Math.sin(x * 0.21 + zz * 0.13) * 0.25 * Math.min(1, s / 5);
  };
  const ground = (z0: number, z1: number) => {
    const nz = Math.round(z0 - z1);
    const g = new THREE.PlaneGeometry(130, z0 - z1, 130, nz);
    const bp = g.attributes.position;
    const uv = g.attributes.uv;
    for (let i = 0; i < bp.count; i++) {
      const x = bp.getX(i), zz = (z0 + z1) / 2 - bp.getY(i);
      bp.setXYZ(i, x, heightAt(x, zz) - (Math.abs(x) < 5.1 && zz > -11 ? 0.35 : 0), zz);
      uv.setXY(i, x / 6, zz / 6);
    }
    g.computeVertexNormals();
    const m = rm(1, 1);
    m.side = THREE.DoubleSide;
    return mesh(g, m, [0, 0, 0], false);
  };
  o.add(ground(17, -13));
  FAR.add(ground(-12, -73));
  for (let i = 0; i < 150; i++) {
    const x = (z() - 0.5) * 100, zz = -20 - z() * 45;
    if (Math.abs(x) < 3 && zz > -24) continue;
    const t = fir(3.6 + z() * 3.4, 100 + i);
    t.position.set(x, heightAt(x, zz) - 0.1, zz);
    FAR.add(t);
  }
  for (const [x, zz] of [[-12.6, -17], [-14.5, -19], [9.2, -16.5], [12.4, -18], [7.4, -18.5]]) {
    const t = fir(4.6, x * 7 + 200);
    t.position.set(x, heightAt(x, zz), zz);
    FAR.add(t);
  }
  const hut = (x: number, zz: number, s: number) => {
    const h = new THREE.Group(), w = matte("#a8622e"), d = matte("#5a3626");
    h.add(box(4, 2, 3, w, [0, 1, 0]), box(4.05, 0.7, 3.05, matte("#e6d6c0"), [0, 0.35, 0]));
    for (const q of [-1, 1]) {
      const r = box(2.75, 0.16, 3.9, d, [q * 1.12, 2.55, 0]);
      r.rotation.z = -q * 0.5;
      h.add(r);
    }
    for (const q of [-1, 1]) h.add(box(0.7, 0.75, 0.1, matte("#f8e6b0"), [q * 1, 1.25, 1.52]));
    h.position.set(x, heightAt(x, zz), zz);
    h.scale.setScalar(s);
    h.rotation.y = 0.35;
    return h;
  };
  FAR.add(hut(-10.4, -20, 1), hut(14, -30, 1.1), hut(-17, -28, 1.1));
  const flagPole = (x: number, a: number, c: string) => {
    const gr = new THREE.Shape();
    void gr;
    const t = new THREE.Group();
    t.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 5.6, 8), steel, [0, 2.8, 0]), mesh(new THREE.PlaneGeometry(0.95, 1.5), new THREE.MeshStandardMaterial({ color: c, side: THREE.DoubleSide, roughness: 0.9 }), [0.5, 4.75, 0]));
    t.position.set(x, heightAt(x, a), a);
    return t;
  };
  o.add(flagPole(6.5, -13.5, "#12a08e"), flagPole(8.5, -12.5, "#f2b81f"), flagPole(11, -13.5, "#e2453c"), flagPole(-8.5, -13, "#f2b81f"));
  {
    const c = new THREE.CatmullRomCurve3([v3([6, 4.3, -12]), v3([9, 3.4, -12]), v3([12.5, 4.4, -12])]);
    o.add(mesh(new THREE.TubeGeometry(c, 40, 0.014, 6), steel));
    const wf = ["#e2453c", "#f2b81f", "#ffffff", "#2f6fd0", "#2f9e5b"];
    for (let i = 1; i < 20; i++) {
      const s = new THREE.Shape();
      s.moveTo(-0.13, 0);
      s.lineTo(0.13, 0);
      s.lineTo(0, -0.3);
      const m = mesh(new THREE.ShapeGeometry(s), new THREE.MeshStandardMaterial({ color: wf[i % 5], side: THREE.DoubleSide }));
      m.position.copy(c.getPointAt(i / 20));
      o.add(m);
    }
  }
  // Crowd on the slope at the right.
  const people: { g: THREE.Group; y: number; a: number; w: number; h: number }[] = [];
  const zt = crowdTextures(28), flags = ["#f08a2c", "#e2453c", "#2f6fd0", "#f2c230", "#12a08e"];
  let number = 0;
  for (let r = 0; r < 10; r++) for (let i = 0; i < 19; i++) {
    const x = 5.5 + i * 0.55 + (r % 2) * 0.27 + (z() - 0.5) * 0.18, zz = -3.5 - r * 0.9 + (z() - 0.5) * 0.25;
    if (x < 5.6 + r * 0.06) continue;
    const k = miniCard(zt[(number++ * 7 + r) % 28], 0.5);
    const y = -1.22 + r * 0.33 + Math.max(0, x - 6.2) * 0.06;
    k.position.set(x, y, zz);
    k.scale.setScalar(0.94 + z() * 0.12);
    const pg = new THREE.Group();
    pg.position.copy(k.position);
    k.position.set(0, 0, 0);
    pg.add(k);
    o.add(pg);
    people.push({ g: pg, y, a: z() * 6.28, w: 8 + z() * 7, h: 0.03 + z() * 0.07 });
    if (z() > 0.62) {
      const f = new THREE.Group();
      f.add(mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.75, 6), matte("#c98a4a"), [0, 0.3, 0]), mesh(new THREE.PlaneGeometry(0.34, 0.23), new THREE.MeshBasicMaterial({ color: flags[(z() * 5) | 0], side: THREE.DoubleSide, toneMapped: false }), [0.18, 0.56, 0]));
      f.position.set(-0.32, 1.42, 0.02);
      f.rotation.z = (z() - 0.5) * 0.7;
      pg.add(f);
    }
  }
  for (let r = 0; r < 10; r++) o.add(box(11, 0.36, 0.95, matte("#5da02c"), [11.2, -1.4 + r * 0.33, -3.5 - r * 0.9], 0.03));
  // Mountains.
  for (const [x, zz, h, w] of [[-34, -75, 30, 26], [-12, -88, 24, 26], [16, -92, 27, 28], [42, -78, 32, 26]]) {
    const g = new THREE.ConeGeometry(w, h, 40, 22), p = g.attributes.position, q = random(Math.abs(x) + 3);
    const a = q() * 6;
    for (let i = 0; i < p.count; i++) {
      const k = Math.atan2(p.getZ(i), p.getX(i));
      const y = p.getY(i) / h + 0.5;
      const e = 1 + 0.16 * Math.sin(k * 5 + a + y * 4) + 0.1 * Math.sin(k * 11 + a * 2 - y * 9) + 0.06 * Math.sin(k * 23 + y * 22);
      p.setXYZ(i, p.getX(i) * e, p.getY(i), p.getZ(i) * e);
    }
    g.computeVertexNormals();
    FAR.add(mesh(g, matte("#b3b2be"), [x, h / 2 - 3, zz], false));
  }
  const spray = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 8, 6), new THREE.MeshBasicMaterial({ color: "#ffffff", toneMapped: false }), 90);
  spray.frustumCulled = false;
  spray.userData.noShade = true;
  o.add(spray);
  const sz = Array.from({ length: 90 }, (_, i) => ({ l: i % 3, a: 0.25 + z() * 2.64, v: 1.2 + z() * 2.3, r: 0.006 + z() * 0.011 }));
  const puff = Array.from({ length: 24 }, (_, i) => {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: cloud, transparent: true, depthWrite: false, toneMapped: false }));
    sp.renderOrder = 9;
    sp.userData.noShade = true;
    o.add(sp);
    return { sp, l: i % 3, s: i % 2 ? 1 : -1, v: 0.5 + z() * 0.9, r: 0.18 + z() * 0.2, y: z() };
  });
  const LEAPS = [{ a: -0.2, b: 0.3, from: 3.2, to: 2, h: 0.7, kind: 1 }, { a: 0.86, b: 1.26, from: 2, to: 1, h: 0.6, kind: -1 }, { a: 1.72, b: 2.24, from: 1, to: 0, h: 0.92, kind: 0 }];
  const M4 = new THREE.Matrix4();
  const move = (t: number) => {
    ST.forEach((s) => s.userData.move(t));
    wt.offset.set(t * 0.05, t * 0.11);
    for (const p of people) {
      p.g.position.y = p.y + Math.abs(Math.sin(t * p.w * 0.5 + p.a)) * p.h;
      p.g.rotation.z = Math.sin(t * p.w * 0.5 + p.a) * 0.07;
    }
    for (const q of roll) {
      let w = Math.sin(t * 1.7 + q.i * 1.3 + q.s) * 0.05;
      if (q.s < 0) {
        if (q.i === 2 && t > 0.3) w += Math.min(t - 0.3, 0.56) * 6.2 + 0.9 * (1 - Math.exp(-Math.max(0, t - 0.86) * 2.4));
        if (q.i === 1 && t > 1.26) w += 0.75 * Math.exp(-(t - 1.26) * 2.4) * Math.sin((t - 1.26) * 12.5);
        if (q.i === 0 && t > 2.24) w += 0.42 * Math.exp(-(t - 2.24) * 3) * Math.sin((t - 2.24) * 12.5);
      }
      if (q.s > 0 && q.i === 0) w += Math.sin(t * 8.2) * 0.3;
      q.o.rotation.y = q.b + w;
    }
    sz.forEach((q, i) => {
      const s = LEAPS[q.l], d = t - s.b, on = d > 0 && d < 0.6, r = on ? q.r * (1 - d / 0.66) : 0;
      spray.setMatrixAt(i, M4.makeScale(r, r * 1.2, r).setPosition(-1.72 + Math.cos(q.a) * q.v * d, 0.03 + Math.sin(q.a) * q.v * d - 5.2 * d * d, -SP * s.to + 0.14));
    });
    spray.instanceMatrix.needsUpdate = true;
    for (const q of puff) {
      const s = LEAPS[q.l], d = t - s.b, on = d > 0 && d < 0.42;
      q.sp.visible = on;
      if (on) {
        q.sp.position.set(-1.72 + q.s * (0.16 + q.v * d * 1.2), 0.05 + q.y * 0.08 + d * 0.22, -SP * s.to + 0.13);
        q.sp.scale.set(q.r * (1 + d * 4), q.r * (0.6 + d * 1.8), 1);
        (q.sp.material as THREE.SpriteMaterial).opacity = 0.75 * (1 - d / 0.42);
      }
    }
  };
  return { near: o, far: FAR, /** jets that belong to this place */ jets: ST, /** t = seconds, the runner lands at 0.3, 1.26 and 2.24 */ move };
};
