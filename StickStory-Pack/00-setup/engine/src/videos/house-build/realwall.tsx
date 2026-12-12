// Realistic close-up wall section ("inside your walls"): services, inspection, insulation, vapour barrier, moisture demo,
// finishes, and exploded views of the wall layers. Interior side = +z. Driven by absolute seconds s.
import React from "react";
import * as THREE from "three";
import { V3, cl, lerp, ramp as r } from "../coffee/three";
import { Pipe, PipePath } from "./kit3d";
import { PB, TB, eio, eo, fo } from "./realkit";

const XS: number[] = (() => { const a: number[] = []; for (let x = -2; x < 1.7; x += 0.406) a.push(+x.toFixed(3)); a.push(1.962); return a; })();
const WIRE: V3[] = [[-1.94, 2.37, 0.0], [-1.94, 0.62, 0.0], [1.82, 0.62, 0.0], [1.82, 1.12, 0.0]];
const PEX_R: V3[] = [[-0.68, 0.0, 0.0], [-0.68, 1.0, 0.0], [-0.68, 1.0, 0.16]]; const PEX_B: V3[] = [[-0.52, 0.0, 0.0], [-0.52, 0.95, 0.0], [-0.52, 0.95, 0.16]];
const mixc = (a: string, b: string, u: number) => "#" + new THREE.Color(a).lerp(new THREE.Color(b), cl(u)).getHexString();
const SIDING = "#9db0b8";

/** green tick made of two bars (local xy plane) */
const Tick: React.FC<{ p: V3; k: number; c?: string; sz?: number }> = ({ p, k, c = "#22a85a", sz = 1 }) => k <= 0 ? null : <group position={p} scale={sz * (0.6 + 0.4 * eo(k))}>
  <PB s={[0.012, 0.03, 0.004]} p={[-0.008, -0.004, 0]} r={[0, 0, 0.75]} c={c} rough={0.5} cast={false} /><PB s={[0.012, 0.055, 0.004]} p={[0.012, 0.008, 0]} r={[0, 0, -0.6]} c={c} rough={0.5} cast={false} /></group>;

export const WallLab: React.FC<{ s: number }> = ({ s }) => { const fin = s > 148;
  // services
  const wire = fin ? 1 : r(s, 97.6, 1.6), pexR = fin ? 1 : r(s, 101.0, 1.0), pexB = fin ? 1 : r(s, 101.2, 1.0), drain = fin ? 1 : r(s, 102.2, 0.8), duct = fin ? 1 : r(s, 104.3, 0.7);
  const box = (t: number) => fin ? 1 : r(s, t, 0.35);
  // inspection
  const clipIn = r(s, 105.6, 0.6), clipOut = r(s, 109.5, 0.5); const clip = s > 105.6 && s < 110.0;
  const card = s > 108.4 && s < 118.0 ? 1 : 0; const cardK = r(s, 108.4, 0.25); const cardFade = s > 117.5 ? 1 - r(s, 117.5, 0.45) : 1;
  // insulation, vapour barrier, moisture
  const ins = (i: number) => fin ? 1 : r(s, 113.4 + i * 0.22, 0.7);
  const vbIn = fin ? 1 : r(s, 119.8, 1.4); const noVB = s > 126.9 && s < 135.2; const vb = noVB ? 1 - r(s, 126.9, 0.5) : vbIn * (s > 135.2 && s < 136 ? r(s, 135.2, 0.4) : 1);
  const insO = noVB ? 0.32 + 0.68 * (1 - r(s, 127.0, 0.6)) : s > 135.2 && s < 136 ? lerp(0.32, 1, r(s, 135.2, 0.6)) : 1;
  const rot = s > 131.6 && s < 135.9 ? r(s, 131.6, 2.0) * (1 - r(s, 135.25, 0.6)) : 0;
  const stove = s > 122.3 && s < 135.9 ? Math.min(r(s, 122.3, 0.5), 1 - r(s, 135.3, 0.5)) : 0; const steam = s > 123.0 && s < 135.6;
  // finishes
  const dry = fin ? 1 : r(s, 135.9, 0.75); const paint = fin ? 1 : r(s, 136.5, 0.5); const floorF = fin ? 1 : r(s, 137.0, 0.5); const cab = fin ? 1 : r(s, 137.6, 0.5);
  // exploded views: mid-section (115-118) and the finale (150.9+)
  const gMid = s < 148 ? eio(r(s, 115.4, 0.8)) * (1 - eio(r(s, 117.2, 0.7))) : 0; const gFin = fin ? eio(r(s, 150.9, 1.1)) : 0; const g = Math.max(gMid, gFin);
  const xray = gFin; const lampOn = fin && s > 149.65; const glow = 1.6 * xray;
  const studT = rot > 0 ? mixc("#ffffff", "#8a7a66", rot) : "#ffffff"; const dryT = mixc("#f6f5f1", "#f1e0c6", paint);
  const insOp = xray > 0 ? 1 - 0.55 * xray : insO < 1 ? insO : undefined;
  const ext = (k: number): V3 => [0.22 * k * g, 0, -0.45 * k * g]; const intr = (k: number): V3 => [-0.2 * k * gFin, 0, 0.3 * k * gFin];
  const toggle = lampOn ? -0.35 : 0.35;
  return <group>
    {/* diorama floor: subfloor, then hardwood */}
    <TB s={[5.2, 0.12, 2.6]} p={[0, -0.06, 0.6]} t="osb" />
    {floorF > 0 && <group position={[0, 0, (1 - eo(floorF)) * 1.2]}><TB s={[5.2, 0.012, 1.8]} p={[0, 0.006, 0.99]} t="hardwood" rough={0.45} o={fo(floorF)} cast={false} /></group>}
    {/* exterior layers (exploded outward with g) */}
    <group position={ext(1)}><TB s={[4.0, 2.44, 0.012]} p={[0, 1.22, -0.076]} t="osb" tint={rot > 0 ? mixc("#ffffff", "#8f8a70", rot * 0.5) : "#ffffff"} /></group>
    <group position={ext(2)}><TB s={[4.0, 2.44, 0.003]} p={[0, 1.22, -0.0845]} t="wrap" rough={0.6} /></group>
    <group position={ext(3)}><TB s={[4.0, 2.44, 0.022]} p={[0, 1.22, -0.099]} t="siding" col={SIDING} bump={0.6} /></group>
    {/* framing */}
    {XS.map((x, i) => <TB key={i} s={[0.038, 2.326, 0.14]} p={[x + 0.019, 0.038 + 2.326 / 2, 0]} t="lumber" tint={studT} />)}
    <TB s={[4.0, 0.038, 0.14]} p={[0, 0.019, 0]} t="lumber" tint={studT} /><TB s={[4.0, 0.076, 0.14]} p={[0, 2.402, 0]} t="lumber" tint={studT} />
    {/* services */}
    <group>
      {wire > 0 && <PipePath pts={WIRE} p={wire} r={0.008} c="#f2d23a" e={xray > 0 ? "#ffd84a" : undefined} ei={glow} />}
      {[[-1.3, 0.45, 99.0], [0.5, 0.45, 99.6]].map(([x, y, t], i) => box(t) > 0 && <group key={i}><Pipe a={[x, 0.62, 0]} b={[x, y + 0.05, 0]} r={0.008} c="#f2d23a" e={xray > 0 ? "#ffd84a" : undefined} ei={glow} />
        <group position={[0, 0, (1 - eo(box(t))) * 0.5]}><PB s={[0.07, 0.11, 0.07]} p={[x, y, 0.035]} c="#2f6fe0" rough={0.5} o={fo(box(t))} /></group></group>)}
      {wire > 0.9 && <group position={[0, 0, (1 - eo(box(99.2))) * 0.5]}><PB s={[0.07, 0.11, 0.07]} p={[1.82, 1.18, 0.035]} c="#2f6fe0" rough={0.5} o={fo(box(99.2))} /></group>}
      {pexR > 0 && <PipePath pts={PEX_R} p={pexR} r={0.011} c="#d83a32" />}{pexB > 0 && <PipePath pts={PEX_B} p={pexB} r={0.011} c="#2f6fe0" />}
      {drain > 0 && <mesh position={[-0.157, 2.36 * drain / 2 + 0.038, 0]} castShadow><cylinderGeometry args={[0.045, 0.045, 2.32 * drain, 28]} /><meshStandardMaterial color="#1e1f22" roughness={0.35} /></mesh>}
      {duct > 0 && <PB s={[0.3, 2.32 * duct, 0.1]} p={[1.064, 0.038 + 2.32 * duct / 2, 0]} c="#c7cbd1" metal={0.85} rough={0.32} />}
    </group>
    {/* insulation batts slide into each bay */}
    {XS.slice(0, -1).map((x, i) => { const u = ins(i); if (u <= 0) return null; const x0 = x + 0.04, x1 = XS[i + 1] - 0.002, w = x1 - x0;
      return <group key={i} position={[0, 0, (1 - eo(u)) * 0.9]}><TB s={[w, 2.32, 0.13]} p={[x0 + w / 2, 0.04 + 1.16, 0]} t="insul" bump={0.9} rough={1}
        o={insOp !== undefined ? Math.min(insOp, fo(u) ?? 1) : fo(u)} cast={false} /></group>; })}
    {/* moisture damage on the cold sheathing */}
    {rot > 0 && [[-1.4, 1.5], [-0.95, 0.9], [-0.2, 1.8], [0.3, 1.1], [0.65, 1.6], [1.45, 0.8], [-1.65, 0.6], [1.5, 1.9]].map(([x, y], i) => <group key={i}>
      {[[0, 0, 1], [0.07, 0.04, 0.6], [-0.06, -0.05, 0.55], [0.03, -0.07, 0.45], [-0.08, 0.06, 0.4]].map(([dx, dy, k], j) =>
        <mesh key={j} position={[x + dx * rot, y + dy * rot, -0.0695 + j * 0.0002]} scale={[0.12 * k * rot, 0.095 * k * rot, 0.001]}><sphereGeometry args={[1, 20, 12]} />
          <meshStandardMaterial color={j % 2 ? "#3c4a2c" : "#1f2619"} roughness={1} transparent opacity={0.9} /></mesh>)}</group>)}
    {(noVB || (s > 135.2 && s < 135.9)) && Array.from({ length: 26 }, (_, i) => { const t0 = 128.6 + i * 0.22; if (s < t0) return null; const x = -1.75 + ((i * 0.37) % 3.5), y = 0.45 + ((i * 0.53) % 1.7);
      const k = r(s, t0, 0.4) * (s > 135.2 ? 1 - r(s, 135.2, 0.5) : 1); return <mesh key={i} position={[x, y - Math.min(0.15, (s - t0) * 0.03), -0.066]} scale={k}><sphereGeometry args={[0.02, 14, 10]} />
        <meshStandardMaterial color="#9fd0ff" roughness={0.05} metalness={0.1} emissive="#2b7bff" emissiveIntensity={0.25} transparent opacity={0.9} /></mesh>; })}
    {/* stove + pot of soup, steam */}
    {stove > 0 && <group position={[1.35, (1 - eo(stove)) * 0.8, 1.25]}>
      <PB s={[0.6, 0.86, 0.55]} p={[0, 0.43, 0]} c="#dfe1e3" metal={0.6} rough={0.3} o={fo(stove)} /><PB s={[0.6, 0.02, 0.55]} p={[0, 0.87, 0]} c="#151618" rough={0.15} o={fo(stove)} />
      <PB s={[0.5, 0.42, 0.012]} p={[0, 0.36, 0.278]} c="#15181c" rough={0.08} metal={0.3} o={fo(stove)} /><PB s={[0.42, 0.022, 0.03]} p={[0, 0.62, 0.3]} c="#b9bec6" metal={0.9} rough={0.25} o={fo(stove)} />
      <PB s={[0.58, 0.1, 0.012]} p={[0, 0.78, 0.278]} c="#2a2d33" rough={0.3} o={fo(stove)} />
      {[-0.21, -0.07, 0.07, 0.21].map((x) => <mesh key={x} position={[x, 0.78, 0.29]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.022, 0.022, 0.02, 16]} /><meshStandardMaterial key={stove < 0.3 ? "t" : "o"} color="#d6d9de" metalness={0.8} roughness={0.3} transparent={stove < 0.3} opacity={fo(stove) ?? 1} /></mesh>)}
      <mesh position={[0, 0.98, 0]} castShadow><cylinderGeometry args={[0.15, 0.14, 0.2, 32, 1, true]} /><meshStandardMaterial key={stove < 0.3 ? "t" : "o"} color="#c9ccd2" metalness={0.9} roughness={0.25} side={THREE.DoubleSide} transparent={stove < 0.3} opacity={fo(stove) ?? 1} /></mesh>
      <mesh position={[0, 1.05, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.145, 32]} /><meshStandardMaterial key={stove < 0.3 ? "t" : "o"} color="#c8743a" roughness={0.5} transparent={stove < 0.3} opacity={fo(stove) ?? 1} /></mesh></group>}
    {steam && Array.from({ length: 40 }, (_, i) => { const t0 = 123.2 + i * 0.3; const u = (s - t0) / 2.4; if (u < 0 || u > 1.25) return null;
      const tx = -1.6 + ((i * 0.61) % 3.0), ty = 0.6 + ((i * 0.41) % 1.6); const through = t0 > 126.4 && t0 < 133.0; const tz = through ? -0.04 : 0.1;
      const uu = Math.min(u, 1); const p: V3 = [lerp(1.35, tx, uu), lerp(1.1, ty, uu) + Math.sin(uu * 3.1) * 0.45, lerp(1.25, tz, uu)];
      const near = s > 126.95 && s < 135.9 ? cl((0.55 - p[2]) / 0.3) : 1; if (near <= 0) return null; // close-up: only puffs right at the wall, none in front of the lens
      return <mesh key={i} position={p} scale={0.05 + 0.04 * uu}><sphereGeometry args={[1, 14, 10]} /><meshStandardMaterial color="#f2f8ff" emissive="#dfefff" emissiveIntensity={0.25} roughness={1} transparent depthWrite={false}
        opacity={(u > 1 ? Math.max(0, 1 - (u - 1) * 4) : Math.min(1, u * 5)) * 0.55 * near} /></mesh>; })}
    {/* vapour barrier (warm side) */}
    {vb > 0 && <group position={intr(1)}><mesh position={[-2 + 2 * vbIn, 1.22, 0.0712]}><planeGeometry args={[4 * vbIn, 2.44]} />
      <meshStandardMaterial color="#e9f3ff" roughness={0.12} metalness={0.05} transparent opacity={0.42 * vb} side={THREE.DoubleSide} depthWrite={false} /></mesh></group>}
    {/* inspection: clipboard with a checklist, approval card */}
    {clip && <group position={[1.3 + (1 - eo(clipIn)) * 1.6 + eo(clipOut) * 1.6, 1.32, 0.55]} rotation={[0, -0.28, 0.06]}>
      <TB s={[0.3, 0.42, 0.012]} p={[0, 0, 0]} t="plywood" tint="#8a5a35" o={fo(clipIn) ?? (clipOut > 0 ? 1 - clipOut : undefined)} />
      <TB s={[0.27, 0.36, 0.002]} p={[0, -0.02, 0.007]} t="checklist" rough={0.9} o={fo(clipIn) ?? (clipOut > 0 ? 1 - clipOut : undefined)} />
      <PB s={[0.12, 0.04, 0.02]} p={[0, 0.2, 0.012]} c="#c9ccd2" metal={0.9} rough={0.25} />
      {Array.from({ length: 7 }, (_, i) => <Tick key={i} p={[-0.1, 0.18 - 0.02 - (71 + i * 42) / 360 * 0.36, 0.01]} k={r(s, 107.1 + i * 0.12, 0.15)} sz={0.9} />)}</group>}
    {card > 0 && <group position={[-0.966, 1.6, 0.0735]} scale={(1 + (1 - eo(cardK)) * 0.7)}>
      <PB s={[0.44, 0.26, 0.003]} c="#2fae5e" rough={0.6} o={cardFade < 1 ? cardFade : undefined} cast={false} />
      <PB s={[0.4, 0.22, 0.001]} p={[0, 0, 0.002]} c="#f4f4ee" rough={0.8} o={cardFade < 1 ? cardFade : undefined} cast={false} />
      {cardFade > 0.5 && <Tick p={[0, 0.0, 0.004]} k={1} sz={2.6} />}</group>}
    {/* drywall (paint), outlet covers, switch */}
    {dry > 0 && [-1.3333, 0, 1.3333].map((x, i) => { const u = cl(dry * 3 - i); if (u <= 0) return null; return <group key={i} position={[intr(2)[0], 0, intr(2)[2] + (1 - eo(u)) * 0.8]}>
      <TB s={[1.332, 2.44, 0.013]} p={[x, 1.22, 0.0785]} t="drywall" tint={dryT} rough={0.92} o={fo(u)} />
      {i === 0 && <PB s={[0.075, 0.115, 0.006]} p={[-1.3, 0.45, 0.088]} c="#f6f6f2" rough={0.4} o={fo(u)} />}
      {i === 1 && <PB s={[0.075, 0.115, 0.006]} p={[0.5, 0.45, 0.088]} c="#f6f6f2" rough={0.4} o={fo(u)} />}
      {i === 2 && <group position={[1.82, 1.18, 0.088]}><PB s={[0.08, 0.12, 0.006]} c="#f6f6f2" rough={0.4} o={fo(u)} /><PB s={[0.024, 0.05, 0.012]} p={[0, 0, 0.006]} r={[toggle, 0, 0]} c="#efeee8" rough={0.35} o={fo(u)} /></group>}
    </group>; })}
    {cab > 0 && <group position={[intr(2)[0] + 0.85, (1 - eo(cab)) * 0.9, intr(2)[2] + 0.43]}>
      <PB s={[2.1, 0.84, 0.58]} p={[0, 0.432, 0]} c="#3f5b4f" rough={0.55} o={fo(cab)} />
      {[-0.7, 0, 0.7].map((x) => <group key={x}><PB s={[0.68, 0.78, 0.01]} p={[x, 0.43, 0.295]} c="#456456" rough={0.5} o={fo(cab)} /><PB s={[0.18, 0.02, 0.025]} p={[x, 0.72, 0.31]} c="#c9a24a" metal={0.8} rough={0.3} o={fo(cab)} /></group>)}
      <PB s={[2.16, 0.04, 0.62]} p={[0, 0.874, 0.01]} c="#ebe7df" rough={0.25} o={fo(cab)} /></group>}
    {/* pendant lamp (finale) */}
    {fin && <group position={[0.2, 2.9, 1.25]}><Pipe a={[0, 0.6, 0]} b={[0, 0.12, 0]} r={0.006} c="#222" />
      <mesh><sphereGeometry args={[0.13, 32, 20]} /><meshStandardMaterial color={lampOn ? "#fff4d6" : "#d8d4c8"} emissive={lampOn ? "#ffd27a" : "#000000"} emissiveIntensity={lampOn ? 2.2 : 0} roughness={0.3} /></mesh>
      {lampOn && <pointLight intensity={6} distance={9} decay={1.6} color="#ffd9a0" castShadow={false} />}</group>}
  </group>; };
export const LAB_XS = XS;
