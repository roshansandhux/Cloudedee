// Realistic building site for the house remake: layered ground (cut-aware), foundation, weeping tile, props, lights.
import React, { useContext, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { random } from "remotion";
import { V3, cl, lerp } from "../coffee/three";
import { Beam, CutCtx, Pine, Pipe } from "./kit3d";
import { TEXS } from "./real3d";
import { HS_FULL, HX, HZ, PB, RealHouse, SILL, TB, TPipe, XBox, eo, fo } from "./realkit";

export const FTG = -2.7, SLAB = -2.4, PX = 6.2, PZ = 5.2;
const TOPSOIL = "#8c7c70";
const mixc = (a: string, b: string, u: number) => "#" + new THREE.Color(a).lerp(new THREE.Color(b), cl(u)).getHexString();

// ---------- lights ----------
export const Sun: React.FC<{ p?: V3; i?: number; c?: string; amb?: number; sky?: string; gnd?: string; box?: number; far?: number }> = ({ p = [14, 18, 10], i = 2.6, c = "#fff0d8", amb = 0.35, sky = "#dfe9ff", gnd = "#7a6a5a", box = 20, far = 90 }) => <>
  <hemisphereLight args={[sky, gnd, amb]} /><directionalLight position={[-12, 6, 9]} intensity={0.35 * i / 2.6} color="#dfe8ff" />
  <directionalLight position={p} intensity={i} color={c} castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0003} shadow-normalBias={0.03} shadow-radius={4}
    shadow-camera-left={-box} shadow-camera-right={box} shadow-camera-top={box} shadow-camera-bottom={-box} shadow-camera-near={0.5} shadow-camera-far={far} />
</>;
/** fog that matches the CSS sky at the horizon */
export const Fog: React.FC<{ c: string; near: number; far: number }> = ({ c, near, far }) => { const { scene } = useThree();
  if (!(scene.fog instanceof THREE.Fog)) scene.fog = new THREE.Fog(c, near, far); const f = scene.fog as THREE.Fog; f.color.set(c); f.near = near; f.far = far; return null; };

// ---------- ground ----------
/** layered soil column: grass / topsoil / subsoil, plus a snow skin */
const Col: React.FC<{ x: [number, number]; z: [number, number]; top: number; bot?: number; snow?: number }> = ({ x, z, top, bot = -40, snow = 0 }) => <>
  {top > -0.06 && <XBox x={x} z={z} y={[-0.06, top]} t="grass" rough={1} />}
  {top > -0.5 && <XBox x={x} z={z} y={[Math.max(-0.5, bot), Math.min(top, -0.06)]} t="soil" tint={TOPSOIL} rough={1} />}
  {Math.min(top, -0.5) > Math.max(bot, -3.4) && <XBox x={x} z={z} y={[Math.max(bot, -3.4), Math.min(top, -0.5)]} t="soil" rough={1} />}
  {Math.min(top, -3.4) > bot && <XBox x={x} z={z} y={[bot, Math.min(top, -3.4)]} t="soil" tint="#c4ad98" rough={1} />}
  {snow > 0 && top > -0.06 && <XBox x={x} z={z} y={[top, top + 0.03]} t="snow" rough={1} o={snow < 1 ? snow : undefined} cast={false} />}
</>;
export type GroundSt = { dig: number; backfill: number; snow: number; frost: number; walk: number };
export const Ground: React.FC<{ g: GroundSt }> = ({ g }) => { const top = -g.dig; const bf = SLAB + 0.15 + (0 - SLAB - 0.15) * eo(g.backfill); const cut = useContext(CutCtx);
  return <group>
    <Col x={[-60, -PX]} z={[-60, 60]} top={0} snow={g.snow} /><Col x={[PX, 60]} z={[-60, 60]} top={0} snow={g.snow} />
    <Col x={[-PX, PX]} z={[-60, -PZ]} top={0} snow={g.snow} /><Col x={[-PX, PX]} z={[PZ, 60]} top={0} snow={g.snow} />
    <XBox x={[-PX, PX]} z={[-PZ, PZ]} y={[-3.4, FTG]} t="soil" rough={1} /><XBox x={[-PX, PX]} z={[-PZ, PZ]} y={[-40, -3.4]} t="soil" tint="#c4ad98" rough={1} />
    {top > FTG + 0.01 && <Col x={[-PX, PX]} z={[-PZ, PZ]} top={top} bot={FTG} snow={g.snow} />}
    {g.backfill > 0 && [[[HX + 0.01, PX], [-PZ, PZ]], [[-PX, -HX - 0.01], [-PZ, PZ]], [[-HX - 0.01, HX + 0.01], [HZ + 0.01, PZ]], [[-HX - 0.01, HX + 0.01], [-PZ, -HZ - 0.01]]].map(([x, z], i) =>
      <Col key={i} x={x as [number, number]} z={z as [number, number]} top={bf} bot={-2.25} snow={g.snow * (g.backfill >= 1 ? 1 : 0)} />)}
    {/* frost band on the cut face (outside the pit, and over the pit while it is still shallow) */}
    {cut !== null && g.frost > 0 && [[-60, -PX], [PX, 60], ...(g.dig < 1.3 ? [[-PX, PX]] : [])].map(([a, b], i) => <group key={i}>
      <TB s={[b - a, 1.28, 0.06]} p={[(a + b) / 2, -0.66, 0.031]} t="ice" tint="#bfe6ff" o={0.82 * g.frost} e="#3d9cff" ei={0.32 * g.frost} rough={0.35} cast={false} />
      <PB s={[b - a, 0.035, 0.07]} p={[(a + b) / 2, -1.3, 0.035]} c="#ffffff" e="#ffffff" ei={0.9} o={g.frost} cast={false} /></group>)}
    {/* street + walkway */}
    <XBox x={[-60, 60]} z={[10, 16]} y={[0, 0.04]} t="asphalt" rough={0.95} />
    {g.walk > 0 && <XBox x={[-0.6, 0.6]} z={[HZ + 0.12, 10]} y={[0, 0.045]} t="concrete" tint="#e4e2dc" rough={0.9} o={fo(g.walk)} />}
  </group>; };

// ---------- foundation ----------
export type FndSt = { forms: number; formsOut: number; footing: number; fwall: number; slab: number; cure: number; tile: number; gravel: number; water: boolean; pour: number };
export const FND_FULL: FndSt = { forms: 0, formsOut: 1, footing: 1, fwall: 1, slab: 1, cure: 1, tile: 1, gravel: 1, water: false, pour: 0 };
const RUNS: { x: [number, number]; z: [number, number] }[] = [
  { x: [-HX, HX], z: [HZ - 0.25, HZ] }, { x: [-HX, HX], z: [-HZ, -HZ + 0.25] }, { x: [HX - 0.25, HX], z: [-HZ + 0.25, HZ - 0.25] }, { x: [-HX, -HX + 0.25], z: [-HZ + 0.25, HZ - 0.25] }];
const FRUNS = [{ x: [-HX - 0.2, HX + 0.2], z: [HZ - 0.45, HZ + 0.2] }, { x: [-HX - 0.2, HX + 0.2], z: [-HZ - 0.2, -HZ + 0.45] }, { x: [HX - 0.45, HX + 0.2], z: [-HZ + 0.45, HZ - 0.45] }, { x: [-HX - 0.2, -HX + 0.45], z: [-HZ + 0.45, HZ - 0.45] }] as { x: [number, number]; z: [number, number] }[];
export const Foundation: React.FC<{ f: FndSt; s: number }> = ({ f, s }) => { const cut = useContext(CutCtx);
  const conc = mixc("#7d8084", "#ffffff", f.cure); const wTop = SLAB + (SILL - SLAB) * f.fwall; const fTop = FTG + 0.3 * f.footing;
  const fh = (SILL - SLAB + 0.1) * f.forms; const fOff = f.formsOut * 0.6; const fO: number = f.forms > 0 ? (f.formsOut > 0 ? Math.max(0, 1 - f.formsOut * 1.6) : fo(f.forms) ?? 1) : 0;
  return <group>
    {f.footing > 0 && FRUNS.map((q, i) => <XBox key={i} x={q.x} z={q.z} y={[FTG, fTop]} t="concrete" tint={conc} />)}
    {f.fwall > 0 && RUNS.map((q, i) => <XBox key={i} x={q.x} z={q.z} y={[SLAB, wTop]} t="concrete" tint={conc} />)}
    {f.slab > 0 && <><XBox x={[-HX + 0.25, HX - 0.25]} z={[-HZ + 0.25, HZ - 0.25]} y={[SLAB, SLAB + 0.1]} t="concrete" tint={mixc(conc, "#d8d8d4", 0.5)} />
      <XBox x={[-HX + 0.45, HX - 0.45]} z={[-HZ + 0.45, HZ - 0.45]} y={[FTG, SLAB]} t="gravel" rough={1} /></>}
    {f.forms > 0 && fO > 0 && <group position={[0, fOff, 0]}>{RUNS.map((q, i) => { const along = q.x[1] - q.x[0] > 1; const o = 0.05; const y: [number, number] = [SLAB, SLAB + fh];
      return <group key={i}>{along ? <><XBox x={q.x} z={[q.z[0] - o - 0.01, q.z[0] - 0.01]} y={y} t="plywood" o={fO < 1 ? fO : undefined} /><XBox x={q.x} z={[q.z[1] + 0.01, q.z[1] + o + 0.01]} y={y} t="plywood" o={fO < 1 ? fO : undefined} /></>
        : <><XBox x={[q.x[0] - o - 0.01, q.x[0] - 0.01]} z={q.z} y={y} t="plywood" o={fO < 1 ? fO : undefined} /><XBox x={[q.x[1] + 0.01, q.x[1] + o + 0.01]} z={q.z} y={y} t="plywood" o={fO < 1 ? fO : undefined} /></>}</group>; })}</group>}
    {f.gravel > 0 && [[[HX + 0.2, PX], [-PZ, PZ]], [[-PX, -HX - 0.2], [-PZ, PZ]], [[-HX - 0.2, HX + 0.2], [HZ + 0.2, PZ]], [[-HX - 0.2, HX + 0.2], [-PZ, -HZ - 0.2]]].map(([x, z], i) =>
      <XBox key={i} x={x as [number, number]} z={z as [number, number]} y={[FTG, FTG + (-2.25 - FTG) * eo(f.gravel)]} t="gravel" rough={1} />)}
    {f.tile > 0 && <TileRun L={f.tile} water={f.water} s={s} cut={cut} />}
    {f.water && <WaterDrops s={s} />}
  </group>; };
const TileRun: React.FC<{ L: number; water: boolean; s: number; cut: number | null }> = ({ L, water, s, cut }) => { const y = -2.56, o = HX + 0.55, oz = HZ + 0.55; const zEnd = cut === null ? oz : Math.min(oz, cut + 0.03);
  const glow = water ? 0.35 + 0.25 * Math.sin(s * 6) : 0; const u = eo(L);
  return <group>{[-1, 1].map((d) => <TPipe key={d} a={[d * o, y, -oz]} b={[d * o, y, -oz + (zEnd + oz) * u]} r={0.11} t="tilepipe" e={glow ? "#3d8bff" : undefined} ei={glow} />)}
    <TPipe a={[-o, y, -oz]} b={[-o + 2 * o * u, y, -oz]} r={0.11} t="tilepipe" />
    {cut === null && <TPipe a={[-o, y, oz]} b={[-o + 2 * o * u, y, oz]} r={0.11} t="tilepipe" />}</group>; };
const WaterDrops: React.FC<{ s: number }> = ({ s }) => <>{Array.from({ length: 22 }, (_, i) => { const side = i % 2 ? 1 : -1; const t0 = 56 + i * 0.29; if (s < t0) return null; const u = ((s - t0) % 2.2) / 2.2;
  const x0 = side * (HX + 1.4 + (i % 5) * 0.9); const y0 = -0.45 - (i % 3) * 0.45; const x1 = side * (HX + 0.55), y1 = -2.56;
  return <mesh key={i} position={[lerp(x0, x1, u), lerp(y0, y1, u * u), 0.07]}><sphereGeometry args={[0.06, 16, 12]} />
    <meshStandardMaterial color="#5fb0ff" emissive="#2b7bff" emissiveIntensity={0.5} roughness={0.05} metalness={0.1} transparent opacity={1 - Math.max(0, u - 0.85) * 6} /></mesh>; })}</>;

// ---------- props ----------
export const Stakes: React.FC = () => { const P = [[-PX - 0.4, -PZ - 0.4], [PX + 0.4, -PZ - 0.4], [PX + 0.4, PZ + 0.4], [-PX - 0.4, PZ + 0.4]];
  return <group>{P.map(([x, z], i) => <group key={i}><TB s={[0.05, 0.8, 0.05]} p={[x, 0.35, z]} t="lumber" /><PB s={[0.052, 0.08, 0.052]} p={[x, 0.7, z]} c="#ff6a1a" rough={0.6} /></group>)}
    {P.map(([x, z], i) => { const [x2, z2] = P[(i + 1) % 4]; return <Pipe key={`s${i}`} a={[x, 0.55, z]} b={[x2, 0.55, z2]} r={0.008} c="#ff7a1a" />; })}</group>; };
export const LumberPile: React.FC<{ p: V3; u?: number }> = ({ p, u = 1 }) => u <= 0 ? null : <group position={[p[0], p[1] + (1 - eo(u)) * 1.5, p[2]]}>
  {[0, 1].map((b) => <group key={b} position={[0, 0, b * 0.9]}>{Array.from({ length: 20 }, (_, i) => <TB key={i} s={[4.2, 0.09, 0.14]} p={[0, 0.12 + Math.floor(i / 5) * 0.095, (i % 5) * 0.145 - 0.29]} t="lumber" o={fo(u)} />)}
    {[-1.6, 0, 1.6].map((x) => <TB key={x} s={[0.09, 0.08, 0.8]} p={[x, 0.04, 0]} t="lumber" tint="#b49070" />)}</group>)}</group>;
export const DirtPile: React.FC<{ p: V3; h: number; snow?: number }> = ({ p, h, snow = 0 }) => { const geo = useMemo(() => { const g = new THREE.ConeGeometry(3, 1, 36, 6); const P = g.getAttribute("position");
  for (let i = 0; i < P.count; i++) { const y = P.getY(i); if (y < 0.49) { const k = 1 + (random(`dp${i % 200}`) - 0.5) * 0.12 * (0.5 - y); P.setX(i, P.getX(i) * k); P.setZ(i, P.getZ(i) * k); } }
  g.translate(0, 0.5, 0); g.computeVertexNormals(); return g; }, []);
  if (h <= 0.01) return null;
  return <mesh geometry={geo} position={p} scale={[1, h, 1]} castShadow receiveShadow><meshStandardMaterial color={mixc("#6e4c33", "#eef3f7", snow)} roughness={1} /></mesh>; };
/** small garden shed on a shallow pad (frost-heave demo). heave lifts and tilts it */
export const Shed: React.FC<{ heave: number; crack: boolean; snow?: number }> = ({ heave, crack, snow = 0 }) => <group position={[-11.5, heave * 0.42, 0]} rotation={[0, 0, heave * 0.07]}>
  <XBox x={[-1.3, 1.3]} y={[-0.35, 0.02]} z={[-1.2, 1.2]} t="concrete" />
  <XBox x={[-1.1, 1.1]} y={[0.02, 1.8]} z={[-1.0, -0.92]} t="siding" col="#b5533c" /><XBox x={[-1.1, 1.1]} y={[0.02, 1.8]} z={[0.92, 1.0]} t="siding" col="#b5533c" />
  <XBox x={[-1.1, -1.02]} y={[0.02, 1.8]} z={[-0.92, 0.92]} t="siding" col="#b5533c" /><XBox x={[1.02, 1.1]} y={[0.02, 1.8]} z={[-0.92, 0.92]} t="siding" col="#b5533c" />
  <XBox x={[-1.25, 1.25]} y={[1.8, 1.92]} z={[-1.15, 1.15]} t="shingles" />
  {snow > 0 && <XBox x={[-1.25, 1.25]} y={[1.92, 1.97]} z={[-1.15, 1.15]} t="snow" o={snow < 1 ? snow : undefined} cast={false} />}
  {crack && <Beam a={[-0.3, 1.55, -0.91]} b={[0.25, 0.35, -0.91]} w={0.03} d={0.01} c="#141414" />}
</group>;
/** glowing outline of the future house */
const GFILL = new THREE.MeshBasicMaterial({ color: "#dff4ff", transparent: true, opacity: 0.1, depthWrite: false });
const GEDGE = new THREE.LineBasicMaterial({ color: "#e8f8ff", transparent: true, opacity: 0.8 });
export const Ghost: React.FC<{ o: number }> = ({ o }) => { const ref = useRef<THREE.Group>(null); GFILL.opacity = 0.12 * o; GEDGE.opacity = 0.85 * o;
  useLayoutEffect(() => { ref.current?.traverse((m) => { const me = m as THREE.Mesh; if (!me.isMesh || me.userData.gh) return; me.userData.gh = 1; me.material = GFILL; me.castShadow = false; me.receiveShadow = false;
    const l = new THREE.LineSegments(new THREE.EdgesGeometry(me.geometry, 30), GEDGE); l.userData.gh = 1; me.add(l); }); });
  if (o <= 0) return null;
  return <group ref={ref}><RealHouse st={{ ...HS_FULL, trim: 0 }} /></group>; };
export const Trees: React.FC<{ snow?: number; cut?: boolean }> = ({ snow = 0, cut = false }) => <>{[[-15, -12, 1.5], [15, -14, 1.7], [-17, 6, 1.3], [17, 3, 1.4], [-6, -17, 1.6], [7, -19, 1.4], [-24, -4, 1.6], [24, -8, 1.5]].map(([x, z, k], i) =>
  cut && z > -1 ? null : <Pine key={i} p={[x, 0, z]} s={k} snow={snow} />)}</>;
void TEXS;
