// Water of the course: jets whose target can move, and the basin.
import * as THREE from "three";
import { random } from "../../characters/pen";
import { painted as picture } from "../blocks";
import { v3, type V } from "./parts";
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
let TX: THREE.Texture[] | null = null;
const pictures = () => (TX ??= [shred(5, 0.3), shred(23), shred(47, 1.5), shred(71, 0.35)]);
const shift = (n: number, tex: THREE.Texture, color: string) => {
  const g = new THREE.PlaneGeometry(1, 1), alpha = new THREE.InstancedBufferAttribute(new Float32Array(n), 1);
  alpha.setUsage(THREE.DynamicDrawUsage);
  g.setAttribute("al", alpha);
  const m = new THREE.InstancedMesh(g, new THREE.ShaderMaterial({ uniforms: { t: { value: tex }, c: { value: new THREE.Color(color) } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, vertexShader: "attribute float al; varying float a; varying vec2 u; void main(){ a = al; u = uv; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }", fragmentShader: "uniform sampler2D t; uniform vec3 c; varying float a; varying vec2 u; void main(){ gl_FragColor = vec4(c, texture2D(t, u).a * a); }" }), n);
  m.frustumCulled = false;
  return { m, alpha };
};
/** Jet from a. target(t) gives the point where it lands, the height of the arc and its strength. eye = place of the camera. */
export const jet = (a: V, target: (t: number) => { p: V; high: number; on: number }, half: number, eye: THREE.Vector3, s: number, pace = 1, mist = 1) => {
  const T4 = pictures();
  const o = new THREE.Group();
  const z = random(s * 31 + 7);
  const A0 = v3(a);
  const Z = (t: number) => { const q = target(t); return { B: v3(q.p), h: q.high, on: q.on }; };
  // every bit of water flies to the target that was valid when it left the nozzle, so the jet bends when it swings
  const f = (u: number, t: number, q: THREE.Vector3) => {
    const k = Z(t - u * 0.55);
    return q.copy(A0).lerp(k.B, u).setY(a[1] + (k.B.y - a[1]) * u + 4 * k.h * u * (1 - u));
  };
  const reach = A0.distanceTo(Z(0).B);
  const n = Math.round(Math.max(3, reach) * 17);
  const p = new THREE.Vector3();
  const p1 = new THREE.Vector3();
  const p2 = new THREE.Vector3();
  const d = new THREE.Vector3();
  const up = new THREE.Vector3();
  const bl = new THREE.Vector3();
  const M4 = new THREE.Matrix4();
  const L = [{ ...shift(n, T4[0], "#7fb4d8"), k: 0 }, { ...shift(n, T4[1], "#eaf6ff"), k: 1 }, { ...shift(Math.round(n * 0.8), T4[2], "#ffffff"), k: 2 }];
  L.forEach((l, i) => { l.m.renderOrder = 6 + i; o.add(l.m); });
  const D = L.map((l) => Array.from({ length: l.m.count }, () => ({ p: z(), v: 0.92 + z() * 0.16, q: z() + z() - 1, l: 0.7 + z() * 0.7, f: z() > 0.5 ? 1 : -1, alpha: 0.5 + z() * 0.5 })));
  const nt = 80;
  const tr = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 8, 6), new THREE.MeshBasicMaterial({ color: "#ffffff", toneMapped: false, transparent: true, opacity: 0.75, depthWrite: false }), nt);
  const T = Array.from({ length: nt }, () => ({ p: z(), x: z() - 0.5, y: z() - 0.4, q: z() - 0.5, r: 0.0035 + z() * 0.0075 }));
  tr.frustumCulled = false;
  o.add(tr);
  const gi = Array.from({ length: 18 }, (_, i) => {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: T4[3], transparent: true, depthWrite: false, toneMapped: false }));
    sp.renderOrder = 9;
    o.add(sp);
    return { sp, p: i / 18, x: z() - 0.5, y: z(), q: z() - 0.5, r: 0.34 + z() * 0.34 };
  });
  o.userData.move = (t: number) => {
    L.forEach((l, i) => {
      D[i].forEach((e, j) => {
        const u = (e.p + (t + 5) * e.v * pace * 1.12) % 1;
        f(u, t, p);
        f(Math.min(1, u + 0.012), t, p1);
        f(Math.max(0, u - 0.012), t, p2);
        d.copy(p1).sub(p2).normalize();
        bl.copy(eye).sub(p).normalize();
        up.crossVectors(bl, d).normalize();
        if (up.y < 0) up.negate();
        const w = half * (0.3 + 0.95 * Math.pow(u, 0.75));
        p.addScaledVector(up, e.q * w * 0.44 - (l.k === 0 ? w * 0.13 : l.k === 2 ? -w * 0.07 : 0));
        M4.makeBasis(d.clone().multiplyScalar(e.l * (0.6 + u * 0.6)), up.clone().multiplyScalar(w * (l.k === 2 ? 0.7 : 0.95) * e.f), bl).setPosition(p);
        l.m.setMatrixAt(j, M4);
        l.alpha.array[j] = Math.min(1, Z(t - u * 0.55).on * [0.26, 0.42, 0.62][l.k]) * e.alpha * Math.min(1, u * 16) * (1 - Math.pow(u, 5) * 0.55);
      });
      l.m.instanceMatrix.needsUpdate = true;
      l.alpha.needsUpdate = true;
    });
    T.forEach((e, i) => {
      const u = (e.p + (t + 5) * pace * 1.2) % 1.2, v = Math.max(0, u - 1);
      f(Math.min(1, u), t, p);
      p.x += e.x * (half * 1.6 * u + v * 3.4);
      p.y += e.y * half * 1.5 * u + v * (2.2 + e.y * 2.4) - v * v * 15;
      p.z += e.q * (half * u + v * 2);
      const r = u < 0.06 ? 0 : e.r * Math.min(1, Z(t - u * 0.55).on);
      tr.setMatrixAt(i, M4.makeScale(r, r * 1.3, r).setPosition(p));
    });
    tr.instanceMatrix.needsUpdate = true;
    f(1, t, p1);
    const cloudSize = 0.45 + 0.55 * Math.min(1, mist);
    for (const e of gi) {
      const u = (e.p + (t + 5) * 1.7) % 1;
      e.sp.position.set(p1.x + e.x * (0.3 + u * 0.8), p1.y + 0.05 + u * (0.2 + e.y * 0.4), p1.z + e.q * (0.3 + u * 0.7));
      e.sp.scale.set(e.r * (0.8 + u * 1.7) * cloudSize, e.r * (0.7 + u * 1.2) * cloudSize, 1);
      (e.sp.material as THREE.SpriteMaterial).opacity = Math.min(1.2, Z(t - 0.55).on) * 0.72 * mist * (1 - u) * Math.min(1, u * 8);
    }
  };
  o.userData.noShade = true;
  o.userData.move(0);
  return o;
};
/** Water surface with a moving net of light. */
export const basin = (w: number, l: number, x: number, y: number, zm: number) => {
  const u = { time: { value: 0 } }, m = new THREE.MeshStandardMaterial({ color: "#19cdf3", roughness: 0.28 });
  m.onBeforeCompile = (s) => {
    s.uniforms.time = u.time;
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec2 spot;").replace("#include <begin_vertex>", "#include <begin_vertex>\nspot = position.xy;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>\nvarying vec2 spot; uniform float time;
      vec2 seed2(vec2 p){ return fract(sin(vec2(dot(p, vec2(127.1,311.7)), dot(p, vec2(269.5,183.3)))) * 43758.5453); }
      float net(vec2 p, float t){ vec2 i = floor(p), f = fract(p); float a = 9., b = 9.; for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) { vec2 g = vec2(float(x), float(y)), o = .5 + .42 * sin(t + 6.2831 * seed2(i + g)); float d = length(g + o - f); if (d < a) { b = a; a = d; } else if (d < b) b = d; } return b - a; }`)
      .replace("#include <color_fragment>", `#include <color_fragment>\n{ vec2 q = spot * vec2(1.25, .95); vec2 w = q + .42 * vec2(sin(q.y * 2.1 + time * 1.3) + .5 * sin(q.y * 4.7 - time), cos(q.x * 1.9 - time) + .5 * sin(q.x * 5.1 + time)); float n = net(w * .8, time * 1.2), br = .5 + .5 * sin(q.x * .8 + q.y * .6 + time * .5 + sin(q.y * 1.7)), mask = smoothstep(.1, .9, .5 + .5 * sin(q.x * 1.7 + sin(q.y * 1.3 + time * .4) * 2.)); diffuseColor.rgb = mix(vec3(.012,.64,.92), vec3(.03,.80,1.), br); float l = (1. - smoothstep(.0, .045, n)) * mask; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.45,1.,1.), l * .52); }`);
  };
  const o = new THREE.Mesh(new THREE.PlaneGeometry(w, l), m);
  o.rotation.x = -Math.PI / 2;
  o.position.set(x, y, zm);
  o.receiveShadow = true;
  o.userData.move = (t: number) => { u.time.value = t + 3; };
  return o;
};
