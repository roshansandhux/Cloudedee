// "How Houses Are Built in Canada" – 3D educational explainer (Finn Sticks), ~2:41. Narrator only; the viewer is the owner of the lot.
// Two 3D sets: SITE (the lot, from bare land to finished winter home, with a ground cross-section) and LAB (a close-up wall section).
import React from "react";
import * as THREE from "three";
import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, Audio, interpolate, spring, staticFile, useVideoConfig } from "remotion";
import { clamp, useSec } from "../../styles/stickstory/core";
import { Sh, UI } from "../paycheck-48h/kit";
import { Ball, Box, CamKey, CamRig, Char, Cyl, FontGate, Lights, P0, PKey, pose, ramp, TexPlane, V3, walk, cl, lerp, roundRect } from "../coffee/three";
import { Captions } from "../finnkit/kit";
import { Beam, Crane, CutCtx, Excavator, Mixer, Neighbour, Pine, Birch, Pipe, PipePath, project, SB, Snow, gable } from "./kit3d";
import { LINES, WORDS } from "./data";

export const DURATION = 161;
const ck = (t: number, p: V3, l: V3, fov = 38): CamKey => ({ t, p, l, fov });
const r = ramp;
const mix = (a: string, b: string, u: number) => "#" + new THREE.Color(a).lerp(new THREE.Color(b), cl(u)).getHexString();

// ---------------- house dimensions ----------------
export const HX = 5, HZ = 4;              // half footprint (10 x 8 m)
const FTG = -2.7, SLAB = -2.4;     // footing bottom, basement floor
const SILL = 0.4, DECK = 0.65, WH = 2.7, TOP = DECK + WH; // floor deck top, wall height, wall top
const RISE = 2.4, OV = 0.45;       // roof rise, eave overhang
const PX = 6.2, PZ = 5.2;          // excavation half size
const GRASS = "#6fa24a", TOPSOIL = "#5b3b25", SUBSOIL = "#9a6b45", CONC = "#b9bcc1", LUMBER = "#e2bf86", OSB = "#d2a868";

/** layered soil column (grass / topsoil / subsoil) */
const Soil: React.FC<{ x: [number, number]; z: [number, number]; top: number; bot?: number; snow?: number }> = ({ x, z, top, bot = -4.5, snow = 0 }) => <>
  {top > -0.08 && <SB x={x} y={[-0.08, top]} z={z} c={mix(GRASS, "#eef3f6", snow)} rough={1} />}
  {top > -0.4 && <SB x={x} y={[Math.max(-0.4, bot), Math.min(top, -0.08)]} z={z} c={TOPSOIL} rough={1} />}
  <SB x={x} y={[bot, Math.min(top, -0.4)]} z={z} c={SUBSOIL} rough={1} /></>;

/** one framed wall in local coords: x 0..len along the wall, y up, +z = outside. layers fade in by stage */
type WallSt = { studs: number; sheath: number; wrap: number; siding: number; xray: number; openings?: { x: number; w: number; y0: number; y1: number; door?: boolean }[]; win: number; lit?: number; sideC: string };
const WallFrame: React.FC<{ len: number; st: WallSt }> = ({ len, st }) => {
  const xs: number[] = []; for (let x = 0; x < len - 0.05; x += 0.406) xs.push(x); xs.push(len - 0.02);
  const n = Math.ceil(xs.length * st.studs);
  const cladO = 1 - st.xray * 0.85; const cladC = st.siding > 0 ? mix("#f4f6f8", st.sideC, st.siding) : st.wrap > 0 ? mix(OSB, "#f4f6f8", st.wrap) : OSB;
  return <group>
    {xs.slice(0, n).map((x, i) => <Box key={i} s={[0.04, WH - 0.08, 0.14]} p={[x + 0.02, WH / 2, 0]} c={LUMBER} rough={0.8} />)}
    {st.studs > 0 && <><Box s={[len * Math.min(1, st.studs * 1.2), 0.04, 0.14]} p={[len * Math.min(1, st.studs * 1.2) / 2, 0.02, 0]} c={LUMBER} /><Box s={[len * st.studs, 0.08, 0.14]} p={[len * st.studs / 2, WH - 0.04, 0]} c={LUMBER} /></>}
    {st.sheath > 0 && <Box s={[len * st.sheath, WH, 0.03]} p={[len * st.sheath / 2, WH / 2, 0.085]} c={cladC} rough={0.9} o={cladO < 1 ? cladO : undefined} />}
    {st.win > 0 && (st.openings ?? []).map((o, i) => <group key={i} position={[o.x, (o.y0 + o.y1) / 2, 0.11]} scale={st.win}>
      <Box s={[o.w + 0.14, o.y1 - o.y0 + 0.14, 0.06]} c="#f4f4f2" rough={0.5} o={cladO < 1 ? cladO : undefined} />
      <Box s={[o.w, o.y1 - o.y0, 0.07]} c={o.door ? "#8a3b2e" : "#9cc7e6"} rough={o.door ? 0.6 : 0.1} e={!o.door && st.lit ? "#ffb85a" : undefined} ei={(st.lit ?? 0) * 1.3} o={cladO < 1 ? Math.max(cladO, 0.2) : undefined} />
      {o.door && <Ball rad={0.04} p={[o.w * 0.35, -0.05, 0.05]} c="#e3b23c" metal={0.6} />}</group>)}
  </group>;
};
const Truss: React.FC<{ span: number }> = ({ span }) => { const h = span / 2;
  const pts = { a: [0, 0, -h] as V3, b: [0, 0, h] as V3, c: [0, RISE, 0] as V3, d: [0, 0, -h / 3] as V3, e: [0, 0, h / 3] as V3, f: [0, RISE / 2, -h / 2] as V3, g: [0, RISE / 2, h / 2] as V3 };
  return <group>{[[pts.a, pts.b], [pts.a, pts.c], [pts.b, pts.c], [pts.d, pts.f], [pts.d, pts.c], [pts.e, pts.c], [pts.e, pts.g]].map(([a, b], i) => <Beam key={i} a={a} b={b} w={0.045} d={0.12} c={LUMBER} />)}</group>; };

// ---------------- SITE timeline ----------------
export const useSite = (s: number) => {
  const late = s > 138;
  return {
    ghost: Math.min(r(s, 5.3, 0.6), 1 - r(s, 8.6, 0.6)),
    piles: [r(s, 8.3, 0.5), r(s, 9.0, 0.5), r(s, 9.8, 0.5)],
    winterFlurry: Math.min(r(s, 12.0, 0.4), 1 - r(s, 14.2, 0.8)),
    dig: late ? 2.7 : 1.45 * r(s, 17.6, 11) + 1.25 * r(s, 34.3, 3.6),
    cut: (s > 21.0 && s < 61.0) || (s > 144.0 && s < 148.6),
    frost: s > 140 ? r(s, 144.6, 0.8) : Math.min(r(s, 23.0, 1.4), 1 - r(s, 33.6, 0.8)),
    heave: Math.min(r(s, 25.2, 0.9), 1 - r(s, 27.6, 1.2)), crack: s > 26.5 && s < 29.0,
    forms: s > 40.6 && s < 47.9 ? r(s, 40.7, 0.6) : 0,
    footing: late ? 1 : r(s, 43.0, 1.0), fwall: late ? 1 : r(s, 44.6, 2.4), pour: s > 42.6 && s < 47.6,
    tile: late ? 1 : r(s, 52.3, 1.2), water: s > 56.0 && s < 61.0,
    backfill: late ? 1 : r(s, 61.0, 2.6),
    joists: late ? 1 : r(s, 66.0, 1.4), deck: late ? 1 : r(s, 66.9, 0.8),
    walls: [0, 1, 2, 3].map((i) => late ? 1 : r(s, 68.9 + i * 0.55, 1.1)), wallsOn: s > 67.5,
    studs: late ? 1 : r(s, 67.4, 1.2),
    truss: (i: number) => late ? 1 : r(s, 77.0 + i * 0.27, 0.45), crane: s > 76.5 && s < 86.4,
    roofSheath: late ? 1 : r(s, 81.7, 1.2), sheath: late ? 1 : r(s, 81.8, 1.6), wrap: late ? 1 : r(s, 83.8, 1.0),
    shingles: late ? 1 : r(s, 86.5, 1.0), win: late ? 1 : r(s, 87.0, 0.5),
    xray: s > 138 ? (s > 144.0 ? 0.75 * r(s, 144.0, 0.6) : 0) : r(s, 92.4, 0.8),
    siding: s > 138 ? r(s, 138.4, 1.0) : 0,
    snow: s > 139 ? r(s, 139.6, 2.0) : 0, dusk: s > 139 ? r(s, 139.4, 2.5) : 0, jacket: s > 145.6 ? r(s, 145.8, 0.6) : 0,
  };
};
type Site = ReturnType<typeof useSite>;

const Foundation: React.FC<{ st: Site }> = ({ st }) => { const { s } = useSec();
  const runs: { x: [number, number]; z: [number, number] }[] = [ // wall line rectangles (outer face on the perimeter)
    { x: [-HX, HX], z: [HZ - 0.25, HZ] }, { x: [-HX, HX], z: [-HZ, -HZ + 0.25] }, { x: [HX - 0.25, HX], z: [-HZ, HZ] }, { x: [-HX, -HX + 0.25], z: [-HZ, HZ] }];
  const fRuns = runs.map((q) => ({ x: [q.x[0] - (q.x[1] - q.x[0] < 1 ? 0.18 : 0.2), q.x[1] + (q.x[1] - q.x[0] < 1 ? 0.18 : 0.2)] as [number, number], z: [q.z[0] - (q.z[1] - q.z[0] < 1 ? 0.18 : 0.2), q.z[1] + (q.z[1] - q.z[0] < 1 ? 0.18 : 0.2)] as [number, number] }));
  const wTop = SLAB + (SILL - SLAB) * st.fwall;
  return <group>
    {st.footing > 0 && fRuns.map((q, i) => <SB key={i} x={q.x} z={q.z} y={[FTG, FTG + 0.3 * st.footing]} c={CONC} />)}
    {st.fwall > 0 && runs.map((q, i) => <SB key={i} x={q.x} z={q.z} y={[SLAB, wTop]} c={CONC} rough={0.9} />)}
    {st.backfill > 0.3 && <SB x={[-HX + 0.25, HX - 0.25]} z={[-HZ + 0.25, HZ - 0.25]} y={[SLAB, SLAB + 0.1]} c="#a9adb3" />}
    {st.forms > 0 && runs.map((q, i) => { const along = q.x[1] - q.x[0] > 1; const o = 0.06;
      return <group key={i}>{along ? <><SB x={q.x} z={[q.z[0] - o - 0.02, q.z[0] - 0.02]} y={[SLAB, SLAB + (SILL - SLAB + 0.1) * st.forms]} c="#a8743f" /><SB x={q.x} z={[q.z[1] + 0.02, q.z[1] + o + 0.02]} y={[SLAB, SLAB + (SILL - SLAB + 0.1) * st.forms]} c="#a8743f" /></>
        : <><SB x={[q.x[0] - o - 0.02, q.x[0] - 0.02]} z={q.z} y={[SLAB, SLAB + (SILL - SLAB + 0.1) * st.forms]} c="#a8743f" /><SB x={[q.x[1] + 0.02, q.x[1] + o + 0.02]} z={q.z} y={[SLAB, SLAB + (SILL - SLAB + 0.1) * st.forms]} c="#a8743f" /></>}</group>; })}
    {/* weeping tile in a clear-stone bed, just outside the footing */}
    {st.tile > 0 && <><Gravel /><TileRun st={st} /></>}
    {st.water && <WaterDrops s={s} />}
  </group>;
};
const Gravel: React.FC = () => <>{[[[HX + 0.2, PX], [-PZ, PZ]], [[-PX, -HX - 0.2], [-PZ, PZ]], [[-HX - 0.2, HX + 0.2], [HZ + 0.2, PZ]], [[-HX - 0.2, HX + 0.2], [-PZ, -HZ - 0.2]]].map(([x, z], i) =>
  <SB key={i} x={x as [number, number]} z={z as [number, number]} y={[FTG, -2.25]} c="#8f9399" rough={1} />)}</>;
const TileRun: React.FC<{ st: Site }> = ({ st }) => { const { s } = useSec(); const y = -2.56, o = HX + 0.55, oz = HZ + 0.55; const cutZ = React.useContext(CutCtx); const zEnd = cutZ === null ? oz : Math.min(oz, cutZ + 0.03);
  const L = st.tile; const glow = st.water ? 0.4 + 0.3 * Math.sin(s * 6) : 0;
  return <group>{[-1, 1].map((d) => <Pipe key={d} a={[d * o, y, -oz]} b={[d * o, y, -oz + (zEnd + oz) * L]} r={0.11} c="#2b2b30" e={glow ? "#3d8bff" : undefined} ei={glow} />)}
    <Pipe a={[-o, y, -oz]} b={[-o + 2 * o * L, y, -oz]} r={0.11} c="#2b2b30" e={glow ? "#3d8bff" : undefined} ei={glow} />
    {cutZ === null && <Pipe a={[-o, y, oz]} b={[-o + 2 * o * L, y, oz]} r={0.11} c="#2b2b30" />}</group>; };
const WaterDrops: React.FC<{ s: number }> = ({ s }) => <>{Array.from({ length: 18 }, (_, i) => { const side = i % 2 ? 1 : -1; const u = ((s - 56 + i * 0.37) % 2.2) / 2.2; if (s - 56 + i * 0.37 < 0) return null;
  const x0 = side * (HX + 1.6 + (i % 5) * 0.9); const y0 = -0.5 - (i % 3) * 0.4; const x1 = side * (HX + 0.55), y1 = -2.56;
  return <Ball key={i} rad={0.07} p={[lerp(x0, x1, u), lerp(y0, y1, u * u), 0.06]} c="#4aa3ff" e="#2b7bff" ei={0.6} o={1 - Math.max(0, u - 0.85) * 6} />; })}</>;

const Framing: React.FC<{ st: Site; sideC: string }> = ({ st, sideC }) => {
  const front = [{ x: 2.2, w: 1.4, y0: 1.0, y1: 2.3 }, { x: 5.0, w: 1.0, y0: 0.02, y1: 2.15, door: true }, { x: 7.8, w: 1.4, y0: 1.0, y1: 2.3 }];
  const side = [{ x: 4.0, w: 1.2, y0: 1.0, y1: 2.2 }]; const back = [{ x: 3.0, w: 1.2, y0: 1.0, y1: 2.2 }, { x: 7.0, w: 1.2, y0: 1.0, y1: 2.2 }];
  const base: WallSt = { studs: st.studs, sheath: st.sheath, wrap: st.wrap, siding: st.siding, xray: st.xray, win: st.win, lit: st.dusk, sideC };
  const W: [V3, number, number, typeof front][] = [[[-HX, DECK, HZ], 0, 10, front], [[HX, DECK, -HZ], Math.PI, 10, back], [[HX, DECK, HZ], Math.PI / 2, 8, side], [[-HX, DECK, -HZ], -Math.PI / 2, 8, side]];
  const nT = 17; const roofC = mix("#3a3d44", "#eef3f6", st.snow * 0.9); const halfL = Math.hypot(HZ + OV, RISE * (HZ + OV) / HZ); const ang = Math.atan2(RISE, HZ);
  return <group>
    {st.joists > 0 && Array.from({ length: Math.ceil(26 * st.joists) }, (_, i) => <Box key={i} s={[0.045, 0.24, 2 * HZ - 0.1]} p={[-HX + 0.2 + i * 0.385, SILL + 0.12, 0]} c={LUMBER} />)}
    {st.deck > 0 && <Box s={[2 * HX * st.deck, 0.03, 2 * HZ]} p={[-HX + HX * st.deck, DECK - 0.015, 0]} c={OSB} rough={0.9} />}
    {st.wallsOn && W.map(([p, ry, len, op], i) => <group key={i} position={p} rotation={[0, ry, 0]}><group rotation={[-Math.PI / 2 * (1 - st.walls[i]), 0, 0]}><WallFrame len={len} st={{ ...base, openings: op }} /></group></group>)}
    {Array.from({ length: nT }, (_, i) => { const u = st.truss(i); if (u <= 0) return null; return <group key={i} position={[-HX + 0.1 + i * (2 * HX - 0.2) / (nT - 1), TOP + (1 - u) * 4, 0]}><Truss span={2 * HZ + 2 * OV * 0.6} /></group>; })}
    {st.roofSheath > 0 && [-1, 1].map((d) => <group key={d} position={[0, TOP + RISE / 2 + 0.06 + (st.siding > 0 ? 0.1 : 0), d * HZ / 2]} rotation={[d * ang, 0, 0]}>
      <Box s={[2 * HX + 0.6, 0.04, halfL * st.roofSheath]} p={[0, 0, d * halfL * (1 - st.roofSheath) / 2]} c={OSB} o={st.xray > 0.05 ? 1 - st.xray * 0.8 : undefined} />
      {st.shingles > 0 && <Box s={[2 * HX + 0.7, 0.06, halfL * st.shingles]} p={[0, 0.05, d * halfL * (1 - st.shingles) / 2]} c={roofC} rough={0.95} o={st.xray > 0.05 ? 1 - st.xray * 0.8 : undefined} />}</group>)}
    {st.sheath > 0.6 && [-1, 1].map((d) => <mesh key={d} position={[d * (HX + 0.09), TOP, 0]} rotation={[0, Math.PI / 2, 0]}><shapeGeometry args={[gable(2 * HZ + 0.2, RISE)]} />
      <meshStandardMaterial color={st.siding > 0 ? mix("#f4f6f8", sideC, st.siding) : st.wrap > 0 ? mix(OSB, "#f4f6f8", st.wrap) : OSB} side={THREE.DoubleSide} transparent={st.xray > 0.05} opacity={1 - st.xray * 0.85} /></mesh>)}
    {st.jacket > 0 && <Box s={[2 * HX + 0.5, WH + 0.2, 2 * HZ + 0.5]} p={[0, DECK + WH / 2, 0]} c="#ff9db8" e="#ff7aa0" ei={0.6} o={0.28 * st.jacket} cast={false} />}
  </group>;
};
export const SiteWorld: React.FC<{ st: Site }> = ({ st }) => { const { s } = useSec(); const sn = st.snow;
  const top = -st.dig; const bf = SLAB + 0.15 + (0 - SLAB - 0.15) * st.backfill;
  const dPhase = (s * 0.45) % 1; const digging = s > 16.6 && s < 39.5; const exX = 9.0 - 1.4 * r(s, 16.4, 1.4);
  return <group>
    {/* ground: outside the pit, under it, and the remaining pit fill */}
    <Soil x={[-40, -PX]} z={[-40, 40]} top={0} snow={sn} /><Soil x={[PX, 40]} z={[-40, 40]} top={0} snow={sn} />
    <Soil x={[-PX, PX]} z={[-40, -PZ]} top={0} snow={sn} /><Soil x={[-PX, PX]} z={[PZ, 40]} top={0} snow={sn} />
    <Soil x={[-PX, PX]} z={[-PZ, PZ]} top={FTG} bot={-4.5} />
    {top > FTG + 0.01 && <Soil x={[-PX, PX]} z={[-PZ, PZ]} top={top} bot={FTG} snow={sn} />}
    {st.backfill > 0 && [[[HX + 0.01, PX], [-PZ, PZ]], [[-PX, -HX - 0.01], [-PZ, PZ]], [[-HX, HX], [HZ + 0.01, PZ]], [[-HX, HX], [-PZ, -HZ - 0.01]]].map(([x, z], i) =>
      <Soil key={i} x={x as [number, number]} z={z as [number, number]} top={bf} bot={-2.25} snow={sn * st.backfill} />)}
    <Foundation st={st} />
    <Framing st={st} sideC="#5d7f95" />
    {/* frost layer on the cut face */}
    {st.cut && st.frost > 0 && <group>{[[-40, -PX], [PX, 40], ...(st.dig < 1.3 ? [[-PX, PX]] : [])].map(([a, b], i) => <group key={i}>
      <SB x={[a, b]} y={[-1.3, -0.02]} z={[-0.1, 0.02]} c="#7fc8ff" o={0.75 * st.frost} e="#5ab4ff" ei={0.5 * st.frost} cast={false} noCut />
      <SB x={[a, b]} y={[-1.33, -1.27]} z={[0.0, 0.04]} c="#ffffff" e="#ffffff" ei={0.8} o={st.frost} cast={false} noCut /></group>)}</group>}
    {s > 28.4 && s < 33.8 && [-1, 1].map((d) => <SB key={d} x={d > 0 ? [HX - 0.45, HX + 0.45] : [-HX - 0.45, -HX + 0.45]} y={[FTG, FTG + 0.3]} z={[-0.6, 0.03]} c="#ffffff" e="#ffffff" ei={0.6} o={0.6 * r(s, 28.4, 0.5)} cast={false} noCut />)}
    {/* heave demo: garden shed on a shallow pad (left) */}
    <group position={[-11.5, st.heave * 0.42, 0]} rotation={[0, 0, st.heave * 0.07]}>
      <SB x={[-1.3, 1.3]} y={[-0.35, 0]} z={[-1.2, 1.2]} c={CONC} />
      <SB x={[-1.1, 1.1]} y={[0, 1.8]} z={[-1, 1]} c="#c2694a" />
      <SB x={[-1.25, 1.25]} y={[1.8, 1.95]} z={[-1.15, 1.15]} c="#4a3a34" />
      {st.crack && <Beam a={[-0.3, 1.6, 0.03]} b={[0.25, 0.4, 0.03]} w={0.05} d={0.02} c="#1a1a1a" />}
    </group>
    {st.heave > 0.05 && st.cut && <SB x={[-12.6, -10.4]} y={[-0.75, -0.35 + st.heave * 0.42]} z={[-1.2, 0.03]} c="#e8f6ff" e="#cfeeff" ei={0.4} noCut />}
    {/* surroundings */}
    <Neighbour p={[-18, 0, -2]} rotY={Math.PI / 2} c="#d7c3a1" roof="#5a4a44" snow={sn} lit={st.dusk} /><Neighbour p={[18, 0, -3]} rotY={-Math.PI / 2} c="#b9c9d6" roof="#40444e" snow={sn} lit={st.dusk} />
    <Neighbour p={[-6, 0, -20]} c="#e2d6c3" roof="#6a3f35" snow={sn} lit={st.dusk} /><Neighbour p={[10, 0, -21]} c="#c9b18f" roof="#3d4a52" snow={sn} lit={st.dusk} />
    {[[-14, -12, 1.2], [14, -13, 1.4], [-22, 10, 1.1], [23, 9, 1.3], [-3, -28, 1.5], [6, -30, 1.3], [-26, -18, 1.4], [26, -20, 1.2]].map(([x, z, k], i) => <Pine key={i} p={[x, 0, z]} s={k} snow={sn} />)}
    {sn < 0.5 && [[-13, 12], [21, 5]].map(([x, z], i) => <Birch key={i} p={[x, 0, z]} s={1.1} c={mix("#7fae4a", "#d9a441", st.dusk)} />)}
    <SB x={[-40, 40]} y={[0, 0.04]} z={[10, 16]} c={mix("#4a4d55", "#dfe6ea", sn * 0.6)} rough={0.95} />
    {/* materials on site (hook) */}
    {s < 61 && !st.cut && <group position={[-10, 0, 8]} scale={st.piles[1]}>{Array.from({ length: 12 }, (_, i) => <Box key={i} s={[4, 0.14, 0.09]} p={[0, 0.07 + Math.floor(i / 4) * 0.14, (i % 4) * 0.11 - 0.17]} c={LUMBER} />)}</group>}
    {s < 61 && !st.cut && <group position={[-7, 0, 9]} scale={st.piles[2]}>{[0, 1, 2].map((i) => <Box key={i} s={[0.6, 0.3, 0.4]} p={[i * 0.65 - 0.65, 0.15, 0]} c="#9aa0a8" />)}<Box s={[0.6, 0.3, 0.4]} p={[0, 0.45, 0]} c="#9aa0a8" /></group>}
    <mesh position={[11, 0, -9]} scale={[1, Math.max(st.piles[0], 0.01) * (1 + st.dig * 0.5), 1]} castShadow><coneGeometry args={[3, 1.6, 20]} /><meshStandardMaterial color={mix("#7a5233", "#eef3f6", sn)} roughness={1} /></mesh>
    {s < 60 && !st.cut && <group position={[8.5, 0, 8.6]}><Cyl rt={0.05} h={1.4} p={[0, 0.7, 0]} c="#6b4a33" /><TexPlane w={1.3} h={0.8} px={200} k="sold" position={[0, 1.5, 0.06]} draw={(g, W, H) => { g.fillStyle = "#e0483e"; roundRect(g, 0, 0, W, H, 18); g.fill(); g.fillStyle = "#fff"; g.font = "900 96px Montserrat"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("SOLD", W / 2, H / 2 + 6); }} /></group>}
    {st.ghost > 0 && <group><Box s={[2 * HX, WH + 0.5, 2 * HZ]} p={[0, (WH + 0.5) / 2, 0]} c="#ffffff" e="#bfe0ff" ei={0.5} o={0.3 * st.ghost} cast={false} />
      {[-1, 1].map((d) => <mesh key={d} position={[0, WH + 0.5 + RISE / 2, d * HZ / 2]} rotation={[d * Math.atan2(RISE, HZ), 0, 0]}><boxGeometry args={[2 * HX + 0.6, 0.06, Math.hypot(HZ, RISE) + 0.3]} /><meshStandardMaterial color="#fff" emissive="#bfe0ff" emissiveIntensity={0.5} transparent opacity={0.3 * st.ghost} /></mesh>)}</group>}
    {s < 18.5 && <group>{[[-PX, -PZ], [PX, -PZ], [PX, PZ], [-PX, PZ]].map(([x, z], i) => <Box key={i} s={[0.08, 0.7, 0.08]} p={[x, 0.35, z]} c="#e0483e" />)}
      {[[[-PX, -PZ], [PX, -PZ]], [[PX, -PZ], [PX, PZ]], [[PX, PZ], [-PX, PZ]], [[-PX, PZ], [-PX, -PZ]]].map(([a, b], i) => <Pipe key={i} a={[a[0], 0.55, a[1]]} b={[b[0], 0.55, b[1]]} r={0.015} c="#ff8a1f" e="#ff8a1f" ei={0.4} />)}</group>}
    {/* machines */}
    {s > 15.6 && s < 40 && <Excavator p={[exX, 0, -1.6]} rotY={Math.PI} yaw={digging ? (dPhase < 0.5 ? 0 : -1.3 * Math.sin((dPhase - 0.5) * 2 * Math.PI) ** 2) : 0} boom={digging ? 0.15 - 0.55 * Math.sin(Math.min(dPhase, 0.5) * 2 * Math.PI) : 0.6} stick={-1.3 + (digging ? 0.4 * Math.sin(dPhase * 2 * Math.PI) : 0)} bucket={-0.7} load={digging && dPhase > 0.3 && dPhase < 0.85 ? 1 : 0} />}
    {s > 39.0 && s < 48.6 && <Mixer p={[10.5, 0, -3.6]} rotY={0} spin={s * 2} chute={-0.15} />}
    {st.pour && <Pipe a={[6.9, 1.2, -3.6]} b={[HX - 0.1, -1.0, -3.2]} r={0.09} c="#9da1a8" />}
    {st.crane && <Crane p={[-13, 0, -7]} yaw={-0.35 + 0.25 * Math.sin(s * 0.9)} pitch={0.55} hookY={TOP + 2.2 + Math.max(0, Math.sin(s * 3.7)) * 1.4} />}
    <Snow o={Math.max(st.winterFlurry, st.snow)} c={[0, 0, 0]} size={[50, 20, 50]} n={st.snow > 0 ? 320 : 200} r={0.06} />
  </group>; };

// ---------------- SITE cameras ----------------
const SITE_CAM: CamKey[] = [
  ck(0, [26, 17, 30], [0, 0, 0], 34), ck(6.6, [15, 7.5, 18], [0, 0.8, 0], 36),
  ck(10.5, [-6, 8, 20], [0, 1.2, 0], 36), ck(16.2, [-16, 6, 13], [0, 0.5, 0], 38),
  ck(16.6, [13, 3.2, 12], [5, 0.3, -1], 40), ck(20.9, [9, 4.5, 15], [2, -0.4, -1], 40),
  // cross-section
  ck(21.0, [-4, 2.2, 22], [-4, -1.2, 0], 40), ck(24.8, [-9, 1.4, 14], [-9, -0.8, 0], 40), ck(27.4, [-6, 1.2, 15], [-6, -1.0, 0], 40), ck(30.4, [3, 0.9, 14], [3, -1.4, 0], 40),
  ck(33.9, [2, 1.6, 19], [0, -1.6, 0], 42), ck(39.8, [0, 2.0, 18], [0, -1.6, 0], 42),
  ck(42.4, [13, 6, 14], [1, -1.4, -0.5], 40), ck(47.8, [10, 4.5, 16], [1, -1.4, -0.5], 40),
  ck(48.2, [7.5, -1.2, 8.5], [5.4, -2.4, 0], 40), ck(54.0, [7.6, -1.6, 6.0], [5.5, -2.5, 0], 38), ck(60.8, [10, -0.5, 9], [6, -2.0, 0], 40),
  // framing
  ck(61.0, [19, 11, 17], [0, 0, 0], 36), ck(65.6, [15, 8, 15], [0, 0.6, 0], 36),
  ck(68.6, [12, 5.5, 16], [0, 1.4, 0], 38), ck(74.3, [4.5, 2.6, 8.5], [1.6, 2.0, 3.8], 32), ck(76.4, [5, 2.8, 9], [1.5, 2.0, 3.8], 32),
  ck(76.8, [-2, 9, 26], [-4, 4, 0], 40), ck(81.4, [6, 7, 22], [-1, 3.5, 0], 40), ck(81.6, [15, 5, 15], [0, 2.4, 0], 36), ck(86.3, [13, 4, 16], [0, 2.4, 0], 36),
  ck(86.5, [0, 3.0, 19], [0, 2.6, 0], 36), ck(91.4, [0, 2.6, 15], [0, 2.4, 0], 36), ck(94.2, [1, 2.4, 9.5], [0, 2.0, 0], 38),
  // finish (back from the wall lab)
  ck(138.3, [-9, 4, 14], [-1, 2, 0], 38), ck(143.8, [9, 6, 17], [0, 1.6, 0], 38),
  ck(144.0, [0, 0.4, 21], [0, -0.6, 0], 42), ck(148.5, [0, 0.8, 18], [0, -0.4, 0], 42),
];
const SiteShot: React.FC = () => { const { s } = useSec(); const st = useSite(s); const { width, height } = useVideoConfig();
  const bg = mix("#bfe0f5", "#2f3a66", st.dusk);
  return <ThreeCanvas width={width} height={height} shadows gl={{ antialias: true }} style={{ background: bg }}>
    <color attach="background" args={[bg]} /><fog attach="fog" args={[bg, 45, 95]} />
    <CamRig keys={SITE_CAM} />
    <Lights sun={[16, 24, 14]} sunI={lerp(2.4, 0.5, st.dusk)} sunC={mix("#fff1dc", "#9fb0ff", st.dusk)} amb={lerp(0.95, 0.55, st.dusk)} sky={mix("#dfe8ff", "#5a6aa8", st.dusk)} shadowBox={20} rim={mix("#ffd9a8", "#7a8ad8", st.dusk)} />
    {st.dusk > 0 && <pointLight position={[0, 2, 5.5]} intensity={8 * st.dusk} distance={14} color="#ffb85a" />}
    <CutCtx.Provider value={st.cut ? 0 : null}><SiteWorld st={st} /></CutCtx.Provider>
  </ThreeCanvas>; };

// ---------------- LAB: close-up wall section ----------------
const XS: number[] = (() => { const a: number[] = []; for (let x = -2; x < 1.7; x += 0.406) a.push(x); a.push(1.98); return a; })();
const WIRE: V3[] = [[-1.95, 2.38, 0.0], [-1.95, 0.62, 0.0], [1.82, 0.62, 0.0], [1.82, 1.12, 0.0]];
const PEX_R: V3[] = [[-0.68, 0.0, 0.0], [-0.68, 1.0, 0.0], [-0.68, 1.0, 0.16]]; const PEX_B: V3[] = [[-0.52, 0.0, 0.0], [-0.52, 0.95, 0.0], [-0.52, 0.95, 0.16]];
const INSP = { skin: "#c98d6a", top: "#ff8a1f", topD: "#d86a0a", hair: "beanie" as const, hairC: "#f2c21d", cheeks: "#e58a7a", pants: "#2f3a52" };
const LabWorld: React.FC = () => { const { s } = useSec(); const fin = s > 148;
  const wire = fin ? 1 : r(s, 97.6, 1.6), pexR = fin ? 1 : r(s, 101.0, 1.0), pexB = fin ? 1 : r(s, 101.2, 1.0), drain = fin ? 1 : r(s, 102.2, 0.8), duct = fin ? 1 : r(s, 104.3, 0.7);
  const ins = (i: number) => fin ? 1 : r(s, 113.4 + i * 0.22, 0.7);
  const vbIn = fin ? 1 : r(s, 119.8, 1.4); const noVB = s > 126.9 && s < 135.2; const vb = noVB ? 1 - r(s, 126.9, 0.5) : vbIn * (s > 135.2 ? r(s, 135.2, 0.4) : 1);
  const insO = noVB ? 0.3 : (s > 135.2 && s < 136 ? lerp(0.3, 1, r(s, 135.2, 0.6)) : 1);
  const rot = noVB || (s > 135.2 && s < 135.9) ? r(s, 131.6, 2.4) : 0;
  const dry = fin ? 1 : r(s, 135.9, 0.7); const paint = fin ? 1 : r(s, 136.5, 0.5); const floorF = fin ? 1 : r(s, 137.0, 0.5); const cab = fin ? 1 : r(s, 137.6, 0.5);
  const xray = fin ? r(s, 150.9, 0.8) : 0; const lampOn = fin && s > 149.65;
  const dryC = mix("#f2f2ef", "#e6d6bf", paint); const studC = mix(LUMBER, "#5a4a36", rot);
  const steam = s > 123.0 && s < 136.0;
  const inspX = s < 105.4 ? 3.4 : lerp(3.4, 1.0, r(s, 105.5, 1.6)); const iWalk = s > 105.5 && s < 107.1;
  const iPose = pose([{ t: 0, p: { mouth: "smile" } }, { t: 107.1, p: { nod: 12, ra: 10, rf: 70, re: 70, eyes: "squint" } as any }, { t: 108.3, p: { nod: -8, eyes: "happy", mouth: "grin", la: 40, lf: 60, le: 60 } }] as PKey[], s);
  return <group>
    {/* room */}
    <Box s={[12, 0.1, 8]} p={[0, -0.05, 2]} c={mix(OSB, "#a7743f", floorF)} rough={floorF > 0.5 ? 0.45 : 0.9} />
    {floorF > 0 && Array.from({ length: 14 }, (_, i) => <Box key={i} s={[12, 0.003, 0.01]} p={[0, 0.002, -1.6 + i * 0.5]} c="#7a5230" o={floorF} cast={false} />)}
    <Box s={[0.1, 3.2, 6]} p={[-2.25, 1.6, 2.6]} c={mix("#d8d2c6", "#e6d6bf", paint)} rough={0.95} />
    {/* exterior: sheathing, house wrap, siding + snowy outside */}
    <Box s={[4.0, 2.44, 0.012]} p={[0, 1.22, -0.078]} c={mix(OSB, "#3a3a2a", rot * 0.5)} rough={0.9} />
    <Box s={[4.0, 2.44, 0.004]} p={[0, 1.22, -0.088]} c="#f4f6f8" />
    <Box s={[4.0, 2.44, 0.02]} p={[0, 1.22, -0.1]} c="#5d7f95" />
    {Array.from({ length: 12 }, (_, i) => <Box key={i} s={[4.02, 0.01, 0.025]} p={[0, 0.2 * i + 0.1, -0.11]} c="#4b6a7e" cast={false} />)}
    <Box s={[6, 0.4, 3]} p={[0, 0.0, -1.7]} c="#eef3f6" rough={1} /><Snow c={[0, 0, -2.2]} size={[8, 4, 3]} n={70} r={0.025} />
    {/* framing */}
    {XS.map((x, i) => <Box key={i} s={[0.038, 2.36, 0.14]} p={[x + 0.019, 1.22, 0]} c={studC} />)}
    <Box s={[4.0, 0.038, 0.14]} p={[0, 0.019, 0]} c={studC} /><Box s={[4.0, 0.076, 0.14]} p={[0, 2.402, 0]} c={studC} />
    {/* services */}
    <group>{wire > 0 && <PipePath pts={WIRE} p={wire} r={0.008} c="#f2d23a" e={fin ? "#ffd84a" : undefined} ei={fin ? 1.4 * xray : 0} />}
      {wire > 0.3 && [[-1.3, 0.4], [0.5, 0.4]].map(([x, y], i) => <group key={i}><Pipe a={[x, 0.62, 0]} b={[x, y + 0.05, 0]} r={0.008} c="#f2d23a" e={fin ? "#ffd84a" : undefined} ei={fin ? 1.4 * xray : 0} /><Box s={[0.07, 0.11, 0.08]} p={[x, y, 0.035]} c="#3d7bf5" /></group>)}
      {wire > 0.9 && <Box s={[0.07, 0.11, 0.08]} p={[1.82, 1.18, 0.035]} c="#3d7bf5" />}
      {pexR > 0 && <PipePath pts={PEX_R} p={pexR} r={0.012} c="#e0483e" />}{pexB > 0 && <PipePath pts={PEX_B} p={pexB} r={0.012} c="#3d7bf5" />}
      {drain > 0 && <Cyl rt={0.045} h={2.36 * drain} p={[-0.15, 2.36 * drain / 2, 0.0]} c="#f2f2f2" rough={0.4} />}
      {duct > 0 && <Box s={[0.3, 2.36 * duct, 0.1]} p={[1.045, 2.36 * duct / 2, 0]} c="#c9ccd2" metal={0.7} rough={0.35} />}</group>
    {/* insulation batts */}
    {XS.slice(0, -1).map((x, i) => { const u = ins(i); if (u <= 0) return null; const w = XS[i + 1] - x - 0.04; return <Box key={i} s={[w, 2.34 * u, 0.13]} p={[x + 0.019 + 0.02 + w / 2, 0.04 + 2.34 * u / 2, -0.003]} c="#f4a6b8" rough={1} o={fin && xray > 0 ? 1 - 0.75 * xray : insO < 1 ? insO : undefined} cast={false} />; })}
    {/* moisture: rot spots + droplets on the cold sheathing */}
    {rot > 0 && [[-1.4, 1.5], [-0.9, 0.9], [-0.2, 1.8], [0.3, 1.1], [0.7, 1.6], [1.4, 0.8], [-1.6, 0.6]].map(([x, y], i) => <mesh key={i} position={[x, y, -0.07]} scale={[0.12 * rot, 0.1 * rot, 0.01]}><sphereGeometry args={[1, 16, 10]} /><meshStandardMaterial color="#26301f" roughness={1} /></mesh>)}
    {(noVB || (s > 135.2 && s < 135.9)) && Array.from({ length: 24 }, (_, i) => { const t0 = 127.2 + i * 0.25; if (s < t0 + 2.0) return null; const x = -1.7 + ((i * 0.37) % 3.4), y = 0.5 + ((i * 0.53) % 1.6);
      return <Ball key={i} rad={0.022} p={[x, y - Math.min(0.2, (s - t0 - 2) * 0.05), -0.055]} c="#7cc4ff" e="#3d9bff" ei={0.4} />; })}
    {/* steam particles from the pot */}
    {steam && Array.from({ length: 34 }, (_, i) => { const t0 = 123.2 + i * 0.36; const u = (s - t0) / 2.4; if (u < 0 || u > 1.25) return null;
      const tx = -1.6 + ((i * 0.61) % 3.0), ty = 0.6 + ((i * 0.41) % 1.6); const through = t0 > 126.4 && t0 < 133.4; const tz = through ? -0.05 : 0.11;
      const uu = Math.min(u, 1); const p: V3 = [lerp(1.35, tx, uu), lerp(0.95, ty, uu) + Math.sin(uu * 3.1) * 0.5, lerp(1.25, tz, uu)];
      return <Ball key={i} rad={0.035} p={p} c="#dff2ff" e="#bfe6ff" ei={0.5} o={u > 1 ? Math.max(0, 1 - (u - 1) * 4) * 0.8 : 0.8} cast={false} />; })}
    {steam && s < 137.4 && <group position={[1.35, 0, 1.25]}><Box s={[0.5, 0.78, 0.4]} p={[0, 0.39, 0]} c="#3a3d44" /><Cyl rt={0.16} rb={0.14} h={0.2} p={[0, 0.88, 0]} c="#c9ccd2" metal={0.6} rough={0.3} /></group>}
    {/* vapour barrier */}
    {vb > 0 && <mesh position={[-2 + 2 * vbIn, 1.22, 0.082]}><planeGeometry args={[4 * vbIn, 2.44]} /><meshStandardMaterial color="#e6f2ff" roughness={0.15} metalness={0.1} transparent opacity={0.55 * vb} side={THREE.DoubleSide} /></mesh>}
    {/* drywall, paint, cabinets, switch */}
    {dry > 0 && [-1.4, 0, 1.4].map((x, i) => { const u = cl(dry * 3 - i); if (u <= 0) return null; return <Box key={i} s={[1.38, 2.44, 0.013]} p={[x, 1.22, 0.092 + (1 - u) * 0.8]} c={dryC} rough={0.95} o={xray > 0 ? 1 - xray * 0.85 : undefined} />; })}
    {dry > 0.95 && <Box s={[0.08, 0.12, 0.01]} p={[1.82, 1.18, 0.1]} c="#f8f8f6" rough={0.4} />}
    {dry > 0.95 && <Box s={[0.025, 0.045, 0.02]} p={[1.82, 1.18 + (lampOn ? -0.012 : 0.012), 0.11]} c="#f0efe8" />}
    {cab > 0 && <group position={[0.85, 0, 0.42]} scale={[1, cab, 1]}><Box s={[2.1, 0.86, 0.6]} p={[0, 0.43, 0]} c="#3f5b4f" rough={0.6} /><Box s={[2.16, 0.04, 0.64]} p={[0, 0.88, 0.01]} c="#e8e4dc" rough={0.3} />
      {[-0.7, 0, 0.7].map((x) => <Box key={x} s={[0.2, 0.02, 0.02]} p={[x, 0.72, 0.31]} c="#c9a24a" metal={0.6} />)}</group>}
    {fin && <group position={[0.2, 2.9, 1.3]}><Pipe a={[0, 0.4, 0]} b={[0, 0, 0]} r={0.008} c="#222" /><Ball rad={0.14} c={lampOn ? "#fff2c4" : "#d8d4c8"} e={lampOn ? "#ffd27a" : undefined} ei={lampOn ? 2 : 0} />
      {lampOn && <pointLight intensity={5} distance={8} color="#ffd9a0" />}</group>}
    {fin && s > 148.8 && s < 151 && <group position={[2.05 - 0.18 * r(s, 149.3, 0.3) + 0.12 * r(s, 150.0, 0.4), 1.15, 0.3]} rotation={[0, 0, Math.PI / 2 + 0.1]}><Cyl rt={0.014} rb={0.022} h={0.4} p={[0, -0.25, 0]} c="#f2c7a2" /></group>}
    {/* inspector */}
    {s > 105.2 && s < 110.0 && <Char id="insp" L={INSP} p={iWalk ? walk(iPose, s * 9) : iPose} pos={[inspX, 0, 1.3]} rotY={iWalk ? -Math.PI / 2 : Math.PI + 0.35} sc={0.92}
      rHand={<Box s={[0.22, 0.3, 0.02]} p={[0, -0.05, 0.08]} c="#c9a46a" />} />}
  </group>; };
const LAB_CAM: CamKey[] = [
  ck(94.2, [0.2, 1.6, 5.0], [0, 1.25, 0], 40), ck(96.6, [-0.3, 1.5, 3.2], [-0.2, 1.1, 0], 40),
  ck(97.4, [-0.9, 1.05, 2.2], [-0.7, 0.75, 0], 40), ck(100.2, [-0.2, 1.2, 2.3], [0.0, 0.85, 0], 40),
  ck(100.5, [-0.4, 1.0, 1.7], [-0.5, 0.75, 0], 40), ck(102.8, [0.2, 1.2, 1.9], [-0.2, 0.9, 0], 40),
  ck(103.2, [1.4, 1.3, 1.8], [1.0, 1.1, 0], 42), ck(105.0, [1.2, 1.5, 2.6], [0.9, 1.2, 0], 42),
  ck(105.4, [0.6, 1.7, 5.4], [0.8, 1.1, 0], 40), ck(109.7, [0.2, 1.6, 4.8], [0.6, 1.1, 0], 40),
  ck(110.0, [-2.2, 1.7, 3.8], [0, 1.2, 0], 40), ck(115.0, [-0.6, 1.6, 3.6], [0, 1.2, 0], 40),
  ck(115.3, [3.6, 1.6, 2.2], [1.6, 1.2, -0.3], 38), ck(117.9, [3.3, 1.5, 1.4], [1.9, 1.2, -0.2], 34),
  ck(118.1, [0.5, 1.6, 3.8], [0.0, 1.25, 0], 40), ck(122.4, [0.2, 1.5, 3.2], [0.0, 1.25, 0], 40),
  ck(122.6, [2.8, 1.6, 3.6], [0.4, 1.2, 0.4], 42), ck(126.8, [2.5, 1.6, 3.2], [0.3, 1.2, 0.2], 42),
  ck(127.0, [0.9, 1.35, 1.6], [0.2, 1.15, -0.05], 40), ck(134.8, [0.5, 1.3, 1.3], [0.0, 1.15, -0.05], 40),
  ck(135.9, [0.4, 1.6, 4.8], [0.3, 1.2, 0], 40), ck(138.3, [1.0, 1.5, 4.3], [0.4, 1.0, 0], 40),
  ck(148.5, [1.45, 1.26, 0.95], [1.82, 1.18, 0.1], 36), ck(150.6, [1.3, 1.3, 1.3], [1.6, 1.18, 0.1], 38), ck(152.6, [0.2, 1.6, 4.6], [0.1, 1.3, 0], 40), ck(161, [0.0, 1.7, 5.6], [0.1, 1.3, 0], 40),
];
const LabShot: React.FC = () => { const { s } = useSec(); const { width, height } = useVideoConfig(); const night = s > 148 ? 1 : 0; const bg = night ? "#141a26" : "#2a2f3a";
  return <ThreeCanvas width={width} height={height} shadows gl={{ antialias: true }} style={{ background: bg }}>
    <color attach="background" args={[bg]} /><CamRig keys={LAB_CAM} />
    <Lights sun={[3, 6, 5]} sunI={night ? (s > 149.65 ? 0.9 : 0.4) : 1.9} amb={night ? (s > 149.65 ? 0.8 : 0.4) : 0.95} shadowBox={5} rim="#9fc6ff" rimI={1.2} />
    <directionalLight position={[0, 3, -5]} color="#9fc6ff" intensity={1.2} />
    <LabWorld />
  </ThreeCanvas>; };

// ---------------- 2D overlays ----------------
const Callout: React.FC<{ keys: CamKey[]; P: V3; t: number; t2: number; text: string; sub?: string; dx?: number; dy?: number; c?: string }> = ({ keys, P, t, t2, text, sub, dx = 120, dy = -90, c = "#ffcf5a" }) => {
  const { s, f, fps } = useSec(); if (s < t || s >= t2) return null; const [x, y, ok] = project(keys, s, P); if (!ok) return null;
  const p = spring({ frame: f - Math.round(t * fps), fps, config: { damping: 14, stiffness: 180, mass: 0.6 } }); const o = interpolate(s, [t2 - 0.3, t2], [1, 0], clamp);
  const lx = x + dx * p, ly = y + dy * p;
  return <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, opacity: o, pointerEvents: "none" }}>
    <svg width={1920} height={1080} style={{ position: "absolute" }}><line x1={x} y1={y} x2={lx} y2={ly} stroke="#fff" strokeWidth={3} /><circle cx={x} cy={y} r={9} fill={c} stroke="#111" strokeWidth={3} /></svg>
    <div style={{ position: "absolute", left: lx, top: ly, transform: `translate(${dx >= 0 ? "0" : "-100%"},-50%) scale(${0.6 + 0.4 * p})`, transformOrigin: dx >= 0 ? "0 50%" : "100% 50%", background: "rgba(16,18,24,0.82)", borderLeft: `6px solid ${c}`, borderRadius: 10, padding: "10px 20px", whiteSpace: "nowrap", fontFamily: UI }}>
      <div style={{ color: "#fff", fontWeight: 900, fontSize: 36 }}>{text}</div>{sub && <div style={{ color: "#c9ccd6", fontWeight: 700, fontSize: 24 }}>{sub}</div>}</div></div>;
};
const Badge: React.FC<{ t: number; t2: number; text: string; sub?: string; x?: number; y?: number; c?: string }> = ({ t, t2, text, sub, x = 960, y = 150, c = "#ffcf5a" }) => { const { s, f, fps } = useSec(); if (s < t || s >= t2) return null;
  const p = spring({ frame: f - Math.round(t * fps), fps, config: { damping: 12, stiffness: 200, mass: 0.6 } }); const o = interpolate(s, [t2 - 0.3, t2], [1, 0], clamp);
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${0.6 + 0.4 * p})`, opacity: o, textAlign: "center", fontFamily: UI, background: "rgba(16,18,24,0.8)", borderRadius: 16, padding: "14px 34px", borderBottom: `6px solid ${c}` }}>
    <div style={{ color: c, fontWeight: 900, fontSize: 58, whiteSpace: "nowrap" }}>{text}</div>{sub && <div style={{ color: "#fff", fontWeight: 700, fontSize: 28, whiteSpace: "nowrap" }}>{sub}</div>}</div>; };
const Stamp: React.FC<{ t: number; t2: number }> = ({ t, t2 }) => { const { s, f, fps } = useSec(); if (s < t || s >= t2) return null; const p = spring({ frame: f - Math.round(t * fps), fps, config: { damping: 9, stiffness: 240, mass: 0.7 } });
  return <div style={{ position: "absolute", right: 220, top: 200, transform: `rotate(-10deg) scale(${2 - p})`, opacity: Math.min(1, p * 1.5) * interpolate(s, [t2 - 0.3, t2], [1, 0], clamp), border: "10px solid #2fbf6a", borderRadius: 18, padding: "8px 30px", color: "#2fbf6a", fontFamily: UI, fontWeight: 900, fontSize: 86, background: "rgba(255,255,255,0.88)" }}>PASSED ✓</div>; };
const Strength: React.FC = () => { const { s } = useSec(); if (s < 45.8 || s > 48.1) return null; const u = interpolate(s, [46.0, 47.6], [0, 1], clamp); const day = Math.round(1 + u * 27);
  return <div style={{ position: "absolute", left: 90, top: 110, fontFamily: UI, background: "rgba(16,18,24,0.82)", borderRadius: 14, padding: "16px 24px", width: 420 }}>
    <div style={{ color: "#fff", fontWeight: 900, fontSize: 30 }}>CONCRETE STRENGTH</div>
    <div style={{ height: 22, background: "#3a3f4c", borderRadius: 11, marginTop: 10 }}><div style={{ height: 22, width: `${18 + 82 * Math.sqrt(u)}%`, background: "#b9bcc1", borderRadius: 11 }} /></div>
    <div style={{ color: "#ffcf5a", fontWeight: 800, fontSize: 26, marginTop: 8 }}>DAY {day}{day >= 28 ? " · design strength" : ""}</div></div>; };
const LikeSub: React.FC = () => { const { s, f, fps } = useSec(); if (s < 156.5) return null; const p1 = spring({ frame: f - Math.round(156.8 * fps), fps, config: { damping: 12, stiffness: 200 } }); const p2 = spring({ frame: f - Math.round(157.4 * fps), fps, config: { damping: 12, stiffness: 200 } });
  const on1 = s > 157.3, on2 = s > 157.9;
  return <div style={{ position: "absolute", right: 110, top: 380, display: "flex", flexDirection: "column", gap: 30, alignItems: "flex-end", fontFamily: UI }}>
    <div style={{ transform: `scale(${p1})`, background: on1 ? "#3d7bf5" : "#fff", color: on1 ? "#fff" : "#111", fontWeight: 900, fontSize: 56, borderRadius: 60, padding: "12px 44px", boxShadow: "0 10px 0 #111" }}>👍 LIKE</div>
    <div style={{ transform: `scale(${p2})`, background: on2 ? "#7a7f8c" : "#e0312b", color: "#fff", fontWeight: 900, fontSize: 56, borderRadius: 18, padding: "12px 44px", boxShadow: "0 10px 0 #111" }}>{on2 ? "SUBSCRIBED ✓" : "SUBSCRIBE"}</div></div>; };
const Fade: React.FC = () => { const { s } = useSec(); const o = interpolate(s, [0, 0.8], [1, 0], clamp) + interpolate(s, [DURATION - 1.0, DURATION], [0, 1], clamp); return o > 0 ? <AbsoluteFill style={{ background: "#000", opacity: o }} /> : null; };
const Vignette: React.FC = () => <AbsoluteFill style={{ pointerEvents: "none", background: "radial-gradient(ellipse 80% 75% at 50% 50%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.3) 100%)" }} />;

export const HouseBuild: React.FC = () => <AbsoluteFill style={{ background: "#000" }}><FontGate>
  <Sh a={0} b={94.2}><SiteShot />
    <Callout keys={SITE_CAM} P={[-8.5, -0.7, 0.05]} t={23.4} t2={33.6} text="FROST LINE" sub="ground above it freezes" dx={140} dy={-130} c="#9fd6ff" />
    <Callout keys={SITE_CAM} P={[-11.5, 1.9, 0]} t={25.4} t2={27.6} text="FROST HEAVE" sub="shallow pad gets pushed up" dx={140} dy={-60} c="#ff6a5a" />
    <Callout keys={SITE_CAM} P={[HX + 0.05, -2.55, 0]} t={28.6} t2={33.6} text="FOOTING" sub="sits below the frost" dx={160} dy={60} />
    <Badge t={31.0} t2={33.7} text="1.2 m+  (≈ 4 ft)" sub="typical depth in much of Canada" y={170} c="#9fd6ff" />
    <Callout keys={SITE_CAM} P={[0, -2.3, -2]} t={38.6} t2={39.9} text="FULL BASEMENT" dx={-120} dy={-80} />
    <Callout keys={SITE_CAM} P={[HX - 0.1, -2.55, 0]} t={43.1} t2={44.7} text="FOOTINGS" dx={140} dy={-110} />
    <Callout keys={SITE_CAM} P={[HX - 0.1, -1.0, 2]} t={45.0} t2={47.9} text="FOUNDATION WALLS" dx={150} dy={-120} />
    <Strength />
    <Callout keys={SITE_CAM} P={[HX + 0.55, -2.56, 0.05]} t={54.6} t2={60.8} text="WEEPING TILE" sub="perforated drain pipe in clear stone" dx={-140} dy={-140} c="#4aa3ff" />
    <Badge t={57.6} t2={60.8} text="WATER → AWAY" sub="to a sump pit or storm sewer" y={170} c="#4aa3ff" />
    <Callout keys={SITE_CAM} P={[3.0, 2.0, HZ]} t={74.8} t2={76.6} text="≈ 16 in (406 mm)" sub="between stud centres" dx={140} dy={-110} />
    <Callout keys={SITE_CAM} P={[-2.5, TOP + 1.2, 0]} t={77.4} t2={81.4} text="ROOF TRUSSES" sub="pre-built in a factory" dx={-150} dy={-120} />
    <Callout keys={SITE_CAM} P={[HX, 1.8, 1.5]} t={82.2} t2={83.7} text="SHEATHING" sub="wood panels (OSB / plywood)" dx={150} dy={-80} />
    <Callout keys={SITE_CAM} P={[HX, 1.2, -1.5]} t={84.0} t2={86.3} text="HOUSE WRAP" sub="stops wind & rain, lets vapour out" dx={150} dy={60} />
  </Sh>
  <Sh a={94.2} b={138.3}><LabShot />
    <Callout keys={LAB_CAM} P={[-1.3, 0.4, 0.08]} t={98.2} t2={100.4} text="WIRING" sub="to every switch & outlet" dx={-140} dy={-120} />
    <Callout keys={LAB_CAM} P={[-0.6, 0.6, 0.02]} t={101.4} t2={102.9} text="WATER LINES" sub="hot & cold" dx={150} dy={-90} />
    <Callout keys={LAB_CAM} P={[-0.15, 1.6, 0.05]} t={102.3} t2={103.1} text="DRAIN" dx={150} dy={-60} c="#e8e8e8" />
    <Callout keys={LAB_CAM} P={[1.045, 1.5, 0.06]} t={104.4} t2={105.3} text="FURNACE DUCT" dx={-140} dy={-90} />
    <Stamp t={108.4} t2={110.0} />
    <Callout keys={LAB_CAM} P={[-0.8, 1.3, 0.07]} t={114.1} t2={115.2} text="INSULATION" sub="R-values set by provincial code" dx={140} dy={-120} c="#f4a6b8" />
    <Callout keys={LAB_CAM} P={[2.0, 1.6, -0.1]} t={116.0} t2={117.9} text="A WINTER JACKET" sub="siding · wrap · sheathing · insulation" dx={-150} dy={-150} c="#f4a6b8" />
    <Callout keys={LAB_CAM} P={[-0.5, 1.6, 0.085]} t={121.4} t2={122.5} text="VAPOUR BARRIER" sub="on the warm (inside) side" dx={150} dy={-120} c="#9fd6ff" />
    <Badge t={126.9} t2={135.2} text="WITHOUT A VAPOUR BARRIER" sub="moist air condenses on the cold sheathing" y={150} c="#ff6a5a" />
  </Sh>
  <Sh a={138.3} b={148.5}><SiteShot />
    <Callout keys={SITE_CAM} P={[HX + 0.55, -2.56, 0.05]} t={145.0} t2={148.5} text="BELOW THE FROST" dx={160} dy={-40} c="#9fd6ff" />
    <Callout keys={SITE_CAM} P={[-HX, 2.6, 0]} t={146.4} t2={148.5} text="THE JACKET" dx={-170} dy={-110} c="#f4a6b8" />
  </Sh>
  <Sh a={148.5} b={DURATION}><LabShot /></Sh>
  <Vignette />
  <Captions WORDS={WORDS} LINES={LINES} hide={[[155.3, 999]]} />
  <LikeSub />
  <Fade />
  <Audio src={staticFile("house-build/mix.wav")} />
</FontGate></AbsoluteFill>;
void Pine; void P0;
