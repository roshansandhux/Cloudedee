// Look test: "a little more real" + exploded 3D. One option per frame (0..3).
import React, { useMemo } from "react";
import * as THREE from "three";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { FontGate, V3 } from "../coffee/three";
import { Pine } from "./kit3d";
import { Env, ExplodedHouse, ExplodedWall, H, TBox, TEXS } from "./real3d";

type Opt = { bg: string; cam: { p: V3; l: V3; fov: number }; scene: "studio" | "outdoor" | "wall"; e: number; sun: V3; sunI: number; sunC: string; env: number; vig: number };
const OPTS: Opt[] = [
  { bg: "radial-gradient(ellipse at 50% 35%, #f4f5f7 0%, #d9dce1 55%, #b9bdc4 100%)", cam: { p: [19, 8.5, 22], l: [0, 3.0, 0], fov: 40 }, scene: "studio", e: 1, sun: [10, 20, 12], sunI: 2.2, sunC: "#ffffff", env: 0.9, vig: 0.15 },
  { bg: "linear-gradient(180deg, #8fbde6 0%, #cfe3f2 55%, #eef3f2 100%)", cam: { p: [19, 7.5, 21], l: [0, 2.9, 0], fov: 40 }, scene: "outdoor", e: 1, sun: [14, 18, 10], sunI: 2.6, sunC: "#fff0d8", env: 0.7, vig: 0.25 },
  { bg: "radial-gradient(ellipse at 50% 40%, #3a4150 0%, #1d222b 70%, #12151b 100%)", cam: { p: [4.4, 2.1, 2.6], l: [0.2, 1.15, 0.2], fov: 38 }, scene: "wall", e: 1, sun: [4, 6, 5], sunI: 2.4, sunC: "#fff6ea", env: 0.8, vig: 0.35 },
  { bg: "linear-gradient(180deg, #8fbde6 0%, #cfe3f2 55%, #eef3f2 100%)", cam: { p: [14, 3.2, 16], l: [0, 2.2, 0], fov: 36 }, scene: "outdoor", e: 0, sun: [14, 18, 10], sunI: 2.6, sunC: "#fff0d8", env: 0.7, vig: 0.25 },
];

const Cam: React.FC<{ c: Opt["cam"] }> = ({ c }) => { const { camera } = useThree(); camera.position.set(...c.p); (camera as THREE.PerspectiveCamera).fov = c.fov; camera.near = 0.05; camera.far = 300; camera.lookAt(...c.l); camera.updateProjectionMatrix(); return null; };
const Sun: React.FC<{ p: V3; i: number; c: string; box?: number }> = ({ p, i, c, box = 16 }) => <>
  <hemisphereLight args={["#dfe9ff", "#7a6a5a", 0.35]} />
  <directionalLight position={p} intensity={i} color={c} castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0003} shadow-normalBias={0.02} shadow-radius={4}
    shadow-camera-left={-box} shadow-camera-right={box} shadow-camera-top={box} shadow-camera-bottom={-box} shadow-camera-near={0.5} shadow-camera-far={80} />
</>;
const Ground: React.FC = () => { const { HX, HZ, FTG } = H; const PX = HX + 0.9, PZ = HZ + 0.9;
  const [tex, tile] = TEXS.grass();
  const geo = useMemo(() => { const s = new THREE.Shape(); s.moveTo(-60, -60); s.lineTo(60, -60); s.lineTo(60, 60); s.lineTo(-60, 60); s.lineTo(-60, -60);
    const h = new THREE.Path(); h.moveTo(-PX, -PZ); h.lineTo(-PX, PZ); h.lineTo(PX, PZ); h.lineTo(PX, -PZ); h.lineTo(-PX, -PZ); s.holes.push(h);
    const g = new THREE.ShapeGeometry(s); const uv = g.getAttribute("uv") as THREE.BufferAttribute; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / tile, uv.getY(i) / tile); return g; }, [tile]);
  return <group>
    <mesh geometry={geo} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><meshStandardMaterial map={tex} roughness={1} /></mesh>
    {[[0, PZ + 0.5, 2 * PX + 2, 1], [0, -PZ - 0.5, 2 * PX + 2, 1]].map(([x, z, w, d], i) => <TBox key={i} s={[w, -FTG + 0.3, d]} p={[x, (FTG - 0.3) / 2 - 0.005, z]} t="soil" />)}
    {[[PX + 0.5, 0], [-PX - 0.5, 0]].map(([x, z], i) => <TBox key={i} s={[1, -FTG + 0.3, 2 * PZ]} p={[x, (FTG - 0.3) / 2 - 0.005, z]} t="soil" />)}
    <TBox s={[2 * PX, 0.2, 2 * PZ]} p={[0, FTG - 0.1, 0]} t="soil" tint="#bcb8b0" />
    {/* street + driveway */}
    <mesh position={[0, 0.005, 13]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[120, 6]} /><meshStandardMaterial color="#4a4c50" roughness={0.95} /></mesh>
    <mesh position={[3.2, 0.006, 7.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[3, 5.2]} /><meshStandardMaterial color="#9a9893" roughness={0.9} /></mesh>
    {[[-13, -9, 1.5], [12, -11, 1.7], [-17, 6, 1.3], [17, 3, 1.4], [-6, -16, 1.6], [7, -18, 1.4]].map(([x, z, k], i) => <Pine key={i} p={[x, 0, z]} s={k} />)}
  </group>; };

export const HouseReal: React.FC = () => { const f = useCurrentFrame(); const { width, height } = useVideoConfig(); const O = OPTS[Math.min(OPTS.length - 1, f)];
  return <AbsoluteFill style={{ background: O.bg }}><FontGate>
    <ThreeCanvas width={width} height={height} shadows gl={{ antialias: true, alpha: true }} style={{ background: "transparent" }}>
      <Env i={O.env} /><Cam c={O.cam} /><Sun p={O.sun} i={O.sunI} c={O.sunC} box={O.scene === "wall" ? 4 : 16} />
      {O.scene === "studio" && <group>
        <ExplodedHouse e={O.e} />
        <mesh position={[0, H.FTG - 0.001, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[200, 200]} /><shadowMaterial opacity={0.28} /></mesh>
      </group>}
      {O.scene === "outdoor" && <group><Ground /><ExplodedHouse e={O.e} gap={0.9} /></group>}
      {O.scene === "wall" && <group><ExplodedWall e={O.e} />
        <mesh position={[0, -0.001, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[40, 40]} /><shadowMaterial opacity={0.4} /></mesh></group>}
    </ThreeCanvas>
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 80% 75% at 50% 50%, rgba(0,0,0,0) 58%, rgba(0,0,0,${O.vig}) 100%)` }} />
  </FontGate></AbsoluteFill>; };
