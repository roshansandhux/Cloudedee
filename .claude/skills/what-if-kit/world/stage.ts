// The stage renders one moment of a film: soft distance, sun with real shadows, contact shadows, smooth edges, motion blur.
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { GTAOPass } from "three/examples/jsm/postprocessing/GTAOPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { FullScreenQuad } from "three/examples/jsm/postprocessing/Pass.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { HEAD } from "../characters/figure";
import { BX, BY, U } from "../characters/pen";
import { shotAt, type Film, type Shot, type V3 } from "./film";
import { World } from "./world";

const UV = "varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0., 1.); }";
const BLUR = `uniform sampler2D t; uniform vec2 d; uniform vec3 m; varying vec2 u;
void main(){ vec4 c = vec4(0.); float s = 0.;
  for (int i = -8; i <= 8; i++) { float w = exp(-float(i*i) / 26.); c += texture2D(t, u + d * float(i)) * w; s += w; }
  gl_FragColor = vec4(c.rgb / s * m, 1.); }`;
const ADD = "uniform sampler2D t; uniform float g; varying vec2 u; void main(){ gl_FragColor = vec4(texture2D(t, u).rgb * g, 1.); }";
/** normals of a card, only where something is drawn */
const CARD_V = `varying vec2 u; varying vec3 n;
void main(){ u = uv; n = normalMatrix * normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`;
const CARD_F = `uniform sampler2D t; varying vec2 u; varying vec3 n;
void main(){ if (texture2D(t, u).a < .5) discard; vec3 k = normalize(n); if (k.z < 0.) k = -k; gl_FragColor = vec4(k * .5 + .5, 1.); }`;

/** samples = smoothness and motion blur, crop = zoom into a point of the picture (0 to 1) with real detail */
export type Quality = { samples?: number; crop?: { x: number; y: number; zoom: number } };
/** A spot worth looking at: where it is in the picture (0 to 1) and how many pixels one head has there. */
export type Spot = { actor: number; name: string; x: number; y: number; head: number };

export class Stage {
  readonly canvas = document.createElement("canvas");
  private r: THREE.WebGLRenderer;
  /** one world for each build function, made when its first shot is needed */
  private places: { world: World; shots: Partial<Record<string, Shot>>; composer: EffectComposer }[] = [];
  private world!: World;
  private composer!: EffectComposer;
  private cards: THREE.Mesh[] = [];
  private cardNormals = new Map<THREE.Mesh, THREE.ShaderMaterial>();
  private areas = new Map<string, { center: V3; radius: number }>();
  private a: THREE.WebGLRenderTarget;
  private b: THREE.WebGLRenderTarget;
  private soft: THREE.WebGLRenderTarget;
  private sum: THREE.WebGLRenderTarget;
  private blur = new THREE.ShaderMaterial({
    uniforms: { t: { value: null }, d: { value: new THREE.Vector2() }, m: { value: new THREE.Vector3(1, 1, 1) } },
    vertexShader: UV,
    fragmentShader: BLUR,
    depthTest: false,
    depthWrite: false,
  });
  private addUp = new THREE.ShaderMaterial({
    uniforms: { t: { value: null }, g: { value: 1 } },
    vertexShader: UV,
    fragmentShader: ADD,
    blending: THREE.CustomBlending,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.OneFactor,
    depthTest: false,
    depthWrite: false,
  });
  private blurQuad = new FullScreenQuad(this.blur);
  private addQuad = new FullScreenQuad(this.addUp);

  constructor(private film: Film, readonly width: number, readonly height: number) {
    const r = (this.r = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, preserveDrawingBuffer: true }));
    r.setPixelRatio(1);
    r.setSize(width, height, false);
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFSoftShadowMap;
    r.toneMapping = THREE.NoToneMapping;
    const target = (samples = 0) => new THREE.WebGLRenderTarget(width, height, { type: THREE.HalfFloatType, samples });
    this.a = target(4);
    this.b = target();
    this.soft = target();
    this.sum = target();
  }

  /** Find the shot and switch to its world. */
  private go(name: string): Shot {
    const list = Array.isArray(this.film.build) ? this.film.build : [this.film.build];
    for (let i = 0; i < list.length; i++) {
      if (!this.places[i]) {
        const world = new World();
        world.camera.aspect = this.width / this.height;
        const shots = list[i](world);
        world.far.traverse((o) => o.layers.set(1));
        this.places[i] = { world, shots, composer: this.passes(world) };
      }
      const shot = this.places[i].shots[name];
      if (!shot) continue;
      this.world = this.places[i].world;
      this.composer = this.places[i].composer;
      return shot;
    }
    throw new Error(`The cut list has a shot "${name}", but build() does not return it.`);
  }

  /** Picture, contact shadows, output. */
  private passes(world: World) {
    const { scene, camera } = world;
    const c = new EffectComposer(this.r, new THREE.WebGLRenderTarget(this.width, this.height, { type: THREE.HalfFloatType, samples: 8 }));
    const ao = new GTAOPass(scene, camera, this.width, this.height);
    c.setPixelRatio(1);
    c.setSize(this.width, this.height);
    ao.updateGtaoMaterial({ ...world.contact, distanceExponent: 1.2, scale: 1.15, samples: 24, distanceFallOff: 1, screenSpaceRadius: false });
    ao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, radiusExponent: 2, rings: 2, samples: 16 });
    ao.blendIntensity = 0.75;
    // Trap 1: the background picture and see-through things (water, spray) must be hidden here,
    // otherwise a dark box or hard edges appear.
    const render = ao.render.bind(ao);
    ao.render = (...args: Parameters<typeof render>) => {
      const background = scene.background;
      const hidden: THREE.Object3D[] = [];
      this.cards = [];
      scene.traverseVisible((o) => {
        if (o.userData.noShade) hidden.push(o);
        else if (o.userData.card) this.cards.push(o as THREE.Mesh);
      });
      scene.background = null;
      for (const o of hidden) o.visible = false;
      render(...args);
      for (const o of hidden) o.visible = true;
      scene.background = background;
    };
    // Trap 2: a card is a rectangle. Only the drawn shape may count, otherwise a faint box stands around the feet.
    const raw = ao as unknown as { renderOverride: (r: THREE.WebGLRenderer, m: THREE.Material, t: THREE.WebGLRenderTarget, c?: number, a?: number) => void };
    const override = raw.renderOverride.bind(ao);
    raw.renderOverride = (...args) => {
      const { cards, r } = this;
      for (const q of cards) q.visible = false;
      override(...args);
      for (const q of cards) q.visible = true;
      if (!cards.length) return;
      const materials = cards.map((q) => q.material);
      const clear = r.autoClear, shadows = r.shadowMap.autoUpdate;
      for (const q of cards) {
        q.material = this.normalsOf(q);
        q.layers.enable(2);
      }
      r.autoClear = false;
      r.shadowMap.autoUpdate = false;
      camera.layers.set(2);
      r.setRenderTarget(args[2]);
      r.render(scene, camera);
      camera.layers.set(0);
      r.autoClear = clear;
      r.shadowMap.autoUpdate = shadows;
      cards.forEach((q, i) => (q.material = materials[i]));
    };
    c.addPass(new RenderPass(scene, camera));
    c.addPass(ao);
    c.addPass(new OutputPass());
    c.renderToScreen = false;
    return c;
  }
  private normalsOf(q: THREE.Mesh) {
    let m = this.cardNormals.get(q);
    if (!m) {
      const map = (q.material as THREE.MeshBasicMaterial).map;
      m = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { t: { value: map } }, vertexShader: CARD_V, fragmentShader: CARD_F });
      this.cardNormals.set(q, m);
    }
    return m;
  }

  /** The area with sharp shadows. It is the same for the whole shot, so shadows do not crawl. */
  private area(name: string, s: Shot, seconds: number) {
    let a = s.shadow ?? this.areas.get(name);
    if (!a) {
      const cams = [0, 0.5, 1].map((k) => s.camera(k * seconds, k));
      const center = [0, 1, 2].map((i) => cams.reduce((q, x) => q + x.to[i], 0) / 3) as V3;
      const far = (p: V3, q: V3) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
      a = { center, radius: Math.min(45, Math.max(...cams.map((x) => far(x.to, center) + 0.8 * far(x.from, x.to))) + 5) };
      this.areas.set(name, a);
    }
    return a;
  }

  /** One sample of one moment. */
  private once(T: number, late: number, jitter: [number, number], q: Quality) {
    const at = shotAt(this.film, T), shot = this.go(at.name), k = at.t / at.seconds;
    const { world, r, width: W, height: H } = this;
    const c = shot.camera(at.t, k), cam = world.camera, zoom = q.crop?.zoom ?? 1;
    cam.position.set(...c.from);
    cam.lookAt(...c.to);
    if (c.roll) cam.rotateZ((c.roll * Math.PI) / 180);
    cam.fov = c.lens ?? 40;
    const x = q.crop ? q.crop.x * W * zoom - W / 2 : 0, y = q.crop ? q.crop.y * H * zoom - H / 2 : 0;
    cam.setViewOffset(W * zoom, H * zoom, x + jitter[0], y + jitter[1], W, H);
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld();

    const { center, radius } = this.area(at.name, shot, at.seconds), light = world.light, sc = light.shadow.camera;
    light.target.position.set(...center);
    light.position.copy(world.sunFrom).multiplyScalar(47.6).add(light.target.position);
    if (sc.right !== radius) {
      light.shadow.normalBias = 0.0022 * radius;
      light.shadow.bias = -0.00002 * radius;
      sc.left = sc.bottom = -radius;
      sc.right = sc.top = radius;
      sc.near = 1;
      sc.far = 110;
      sc.updateProjectionMatrix();
    }

    world.tick(T);
    shot.play?.(at.t, k, late);

    // the far world on its own, softened, then used as the background
    const px = ((shot.soft ?? 1.2) * 0.55 * zoom * Math.max(W, H)) / 1920;
    const pass = (from: THREE.WebGLRenderTarget, to: THREE.WebGLRenderTarget, dx: number, dy: number, tint: V3) => {
      this.blur.uniforms.t.value = from.texture;
      this.blur.uniforms.d.value.set(dx, dy);
      this.blur.uniforms.m.value.set(...tint);
      r.setRenderTarget(to);
      this.blurQuad.render(r);
    };
    cam.layers.set(1);
    world.scene.background = null;
    r.setRenderTarget(this.a);
    r.clear();
    r.render(world.scene, cam);
    pass(this.a, this.b, px / W, 0, [1, 1, 1]);
    pass(this.b, this.soft, 0, px / H, shot.farTint ?? world.farTint);
    r.setRenderTarget(null);
    cam.layers.set(0);
    world.scene.background = this.soft.texture;
    this.composer.render();
  }

  /**
   * Draw the moment T (seconds in the film) into the canvas.
   * Several samples per frame, each a tiny bit later and shifted, give motion blur and smooth lines.
   */
  render(T: number, q: Quality = {}) {
    const { r } = this;
    const n = q.samples ?? 8, fps = this.film.fps ?? 30, shot = shotAt(this.film, T), last = shot.from + shot.seconds - 1e-4;
    r.setRenderTarget(this.sum);
    r.setClearColor(0x000000, 0);
    r.clear();
    for (let i = 0; i < n; i++) {
      const jitter: [number, number] = n > 1 ? [((i * 0.7548777) % 1) - 0.5, ((i * 0.5698403) % 1) - 0.5] : [0, 0];
      const late = ((i / n) * (this.film.shutter ?? 0.2)) / fps;
      this.once(Math.min(last, T + late), late, jitter, q);
      this.addUp.uniforms.t.value = this.composer.readBuffer.texture;
      this.addUp.uniforms.g.value = 1 / n;
      r.autoClear = false;
      r.setRenderTarget(this.sum);
      this.addQuad.render(r);
      r.autoClear = true;
    }
    r.setRenderTarget(null);
    this.addUp.uniforms.t.value = this.sum.texture;
    this.addUp.uniforms.g.value = 1;
    r.clear();
    this.addQuad.render(r);
  }

  /** Faces, hands and shoes of everybody in the last picture. */
  spots(): Spot[] {
    const cam = this.world.camera;
    const out: Spot[] = [];
    this.world.actors.forEach((a, i) => {
      if (!a.mesh.visible) return;
      a.mesh.updateMatrixWorld();
      const put = (x: number, y: number) => a.mesh.localToWorld(new THREE.Vector3(((x - BX) / U) * HEAD, ((BY - y) / U) * HEAD, 0)).project(cam);
      for (const m of a.marks) {
        const p = put(m.x, m.y), q = put(m.x, m.y - U), x = p.x / 2 + 0.5, y = 0.5 - p.y / 2;
        if (p.z > 1 || x < 0 || x > 1 || y < 0 || y > 1) continue;
        out.push({ actor: i, name: m.name, x, y, head: Math.hypot(((q.x - p.x) * this.width) / 2, ((q.y - p.y) * this.height) / 2) });
      }
    });
    return out;
  }
}
