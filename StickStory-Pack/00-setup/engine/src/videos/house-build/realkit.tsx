// Realistic build kit for the house remake: extra textures, world-UV boxes (cut-aware), textured local boxes,
// and RealHouse: a parametric, textured house whose every layer can fly in, tilt up or explode apart.
import React, { useContext, useEffect, useMemo } from "react";
import * as THREE from "three";
import { V3, cl } from "../coffee/three";
import { Beam, CutCtx } from "./kit3d";
import { mk, speck, TEXS } from "./real3d";

// ---------- easing / fly-in helpers ----------
export const eo = (u: number) => 1 - Math.pow(1 - cl(u), 3);
export const eio = (u: number) => { const x = cl(u); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
/** fade-in opacity for a part that flies in over u = 0..1 (undefined = fully opaque) */
export const fo = (u: number) => (u >= 0.3 ? undefined : Math.max(0, u / 0.3));

// ---------- extra textures ----------
const EX = {
  gravel: () => [mk("gravel", 512, 512, (g, R) => { g.fillStyle = "#77797a"; g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 1400; i++) { const x = R() * 512, y = R() * 512, rx = 5 + R() * 9, ry = 4 + R() * 7, a = R() * 3; const v = 95 + Math.floor(R() * 90);
      g.fillStyle = `rgb(${v},${v - 2 + Math.floor(R() * 6)},${v - 6})`; g.beginPath(); g.ellipse(x, y, rx, ry, a, 0, 7); g.fill();
      g.fillStyle = "rgba(255,255,255,0.18)"; g.beginPath(); g.ellipse(x - rx * 0.3, y - ry * 0.3, rx * 0.4, ry * 0.3, a, 0, 7); g.fill(); } }), 0.8] as const,
  plywood: () => [mk("plywood", 512, 512, (g, R) => { g.fillStyle = "#d9b27c"; g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 90; i++) { const y = R() * 512; g.strokeStyle = R() > 0.5 ? "rgba(160,105,55,0.22)" : "rgba(250,225,185,0.25)"; g.lineWidth = 1 + R() * 3; g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= 512; x += 32) g.lineTo(x, y + Math.sin(x * 0.015 + i) * 6); g.stroke(); }
    for (let i = 0; i < 4; i++) { g.fillStyle = "rgba(140,90,40,0.45)"; g.beginPath(); g.ellipse(R() * 512, R() * 512, 14, 7, 0, 0, 7); g.fill(); } }), 1.2] as const,
  asphalt: () => [mk("asphalt", 512, 512, (g, R) => { g.fillStyle = "#45474a"; g.fillRect(0, 0, 512, 512); speck(g, R, 512, 512, 16000, ["#36383b", "#5a5c5f", "#2c2e30", "#6a6c6e"], 0.6, 2); }), 3] as const,
  hardwood: () => [mk("hardwood", 512, 512, (g, R) => { const rows = 8, h = 512 / rows;
    for (let r = 0; r < rows; r++) { let x = -R() * 300; while (x < 512) { const w = 180 + R() * 260; const v = R(); const c = new THREE.Color().setHSL(0.075 + v * 0.02, 0.5, 0.36 + v * 0.12);
      g.fillStyle = "#" + c.getHexString(); g.fillRect(x, r * h, w, h);
      for (let k = 0; k < 10; k++) { g.strokeStyle = "rgba(60,30,10,0.18)"; g.lineWidth = 1; const yy = r * h + R() * h; g.beginPath(); g.moveTo(x, yy); g.bezierCurveTo(x + w * 0.3, yy + 3, x + w * 0.6, yy - 3, x + w, yy + 1); g.stroke(); }
      g.fillStyle = "rgba(30,15,5,0.55)"; g.fillRect(x, r * h, 2, h); x += w; }
      g.fillStyle = "rgba(30,15,5,0.6)"; g.fillRect(0, r * h + h - 2, 512, 2); } }), 1.4] as const,
  snow: () => [mk("snow", 256, 256, (g, R) => { g.fillStyle = "#eef3f7"; g.fillRect(0, 0, 256, 256); speck(g, R, 256, 256, 2500, ["#dfe8f0", "#ffffff", "#d3dde8"], 0.6, 2.5); }), 2] as const,
  tilepipe: () => [mk("tilepipe", 64, 256, (g, R) => { for (let y = 0; y < 256; y += 16) { g.fillStyle = "#2a2b2e"; g.fillRect(0, y, 64, 10); g.fillStyle = "#18191b"; g.fillRect(0, y + 10, 64, 6); }
    g.fillStyle = "#050505"; for (let y = 4; y < 256; y += 32) for (let x = 4; x < 64; x += 16) g.fillRect(x + (y % 64 ? 8 : 0), y, 5, 2); void R; }), 0.4] as const,
  checklist: () => [mk("checklist", 256, 360, (g) => { g.fillStyle = "#f7f6f1"; g.fillRect(0, 0, 256, 360); g.fillStyle = "#3d7bf5"; g.fillRect(18, 18, 220, 10);
    for (let i = 0; i < 7; i++) { const y = 60 + i * 42; g.strokeStyle = "#555"; g.lineWidth = 3; g.strokeRect(22, y, 22, 22); g.fillStyle = "#b9b9b4"; g.fillRect(58, y + 6, 150 - (i % 3) * 25, 8); } }), 1] as const,
  ice: () => [mk("ice", 256, 256, (g, R) => { g.fillStyle = "#cfeeff"; g.fillRect(0, 0, 256, 256); speck(g, R, 256, 256, 1800, ["#b4e2ff", "#e9f7ff", "#9fd6ff"], 0.7, 2.5);
    for (let i = 0; i < 40; i++) { const x = R() * 256, y = R() * 256, L = 4 + R() * 9; g.strokeStyle = "rgba(255,255,255,0.95)"; g.lineWidth = 1.4;
      for (let k = 0; k < 3; k++) { const a = k * Math.PI / 3 + R() * 0.2; g.beginPath(); g.moveTo(x - Math.cos(a) * L, y - Math.sin(a) * L); g.lineTo(x + Math.cos(a) * L, y + Math.sin(a) * L); g.stroke(); } } }), 0.9] as const,
  tape: () => [mk("tape", 512, 32, (g) => { g.fillStyle = "#f2c21d"; g.fillRect(0, 0, 512, 32); g.fillStyle = "#1a1a1a";
    for (let i = 0; i < 64; i++) { const x = i * 8; g.fillRect(x, 0, 1.5, i % 8 === 0 ? 18 : i % 4 === 0 ? 12 : 7); } }), 0.5] as const,
};
type ExKey = keyof typeof EX;
export type AnyTex = keyof typeof TEXS | ExKey;
export const getTex = (t: AnyTex, col?: string): readonly [THREE.Texture, number] =>
  t in EX ? (EX[t as ExKey] as () => readonly [THREE.Texture, number])() : (TEXS[t as keyof typeof TEXS] as (c?: string) => readonly [THREE.Texture, number])(col);

type MatP = { t: AnyTex; col?: string; tint?: string; rough?: number; metal?: number; bump?: number; o?: number; e?: string; ei?: number };
const TexMat: React.FC<MatP & { tex: THREE.Texture }> = ({ tex, tint = "#ffffff", rough = 0.85, metal = 0, bump = 0, o, e, ei = 0 }) =>
  <meshStandardMaterial key={o !== undefined ? "t" : "o"} map={tex} color={tint} roughness={rough} metalness={metal} bumpMap={bump ? tex : undefined} bumpScale={bump} transparent={o !== undefined} opacity={o ?? 1}
    emissive={e ?? "#000000"} emissiveIntensity={e ? ei : 0} />;

/** world-aligned box given by extents, UVs from world coords (seamless between neighbours), clipped by the cut plane */
export const XBox: React.FC<MatP & { x: [number, number]; y: [number, number]; z: [number, number]; cast?: boolean; noCut?: boolean }> = ({ x, y, z, cast = true, noCut, ...m }) => {
  const cut = useContext(CutCtx); let [z0, z1] = z; let hide = false;
  if (cut !== null && !noCut) { if (z0 >= cut) hide = true; z1 = Math.min(z1, cut); }
  const [tex, tile] = getTex(m.t, m.col);
  const k = [x[0], x[1], y[0], y[1], z0, z1].map((v) => v.toFixed(4)).join(",");
  const geo = useMemo(() => { const sx = x[1] - x[0], sy = y[1] - y[0], sz = z1 - z0; if (sx <= 1e-4 || sy <= 1e-4 || sz <= 1e-4) return null;
    const g = new THREE.BoxGeometry(sx, sy, sz); g.translate((x[0] + x[1]) / 2, (y[0] + y[1]) / 2, (z0 + z1) / 2);
    const P = g.getAttribute("position"), N = g.getAttribute("normal"), U = g.getAttribute("uv") as THREE.BufferAttribute;
    for (let i = 0; i < P.count; i++) { const nx = Math.abs(N.getX(i)), ny = Math.abs(N.getY(i));
      const [u, v] = nx > 0.5 ? [P.getZ(i), P.getY(i)] : ny > 0.5 ? [P.getX(i), P.getZ(i)] : [P.getX(i), P.getY(i)]; U.setXY(i, u / tile, v / tile); }
    U.needsUpdate = true; return g; // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [k, tile]);
  useEffect(() => () => geo?.dispose(), [geo]);
  if (hide || !geo) return null;
  return <mesh geometry={geo} castShadow={cast} receiveShadow><TexMat {...m} tex={tex} /></mesh>;
};

/** local textured box (UVs tile every `tile` metres on each face) */
export const TB: React.FC<MatP & { s: V3; p?: V3; r?: V3; cast?: boolean }> = ({ s, p, r, cast = true, ...m }) => {
  const [tex, tile] = getTex(m.t, m.col);
  const geo = useMemo(() => { const g = new THREE.BoxGeometry(...s); const uv = g.getAttribute("uv") as THREE.BufferAttribute; const [a, b, c] = s;
    const dims: [number, number][] = [[c, b], [c, b], [a, c], [a, c], [a, b], [a, b]];
    for (let f = 0; f < 6; f++) for (let q = 0; q < 4; q++) { const i = f * 4 + q; uv.setXY(i, uv.getX(i) * dims[f][0] / tile, uv.getY(i) * dims[f][1] / tile); } uv.needsUpdate = true; return g;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [s[0].toFixed(4), s[1].toFixed(4), s[2].toFixed(4), tile]);
  useEffect(() => () => geo.dispose(), [geo]);
  return <mesh geometry={geo} position={p} rotation={r} castShadow={cast} receiveShadow><TexMat {...m} tex={tex} /></mesh>;
};
/** plain PBR box with opacity */
export const PB: React.FC<{ s: V3; p?: V3; r?: V3; c: string; rough?: number; metal?: number; o?: number; e?: string; ei?: number; cast?: boolean }> = ({ s, p, r, c, rough = 0.6, metal = 0, o, e, ei = 0, cast = true }) =>
  <mesh position={p} rotation={r} castShadow={cast} receiveShadow><boxGeometry args={s} />
    <meshStandardMaterial key={o !== undefined ? "t" : "o"} color={c} roughness={rough} metalness={metal} transparent={o !== undefined} opacity={o ?? 1} emissive={e ?? "#000000"} emissiveIntensity={e ? ei : 0} /></mesh>;

/** textured pipe between two points (rings tile along the length) */
export const TPipe: React.FC<{ a: V3; b: V3; r: number; t: AnyTex; e?: string; ei?: number }> = ({ a, b, r, t, e, ei }) => {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b); const v = B.clone().sub(A); const len = v.length();
  const [tex, tile] = getTex(t);
  const geo = useMemo(() => { const g = new THREE.CylinderGeometry(r, r, Math.max(len, 1e-3), 24, 1); const uv = g.getAttribute("uv") as THREE.BufferAttribute;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 2, uv.getY(i) * len / tile); uv.needsUpdate = true; return g; }, [r, len.toFixed(3), tile]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => geo.dispose(), [geo]);
  if (len < 1e-3) return null;
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.normalize()); const m = A.clone().add(B).multiplyScalar(0.5);
  return <mesh geometry={geo} position={m.toArray() as V3} quaternion={q} castShadow receiveShadow>
    <meshStandardMaterial map={tex} roughness={0.55} emissive={e ?? "#000000"} emissiveIntensity={e ? ei ?? 0 : 0} /></mesh>;
};

// =====================================================================================
// RealHouse: 10 x 8 m bungalow. World units (metres); ground = 0, sill (top of foundation) = SILL.
// =====================================================================================
export const HX = 5, HZ = 4, SILL = 0.4, DECK = 0.662, WH = 2.6, RISE = 2.2, OV = 0.45, TOP = DECK + WH, LIFT = 0.12, T = 0.022;
const ANG = Math.atan2(RISE, HZ), TAN = RISE / HZ, COS = Math.cos(ANG);
type Op = { x: number; w: number; y0: number; y1: number; door?: boolean };
const FRONT: Op[] = [{ x: 2.2, w: 1.4, y0: 0.95, y1: 2.2 }, { x: 5.0, w: 1.0, y0: 0.0, y1: 2.1, door: true }, { x: 7.8, w: 1.4, y0: 0.95, y1: 2.2 }];
const BACK: Op[] = [{ x: 3.0, w: 1.2, y0: 1.0, y1: 2.1 }, { x: 7.0, w: 1.2, y0: 1.0, y1: 2.1 }];
const SIDE: Op[] = [{ x: 3.86, w: 1.2, y0: 1.0, y1: 2.1 }];
const SL = 2 * HZ - 0.28; // side wall length (between front & back walls)
/** wall placements: position of the bottom outer edge, rotation, length, openings, whether it is a side wall */
export const WALLS: { p: V3; ry: number; len: number; ops: Op[]; side: boolean }[] = [
  { p: [-HX, DECK, HZ], ry: 0, len: 2 * HX, ops: FRONT, side: false },
  { p: [HX, DECK, -HZ], ry: Math.PI, len: 2 * HX, ops: BACK, side: false },
  { p: [HX, DECK, HZ - 0.14], ry: Math.PI / 2, len: SL, ops: SIDE, side: true },
  { p: [-HX, DECK, -HZ + 0.14], ry: -Math.PI / 2, len: SL, ops: SIDE, side: true },
];
// skin layers: [z0, z1] outside the stud face
const LAY = { osb: [0, 0.022], wrap: [0.023, 0.026], siding: [0.03, 0.055] } as const;
const SKIN_Y0 = -0.32; // skins hang below the deck to cover the rim joist

export type HS = {
  joists: number; deck: number; wallIn: number[]; tilt: number[]; osb: number[]; wrap: number[]; siding: number[]; units: number[];
  truss: number[]; roofOsb: number; shingles: number; ins: number; insGlow: number; trim: number; snow: number; lit: number;
  ex: { floor: number; walls: number; skins: number; trusses: number; roof: number }; gap: number;
};
const one4 = () => [1, 1, 1, 1];
export const HS_NONE: HS = { joists: 0, deck: 0, wallIn: [0, 0, 0, 0], tilt: [0, 0, 0, 0], osb: [0, 0, 0, 0], wrap: [0, 0, 0, 0], siding: [0, 0, 0, 0], units: [0, 0, 0, 0],
  truss: Array(17).fill(0), roofOsb: 0, shingles: 0, ins: 0, insGlow: 0, trim: 0, snow: 0, lit: 0, ex: { floor: 0, walls: 0, skins: 0, trusses: 0, roof: 0 }, gap: 1 };
export const HS_FULL: HS = { joists: 1, deck: 1, wallIn: one4(), tilt: one4(), osb: one4(), wrap: one4(), siding: one4(), units: one4(),
  truss: Array(17).fill(1), roofOsb: 1, shingles: 1, ins: 0, insGlow: 0, trim: 1, snow: 0, lit: 0, ex: { floor: 0, walls: 0, skins: 0, trusses: 0, roof: 0 }, gap: 1 };
export const exAll = (e: number) => ({ floor: e, walls: e, skins: e, trusses: e, roof: e });

// ---------- wall framing (local: x along the wall, y up from the deck, outer stud face at z = 0) ----------
const studXs = (len: number, ops: Op[]) => { const xs: number[] = []; for (let x = 0; x < len - 0.06; x += 0.406) xs.push(x); xs.push(len - 0.04);
  ops.forEach((o) => { xs.push(o.x - o.w / 2 - 0.04); xs.push(o.x + o.w / 2); }); return Array.from(new Set(xs.map((v) => +v.toFixed(3)))).sort((a, b) => a - b); };
const inOp = (x: number, ops: Op[]) => ops.find((o) => x > o.x - o.w / 2 - 0.001 && x < o.x + o.w / 2 - 0.001);
const Framing: React.FC<{ len: number; ops: Op[]; ins: number; glow: number }> = ({ len, ops, ins, glow }) => { const h = WH; const xs = useMemo(() => studXs(len, ops), [len, ops]);
  return <group position={[0, 0, -0.07]}>
    <TB s={[len, 0.04, 0.14]} p={[len / 2, 0.02, 0]} t="lumber" /><TB s={[len, 0.08, 0.14]} p={[len / 2, h - 0.04, 0]} t="lumber" />
    {xs.map((x, i) => { const o = inOp(x + 0.02, ops); if (!o) return <TB key={i} s={[0.04, h - 0.12, 0.14]} p={[x + 0.02, h / 2, 0]} t="lumber" />;
      const top0 = o.y1 + 0.2; return <group key={i}>{!o.door && <TB s={[0.04, o.y0 - 0.08, 0.14]} p={[x + 0.02, 0.04 + (o.y0 - 0.08) / 2, 0]} t="lumber" />}
        <TB s={[0.04, h - 0.08 - top0, 0.14]} p={[x + 0.02, top0 + (h - 0.08 - top0) / 2, 0]} t="lumber" /></group>; })}
    {ops.map((o, i) => <group key={i}><TB s={[o.w + 0.08, 0.2, 0.14]} p={[o.x, o.y1 + 0.1, 0]} t="lumber" />{!o.door && <TB s={[o.w, 0.04, 0.14]} p={[o.x, o.y0 - 0.02, 0]} t="lumber" />}</group>)}
    {ins > 0 && xs.slice(0, -1).map((a, i) => { const b = xs[i + 1]; const x0 = a + 0.042, x1 = b - 0.002; if (x1 - x0 < 0.05) return null; const cx = (x0 + x1) / 2, w = x1 - x0;
      const o = inOp(cx, ops); const spans: [number, number][] = o ? [...(o.door ? [] : [[0.042, o.y0 - 0.042] as [number, number]]), [o.y1 + 0.202, h - 0.082]] : [[0.042, h - 0.082]];
      return spans.filter(([p, q]) => q - p > 0.05).map(([p, q], k) => <TB key={`${i}-${k}`} s={[w, (q - p) * ins, 0.13]} p={[cx, p + (q - p) * ins / 2, 0]} t="insul" bump={0.9} rough={1} e="#ff7aa0" ei={glow} cast={false} />); })}
  </group>; };

// ---------- skins (sheathing / wrap / siding) with openings ----------
const Skin: React.FC<{ x0: number; x1: number; ops: Op[]; layer: keyof typeof LAY; col: string; o?: number }> = ({ x0, x1, ops, layer, col, o }) => {
  const [tex, tile] = getTex(layer === "siding" ? "siding" : layer === "osb" ? "osb" : "wrap", col); const [z0, z1] = LAY[layer];
  const geo = useMemo(() => { const sh = new THREE.Shape(); sh.moveTo(x0, SKIN_Y0); sh.lineTo(x1, SKIN_Y0); sh.lineTo(x1, WH); sh.lineTo(x0, WH); sh.lineTo(x0, SKIN_Y0);
    ops.forEach((q) => { const p = new THREE.Path(); const b = q.door ? 0 : q.y0; p.moveTo(q.x - q.w / 2, b); p.lineTo(q.x - q.w / 2, q.y1); p.lineTo(q.x + q.w / 2, q.y1); p.lineTo(q.x + q.w / 2, b); p.lineTo(q.x - q.w / 2, b); sh.holes.push(p); });
    const g = new THREE.ExtrudeGeometry(sh, { depth: z1 - z0, bevelEnabled: false }); const uv = g.getAttribute("uv") as THREE.BufferAttribute;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / tile, uv.getY(i) / tile); uv.needsUpdate = true; return g; }, [x0, x1, ops, tile, z0, z1]);
  useEffect(() => () => geo.dispose(), [geo]);
  return <mesh geometry={geo} position={[0, 0, z0]} castShadow receiveShadow>
    <meshStandardMaterial key={o !== undefined ? "t" : "o"} map={tex} bumpMap={layer === "siding" ? tex : undefined} bumpScale={0.6} roughness={layer === "wrap" ? 0.6 : 0.78} transparent={o !== undefined} opacity={o ?? 1} /></mesh>; };
const WHITE = "#f4f2ec";
const Unit: React.FC<{ q: Op; lit: number; o?: number }> = ({ q, lit, o }) => { const t = 0.07, cx = q.x, b = q.door ? 0 : q.y0, cy = (b + q.y1) / 2, w = q.w, hh = q.y1 - b; const z = 0.075;
  const frame: [number, number, number, number][] = [[cx, q.y1 + t / 2, w + 2 * t, t], [cx - w / 2 - t / 2, cy, t, hh], [cx + w / 2 + t / 2, cy, t, hh], ...(q.door ? [] : [[cx, b - t / 2, w + 2 * t, t] as [number, number, number, number]])];
  return <group>
    {frame.map(([x, y, a, c], i) => <PB key={i} s={[a, c, 0.07]} p={[x, y, z - 0.01]} c={WHITE} rough={0.45} o={o} />)}
    {q.door ? <group><PB s={[w, hh, 0.05]} p={[cx, cy, 0.02]} c="#7a2a22" rough={0.45} o={o} />
      {[0.25, 0.75].map((k) => <PB key={k} s={[w * 0.7, hh * 0.32, 0.01]} p={[cx, b + hh * k, 0.05]} c="#6a231c" rough={0.5} o={o} />)}
      <mesh position={[cx + w * 0.36, b + 1.0, 0.07]}><sphereGeometry args={[0.035, 16, 12]} /><meshStandardMaterial key={o !== undefined ? "t" : "o"} color="#d8b25a" metalness={1} roughness={0.25} transparent={o !== undefined} opacity={o ?? 1} /></mesh></group>
      : <group><mesh position={[cx, cy, 0.0]}><boxGeometry args={[w, hh, 0.012]} />
          <meshStandardMaterial key={o !== undefined ? "t" : "o"} color={lit > 0 ? "#ffd896" : "#9fb6c4"} emissive={lit > 0 ? "#ffb85a" : "#000000"} emissiveIntensity={lit * 1.2} metalness={0.1} roughness={0.04} envMapIntensity={1.6} transparent={o !== undefined} opacity={o ?? 1} /></mesh>
        <PB s={[0.035, hh, 0.04]} p={[cx, cy, 0.02]} c={WHITE} o={o} /><PB s={[w, 0.035, 0.04]} p={[cx, cy, 0.02]} c={WHITE} o={o} /></group>}
  </group>; };

// ---------- trusses ----------
const ZH = (LIFT + RISE - (T + 0.045) / COS - 0.05) / TAN; // heel half-span where the top chord meets the bottom chord
const YA = LIFT + RISE - (T + 0.045) / COS;
const LUM = "#d6b585";
export const Truss: React.FC<{ o?: number }> = ({ o }) => { const w = 0.04, d = 0.09;
  const segs: [V3, V3, number][] = [[[0, 0.05, -ZH - 0.04], [0, 0.05, ZH + 0.04], d], [[0, 0.05, -ZH], [0, YA, 0], d], [[0, 0.05, ZH], [0, YA, 0], d],
    [[0, 0.05, -ZH / 3], [0, YA * 0.5, -ZH / 2], 0.07], [[0, 0.05, -ZH / 3], [0, YA, 0], 0.07], [[0, 0.05, ZH / 3], [0, YA, 0], 0.07], [[0, 0.05, ZH / 3], [0, YA * 0.5, ZH / 2], 0.07]];
  return <group>{segs.map(([a, b, dd], i) => <Beam key={i} a={a} b={b} w={w} d={dd} c={LUM} o={o} />)}</group>; };
/** gable end pentagon matching the roof underside, for a skin layer that sits `t` outside the wall */
const gableShape = (t: number) => { const yu = (z: number) => LIFT + RISE - Math.abs(z) * TAN - T / COS - 0.012; const zz = HZ + t; const s = new THREE.Shape();
  s.moveTo(-zz, 0); s.lineTo(zz, 0); s.lineTo(zz, yu(zz)); s.lineTo(0, yu(0)); s.lineTo(-zz, yu(zz)); s.lineTo(-zz, 0); return s; };
const Gable: React.FC<{ layer: keyof typeof LAY; col: string; o?: number }> = ({ layer, col, o }) => { const [z0, z1] = LAY[layer]; const [tex, tile] = getTex(layer === "siding" ? "siding" : layer === "osb" ? "osb" : "wrap", col);
  const geo = useMemo(() => { const g = new THREE.ExtrudeGeometry(gableShape(z1), { depth: z1 - z0, bevelEnabled: false }); const uv = g.getAttribute("uv") as THREE.BufferAttribute;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / tile, uv.getY(i) / tile); uv.needsUpdate = true; return g; }, [z0, z1, tile]);
  useEffect(() => () => geo.dispose(), [geo]);
  return <mesh geometry={geo} position={[0, 0, z0]} castShadow receiveShadow><meshStandardMaterial key={o !== undefined ? "t" : "o"} map={tex} bumpMap={layer === "siding" ? tex : undefined} bumpScale={0.6} roughness={0.78} transparent={o !== undefined} opacity={o ?? 1} /></mesh>; };

// ---------- the house ----------
export const RealHouse: React.FC<{ st: HS; sidingC?: string }> = ({ st, sidingC = "#9db0b8" }) => {
  const g = st.gap; const Lf = st.ex.floor * 1.3 * g, Lw = st.ex.walls * 2.7 * g, Lt = st.ex.trusses * 4.2 * g, Lr = st.ex.roof * 5.6 * g, so = st.ex.skins * g;
  const nJ = 27; const halfS = (HZ + OV) / COS;
  const layerOut = (k: number, u: number) => k * 0.4 * so + (1 - eo(u)) * 1.4;
  return <group>
    {/* floor system: joists cascade in, then 4 deck strips */}
    <group position={[0, Lf, 0]}>
      {Array.from({ length: nJ }, (_, i) => { const u = cl(st.joists * (nJ + 4) / 4 - i / 4); if (u <= 0) return null; return <group key={i} position={[0, (1 - eo(u)) * 1.2, 0]}>
        <TB s={[0.045, 0.24, 2 * HZ - 0.1]} p={[-HX + 0.1 + i * 0.38, SILL + 0.12, 0]} t="lumber" o={fo(u)} /></group>; })}
      {st.joists > 0 && [-1, 1].map((d) => { const u = cl(st.joists * 3); return <group key={d} position={[0, (1 - eo(u)) * 1.2, 0]}><TB s={[2 * HX, 0.24, 0.045]} p={[0, SILL + 0.12, d * (HZ - 0.0225)]} t="lumber" o={fo(u)} /></group>; })}
      {[0, 1, 2, 3].map((k) => { const u = cl(st.deck * 4 - k * 0.8); if (u <= 0) return null; return <group key={k} position={[0, (1 - eo(u)) * 1.0, 0]}>
        <TB s={[2 * HX, T, 2 * HZ / 4]} p={[0, DECK - T / 2, -HZ + HZ / 4 + k * HZ / 2]} t="osb" o={fo(u)} /></group>; })}
    </group>
    {/* walls (frame + skins + windows) */}
    <group position={[0, Lw, 0]}>
      {WALLS.map((W, i) => { const u = st.wallIn[i]; if (u <= 0) return null; const tilt = st.tilt[i];
        const sx0 = W.side ? -(0.14 + 0.06) : 0, sx1 = W.side ? W.len + 0.14 + 0.06 : W.len; // side skins wrap the corners
        const ops = W.side ? W.ops : W.ops; const opsSk = ops;
        return <group key={i} position={[W.p[0], W.p[1] + (1 - eo(u)) * 1.0, W.p[2]]} rotation={[0, W.ry, 0]}>
          <group position={[0, 0, -0.14]} rotation={[-Math.PI / 2 * (1 - eio(tilt)), 0, 0]}><group position={[0, 0, 0.14]}>
            <Framing len={W.len} ops={ops} ins={st.ins} glow={st.insGlow} />
            {st.osb[i] > 0 && <group position={[0, 0, layerOut(1, st.osb[i])]}><Skin x0={sx0} x1={sx1} ops={opsSk} layer="osb" col={sidingC} o={fo(st.osb[i])} /></group>}
            {st.wrap[i] > 0 && <group position={[0, 0, layerOut(2, st.wrap[i])]}><Skin x0={sx0} x1={sx1} ops={opsSk} layer="wrap" col={sidingC} o={fo(st.wrap[i])} /></group>}
            {st.siding[i] > 0 && <group position={[0, 0, layerOut(3, st.siding[i])]}><Skin x0={sx0} x1={sx1} ops={opsSk} layer="siding" col={sidingC} o={fo(st.siding[i])} />
              {!W.side && [-0.06, W.len + 0.06].map((x) => <PB key={x} s={[0.12, WH - SKIN_Y0, 0.1]} p={[x, (WH + SKIN_Y0) / 2, 0.06]} c={WHITE} rough={0.5} o={fo(st.siding[i])} />)}</group>}
            {st.units[i] > 0 && <group position={[0, 0, 3 * 0.4 * so + (1 - eo(st.units[i])) * 1.0]}>{ops.map((q, k) => <Unit key={k} q={q} lit={st.lit} o={fo(st.units[i])} />)}</group>}
          </group></group>
        </group>; })}
    </group>
    {/* trusses + gable ends */}
    <group position={[0, Lt, 0]}>
      {st.truss.map((u, i) => u <= 0 ? null : <group key={i} position={[-HX + 0.06 + i * (2 * HX - 0.12) / 16, TOP + (1 - eo(u)) * 3.5, 0]}><Truss o={fo(u)} /></group>)}
      {[-1, 1].map((d) => <group key={d} position={[d * HX, TOP, 0]} rotation={[0, d * Math.PI / 2, 0]}>
        {(["osb", "wrap", "siding"] as const).map((L, k) => { const u = L === "osb" ? Math.min(st.osb[2], st.osb[3]) : L === "wrap" ? Math.min(st.wrap[2], st.wrap[3]) : Math.min(st.siding[2], st.siding[3]);
          if (u <= 0 || st.truss[16] < 1) return null; return <group key={L} position={[0, 0, layerOut(k + 1, u)]}><Gable layer={L} col={sidingC} o={fo(u)} /></group>; })}</group>)}
    </group>
    {/* roof: sheathing + shingles + trim */}
    <group position={[0, Lr, 0]}>
      {[-1, 1].map((d) => { const zc = d * (HZ + OV) / 2, yc = TOP + LIFT + RISE * (1 - (HZ + OV) / (2 * HZ));
        return <group key={d} position={[0, yc, zc]} rotation={[d * ANG, 0, 0]}>
          {st.roofOsb > 0 && <group position={[0, (1 - eo(st.roofOsb)) * 1.2, 0]}><TB s={[2 * HX + 0.7, T, halfS]} p={[0, -T / 2, 0]} t="osb" o={fo(st.roofOsb)} /></group>}
          {st.shingles > 0 && <group position={[0, (1 - eo(st.shingles)) * 0.8 + 0.25 * so, 0]}><TB s={[2 * HX + 0.78, 0.03, halfS + 0.04]} p={[0, 0.015, d * 0.02]} t="shingles" bump={0.8} rough={0.92} o={fo(st.shingles)} />
            {st.snow > 0 && <TB s={[2 * HX + 0.8, 0.06, halfS + 0.06]} p={[0, 0.06, d * 0.02]} t="snow" rough={1} o={st.snow < 1 ? st.snow : undefined} cast={false} />}</group>}
          {st.trim > 0 && st.shingles > 0 && <PB s={[2 * HX + 0.78, 0.2, 0.03]} p={[0, -0.08 + (1 - eo(st.shingles)) * 0.8, d * (halfS / 2 + 0.03)]} r={[-d * ANG, 0, 0]} c={WHITE} rough={0.5} o={fo(st.shingles)} />}
        </group>; })}
      {st.shingles >= 1 && <mesh position={[0, TOP + LIFT + RISE + 0.05 + 0.25 * so, 0]} rotation={[0, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[0.06, 0.06, 2 * HX + 0.78, 4]} /><meshStandardMaterial color="#3a3c40" roughness={0.9} /></mesh>}
      {st.trim > 0 && st.shingles > 0 && [-1, 1].map((d) => <PB key={d} s={[2 * HX + 0.7, 0.02, OV - 0.06]} p={[0, TOP - 0.15 + (1 - eo(st.shingles)) * 0.8, d * (HZ + 0.055 + (OV - 0.06) / 2)]} c={WHITE} rough={0.6} o={fo(st.shingles)} />)}
    </group>
  </group>; };
