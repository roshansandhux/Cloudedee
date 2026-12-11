// "How Houses Are Built in Canada" – REMAKE in a more realistic 3D look with exploded views. No captions.
// Shots: lot (site) -> exploded studio house -> winter house -> digging -> ground section -> framing -> wall close-up
//        -> finished winter house -> exploded section finale -> light switch + exploded wall. Same narration timing as v1.
import React from "react";
import * as THREE from "three";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { RoomEnvironment } from "three-stdlib";
import { AbsoluteFill, Audio, interpolate, spring, staticFile, useVideoConfig } from "remotion";
import { clamp, useSec } from "../../styles/stickstory/core";
import { UI } from "../paycheck-48h/kit";
import { CamKey, CamRig, FontGate, V3, cl, lerp, ramp as R } from "../coffee/three";
import { CutCtx, Crane, Excavator, Mixer, Pipe, Snow } from "./kit3d";
import { HS, HS_FULL, HS_NONE, HX, HZ, RealHouse, SILL, TOP, TB, PB, eio, exAll } from "./realkit";
import { DirtPile, FND_FULL, FTG, FndSt, Fog, Foundation, Ghost, Ground, GroundSt, LumberPile, Shed, Stakes, Sun, Trees } from "./realsite";
import { WallLab } from "./realwall";

export const DURATION_REAL = 161;
const ck = (t: number, p: V3, l: V3, fov = 38): CamKey => ({ t, p, l, fov });
const mix = (a: string, b: string, u: number) => "#" + new THREE.Color(a).lerp(new THREE.Color(b), cl(u)).getHexString();
const bump = (s: number, t: number, a = 0.25, d = 1.2) => (s < t ? 0 : s < t + a ? (s - t) / a : Math.max(0, 1 - (s - t - a) / d));

// ---------- renderer setup: image-based light + filmic tone mapping ----------
const Env: React.FC<{ i: number }> = ({ i }) => { const { gl, scene } = useThree();
  if (!scene.environment) { const pm = new THREE.PMREMGenerator(gl); scene.environment = pm.fromScene(new (RoomEnvironment as unknown as new () => THREE.Scene)(), 0.04).texture; pm.dispose();
    gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 1; gl.shadowMap.type = THREE.PCFSoftShadowMap; }
  (scene as unknown as { environmentIntensity: number }).environmentIntensity = i; return null; };
const Canvas3: React.FC<{ bg: string; children: React.ReactNode }> = ({ bg, children }) => { const { width, height } = useVideoConfig();
  return <AbsoluteFill style={{ background: bg }}><ThreeCanvas width={width} height={height} shadows gl={{ antialias: true, alpha: true }} style={{ background: "transparent" }}>{children}</ThreeCanvas></AbsoluteFill>; };
const SKY_DAY = ["#86b8e4", "#c4dcef", "#e8eff1"], SKY_NIGHT = ["#0d1430", "#25305a", "#46527c"], SKY_WINTER = ["#97a6b8", "#c7d0da", "#e4e9ee"];
const sky = (c: string[]) => `linear-gradient(180deg, ${c[0]} 0%, ${c[1]} 52%, ${c[2]} 100%)`;
const skyMix = (a: string[], b: string[], u: number) => a.map((x, i) => mix(x, b[i], u));

// ---------- shared site pieces ----------
const digAt = (s: number) => s >= 61 ? 2.7 : 1.45 * R(s, 17.6, 11) + 1.25 * R(s, 34.3, 3.6);
const exPhase = (s: number) => s > 16.6 && s < 39.5;
const SiteMachines: React.FC<{ s: number }> = ({ s }) => { const dPhase = (s * 0.45) % 1; const digging = exPhase(s); const exX = 9.0 - 1.4 * R(s, 16.4, 1.4);
  return <>
    {s > 15.6 && s < 40 && <Excavator p={[exX, 0, -1.6]} rotY={Math.PI} yaw={digging ? (dPhase < 0.5 ? 0 : -1.3 * Math.sin((dPhase - 0.5) * 2 * Math.PI) ** 2) : 0}
      boom={digging ? 0.15 - 0.55 * Math.sin(Math.min(dPhase, 0.5) * 2 * Math.PI) : 0.6} stick={-1.3 + (digging ? 0.4 * Math.sin(dPhase * 2 * Math.PI) : 0)} bucket={-0.7} load={digging && dPhase > 0.3 && dPhase < 0.85 ? 1 : 0} />}
    {s > 39.0 && s < 48.6 && <Mixer p={[10.5, 0, -3.6]} rotY={0} spin={s * 2} chute={-0.15} />}
    {s > 42.6 && s < 47.6 && <Pipe a={[6.9, 1.2, -3.6]} b={[HX - 0.1, -1.0, -3.2]} r={0.085} c="#8d8f92" />}
  </>; };
const fndAt = (s: number): FndSt => s >= 61 ? FND_FULL : {
  forms: s > 40.6 ? R(s, 40.7, 0.6) : 0, formsOut: R(s, 47.0, 0.55), footing: R(s, 43.0, 1.0), fwall: R(s, 44.6, 2.4), slab: 0, cure: R(s, 45.8, 1.8),
  gravel: R(s, 51.6, 0.6), tile: R(s, 52.3, 1.2), water: s > 56.0 && s < 61.0, pour: 0 };

// =========================== SHOTS ===========================
// 1. the empty lot (0 – 6.87)
const LOT_CAM: CamKey[] = [ck(0, [24, 14, 28], [0, 0, 0], 34), ck(6.87, [14, 6.5, 17], [0, 1.2, 0], 36)];
const ShotLot: React.FC = () => { const { s } = useSec();
  return <Canvas3 bg={sky(SKY_DAY)}><Env i={0.7} /><Fog c="#e3ecef" near={45} far={120} /><CamRig keys={LOT_CAM} /><Sun />
    <Ground g={{ dig: 0, backfill: 0, snow: 0, frost: 0, walk: 0 }} /><Stakes /><Shed heave={0} crack={false} /><Trees />
    <Ghost o={R(s, 5.4, 0.8)} /></Canvas3>; };

// 2. studio: the whole house as an exploded diagram that assembles itself (6.87 – 12.0)
const STUDIO_CAM: CamKey[] = [ck(6.87, [20, 9, 23], [0, 3.0, 0], 40), ck(9.8, [8, 6, 21], [0, 1.6, 0], 40), ck(12.0, [-7.5, 4.8, 19.5], [0, 1.3, 0], 40)];
const ShotStudio: React.FC = () => { const { s } = useSec();
  const st: HS = { ...HS_FULL, gap: 0.9, ex: { floor: 1 - eio(R(s, 7.6, 0.7)), walls: 1 - eio(R(s, 8.3, 0.7)), skins: 1 - eio(R(s, 8.3, 0.7)), trusses: 1 - eio(R(s, 8.7, 0.75)), roof: 1 - eio(R(s, 9.05, 0.75)) } };
  return <Canvas3 bg="radial-gradient(ellipse at 50% 35%, #f4f5f7 0%, #d9dce1 55%, #b9bdc4 100%)"><Env i={0.9} /><CamRig keys={STUDIO_CAM} /><Sun p={[10, 20, 12]} i={2.2} c="#ffffff" />
    <Foundation f={{ ...FND_FULL, gravel: 0, tile: 0 }} s={s} /><RealHouse st={st} />
    <mesh position={[0, FTG - 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[200, 200]} /><shadowMaterial opacity={0.28} /></mesh></Canvas3>; };

// 3. the finished house survives winter, then flies apart: "let's build one" (12.0 – 15.84)
const WINTER_CAM: CamKey[] = [ck(12.0, [-13, 3.2, 16], [0, 2.2, 0], 38), ck(14.3, [-10, 4.0, 19], [0, 2.8, 0], 40), ck(15.84, [-8, 6.5, 29], [0, 4.4, 0], 44)];
const ShotWinter: React.FC = () => { const { s } = useSec(); const e = eio(R(s, 14.3, 1.1));
  return <Canvas3 bg={sky(SKY_WINTER)}><Env i={0.75} /><Fog c="#dde3e8" near={25} far={95} /><CamRig keys={WINTER_CAM} /><Sun i={1.3} c="#eef2ff" amb={0.6} sky="#e8eef8" />
    <Ground g={{ dig: 2.7, backfill: 1, snow: 1, frost: 0, walk: 1 }} /><Foundation f={FND_FULL} s={s} /><Shed heave={0} crack={false} snow={1} /><Trees snow={1} />
    <RealHouse st={{ ...HS_FULL, snow: 1, lit: 0.35, ex: exAll(e) }} /><Snow o={1} n={320} size={[50, 20, 50]} r={0.05} /></Canvas3>; };

// 4. digging (15.84 – 21.0)
const DIG_CAM: CamKey[] = [ck(15.84, [16, 3.8, 15], [5, 0.6, -1], 40), ck(21.0, [9, 4.8, 15], [2, -0.4, -1], 40)];
const pileH = (s: number) => 1.9 * Math.min(1, digAt(s) / 2.7) * (1 - 0.75 * (s >= 61 ? R(s, 61.0, 2.6) : 0));
const ShotDig: React.FC = () => { const { s } = useSec();
  return <Canvas3 bg={sky(SKY_DAY)}><Env i={0.7} /><Fog c="#e3ecef" near={45} far={120} /><CamRig keys={DIG_CAM} /><Sun />
    <Ground g={{ dig: digAt(s), backfill: 0, snow: 0, frost: 0, walk: 0 }} /><Stakes /><Shed heave={0} crack={false} /><Trees />
    <DirtPile p={[11, 0, -9]} h={pileH(s)} /><SiteMachines s={s} /></Canvas3>; };

// 5. ground cross-section: frost, heave, footings, basement, concrete, weeping tile (21.0 – 61.0)
const SECTION_CAM: CamKey[] = [
  ck(21.0, [-4, 2.2, 22], [-4, -1.2, 0], 40), ck(24.8, [-9, 1.4, 14], [-9, -0.8, 0], 40), ck(27.4, [-6, 1.2, 15], [-6, -1.0, 0], 40), ck(30.4, [3, 0.9, 14], [3, -1.4, 0], 40),
  ck(33.9, [2, 1.6, 19], [0, -1.6, 0], 42), ck(39.8, [0, 2.0, 18], [0, -1.6, 0], 42),
  ck(42.4, [13, 6, 14], [1, -1.4, -0.5], 40), ck(47.8, [10, 4.5, 16], [1, -1.4, -0.5], 40),
  ck(48.2, [7.5, -1.2, 8.5], [5.4, -2.4, 0], 40), ck(54.0, [7.6, -1.6, 6.0], [5.5, -2.5, 0], 38), ck(60.8, [10, -0.5, 9], [6, -2.0, 0], 40)];
const ShotSection: React.FC = () => { const { s } = useSec();
  const frost = Math.min(R(s, 23.0, 1.4), 1 - R(s, 33.6, 0.8)); const heave = Math.min(R(s, 25.2, 0.9), 1 - R(s, 27.6, 1.2)); const crack = s > 26.5 && s < 29.0;
  const gf = s > 28.4 && s < 33.8 ? Math.min(R(s, 28.4, 0.5), 1 - R(s, 33.3, 0.5)) : 0;
  return <Canvas3 bg={sky(SKY_DAY)}><Env i={0.7} /><Fog c="#e3ecef" near={45} far={120} /><CamRig keys={SECTION_CAM} /><Sun />
    <CutCtx.Provider value={0}>
      <Ground g={{ dig: digAt(s), backfill: 0, snow: 0, frost, walk: 0 }} /><Foundation f={fndAt(s)} s={s} /><Shed heave={heave} crack={crack} />
      {heave > 0.05 && <PB s={[2.2, 0.4 + heave * 0.42, 0.05]} p={[-11.5, -0.75 + (0.4 + heave * 0.42) / 2, 0.026]} c="#e8f6ff" e="#cfeeff" ei={0.4} o={0.9} cast={false} />}
      {gf > 0 && [-1, 1].map((d) => <group key={d}>
        <PB s={[0.65, 0.3, 0.05]} p={[d * (HX - 0.125), FTG + 0.15, 0.03]} c="#eaffff" e="#bff3ff" ei={0.8} o={0.6 * gf} cast={false} />
        <PB s={[0.25, SILL - FTG - 0.3, 0.05]} p={[d * (HX - 0.125), (FTG + 0.3 + SILL) / 2, 0.03]} c="#eaffff" e="#bff3ff" ei={0.8} o={0.45 * gf} cast={false} /></group>)}
    </CutCtx.Provider>
    <Trees cut /><DirtPile p={[11, 0, -9]} h={pileH(s)} /><SiteMachines s={s} />
    {[[-6.6, -5.6], [6.6, -5.6]].map(([x, z], i) => <group key={i}><TB s={[0.05, 0.8, 0.05]} p={[x, 0.35, z]} t="lumber" /></group>)}
  </Canvas3>; };

// 6. framing on site (61.0 – 94.2)
const FRAME_CAM: CamKey[] = [
  ck(61.0, [19, 11, 17], [0, 0, 0], 36), ck(65.6, [15, 8, 15], [0, 0.6, 0], 36), ck(68.6, [12, 5.5, 16], [0, 1.4, 0], 38),
  ck(74.3, [4.5, 2.6, 8.5], [1.6, 2.0, 3.8], 32), ck(76.4, [5, 2.8, 9], [1.5, 2.0, 3.8], 32),
  ck(76.8, [-2, 9, 26], [-4, 4, 0], 40), ck(81.4, [6, 7, 22], [-1, 3.5, 0], 40), ck(81.6, [15, 5, 15], [0, 2.4, 0], 36), ck(86.3, [13, 4, 16], [0, 2.4, 0], 36),
  ck(86.5, [0, 3.0, 19], [0, 2.6, 0], 36), ck(91.6, [0, 2.8, 16.5], [0, 2.5, 0], 36), ck(92.3, [0.4, 3.0, 16.8], [0, 2.7, 0], 37), ck(94.2, [4, 4.8, 21.5], [0, 3.7, 0], 42)];
const houseFraming = (s: number): HS => {
  const wallIn = [R(s, 67.8, 0.5), R(s, 67.8, 0.5), R(s, 69.9, 0.35), R(s, 70.5, 0.35)]; const tilt = [R(s, 68.6, 0.8), R(s, 69.2, 0.8), R(s, 70.25, 0.75), R(s, 70.85, 0.75)];
  const exS = eio(R(s, 92.3, 1.1));
  return { ...HS_NONE, joists: R(s, 66.0, 1.5), deck: R(s, 66.9, 0.9), wallIn, tilt,
    truss: Array.from({ length: 17 }, (_, i) => R(s, 77.0 + i * 0.27, 0.45)), roofOsb: R(s, 81.7, 1.2), shingles: R(s, 86.5, 1.0),
    osb: [0, 1, 2, 3].map((i) => R(s, 81.8 + i * 0.35, 0.6)), wrap: [0, 1, 2, 3].map((i) => R(s, 83.8 + i * 0.25, 0.5)), units: [0, 1, 2, 3].map((i) => R(s, 87.0 + i * 0.18, 0.4)),
    trim: 1, ex: { floor: 0, walls: 0, skins: exS, trusses: 0, roof: exS }, gap: 0.65 }; };
const ShotFraming: React.FC = () => { const { s } = useSec(); const st = houseFraming(s); const swing = s > 76.5 && s < 86.4;
  const tape = R(s, 74.7, 0.5);
  return <Canvas3 bg={sky(SKY_DAY)}><Env i={0.7} /><Fog c="#e3ecef" near={45} far={120} /><CamRig keys={FRAME_CAM} /><Sun />
    <Ground g={{ dig: 2.7, backfill: R(s, 61.0, 2.6), snow: 0, frost: 0, walk: 0 }} /><Foundation f={{ ...FND_FULL }} s={s} /><Shed heave={0} crack={false} /><Trees />
    <DirtPile p={[11, 0, -9]} h={pileH(s)} /><LumberPile p={[-9.5, 0, 7.2]} u={R(s, 61.6, 0.8)} />
    <Crane p={[-13, 0, -7]} yaw={swing ? -0.35 + 0.25 * Math.sin((s - 76.5) * 0.9) : -0.35} pitch={swing ? 0.55 : 0.5} hookY={TOP + 2.2 + (swing ? Math.max(0, Math.sin(s * 3.7)) * 1.4 : 1.5)} />
    <RealHouse st={st} />
    {tape > 0 && s < 76.6 && <group position={[1.516, 2.0, HZ + 0.004]}><TB s={[0.406 * tape, 0.019, 0.002]} p={[0.203 * tape, 0, 0]} t="tape" rough={0.5} cast={false} />
      <PB s={[0.08, 0.08, 0.04]} p={[-0.04, 0, 0.02]} c="#f2c21d" rough={0.5} /><PB s={[0.06, 0.06, 0.042]} p={[-0.04, 0, 0.022]} c="#222326" rough={0.6} /></group>}
  </Canvas3>; };

// 7. inside the wall (94.2 – 138.3) and 10. the finale (148.5 – 161)
const LAB_CAM: CamKey[] = [
  ck(94.2, [0.2, 1.6, 5.0], [0, 1.25, 0], 40), ck(96.6, [-0.3, 1.5, 3.2], [-0.2, 1.1, 0], 40),
  ck(97.4, [-0.9, 1.05, 2.2], [-0.7, 0.75, 0], 40), ck(100.2, [-0.2, 1.2, 2.3], [0.0, 0.85, 0], 40),
  ck(100.5, [-0.4, 1.0, 1.7], [-0.5, 0.75, 0], 40), ck(102.8, [0.2, 1.2, 1.9], [-0.2, 0.9, 0], 40),
  ck(103.2, [1.4, 1.3, 1.8], [1.0, 1.1, 0], 42), ck(105.0, [1.2, 1.5, 2.6], [0.9, 1.2, 0], 42),
  ck(105.4, [0.3, 1.6, 4.6], [0.3, 1.25, 0], 40), ck(109.7, [0.0, 1.6, 4.3], [0.1, 1.25, 0], 40),
  ck(110.0, [-2.2, 1.7, 3.8], [0, 1.2, 0], 40), ck(115.0, [-0.6, 1.6, 3.6], [0, 1.2, 0], 40),
  ck(115.3, [4.6, 2.2, 2.2], [0.3, 1.2, -0.6], 40), ck(117.9, [4.9, 2.3, 1.7], [0.3, 1.2, -0.6], 40),
  ck(118.1, [0.5, 1.6, 3.8], [0.0, 1.25, 0], 40), ck(122.4, [0.2, 1.5, 3.2], [0.0, 1.25, 0], 40),
  ck(122.6, [2.8, 1.6, 3.6], [0.4, 1.2, 0.4], 42), ck(126.8, [2.5, 1.6, 3.2], [0.3, 1.2, 0.2], 42),
  ck(127.0, [0.9, 1.35, 1.6], [0.2, 1.15, -0.05], 40), ck(134.8, [0.5, 1.3, 1.3], [0.0, 1.15, -0.05], 40),
  ck(135.9, [0.4, 1.6, 4.8], [0.3, 1.2, 0], 40), ck(138.3, [1.0, 1.5, 4.3], [0.4, 1.0, 0], 40),
  ck(148.5, [1.45, 1.26, 0.95], [1.82, 1.18, 0.1], 36), ck(150.6, [1.3, 1.3, 1.3], [1.6, 1.18, 0.1], 38), ck(153.0, [6.34, 2.54, 2.75], [1.08, 1.2, -1.28], 40), ck(161, [7.06, 2.77, 3.7], [1.12, 1.2, -1.23], 40)];
const ShotLab: React.FC = () => { const { s } = useSec(); const night = s > 148; const on = s > 149.65;
  return <Canvas3 bg={night ? "radial-gradient(ellipse at 50% 40%, #1d2433 0%, #0e121a 70%, #07090d 100%)" : "radial-gradient(ellipse at 50% 40%, #3a4150 0%, #1d222b 70%, #12151b 100%)"}>
    <Env i={night ? (on ? 0.45 : 0.2) : 0.8} /><CamRig keys={LAB_CAM} />
    <hemisphereLight args={["#dfe9ff", "#3a3330", night ? 0.15 : 0.3]} />
    <directionalLight position={[3, 5, 6]} intensity={night ? (on ? 0.7 : 0.25) : 2.2} color={night ? "#c9d6ff" : "#fff6ea"} castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0003} shadow-normalBias={0.02} shadow-radius={4}
      shadow-camera-left={-4} shadow-camera-right={4} shadow-camera-top={4} shadow-camera-bottom={-4} shadow-camera-near={0.5} shadow-camera-far={20} />
    <directionalLight position={[0, 3, -5]} color="#9fc6ff" intensity={night ? 0.5 : 1.0} />
    <WallLab s={s} /></Canvas3>; };

// 8. siding, snow and dusk (138.3 – 144.0) and 9. exploded section finale (144.0 – 148.5)
const FIN_CAM: CamKey[] = [ck(138.3, [-9, 4, 14], [-1, 2, 0], 38), ck(143.99, [9, 6, 17], [0, 1.6, 0], 38), ck(144.0, [0, 1.6, 25], [0, 1.4, 0], 44), ck(148.5, [4, 2.2, 23], [0, 1.8, 0], 44)];
const ShotFinish: React.FC<{ cut: boolean }> = ({ cut }) => { const { s } = useSec(); const d = R(s, 139.4, 2.5); const sn = R(s, 139.6, 2.0);
  const e = cut ? eio(R(s, 144.15, 1.3)) : 0; const frost = cut ? R(s, 144.6, 0.8) : 0;
  const st: HS = { ...HS_FULL, siding: [0, 1, 2, 3].map((i) => R(s, 138.4 + i * 0.2, 0.5)), snow: sn, lit: d, ins: cut ? 1 : 0, insGlow: cut ? 0.5 * bump(s, 146.4) : 0, ex: exAll(e), gap: 0.7 };
  return <Canvas3 bg={sky(skyMix(SKY_DAY, SKY_NIGHT, d))}><Env i={lerp(0.7, 0.22, d)} /><Fog c={mix("#e3ecef", "#3a4570", d)} near={40} far={115} /><CamRig keys={FIN_CAM} />
    <Sun i={lerp(2.6, 0.45, d)} c={mix("#fff0d8", "#9fb0ff", d)} amb={lerp(0.35, 0.3, d)} sky={mix("#dfe9ff", "#5a6aa8", d)} />
    {d > 0 && <pointLight position={[0, 2.7, HZ + 1.6]} intensity={4.5 * d} distance={10} decay={1.6} color="#ffb85a" />}
    <CutCtx.Provider value={cut ? 0 : null}>
      <Ground g={{ dig: 2.7, backfill: 1, snow: sn, frost, walk: R(s, 138.9, 0.5) }} /><Foundation f={FND_FULL} s={s} /><Shed heave={0} crack={false} snow={sn} />
    </CutCtx.Provider>
    <Trees snow={sn} cut={cut} />
    <RealHouse st={st} /><Snow o={sn} n={300} size={[50, 20, 50]} r={0.05} /></Canvas3>; };

// ---------- 2D: vignette, like/subscribe, fades ----------
const LikeSub: React.FC = () => { const { s, f, fps } = useSec(); if (s < 156.5) return null; const p1 = spring({ frame: f - Math.round(156.8 * fps), fps, config: { damping: 12, stiffness: 200 } }); const p2 = spring({ frame: f - Math.round(157.4 * fps), fps, config: { damping: 12, stiffness: 200 } });
  const on1 = s > 157.3, on2 = s > 157.9;
  return <div style={{ position: "absolute", right: 110, top: 380, display: "flex", flexDirection: "column", gap: 30, alignItems: "flex-end", fontFamily: UI }}>
    <div style={{ transform: `scale(${p1})`, background: on1 ? "#3d7bf5" : "#fff", color: on1 ? "#fff" : "#111", fontWeight: 900, fontSize: 56, borderRadius: 60, padding: "12px 44px", boxShadow: "0 10px 0 #111" }}>👍 LIKE</div>
    <div style={{ transform: `scale(${p2})`, background: on2 ? "#7a7f8c" : "#e0312b", color: "#fff", fontWeight: 900, fontSize: 56, borderRadius: 18, padding: "12px 44px", boxShadow: "0 10px 0 #111" }}>{on2 ? "SUBSCRIBED ✓" : "SUBSCRIBE"}</div></div>; };
const Fade: React.FC = () => { const { s } = useSec(); const o = interpolate(s, [0, 0.8], [1, 0], clamp) + interpolate(s, [DURATION_REAL - 1.0, DURATION_REAL], [0, 1], clamp); return o > 0 ? <AbsoluteFill style={{ background: "#000", opacity: o }} /> : null; };
const Vignette: React.FC = () => <AbsoluteFill style={{ pointerEvents: "none", background: "radial-gradient(ellipse 80% 75% at 50% 50%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.28) 100%)" }} />;
const Shot: React.FC<{ a: number; b: number; children: React.ReactNode }> = ({ a, b, children }) => { const { s } = useSec(); return s >= a && s < b ? <AbsoluteFill>{children}</AbsoluteFill> : null; };

export const HouseBuildReal: React.FC = () => <AbsoluteFill style={{ background: "#000" }}><FontGate>
  <Shot a={0} b={6.87}><ShotLot /></Shot>
  <Shot a={6.87} b={12.0}><ShotStudio /></Shot>
  <Shot a={12.0} b={15.84}><ShotWinter /></Shot>
  <Shot a={15.84} b={21.0}><ShotDig /></Shot>
  <Shot a={21.0} b={61.0}><ShotSection /></Shot>
  <Shot a={61.0} b={94.2}><ShotFraming /></Shot>
  <Shot a={94.2} b={138.3}><ShotLab /></Shot>
  <Shot a={138.3} b={144.0}><ShotFinish cut={false} /></Shot>
  <Shot a={144.0} b={148.5}><ShotFinish cut /></Shot>
  <Shot a={148.5} b={DURATION_REAL}><ShotLab /></Shot>
  <Vignette /><LikeSub /><Fade />
  <Audio src={staticFile("house-build/mix-real.wav")} />
</FontGate></AbsoluteFill>;
