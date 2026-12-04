// 3D kit for Finn Sticks (Remotion + react-three-fiber): characters, camera, textures, helpers.
import React, { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { continueRender, delayRender, Easing, random } from "remotion";
import { useSec } from "../../styles/stickstory/core";

export const INK = "#2b2a2e";
export type V3 = [number, number, number];
const ease = Easing.bezier(0.45, 0, 0.25, 1);
export const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
export const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const ramp = (s: number, t: number, d: number, e = ease) => e(cl((s - t) / Math.max(d, 1e-4)));

/** keyframes of number arrays: [{t, v:[...]}] -> eased interpolation */
export const kv = (keys: { t: number; v: number[] }[], s: number): number[] => {
  if (s <= keys[0].t) return keys[0].v;
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i], b = keys[i + 1];
    if (s < b.t) { const u = ease((s - a.t) / (b.t - a.t)); return a.v.map((x, j) => lerp(x, b.v[j], u)); }
  }
  return keys[keys.length - 1].v;
};

// ---------------- camera ----------------
export type CamKey = { t: number; p: V3; l: V3; fov?: number };
export const CamRig: React.FC<{ keys: CamKey[]; shake?: number }> = ({ keys, shake = 0 }) => {
  const { s } = useSec(); const { camera } = useThree();
  const v = kv(keys.map((k) => ({ t: k.t, v: [...k.p, ...k.l, k.fov ?? 35] })), s);
  const sx = shake ? Math.sin(s * 41) * shake + Math.sin(s * 23) * shake * 0.6 : 0, sy = shake ? Math.cos(s * 37) * shake : 0;
  camera.position.set(v[0] + sx, v[1] + sy, v[2]);
  (camera as THREE.PerspectiveCamera).fov = v[6]; camera.lookAt(v[3], v[4], v[5]); (camera as THREE.PerspectiveCamera).updateProjectionMatrix();
  return null;
};

// ---------------- lights ----------------
export const Lights: React.FC<{ sun?: V3; sunC?: string; sunI?: number; sky?: string; ground?: string; amb?: number; shadowBox?: number; rim?: string; rimI?: number }> = ({ rim = "#ffd9a8", rimI = 1.6, sun = [4, 7, 5], sunC = "#fff1dc", sunI = 2.2, sky = "#dfe8ff", ground = "#8a6f55", amb = 0.9, shadowBox = 8 }) => <>
  <hemisphereLight args={[sky, ground, amb]} />
  <directionalLight position={sun} color={sunC} intensity={sunI} castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0004} shadow-normalBias={0.02}
    shadow-camera-left={-shadowBox} shadow-camera-right={shadowBox} shadow-camera-top={shadowBox} shadow-camera-bottom={-shadowBox} shadow-camera-near={0.5} shadow-camera-far={40} />
  <directionalLight position={[-sun[0] * 0.8, sun[1] * 0.6, -6]} color={rim} intensity={rimI} />
  <directionalLight position={[-5, 2, 6]} color="#ffe6cc" intensity={0.35} />
</>;

// ---------------- canvas textures (fonts awaited) ----------------
const fontsReady = (() => { let p: Promise<void> | null = null; return () => (p ??= Promise.all(["900 40px Montserrat", "800 40px Montserrat", "700 40px Kalam"].map((f) => document.fonts.load(f))).then(() => undefined)); })();
const TEX = new Map<string, THREE.Texture>();
/** synchronous canvas texture (fonts are awaited once at the film root, see FontGate) */
export const useCanvasTex = (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void, key: string) => useMemo(() => {
  const hit = TEX.get(key); if (hit) return hit;
  const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d")!; draw(g);
  const img = g.getImageData(0, 0, w, h); const t = new THREE.DataTexture(new Uint8Array(img.data.buffer), w, h, THREE.RGBAFormat);
  t.flipY = true; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true;
  TEX.set(key, t); return t;
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [key]);
export const FontGate: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [ok, setOk] = useState(false); const [h] = useState(() => delayRender("fonts"));
  useEffect(() => { let d = false; const go = () => { if (!d) { d = true; setOk(true); continueRender(h); } }; fontsReady().then(go, go); const id = setTimeout(go, 5000); return () => clearTimeout(id); }, [h]);
  return ok ? <>{children}</> : null;
};
/** flat textured plane (sign, menu, poster, screen) */
export const TexPlane: React.FC<{ w: number; h: number; px?: number; draw: (g: CanvasRenderingContext2D, W: number, H: number) => void; k: string; position?: V3; rotation?: V3; emissive?: number; shadow?: boolean }> =
  ({ w, h, px = 400, draw, k, position, rotation, emissive = 0, shadow }) => {
    const W = Math.round(w * px), H = Math.round(h * px); const tex = useCanvasTex(W, H, (g) => draw(g, W, H), k);
    return <mesh position={position} rotation={rotation} receiveShadow={shadow}><planeGeometry args={[w, h]} />
      {tex ? <meshStandardMaterial key="tex" map={tex} emissiveMap={emissive ? tex : undefined} emissive={emissive ? "#ffffff" : "#000000"} emissiveIntensity={emissive} roughness={0.8} transparent /> : <meshStandardMaterial key="none" color="#ff00ff" />}</mesh>;
  };
export const roundRect = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };

// ---------------- basic shapes ----------------
type MatP = { c: string; r?: number; m?: number; e?: string; ei?: number; o?: number };
export const Mat: React.FC<MatP> = ({ c, r = 0.7, m = 0, e, ei = 1, o }) => <meshStandardMaterial color={c} roughness={r} metalness={m} emissive={e ?? "#000"} emissiveIntensity={e ? ei : 0} transparent={o !== undefined} opacity={o ?? 1} />;
export const Box: React.FC<{ s: V3; p?: V3; r?: V3; c: string; rough?: number; metal?: number; e?: string; ei?: number; cast?: boolean; recv?: boolean; o?: number }> = ({ s, p, r, c, rough, metal, e, ei, cast = true, recv = true, o }) =>
  <mesh position={p} rotation={r} castShadow={cast} receiveShadow={recv}><boxGeometry args={s} /><Mat c={c} r={rough} m={metal} e={e} ei={ei} o={o} /></mesh>;
/** rounded box via drei-free approach: box + scaled spheres would be heavy; use RoundedBoxGeometry from three-stdlib */
import { RoundedBoxGeometry } from "three-stdlib";
export const RBox: React.FC<{ s: V3; p?: V3; r?: V3; c: string; rad?: number; rough?: number; metal?: number; e?: string; ei?: number; cast?: boolean }> = ({ s, p, r, c, rad = 0.05, rough, metal, e, ei, cast = true }) => {
  const g = useMemo(() => new RoundedBoxGeometry(s[0], s[1], s[2], 4, Math.min(rad, Math.min(...s) / 2 - 1e-3)), [s[0], s[1], s[2], rad]);
  return <mesh geometry={g} position={p} rotation={r} castShadow={cast} receiveShadow><Mat c={c} r={rough} m={metal} e={e} ei={ei} /></mesh>;
};
export const Cyl: React.FC<{ rt: number; rb?: number; h: number; p?: V3; r?: V3; c: string; seg?: number; rough?: number; metal?: number; e?: string; ei?: number; open?: boolean; cast?: boolean; o?: number }> = ({ rt, rb, h, p, r, c, seg = 32, rough, metal, e, ei, open, cast = true, o }) =>
  <mesh position={p} rotation={r} castShadow={cast} receiveShadow><cylinderGeometry args={[rt, rb ?? rt, h, seg, 1, open]} /><Mat c={c} r={rough} m={metal} e={e} ei={ei} o={o} /></mesh>;
export const Ball: React.FC<{ rad: number; p?: V3; s?: V3; c: string; rough?: number; metal?: number; e?: string; ei?: number; cast?: boolean; o?: number }> = ({ rad, p, s, c, rough, metal, e, ei, cast = true, o }) =>
  <mesh position={p} scale={s} castShadow={cast} receiveShadow><sphereGeometry args={[rad, 32, 24]} /><Mat c={c} r={rough} m={metal} e={e} ei={ei} o={o} /></mesh>;
/** limb segment from a to b (cylinder) */
export const Seg: React.FC<{ a: V3; b: V3; rad: number; c: string; rough?: number }> = ({ a, b, rad, c, rough = 0.6 }) => {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b); const d = B.clone().sub(A); const len = d.length();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize()); const m = A.clone().add(B).multiplyScalar(0.5);
  return <mesh position={m.toArray() as V3} quaternion={q} castShadow><capsuleGeometry args={[rad, Math.max(len, 1e-3), 6, 14]} /><Mat c={c} r={rough} /></mesh>;
};

// ---------------- coffee cup ----------------
export const Cup: React.FC<{ p?: V3; r?: V3; sc?: number; sleeve?: string; name?: string; lid?: boolean }> = ({ p, r, sc = 1, sleeve = "#b5793f", lid = true }) =>
  <group position={p} rotation={r} scale={sc}>
    <Cyl rt={0.055} rb={0.042} h={0.16} p={[0, 0.08, 0]} c="#f7f3ea" rough={0.5} />
    <Cyl rt={0.054} rb={0.049} h={0.06} p={[0, 0.085, 0]} c={sleeve} rough={0.9} />
    {lid && <><Cyl rt={0.059} h={0.018} p={[0, 0.168, 0]} c="#ece6da" rough={0.4} /><Cyl rt={0.045} rb={0.057} h={0.016} p={[0, 0.184, 0]} c="#ece6da" rough={0.4} /></>}
  </group>;

/** many cups (instanced) - positions/rotations given */
export const CupPile: React.FC<{ items: { p: V3; r: V3; s?: number }[] }> = ({ items }) => {
  const body = useMemo(() => new THREE.CylinderGeometry(0.055, 0.042, 0.16, 18), []);
  const lid = useMemo(() => new THREE.CylinderGeometry(0.059, 0.059, 0.03, 18).translate(0, 0.09, 0), []);
  const band = useMemo(() => new THREE.CylinderGeometry(0.0545, 0.049, 0.06, 18).translate(0, 0.005, 0), []);
  const refs = [React.useRef<THREE.InstancedMesh>(null), React.useRef<THREE.InstancedMesh>(null), React.useRef<THREE.InstancedMesh>(null)];
  useEffect(() => {
    const o = new THREE.Object3D();
    items.forEach((it, i) => { o.position.set(...it.p); o.rotation.set(...it.r); o.scale.setScalar(it.s ?? 1); o.updateMatrix(); refs.forEach((rf) => rf.current?.setMatrixAt(i, o.matrix)); });
    refs.forEach((rf) => { if (rf.current) { rf.current.count = items.length; rf.current.instanceMatrix.needsUpdate = true; } });
  });
  const n = Math.max(items.length, 1);
  return <>
    <instancedMesh ref={refs[0]} args={[body, undefined, n]} castShadow receiveShadow><meshStandardMaterial color="#f7f3ea" roughness={0.5} /></instancedMesh>
    <instancedMesh ref={refs[1]} args={[lid, undefined, n]} castShadow><meshStandardMaterial color="#e6dfd2" roughness={0.45} /></instancedMesh>
    <instancedMesh ref={refs[2]} args={[band, undefined, n]}><meshStandardMaterial color="#b5793f" roughness={0.9} /></instancedMesh>
  </>;
};

// ---------------- characters ----------------
export type Eyes = "open" | "closed" | "half" | "wide" | "happy" | "squint";
export type Mouth = "smile" | "flat" | "o" | "frown" | "grin" | "grimace" | "open";
export type Pose = {
  turn: number; nod: number; tilt: number; lean: number; twist: number; dy: number;
  // arms: a = raise sideways (deg), f = forward (deg), e = elbow bend (deg)
  la: number; lf: number; le: number; ra: number; rf: number; re: number;
  // legs: h = hip forward (deg), k = knee bend (deg)
  lh: number; lk: number; rh: number; rk: number;
  eyes: Eyes; mouth: Mouth; bl: number; br: number; by: number; lookX: number; lookY: number; jaw: number;
};
export const P0: Pose = { turn: 0, nod: 0, tilt: 0, lean: 0, twist: 0, dy: 0, la: 8, lf: 4, le: 10, ra: 8, rf: 4, re: 10, lh: 0, lk: 0, rh: 0, rk: 0, eyes: "open", mouth: "smile", bl: 0, br: 0, by: 0, lookX: 0, lookY: 0, jaw: 0 };
const NUMK: (keyof Pose)[] = ["turn", "nod", "tilt", "lean", "twist", "dy", "la", "lf", "le", "ra", "rf", "re", "lh", "lk", "rh", "rk", "bl", "br", "by", "lookX", "lookY", "jaw"];
export type PKey = { t: number; p: Partial<Pose>; d?: number };
/** sequential pose blending: each key blends from the accumulated pose over d seconds (default 0.4) */
export const pose = (keys: PKey[], s: number, base: Pose = P0): Pose => {
  let cur: Pose = { ...base };
  for (const k of keys) {
    if (s < k.t) break; const u = ramp(s, k.t, k.d ?? 0.4); const next: Pose = { ...cur, ...k.p };
    const out: any = { ...cur }; for (const n of NUMK) out[n] = lerp(cur[n] as number, next[n] as number, u);
    out.eyes = u > 0.35 ? next.eyes : cur.eyes; out.mouth = u > 0.35 ? next.mouth : cur.mouth; cur = out;
  }
  return cur;
};
/** walk overlay: swings legs/arms by phase */
export const walk = (p: Pose, ph: number, amt = 1): Pose => ({ ...p,
  lh: p.lh + Math.sin(ph) * 28 * amt, rh: p.rh - Math.sin(ph) * 28 * amt, lk: p.lk + Math.max(0, -Math.sin(ph)) * 40 * amt, rk: p.rk + Math.max(0, Math.sin(ph)) * 40 * amt,
  lf: p.lf - Math.sin(ph) * 22 * amt, rf: p.rf + Math.sin(ph) * 22 * amt, dy: p.dy + Math.abs(Math.cos(ph)) * 0.035 * amt });
export const talk = (p: Pose, s: number, on: boolean): Pose => on ? { ...p, mouth: Math.sin(s * 26) + Math.sin(s * 15.3) > 0.3 ? "open" : p.mouth === "open" ? "smile" : p.mouth, nod: p.nod + Math.sin(s * 7) * 2 } : p;

export type Look = { skin: string; top: string; topD: string; hood?: boolean; hair: "curl" | "bun" | "beanie"; hairC: string; apron?: string; cheeks?: string; glasses?: boolean; pants?: string };
export const FINN: Look = { skin: "#f7dcb5", top: "#6b7a3a", topD: "#4c5729", hood: true, hair: "curl", hairC: INK, cheeks: "#f2a7a0" };
export const ROSA: Look = { skin: "#c98d6a", top: "#2f8f8a", topD: "#1f6662", hair: "bun", hairC: "#2b1d18", apron: "#7a2a3a", cheeks: "#e58a7a" };
export const JULES: Look = { skin: "#e3b98f", top: "#d9a23a", topD: "#a9761f", hair: "beanie", hairC: "#b5523b", cheeks: "#e8907e" };
const D2R = Math.PI / 180;

const Face: React.FC<{ p: Pose; L: Look; blink: boolean }> = ({ p, L, blink }) => {
  const eyes: Eyes = blink && (p.eyes === "open" || p.eyes === "wide") ? "closed" : p.eyes; const R = 0.3;
  const ex = 0.1, ey = 0.035; const lx = p.lookX * 0.025, ly = p.lookY * 0.02;
  const eye = (side: number) => {
    const x = side * ex + lx, y = ey + ly;
    // place on sphere surface
    const z = Math.sqrt(Math.max(0, R * R - x * x - y * y)) - 0.01;
    const ang: V3 = [-y * 2.2, x * 2.2, 0];
    if (eyes === "closed" || eyes === "happy") return <mesh key={side} position={[x, y, z]} rotation={[ang[0], ang[1], eyes === "happy" ? Math.PI : 0]}><torusGeometry args={[0.038, 0.01, 8, 16, Math.PI]} /><Mat c={INK} r={0.4} /></mesh>;
    const sy = eyes === "half" ? 0.55 : eyes === "squint" ? 0.3 : eyes === "wide" ? 1.25 : 1;
    return <group key={side} position={[x, y, z]} rotation={ang}>
      <mesh scale={[1, 1.35 * sy, 0.5]}><sphereGeometry args={[0.04, 20, 14]} /><Mat c={INK} r={0.25} /></mesh>
      <mesh position={[0.013, 0.02 * sy, 0.017]}><sphereGeometry args={[0.012, 10, 8]} /><Mat c="#ffffff" e="#ffffff" ei={0.6} /></mesh>
      {eyes === "half" && <mesh position={[0, 0.036, 0.006]}><boxGeometry args={[0.095, 0.042, 0.03]} /><meshStandardMaterial color={L.skin} roughness={0.5} emissive={L.skin} emissiveIntensity={0.12} /></mesh>}
    </group>;
  };
  const brow = (side: number, ang: number) => { const x = side * 0.1, y = 0.135 + p.by * 0.006 + (eyes === "wide" ? 0.015 : 0); const z = Math.sqrt(R * R - x * x - y * y) + 0.002;
    return <mesh key={`b${side}`} position={[x, y, z]} rotation={[-y * 2.2, x * 2.2, Math.PI / 2 + side * ang * D2R]}><capsuleGeometry args={[0.011, 0.055, 4, 8]} /><Mat c={INK} r={0.5} /></mesh>; };
  const my = -0.1, mz = Math.sqrt(R * R - my * my) - 0.004;
  const mouth = () => {
    switch (p.mouth) {
      case "smile": return <mesh position={[0, my + 0.01, mz]} rotation={[0.35, 0, Math.PI]}><torusGeometry args={[0.055, 0.011, 8, 20, Math.PI]} /><Mat c={INK} r={0.4} /></mesh>;
      case "grin": return <group position={[0, my, mz + 0.004]} rotation={[0.35, 0, 0]}><mesh rotation={[0, 0, Math.PI]} scale={[1, 0.8, 0.4]}><circleGeometry args={[0.06, 24, 0, Math.PI]} /><Mat c="#5a1f24" /></mesh><mesh position={[0, -0.004, 0.002]} scale={[1, 0.25, 1]}><circleGeometry args={[0.052, 24, Math.PI, Math.PI]} /><Mat c="#fff" /></mesh></group>;
      case "frown": return <mesh position={[0, my - 0.03, mz]} rotation={[0.35, 0, 0]}><torusGeometry args={[0.048, 0.011, 8, 20, Math.PI]} /><Mat c={INK} r={0.4} /></mesh>;
      case "o": case "open": { const s = p.mouth === "o" ? 1 + p.jaw : 0.7 + p.jaw; return <mesh position={[0, my - 0.005, mz - 0.001]} rotation={[0.35, 0, 0]} scale={[p.mouth === "o" ? 0.8 : 1.1, s, 0.35]}><sphereGeometry args={[0.032, 16, 12]} /><Mat c="#5a1f24" r={0.6} /></mesh>; }
      case "grimace": return <group position={[0, my, mz + 0.004]} rotation={[0.35, 0, 0]}><mesh scale={[1, 0.45, 0.3]}><sphereGeometry args={[0.055, 16, 10]} /><Mat c="#fff" /></mesh>
        {[-0.03, 0, 0.03].map((x) => <mesh key={x} position={[x, 0, 0.01]}><boxGeometry args={[0.004, 0.04, 0.01]} /><Mat c={INK} /></mesh>)}</group>;
      default: return <mesh position={[0, my, mz]} rotation={[0.35, 0, Math.PI / 2]}><capsuleGeometry args={[0.011, 0.07, 4, 8]} /><Mat c={INK} r={0.4} /></mesh>;
    }
  };
  return <>{eye(-1)}{eye(1)}{brow(-1, -p.bl * 2.5)}{brow(1, p.br * 2.5)}{mouth()}
    {L.cheeks && [-1, 1].map((sd) => <mesh key={`c${sd}`} position={[sd * 0.17, -0.055, Math.sqrt(R * R - 0.17 * 0.17 - 0.055 * 0.055) - 0.004]} rotation={[0.18, sd * 0.6, 0]}><circleGeometry args={[0.035, 20]} /><Mat c={L.cheeks!} o={0.55} /></mesh>)}
    {L.glasses && null}</>;
};

/** stick character in 3D: big round head, hoodie/sweater torso, charcoal stick limbs. Feet at local origin. */
export const Char: React.FC<{ p: Pose; L?: Look; pos?: V3; rotY?: number; sc?: number; id: string; rHand?: React.ReactNode; lHand?: React.ReactNode; hideLegs?: boolean }> = ({ p, L = FINN, pos = [0, 0, 0], rotY = 0, sc = 1, id, rHand, lHand, hideLegs }) => {
  const { f, s } = useSec(); const blink = ((f + Math.floor(random(id) * 97)) % 113) < 4;
  const breathe = Math.sin(s * 1.7) * 0.008;
  const hipY = 0.95;
  const leg = (side: number, h: number, k: number) => <group position={[side * 0.09, hipY, 0]} rotation={[-h * D2R, 0, 0]}>
    <Seg a={[0, 0, 0]} b={[0, -0.46, 0]} rad={0.034} c={L.pants ?? INK} />
    <group position={[0, -0.46, 0]} rotation={[k * D2R, 0, 0]}>
      <Seg a={[0, 0, 0]} b={[0, -0.44, 0]} rad={0.032} c={INK} />
      <mesh position={[0, -0.47, 0.05]} castShadow rotation={[k * -D2R + h * D2R, 0, 0]} scale={[1, 0.6, 1.7]}><sphereGeometry args={[0.055, 16, 12]} /><Mat c="#1d1c20" r={0.5} /></mesh>
    </group>
  </group>;
  const arm = (side: number, a: number, fw: number, e: number, hand?: React.ReactNode) => <group position={[side * 0.25, 1.56, 0]} rotation={[-fw * D2R, 0, side * a * D2R]}>
    <Seg a={[0, 0, 0]} b={[0, -0.3, 0]} rad={0.068} c={L.top} rough={0.85} />
    <group position={[0, -0.3, 0]} rotation={[-e * D2R, 0, 0]}>
      <Seg a={[0, 0, 0]} b={[0, -0.29, 0]} rad={0.028} c={INK} />
      <Ball rad={0.05} p={[0, -0.31, 0]} c={INK} rough={0.5} />
      {hand && <group position={[0, -0.33, 0]} rotation={[e * D2R, 0, -side * a * D2R]}><group rotation={[fw * D2R, 0, 0]}>{hand}</group></group>}
    </group>
  </group>;
  return <group position={pos} rotation={[0, rotY, 0]} scale={sc}>
    <group position={[0, p.dy, 0]} rotation={[p.lean * D2R, p.twist * D2R, 0]}>
      {!hideLegs && <>{leg(-1, p.lh, p.lk)}{leg(1, p.rh, p.rk)}</>}
      {/* torso */}
      <group position={[0, 1.27, 0]} scale={[1, 1 + breathe, 0.78]}>
        <mesh castShadow receiveShadow><capsuleGeometry args={[0.25, 0.3, 10, 28]} /><Mat c={L.top} r={0.9} /></mesh>
        {L.hood && <><mesh position={[0, -0.12, 0.23]} scale={[1, 0.65, 0.3]} castShadow><sphereGeometry args={[0.15, 20, 12]} /><Mat c={L.topD} r={0.9} /></mesh>
          <mesh position={[0, 0.3, -0.06]} rotation={[1.35, 0, 0]}><torusGeometry args={[0.15, 0.055, 12, 28]} /><Mat c={L.topD} r={0.9} /></mesh>
          {[-0.05, 0.05].map((x) => <Seg key={x} a={[x, 0.27, 0.2]} b={[x * 1.1, 0.08, 0.255]} rad={0.007} c="#efe9d8" />)}</>}
        {!L.hood && <mesh position={[0, 0.3, -0.02]} rotation={[1.45, 0, 0]}><torusGeometry args={[0.12, 0.04, 10, 24]} /><Mat c={L.topD} r={0.9} /></mesh>}
        {L.apron && <><mesh position={[0, -0.05, 0.215]} scale={[1, 1, 0.25]} castShadow><capsuleGeometry args={[0.2, 0.26, 6, 20]} /><Mat c={L.apron} r={0.9} /></mesh>
          <mesh position={[0, -0.02, 0.27]}><boxGeometry args={[0.16, 0.08, 0.01]} /><Mat c="#5c1f2b" /></mesh></>}
      </group>
      {arm(-1, p.la, p.lf, p.le, lHand)}{arm(1, p.ra, p.rf, p.re, rHand)}
      {/* neck + head */}
      <Seg a={[0, 1.6, 0]} b={[0, 1.72, 0]} rad={0.035} c={INK} />
      <group position={[0, 1.98, 0]} rotation={[p.nod * D2R, p.turn * D2R, p.tilt * D2R]}>
        <mesh castShadow receiveShadow><sphereGeometry args={[0.3, 48, 36]} /><meshStandardMaterial color={L.skin} roughness={0.5} emissive={L.skin} emissiveIntensity={0.12} /></mesh>
        <Face p={p} L={L} blink={blink} />
        {L.hair === "curl" && <group position={[0, 0.29, 0.02]} rotation={[0.3, 0, 0]}><mesh rotation={[0, Math.PI / 2, 0]} position={[0, 0.05, 0]}><torusGeometry args={[0.045, 0.012, 8, 24, Math.PI * 1.6]} /><Mat c={L.hairC} r={0.5} /></mesh><Seg a={[0, 0, 0]} b={[0, 0.03, 0]} rad={0.012} c={L.hairC} /></group>}
        {L.hair === "bun" && <><mesh position={[0, 0.07, -0.02]} scale={[1.04, 0.85, 1.04]} castShadow><sphereGeometry args={[0.3, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.42]} /><Mat c={L.hairC} r={0.7} /></mesh><Ball rad={0.11} p={[0, 0.3, -0.12]} c={L.hairC} rough={0.7} /></>}
        {L.hair === "beanie" && <><mesh position={[0, 0.06, 0]} castShadow><sphereGeometry args={[0.315, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.45]} /><Mat c={L.hairC} r={0.95} /></mesh>
          <mesh position={[0, 0.12, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.285, 0.035, 10, 40]} /><Mat c="#9a4230" r={0.95} /></mesh><Ball rad={0.06} p={[0, 0.39, 0]} c="#9a4230" rough={1} /></>}
      </group>
    </group>
  </group>;
};
