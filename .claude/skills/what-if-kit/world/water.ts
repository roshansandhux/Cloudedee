// Water: a surface with a moving net of light, splashes, a jet, and floating ice.
import * as THREE from "three";
import { random } from "../characters/pen";
import { painted, solid } from "./blocks";
import type { V3 } from "./film";
import { noise } from "./nature";
import type { World } from "./world";

/** Water surface w x l meters. It moves by itself. */
export const water = (w: World, size: [number, number], at: V3, deep = "#03a3eb", light = "#08ccff", net = "#73ffff") => {
  const time = { value: 0 }, m = new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.28 });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { time, deep: { value: new THREE.Color(deep) }, light: { value: new THREE.Color(light) }, net: { value: new THREE.Color(net) } });
    s.vertexShader = s.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec2 spot;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nspot = position.xy;");
    s.fragmentShader = s.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
        varying vec2 spot; uniform float time; uniform vec3 deep, light, net;
        vec2 seed2(vec2 p){ return fract(sin(vec2(dot(p, vec2(127.1,311.7)), dot(p, vec2(269.5,183.3)))) * 43758.5453); }
        float cells(vec2 p, float t){ vec2 i = floor(p), f = fract(p); float a = 9., b = 9.;
          for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) { vec2 g = vec2(float(x), float(y)), o = .5 + .42 * sin(t + 6.2831 * seed2(i + g));
            float d = length(g + o - f); if (d < a) { b = a; a = d; } else if (d < b) b = d; } return b - a; }`,
      )
      .replace(
        "#include <color_fragment>",
        `#include <color_fragment>
        { vec2 q = spot * vec2(1.25, .95), w = q + .42 * vec2(sin(q.y * 2.1 + time * 1.3) + .5 * sin(q.y * 4.7 - time), cos(q.x * 1.9 - time) + .5 * sin(q.x * 5.1 + time));
          float n = cells(w * .8, time * 1.2), wide = .5 + .5 * sin(q.x * .8 + q.y * .6 + time * .5 + sin(q.y * 1.7));
          float some = smoothstep(.1, .9, .5 + .5 * sin(q.x * 1.7 + sin(q.y * 1.3 + time * .4) * 2.));
          diffuseColor.rgb = mix(deep, light, wide); diffuseColor.rgb = mix(diffuseColor.rgb, net, (1. - smoothstep(.0, .045, n)) * some * .52); }`,
      );
  };
  const o = solid(new THREE.PlaneGeometry(...size), m, at, false);
  o.rotation.x = -Math.PI / 2;
  w.each((T) => (time.value = T + 3));
  return w.add(o);
};

let sprayPicture: THREE.CanvasTexture | undefined;
const spray = () =>
  (sprayPicture ??= painted(256, 256, (g) => {
    const z = random(71);
    for (let i = 0; i < 34; i++) {
      const a = z() * 6.283, q = Math.sqrt(z()), r = 14 + z() * 34 * (1.2 - q), x = 128 + Math.cos(a) * q * 78, y = 128 + Math.sin(a) * q * 62, k = g.createRadialGradient(x, y, 0, x, y, r);
      k.addColorStop(0, `rgba(255,255,255,${0.12 + z() * 0.2})`);
      k.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = k;
      g.fillRect(x - r, y - r, 2 * r, 2 * r);
    }
  }));
/** Splash: show(t) with t = seconds since the hit. size 1 = a person falls in. */
export const splash = (w: World, at: V3, size = 1, seed = 1) => {
  const z = random(seed * 211 + 5), o = new THREE.Group(), n = 150, M = new THREE.Matrix4();
  const drops = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 10, 8), new THREE.MeshBasicMaterial({ color: "#f4fdff" }), n);
  const D = Array.from({ length: n }, () => ({ a: z() * 6.283, out: 0.4 + z() * 1.7, up: 2.4 + z() * 4.6, r: 0.014 + z() * z() * 0.05, w: z() * 0.05 }));
  const puffs = Array.from({ length: 22 }, (_, i) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: spray(), transparent: true, depthWrite: false }));
    s.renderOrder = 9;
    o.add(s);
    return { s, a: (i / 22) * 6.283 + z() * 0.4, out: 0.3 + z() * 0.8, up: 0.5 + z() * 2.2, r: 0.5 + z() * 0.7 };
  });
  const rings = [0, 0.16].map((late) => {
    const r = new THREE.Mesh(new THREE.RingGeometry(0.86, 1, 64), new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, depthWrite: false }));
    r.rotation.x = -Math.PI / 2;
    r.position.y = 0.02;
    o.add(r);
    return { r, late };
  });
  drops.frustumCulled = false;
  o.add(drops);
  o.position.set(...at);
  o.scale.setScalar(size);
  o.userData.noShade = true;
  w.add(o);
  const show = (t: number) => {
    o.visible = t > 0 && t < 1.6;
    if (!o.visible) return;
    D.forEach((d, i) => {
      const s = Math.max(0, t - d.w), y = d.up * s - 4.9 * s * s, r = y > -0.05 ? d.r : 0;
      drops.setMatrixAt(i, M.makeScale(r, r * 1.35, r).setPosition(Math.cos(d.a) * (0.2 + d.out * s), y, Math.sin(d.a) * (0.2 + d.out * s)));
    });
    drops.instanceMatrix.needsUpdate = true;
    for (const p of puffs) {
      const k = t / 0.85, up = p.up * t - 2.6 * t * t;
      p.s.position.set(Math.cos(p.a) * (0.25 + p.out * t), 0.12 + Math.max(0, up), Math.sin(p.a) * (0.25 + p.out * t));
      p.s.scale.setScalar(p.r * (0.7 + 1.6 * k));
      p.s.material.opacity = Math.max(0, 0.95 * (1 - k)) * Math.min(1, t * 20);
    }
    for (const { r, late } of rings) {
      const k = Math.max(0, t - late);
      r.scale.setScalar(0.3 + 2.2 * Math.sqrt(k));
      r.material.opacity = k > 0 ? Math.max(0, 0.75 * (1 - k / 1.2)) : 0;
    }
  };
  w.each(() => (o.visible = false)); // stays away until a shot shows it
  return { show };
};

/** White rings where something stands or swims in the water. show(at, radius, t) */
export const ripples = (w: World) => {
  const rings = [0, 0.5].map((shift) => {
    const r = new THREE.Mesh(new THREE.RingGeometry(0.9, 1, 48), new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, depthWrite: false }));
    r.rotation.x = -Math.PI / 2;
    r.userData.noShade = true;
    w.add(r);
    return { r, shift };
  });
  w.each(() => rings.forEach(({ r }) => (r.visible = false)));
  return {
    show: (at: V3, radius: number, t: number) =>
      rings.forEach(({ r, shift }) => {
        const k = (t * 0.7 + shift) % 1;
        r.visible = true;
        r.position.set(at[0], at[1] + 0.012, at[2]);
        r.scale.setScalar(radius * (1 + 0.55 * k));
        r.material.opacity = 0.75 * (1 - k) * Math.min(1, k * 6);
      }),
  };
};

/** Flat piece of floating ice, top at y = 0. r = half width. */
export const iceFloe = (r = 1.4, seed = 1, thick = 0.5) => {
  const n = 26, rim = Array.from({ length: n }, (_, i): [number, number] => { const a = (i / n) * 6.283, k = r * (0.86 + 0.2 * noise(Math.cos(a) * 1.6 + seed * 3, Math.sin(a) * 1.6, seed)); return [Math.cos(a) * k * 1.12, Math.sin(a) * k]; });
  const s = new THREE.Shape();
  const mid = (a: [number, number], b: [number, number]): [number, number] => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  s.moveTo(...mid(rim[n - 1], rim[0]));
  rim.forEach((p, i) => s.quadraticCurveTo(...p, ...mid(p, rim[(i + 1) % n])));
  const top = new THREE.ExtrudeGeometry(s, { depth: thick * 0.3, bevelEnabled: true, bevelSize: 0.07, bevelThickness: 0.07, bevelSegments: 4, curveSegments: 6 });
  const below = new THREE.ExtrudeGeometry(s, { depth: thick, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.05, bevelSegments: 2, curveSegments: 6 });
  const o = new THREE.Group();
  o.add(solid(top.rotateX(-Math.PI / 2).translate(0, -thick * 0.3 - 0.07, 0), new THREE.MeshStandardMaterial({ color: "#e4f5ff", roughness: 0.55 })));
  const ice = solid(below.rotateX(-Math.PI / 2).translate(0, -thick * 1.45, 0), new THREE.MeshStandardMaterial({ color: "#8fd8f5", roughness: 0.3 }));
  ice.scale.set(0.96, 1, 0.96);
  o.add(ice);
  return o;
};

/** Water jet from a to b in an arc. strength 0 to 1 can change over time. */
export const jet = (w: World, a: V3, b: V3, o: { arc?: number; wide?: number; seed?: number } = {}) => {
  const { arc = 0.3, wide = 0.36, seed = 3 } = o, z = random(seed * 31 + 7), A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), all = new THREE.Group(), M = new THREE.Matrix4();
  const flow = (u: number, q: THREE.Vector3) => q.copy(A).lerp(B, u).setY(a[1] + (b[1] - a[1]) * u + 4 * arc * u * (1 - u));
  const n = Math.round(A.distanceTo(B) * 17), map = painted(512, 192, (g) => {
    g.lineCap = "round";
    for (let i = 0; i < 90; i++) {
      const q = z() + z() - 1, y = 96 + q * 74, l = (60 + z() * 200) * (1.15 - Math.abs(q)), x = 256 + (z() - 0.5) * (470 - l) - l / 2, v = g.createLinearGradient(x, 0, x + l, 0);
      v.addColorStop(0, "rgba(255,255,255,0)");
      v.addColorStop(0.35, `rgba(255,255,255,${0.16 + z() * 0.5})`);
      v.addColorStop(1, "rgba(255,255,255,0)");
      g.strokeStyle = v;
      g.lineWidth = 1.2 + z() * z() * 8;
      g.beginPath();
      g.moveTo(x, y);
      g.quadraticCurveTo(x + l / 2, y + (z() - 0.5) * 16, x + l, y);
      g.stroke();
    }
  });
  // three layers: a cool shade behind, the body, white fibers in front
  const layers = [["#7fb4d8", 0.42], ["#eaf6ff", 0.62], ["#ffffff", 0.95]].map(([c, alpha], k) => {
    const g = new THREE.PlaneGeometry(1, 1), al = new THREE.InstancedBufferAttribute(new Float32Array(n), 1);
    g.setAttribute("al", al);
    const m = new THREE.InstancedMesh(g, new THREE.ShaderMaterial({ uniforms: { t: { value: map }, c: { value: new THREE.Color(c as string) } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, vertexShader: "attribute float al; varying float a; varying vec2 u; void main(){ a = al; u = uv; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }", fragmentShader: "uniform sampler2D t; uniform vec3 c; varying float a; varying vec2 u; void main(){ gl_FragColor = vec4(c, texture2D(t, u).a * a); }" }), n);
    m.frustumCulled = false;
    m.renderOrder = 6 + k;
    all.add(m);
    return { m, al, k, alpha: alpha as number, d: Array.from({ length: n }, () => ({ p: z(), v: 0.92 + z() * 0.16, q: z() + z() - 1, l: 0.7 + z() * 0.7, f: z() > 0.5 ? 1 : -1, al: 0.5 + z() * 0.5 })) };
  });
  const mist = Array.from({ length: 16 }, (_, i) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: spray(), transparent: true, depthWrite: false }));
    s.renderOrder = 9;
    all.add(s);
    return { s, p: i / 16, x: z() - 0.5, y: z(), r: 0.32 + z() * 0.3 };
  });
  all.userData.noShade = true;
  w.add(all);
  w.each(() => (all.visible = false));
  const p = new THREE.Vector3(), p1 = new THREE.Vector3(), p2 = new THREE.Vector3(), d = new THREE.Vector3(), up = new THREE.Vector3(), eye = new THREE.Vector3();
  const show = (t: number, strength = 1) => {
    all.visible = strength > 0.01;
    for (const l of layers) {
      l.d.forEach((e, j) => {
        const u = (e.p + (t + 5) * e.v * 1.12) % 1, h = wide * (0.3 + 0.95 * Math.pow(u, 0.75));
        flow(u, p);
        d.copy(flow(Math.min(1, u + 0.012), p1)).sub(flow(Math.max(0, u - 0.012), p2)).normalize();
        eye.copy(w.camera.position).sub(p).normalize();
        up.crossVectors(eye, d).normalize();
        if (up.y < 0) up.negate();
        p.addScaledVector(up, e.q * h * 0.44 - (l.k === 0 ? h * 0.13 : l.k === 2 ? -h * 0.07 : 0));
        M.makeBasis(d.clone().multiplyScalar(e.l * (0.6 + u * 0.6)), up.clone().multiplyScalar(h * (l.k === 2 ? 0.7 : 0.95) * e.f), eye).setPosition(p);
        l.m.setMatrixAt(j, M);
        l.al.array[j] = e.al * l.alpha * strength * Math.min(1, u * 16) * (1 - Math.pow(u, 5) * 0.55);
      });
      l.m.instanceMatrix.needsUpdate = true;
      l.al.needsUpdate = true;
    }
    for (const e of mist) {
      const u = (e.p + (t + 5) * 1.7) % 1;
      e.s.position.set(b[0] + e.x * (0.3 + u * 0.8), b[1] + 0.03 + u * (0.16 + e.y * 0.32), b[2] + 0.04);
      e.s.scale.set(e.r * (0.8 + u * 1.5), e.r * (0.6 + u * 0.9), 1);
      e.s.material.opacity = 0.85 * strength * (1 - u) * Math.min(1, u * 8);
    }
  };
  return { show };
};
