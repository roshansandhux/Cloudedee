// Reusable 3D construction kit (three.js via @remotion/three): cut-aware boxes, beams, machines, trees, snow, 3D->screen projection.
// Units: metres. Ground top = y 0. "cut" = cross-section mode: everything in front of z = 0 is removed, so cut faces show.
import React, { createContext, useContext, useMemo } from "react";
import * as THREE from "three";
import { random } from "remotion";
import { useSec } from "../../styles/stickstory/core";
import { Box, Cyl, Ball, Mat, V3, cl, kv, CamKey } from "../coffee/three";

export const CutCtx = createContext<number | null>(null); // z of the cut plane, or null (no cut)
type BB = { x: [number, number]; y: [number, number]; z: [number, number]; c: string; rough?: number; metal?: number; o?: number; e?: string; ei?: number; cast?: boolean; noCut?: boolean };
/** axis-aligned box given by its extents; clipped by the cut plane (z <= cut) */
export const SB: React.FC<BB> = ({ x, y, z, c, rough = 0.85, metal = 0, o, e, ei, cast = true, noCut }) => {
  const cut = useContext(CutCtx); let [z0, z1] = z;
  if (cut !== null && !noCut) { if (z0 >= cut) return null; z1 = Math.min(z1, cut); }
  const sx = x[1] - x[0], sy = y[1] - y[0], sz = z1 - z0; if (sx <= 1e-4 || sy <= 1e-4 || sz <= 1e-4) return null;
  return <Box s={[sx, sy, sz]} p={[(x[0] + x[1]) / 2, (y[0] + y[1]) / 2, (z0 + z1) / 2]} c={c} rough={rough} metal={metal} o={o} e={e} ei={ei} cast={cast} />;
};
/** rectangular beam from a to b (lumber, rebar, truss members) */
export const Beam: React.FC<{ a: V3; b: V3; w: number; d: number; c: string; rough?: number; o?: number; e?: string; ei?: number }> = ({ a, b, w, d, c, rough = 0.8, o, e, ei }) => {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b); const v = B.clone().sub(A); const len = v.length(); if (len < 1e-4) return null;
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.normalize()); const m = A.clone().add(B).multiplyScalar(0.5);
  return <mesh position={m.toArray() as V3} quaternion={q} castShadow receiveShadow><boxGeometry args={[w, len, d]} /><Mat c={c} r={rough} o={o} e={e} ei={ei} /></mesh>;
};
/** round pipe/cable from a to b */
export const Pipe: React.FC<{ a: V3; b: V3; r: number; c: string; e?: string; ei?: number; o?: number; metal?: number }> = ({ a, b, r, c, e, ei, o, metal }) => {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b); const v = B.clone().sub(A); const len = v.length(); if (len < 1e-4) return null;
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.normalize()); const m = A.clone().add(B).multiplyScalar(0.5);
  return <mesh position={m.toArray() as V3} quaternion={q} castShadow><cylinderGeometry args={[r, r, len, 18]} /><Mat c={c} e={e} ei={ei} o={o} m={metal} r={0.5} /></mesh>;
};
/** partial polyline (draw-on): p = 0..1 of total length */
export const PipePath: React.FC<{ pts: V3[]; p: number; r: number; c: string; e?: string; ei?: number; metal?: number }> = ({ pts, p, r, c, e, ei, metal }) => {
  const segs = pts.slice(1).map((b, i) => [pts[i], b] as [V3, V3]); const L = segs.map(([a, b]) => Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2])); const tot = L.reduce((x, y) => x + y, 0);
  let left = cl(p) * tot; const out: React.ReactNode[] = [];
  segs.forEach(([a, b], i) => { if (left <= 0) return; const u = Math.min(1, left / L[i]); left -= L[i]; const e2: V3 = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
    out.push(<Pipe key={i} a={a} b={e2} r={r} c={c} e={e} ei={ei} metal={metal} />); if (u === 1 && i < segs.length - 1) out.push(<Ball key={`j${i}`} rad={r * 1.05} p={b} c={c} e={e} ei={ei} />); });
  return <>{out}</>;
};

// ---------------- props ----------------
export const Pine: React.FC<{ p: V3; s?: number; snow?: number }> = ({ p, s = 1, snow = 0 }) => <group position={p} scale={s}>
  <Cyl rt={0.12} rb={0.16} h={1.2} p={[0, 0.6, 0]} c="#5a3f2a" />
  {[0, 1, 2].map((i) => <mesh key={i} position={[0, 1.4 + i * 0.85, 0]} castShadow><coneGeometry args={[1.25 - i * 0.3, 1.5, 12]} /><Mat c={snow > 0.5 && i === 2 ? "#e9f0f4" : "#2f6b45"} r={0.9} /></mesh>)}
  {snow > 0 && [0, 1].map((i) => <mesh key={`s${i}`} position={[0, 1.75 + i * 0.85, 0]}><coneGeometry args={[(1.0 - i * 0.3) * 0.9, 0.5, 12]} /><Mat c="#f2f6f8" r={0.9} o={snow} /></mesh>)}
</group>;
export const Birch: React.FC<{ p: V3; s?: number; c?: string }> = ({ p, s = 1, c = "#7fae4a" }) => <group position={p} scale={s}>
  <Cyl rt={0.09} rb={0.12} h={2.4} p={[0, 1.2, 0]} c="#eeeae0" /><Ball rad={1.0} p={[0, 2.9, 0]} c={c} rough={0.95} /><Ball rad={0.7} p={[0.6, 2.5, 0.2]} c={c} rough={0.95} />
</group>;
/** a finished neighbour house (simple gable) */
export const Neighbour: React.FC<{ p: V3; rotY?: number; c: string; roof: string; snow?: number; lit?: number }> = ({ p, rotY = 0, c, roof, snow = 0, lit = 0 }) => <group position={p} rotation={[0, rotY, 0]}>
  <Box s={[7, 3, 6]} p={[0, 1.5, 0]} c={c} rough={0.9} />
  {[-1, 1].map((d) => <mesh key={d} position={[0, 3 + 1.1, d * 1.6]} rotation={[d * 0.6, 0, 0]} castShadow receiveShadow><boxGeometry args={[7.6, 0.12, 3.9]} /><Mat c={snow > 0.5 ? "#eef3f6" : roof} r={0.9} /></mesh>)}
  <mesh position={[0, 3.0, 0]} rotation={[0, Math.PI / 2, 0]}><extrudeGeometry args={[gable(6, 2.1), { depth: 6.9, bevelEnabled: false }]} /><Mat c={c} r={0.9} /></mesh>
  {[-2, 2].map((x) => <Box key={x} s={[1.2, 1.0, 0.06]} p={[x, 1.8, 3.02]} c={lit > 0 ? "#ffd27a" : "#9cc7e6"} e={lit > 0 ? "#ffb64a" : undefined} ei={lit * 1.2} rough={0.3} />)}
  <Box s={[1.0, 2.0, 0.06]} p={[0, 1.0, 3.02]} c="#7a4a32" />
</group>;
export const gable = (w: number, h: number) => { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, h); s.closePath(); return s; };
/** hydraulic excavator. arm: boom/stick/bucket angles in radians; yaw rotates the cab */
export const Excavator: React.FC<{ p: V3; rotY?: number; yaw?: number; boom?: number; stick?: number; bucket?: number; load?: number }> = ({ p, rotY = 0, yaw = 0, boom = 0.5, stick = -1.2, bucket = -0.6, load = 0 }) => {
  const Y = "#f2b51d";
  return <group position={p} rotation={[0, rotY, 0]}>
    {[-1, 1].map((d) => <group key={d}><Box s={[3.2, 0.6, 0.6]} p={[0, 0.3, d * 1.0]} c="#2b2a2e" rough={0.9} />{[-1.2, -0.4, 0.4, 1.2].map((x) => <Cyl key={x} rt={0.22} h={0.62} r={[Math.PI / 2, 0, 0]} p={[x, 0.3, d * 1.0]} c="#555" />)}</group>)}
    <group position={[0, 0.7, 0]} rotation={[0, yaw, 0]}>
      <Box s={[2.6, 0.7, 2.1]} p={[-0.2, 0.35, 0]} c={Y} rough={0.5} />
      <Box s={[1.1, 1.2, 0.95]} p={[0.55, 1.25, 0.5]} c={Y} rough={0.5} /><Box s={[0.9, 0.8, 0.02]} p={[0.6, 1.4, 0.98]} c="#8fc3e6" rough={0.1} e="#6aa0c4" ei={0.2} />
      <Box s={[0.8, 0.55, 2.0]} p={[-1.25, 0.75, 0]} c="#d99b12" rough={0.5} />
      <group position={[0.9, 0.7, -0.2]} rotation={[0, 0, boom]}>
        <Box s={[3.0, 0.35, 0.35]} p={[1.5, 0, 0]} c={Y} rough={0.5} />
        <group position={[3.0, 0, 0]} rotation={[0, 0, stick]}>
          <Box s={[2.2, 0.28, 0.3]} p={[1.1, 0, 0]} c={Y} rough={0.5} />
          <group position={[2.2, 0, 0]} rotation={[0, 0, bucket]}>
            <Box s={[0.7, 0.55, 0.9]} p={[0.3, -0.15, 0]} c="#3b3a3e" rough={0.6} />
            {load > 0 && <Ball rad={0.38} p={[0.3, 0.12, 0]} s={[1, load * 0.7, 1]} c="#6b4a2f" rough={1} />}
          </group>
        </group>
      </group>
    </group>
  </group>;
};
/** concrete mixer truck with a chute; drum spins */
export const Mixer: React.FC<{ p: V3; rotY?: number; spin?: number; chute?: number }> = ({ p, rotY = 0, spin = 0, chute = 0 }) => <group position={p} rotation={[0, rotY, 0]}>
  <Box s={[6, 0.5, 2.2]} p={[0, 0.85, 0]} c="#3a3a40" />
  {[-2.2, -0.8, 2.2].map((x) => [-1, 1].map((d) => <Cyl key={`${x}${d}`} rt={0.48} h={0.4} r={[Math.PI / 2, 0, 0]} p={[x, 0.48, d * 1.0]} c="#222" />))}
  <Box s={[1.5, 1.6, 2.2]} p={[2.3, 1.9, 0]} c="#e8e8ea" rough={0.4} /><Box s={[0.05, 0.8, 1.8]} p={[3.06, 2.1, 0]} c="#8fc3e6" rough={0.1} />
  <group position={[-0.7, 2.3, 0]} rotation={[0, 0, 0.18]}><group rotation={[spin, 0, 0]}><mesh rotation={[0, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[0.7, 1.15, 3.8, 24]} /><Mat c="#f2f2f4" r={0.35} /></mesh>
    {[0, 1, 2].map((i) => <mesh key={i} rotation={[i * 2.09, 0, Math.PI / 2]} position={[0, 0, 0]}><torusGeometry args={[1.0, 0.05, 8, 30, 1.2]} /><Mat c="#e0483e" /></mesh>)}</group></group>
  <group position={[-3.0, 1.6, 0]} rotation={[0, chute, -0.35]}><Box s={[2.4, 0.1, 0.45]} p={[-1.2, 0, 0]} c="#8a8f99" metal={0.5} rough={0.4} /></group>
</group>;
/** mobile crane: boom aimed with yaw/pitch, cable hangs from the tip down to hookY */
export const Crane: React.FC<{ p: V3; yaw: number; pitch: number; len?: number; hookY: number }> = ({ p, yaw, pitch, len = 16, hookY }) => {
  const tip: V3 = [Math.cos(yaw) * Math.cos(pitch) * len, 2.2 + Math.sin(pitch) * len, -Math.sin(yaw) * Math.cos(pitch) * len];
  return <group position={p}>
    <Box s={[6, 1.0, 2.6]} p={[0, 0.9, 0]} c="#e0483e" rough={0.5} />{[-2, 0, 2].map((x) => [-1, 1].map((d) => <Cyl key={`${x}${d}`} rt={0.5} h={0.45} r={[Math.PI / 2, 0, 0]} p={[x, 0.5, d * 1.2]} c="#222" />))}
    <group position={[0, 1.6, 0]} rotation={[0, yaw, 0]}><Box s={[2.4, 1.2, 2.2]} p={[-0.4, 0.4, 0]} c="#f2b51d" rough={0.5} /></group>
    <Beam a={[0, 2.2, 0]} b={tip} w={0.45} d={0.45} c="#f2b51d" rough={0.5} />
    <Pipe a={tip} b={[tip[0], hookY - p[1], tip[2]]} r={0.03} c="#222" />
    <Box s={[0.3, 0.4, 0.2]} p={[tip[0], hookY - p[1] + 0.2, tip[2]]} c="#e0483e" />
  </group>;
};
/** falling snow in a box around (cx,cz) */
export const Snow: React.FC<{ n?: number; c?: V3; size?: V3; o?: number; r?: number }> = ({ n = 260, c = [0, 0, 0], size = [40, 18, 40], o = 1, r = 0.05 }) => {
  const { s } = useSec(); const geo = useMemo(() => new THREE.SphereGeometry(1, 6, 4), []);
  if (o <= 0) return null;
  return <group position={c}>{Array.from({ length: n }, (_, i) => { const sp = 0.8 + random(`sn${i}`) * 0.7; const y = size[1] - ((s * sp + random(`sy${i}`) * size[1]) % size[1]);
    const x = (random(`sx${i}`) - 0.5) * size[0] + Math.sin(s * 0.8 + i) * 0.4; const z = (random(`sz${i}`) - 0.5) * size[2];
    return <mesh key={i} geometry={geo} position={[x, y, z]} scale={r}><meshBasicMaterial color="#ffffff" transparent opacity={0.85 * o} /></mesh>; })}</group>;
};

// ---------------- 3D -> screen (for 2D callouts that stick to objects) ----------------
const CAM = new THREE.PerspectiveCamera(35, 16 / 9, 0.1, 500);
export const project = (keys: CamKey[], s: number, P: V3): [number, number, boolean] => {
  const v = kv(keys.map((k) => ({ t: k.t, v: [...k.p, ...k.l, k.fov ?? 35] })), s);
  CAM.position.set(v[0], v[1], v[2]); CAM.fov = v[6]; CAM.lookAt(v[3], v[4], v[5]); CAM.updateProjectionMatrix(); CAM.updateMatrixWorld();
  const q = new THREE.Vector3(...P).project(CAM); return [(q.x + 1) / 2 * 1920, (1 - q.y) / 2 * 1080, q.z < 1];
};
