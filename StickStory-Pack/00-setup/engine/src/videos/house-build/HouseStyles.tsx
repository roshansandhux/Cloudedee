// Style test board: the same finished house rendered in 7 different 3D looks (one look per second of the composition).
import React, { useLayoutEffect } from "react";
import * as THREE from "three";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { Box, FontGate, Lights, V3 } from "../coffee/three";
import { CutCtx } from "./kit3d";
import { SiteWorld, useSite } from "./HouseBuild";

const AT = 91; // scene moment: house framed, sheathed, roofed, windows in
type Look = {
  bg: string; fog?: [number, number]; cam: { p: V3; l: V3; fov?: number; ortho?: number };
  sun: V3; sunC: string; sunI: number; amb: number; sky: string; ground: string; rim: string;
  snow?: number; dusk?: number; cut?: boolean; mini?: boolean; blue?: boolean; css?: string; vig?: number; tilt?: boolean; grain?: boolean; grad?: string;
};
export const LOOKS: Look[] = [
  // 1 bright sunny clay
  { bg: "#bfe0f5", fog: [45, 95], cam: { p: [15, 7, 17], l: [0, 1.8, 0], fov: 36 }, sun: [16, 24, 14], sunC: "#fff1dc", sunI: 2.4, amb: 0.95, sky: "#dfe8ff", ground: "#8a6f55", rim: "#ffd9a8", vig: 0.2 },
  // 2 golden hour cinematic, low camera
  { bg: "#f2a879", fog: [18, 70], cam: { p: [13, 1.4, 16], l: [0, 2.2, 0], fov: 32 }, sun: [-22, 4.5, 8], sunC: "#ffb066", sunI: 3.4, amb: 0.45, sky: "#ffc9a0", ground: "#5a3a30", rim: "#ff8a5a", css: "saturate(1.15) contrast(1.06)", vig: 0.55, grain: true,
    grad: "linear-gradient(180deg, rgba(255,150,90,0) 40%, rgba(255,120,60,0.18) 100%)" },
  // 3 tilt-shift miniature diorama
  { bg: "#1c2130", cam: { p: [23, 13, 26], l: [0, -0.6, 0], fov: 32 }, sun: [12, 22, 10], sunC: "#fff4e0", sunI: 2.6, amb: 0.9, sky: "#e6eeff", ground: "#6a5040", rim: "#9fc6ff", mini: true, tilt: true, css: "saturate(1.35) contrast(1.05)", vig: 0.35 },
  // 4 winter night
  { bg: "#1a2142", fog: [30, 80], cam: { p: [-12, 3.6, 15], l: [0, 2.2, 0], fov: 38 }, sun: [10, 20, 12], sunC: "#9fb0ff", sunI: 0.6, amb: 0.5, sky: "#5a6aa8", ground: "#2a2a40", rim: "#7a8ad8", snow: 1, dusk: 1, vig: 0.5, grain: true },
  // 5 blueprint / hologram
  { bg: "#0b1a33", cam: { p: [14, 8, 16], l: [0, 1.8, 0], fov: 36 }, sun: [16, 24, 14], sunC: "#fff", sunI: 1, amb: 1, sky: "#fff", ground: "#fff", rim: "#fff", blue: true, vig: 0.5 },
  // 6 isometric toy (orthographic)
  { bg: "#f5eee2", cam: { p: [30, 26, 30], l: [0, 0.6, 0], ortho: 62 }, sun: [10, 26, 18], sunC: "#fff6e8", sunI: 2.0, amb: 1.25, sky: "#ffffff", ground: "#c9b8a0", rim: "#ffe2c0", mini: true, css: "saturate(1.2)" },
  // 7 cutaway: house above, basement and frost line below ground
  { bg: "#bfe0f5", fog: [45, 95], cam: { p: [0, 0.8, 22], l: [0, -0.4, 0], fov: 36 }, sun: [16, 24, 14], sunC: "#fff1dc", sunI: 2.4, amb: 1.0, sky: "#dfe8ff", ground: "#8a6f55", rim: "#ffd9a8", cut: true, vig: 0.25 },
];

const CamSet: React.FC<{ c: Look["cam"] }> = ({ c }) => { const { camera } = useThree();
  camera.position.set(...c.p); if (c.ortho) (camera as THREE.OrthographicCamera).zoom = c.ortho; else (camera as THREE.PerspectiveCamera).fov = c.fov ?? 36;
  camera.near = 0.1; camera.far = 400; camera.lookAt(...c.l); camera.updateProjectionMatrix(); return null; };
const Clip: React.FC<{ on: boolean }> = ({ on }) => { const { gl } = useThree(); const R = 13;
  gl.clippingPlanes = on ? [new THREE.Plane(new THREE.Vector3(1, 0, 0), R), new THREE.Plane(new THREE.Vector3(-1, 0, 0), R), new THREE.Plane(new THREE.Vector3(0, 0, 1), R), new THREE.Plane(new THREE.Vector3(0, 0, -1), R), new THREE.Plane(new THREE.Vector3(0, 1, 0), 4.4)] : [];
  return null; };
const NAVY = new THREE.MeshBasicMaterial({ color: "#123a66", transparent: true, opacity: 0.35, depthWrite: false });
const EDGE = new THREE.LineBasicMaterial({ color: "#7fe3ff", transparent: true, opacity: 0.9 });
const Blueprint: React.FC = () => { const { scene } = useThree();
  useLayoutEffect(() => { const ms: THREE.Mesh[] = []; scene.traverse((o) => { if ((o as THREE.Mesh).isMesh && !o.userData.bp) ms.push(o as THREE.Mesh); });
    ms.forEach((m) => { m.userData.bp = 1; m.material = NAVY; m.castShadow = false; const l = new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry, 25), EDGE); l.userData.bp = 1; m.add(l); }); });
  return <gridHelper args={[120, 120, "#2f7fc0", "#173f6e"]} position={[0, 0.02, 0]} />; };
const Base: React.FC = () => <group>
  <Box s={[25.98, 0.25, 25.98]} p={[0, -0.15, 0]} c="#6fa24a" rough={1} />
  <Box s={[25.98, 1.0, 25.98]} p={[0, -0.8, 0]} c="#5b3b25" rough={1} />
  <Box s={[25.98, 3.1, 25.98]} p={[0, -2.85, 0]} c="#9a6b45" rough={1} />
</group>;
const GRAIN = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.5'/></svg>")`;

export const HouseStyles: React.FC = () => { const f = useCurrentFrame(); const { width, height } = useVideoConfig(); const L = LOOKS[Math.max(0, Math.min(LOOKS.length - 1, f - AT * 30))];
  return <AbsoluteFill style={{ background: L.bg }}><FontGate>
    <AbsoluteFill style={{ filter: L.css }}>
      <Inner L={L} w={width} h={height} />
    </AbsoluteFill>
    {L.grad && <AbsoluteFill style={{ background: L.grad }} />}
    {L.tilt && <><AbsoluteFill style={{ backdropFilter: "blur(7px)", WebkitMaskImage: "linear-gradient(180deg, #000 0%, transparent 32%, transparent 68%, #000 100%)" }} /></>}
    {L.grain && <AbsoluteFill style={{ backgroundImage: GRAIN, opacity: 0.12, mixBlendMode: "overlay" }} />}
    {!!L.vig && <AbsoluteFill style={{ background: `radial-gradient(ellipse 80% 75% at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,${L.vig}) 100%)` }} />}
  </FontGate></AbsoluteFill>; };

const Inner: React.FC<{ L: Look; w: number; h: number }> = ({ L, w, h }) => { const base = useSite(AT);
  const st = { ...base, siding: 1, xray: 0, crane: false, snow: L.snow ?? 0, dusk: L.dusk ?? 0, cut: !!L.cut, frost: L.cut ? 1 : 0, ghost: 0, winterFlurry: 0 };
  return <ThreeCanvas width={w} height={h} shadows orthographic={!!L.cam.ortho} gl={{ antialias: true }} style={{ background: L.bg }}>
    <color attach="background" args={[L.bg]} />{L.fog && <fog attach="fog" args={[L.bg, L.fog[0], L.fog[1]]} />}
    <CamSet c={L.cam} /><Clip on={!!L.mini} />
    <Lights sun={L.sun} sunI={L.sunI} sunC={L.sunC} amb={L.amb} sky={L.sky} ground={L.ground} shadowBox={20} rim={L.rim} />
    {st.dusk > 0 && <pointLight position={[0, 2, 5.5]} intensity={10} distance={16} color="#ffb85a" />}
    {L.dusk ? <directionalLight position={[-14, 18, -6]} intensity={0.5} color="#bcd0ff" /> : null}
    {L.mini && <Base />}
    <Box s={[10.2, 0.27, 8.2]} p={[0, 0.485, 0]} c={L.blue ? "#5d7f95" : "#5d7f95"} />
    {L.cut && <Box s={[90, 8, 45]} p={[0, -8.5, -22.5]} c="#8a5c3a" rough={1} />}
    <CutCtx.Provider value={st.cut ? 0 : null}><SiteWorld st={st} /></CutCtx.Provider>
    {L.blue && <Blueprint />}
  </ThreeCanvas>; };
