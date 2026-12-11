// "Realistic" 3D house kit: procedural PBR-ish textures (canvas), world-scaled UVs, image-based lighting,
// and an EXPLODED house model (foundation / floor / walls+siding / trusses / roof) driven by e = 0..1.
import React, { useLayoutEffect, useMemo } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { RoomEnvironment } from "three-stdlib";
import { V3 } from "../coffee/three";
import { Beam } from "./kit3d";

// ---------- seeded noise ----------
export const rng = (seed: number) => { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };
const TEX = new Map<string, THREE.DataTexture>();
export const mk = (key: string, W: number, H: number, draw: (g: CanvasRenderingContext2D, R: () => number) => void) => {
  const hit = TEX.get(key); if (hit) return hit;
  const c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d")!; draw(g, rng(key.length * 7919 + key.charCodeAt(0)));
  const img = g.getImageData(0, 0, W, H); const t = new THREE.DataTexture(new Uint8Array(img.data.buffer), W, H, THREE.RGBAFormat);
  t.flipY = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; TEX.set(key, t); return t;
};
export const speck = (g: CanvasRenderingContext2D, R: () => number, W: number, H: number, n: number, cols: string[], a: number, sz = 2) => {
  for (let i = 0; i < n; i++) { g.globalAlpha = a * (0.4 + R() * 0.6); g.fillStyle = cols[Math.floor(R() * cols.length)]; const s = sz * (0.5 + R()); g.fillRect(R() * W, R() * H, s, s); } g.globalAlpha = 1; };

/** texture name -> [texture, metres per tile] */
export const TEXS = {
  concrete: () => [mk("concrete", 512, 512, (g, R) => { g.fillStyle = "#a9aaa6"; g.fillRect(0, 0, 512, 512); speck(g, R, 512, 512, 9000, ["#8f908c", "#c3c4bf", "#7d7e7a"], 0.5);
    for (let i = 0; i < 40; i++) { g.globalAlpha = 0.06; g.fillStyle = R() > 0.5 ? "#6f706c" : "#d0d1cc"; g.beginPath(); g.arc(R() * 512, R() * 512, 20 + R() * 60, 0, 7); g.fill(); } g.globalAlpha = 1;
    g.fillStyle = "#6b6c69"; for (const x of [128, 384]) for (const y of [128, 384]) { g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); } }), 2] as const,
  osb: () => [mk("osb", 512, 512, (g, R) => { g.fillStyle = "#c99d62"; g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 900; i++) { g.save(); g.translate(R() * 512, R() * 512); g.rotate(R() * 6.3); g.globalAlpha = 0.55; g.fillStyle = ["#b0844d", "#ddb47c", "#a67a45", "#e6c28e", "#94683a"][Math.floor(R() * 5)]; g.fillRect(-18 - R() * 14, -5, 36 + R() * 28, 9 + R() * 6); g.restore(); } g.globalAlpha = 1; }), 1.2] as const,
  lumber: () => [mk("lumber", 256, 512, (g, R) => { g.fillStyle = "#dcb987"; g.fillRect(0, 0, 256, 512);
    for (let i = 0; i < 70; i++) { const x = R() * 256; g.strokeStyle = R() > 0.5 ? "rgba(150,100,55,0.25)" : "rgba(255,235,200,0.25)"; g.lineWidth = 1 + R() * 2; g.beginPath(); g.moveTo(x, 0); for (let y = 0; y <= 512; y += 32) g.lineTo(x + Math.sin(y * 0.02 + i) * 4, y); g.stroke(); }
    for (let i = 0; i < 3; i++) { g.fillStyle = "rgba(120,70,30,0.5)"; g.beginPath(); g.ellipse(R() * 256, R() * 512, 6, 12, 0, 0, 7); g.fill(); } }), 1] as const,
  shingles: () => [mk("shingles", 512, 512, (g, R) => { g.fillStyle = "#3d3f44"; g.fillRect(0, 0, 512, 512); const rows = 8, rh = 512 / rows, tw = 512 / 6;
    for (let r = 0; r < rows; r++) for (let k = -1; k < 7; k++) { const x = k * tw + (r % 2) * tw / 2; const v = 50 + Math.floor(R() * 26); g.fillStyle = `rgb(${v},${v + 2},${v + 6})`; g.fillRect(x + 2, r * rh + 2, tw - 4, rh - 4);
      speck(g, R, 0, 0, 0, [], 0); for (let j = 0; j < 60; j++) { g.fillStyle = R() > 0.5 ? "rgba(0,0,0,0.25)" : "rgba(255,255,255,0.08)"; g.fillRect(x + R() * tw, r * rh + R() * rh, 2, 2); } }
    for (let r = 0; r < rows; r++) { g.fillStyle = "rgba(0,0,0,0.55)"; g.fillRect(0, r * rh + rh - 5, 512, 5); } }), 2.0] as const,
  siding: (col = "#9db0b8") => [mk("siding" + col, 256, 512, (g, R) => { const n = 8, h = 512 / n; const base = new THREE.Color(col);
    for (let i = 0; i < n; i++) { const c1 = base.clone().offsetHSL(0, 0, 0.03 + (R() - 0.5) * 0.02), c2 = base.clone().offsetHSL(0, 0, -0.06);
      const gr = g.createLinearGradient(0, i * h, 0, i * h + h); gr.addColorStop(0, "#" + c1.getHexString()); gr.addColorStop(1, "#" + c2.getHexString()); g.fillStyle = gr; g.fillRect(0, i * h, 256, h);
      g.fillStyle = "rgba(0,0,0,0.35)"; g.fillRect(0, i * h + h - 4, 256, 4); g.fillStyle = "rgba(255,255,255,0.25)"; g.fillRect(0, i * h, 256, 2); }
    speck(g, R, 256, 512, 1500, ["#000", "#fff"], 0.05, 1.5); }), 1.2] as const,
  grass: () => [mk("grass", 512, 512, (g, R) => { g.fillStyle = "#5f8f3a"; g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 60; i++) { g.globalAlpha = 0.12; g.fillStyle = R() > 0.5 ? "#4a7a2c" : "#7aa84a"; g.beginPath(); g.arc(R() * 512, R() * 512, 30 + R() * 70, 0, 7); g.fill(); }
    speck(g, R, 512, 512, 22000, ["#3f6e25", "#79a84a", "#8dbb5a", "#2f5a1c"], 0.6, 2.2); }), 3] as const,
  soil: () => [mk("soil", 512, 512, (g, R) => { g.fillStyle = "#6b4a30"; g.fillRect(0, 0, 512, 512); speck(g, R, 512, 512, 14000, ["#4e3420", "#8a6444", "#a07a55", "#3b2716"], 0.6, 2.5);
    for (let i = 0; i < 70; i++) { g.fillStyle = ["#8c8680", "#a39d95", "#6e6862"][Math.floor(R() * 3)]; g.beginPath(); g.ellipse(R() * 512, R() * 512, 3 + R() * 7, 2 + R() * 5, R() * 3, 0, 7); g.fill(); } }), 2] as const,
  insul: () => [mk("insul", 256, 256, (g, R) => { g.fillStyle = "#f2a3b4"; g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 2500; i++) { g.strokeStyle = R() > 0.5 ? "rgba(255,210,220,0.5)" : "rgba(210,120,140,0.35)"; g.lineWidth = 1; const x = R() * 256, y = R() * 256, a = R() * 6.3; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 6 * Math.cos(a), y + 6 * Math.sin(a), x + 10 * Math.cos(a + 0.6), y + 10 * Math.sin(a + 0.6)); g.stroke(); } }), 0.6] as const,
  wrap: () => [mk("wrap", 256, 256, (g, R) => { g.fillStyle = "#eef1f2"; g.fillRect(0, 0, 256, 256); speck(g, R, 256, 256, 3000, ["#d4d9dc", "#ffffff"], 0.5, 2);
    g.strokeStyle = "rgba(180,190,195,0.35)"; for (let i = 0; i < 12; i++) { g.beginPath(); g.moveTo(0, R() * 256); g.bezierCurveTo(80, R() * 256, 170, R() * 256, 256, R() * 256); g.stroke(); } }), 1.5] as const,
  drywall: () => [mk("drywall", 256, 256, (g, R) => { g.fillStyle = "#ecebe6"; g.fillRect(0, 0, 256, 256); speck(g, R, 256, 256, 2500, ["#dcdad3", "#f7f6f2"], 0.5, 2); }), 1.2] as const,
};
export type TexKey = keyof typeof TEXS;

/** box with world-scaled UVs (texture tiles every `tile` metres on every face) */
export const boxGeo = (s: V3, tile: number) => { const g = new THREE.BoxGeometry(...s); const uv = g.getAttribute("uv") as THREE.BufferAttribute; const [x, y, z] = s;
  const dims: [number, number][] = [[z, y], [z, y], [x, z], [x, z], [x, y], [x, y]];
  for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) { const i = f * 4 + k; uv.setXY(i, uv.getX(i) * dims[f][0] / tile, uv.getY(i) * dims[f][1] / tile); } uv.needsUpdate = true; return g; };
export const TBox: React.FC<{ s: V3; p?: V3; r?: V3; t: TexKey; tint?: string; rough?: number; bump?: number; o?: number; col?: string; cast?: boolean; uvRot?: boolean }> = ({ s, p, r, t, tint = "#ffffff", rough = 0.85, bump = 0, o, col, cast = true }) => {
  const [tex, tile] = (TEXS[t] as (c?: string) => readonly [THREE.Texture, number])(col);
  const g = useMemo(() => boxGeo(s, tile), [s[0], s[1], s[2], tile]);
  return <mesh geometry={g} position={p} rotation={r} castShadow={cast} receiveShadow>
    <meshStandardMaterial map={tex} color={tint} roughness={rough} bumpMap={bump ? tex : undefined} bumpScale={bump} transparent={o !== undefined} opacity={o ?? 1} /></mesh>;
};

/** image-based lighting: neutral studio reflections for all PBR materials */
export const Env: React.FC<{ i?: number }> = ({ i = 0.6 }) => { const { gl, scene } = useThree();
  useMemo(() => { const pm = new THREE.PMREMGenerator(gl); const rt = pm.fromScene(new (RoomEnvironment as unknown as new () => THREE.Scene)(), 0.04); scene.environment = rt.texture; (scene as unknown as { environmentIntensity: number }).environmentIntensity = i; }, [gl, scene, i]);
  useLayoutEffect(() => { gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 1.0; gl.shadowMap.type = THREE.PCFSoftShadowMap; }, [gl]);
  return null; };

// ---------- the house ----------
export const H = { HX: 5, HZ: 4, FTG: -2.6, FTOP: 0.4, DECK: 0.66, WH: 2.6, RISE: 2.2, OV: 0.45 };
const LUM = "#d9b98a";
type Op = { x: number; w: number; y0: number; y1: number; door?: boolean };
const WallFrame: React.FC<{ len: number; h: number; ops: Op[] }> = ({ len, h, ops }) => { const xs: number[] = []; for (let x = 0; x <= len + 1e-3; x += 0.406) xs.push(Math.min(x, len - 0.02)); xs.push(len - 0.02);
  return <group>
    <TBox s={[len, 0.04, 0.14]} p={[len / 2, 0.02, 0]} t="lumber" /><TBox s={[len, 0.08, 0.14]} p={[len / 2, h - 0.04, 0]} t="lumber" />
    {xs.map((x, i) => { const hit = ops.find((o) => x > o.x - o.w / 2 - 0.02 && x < o.x + o.w / 2 + 0.02); if (hit) return <group key={i}>
      {!hit.door && <TBox s={[0.04, hit.y0 - 0.04, 0.14]} p={[x + 0.02, 0.04 + (hit.y0 - 0.04) / 2, 0]} t="lumber" />}
      <TBox s={[0.04, h - 0.08 - hit.y1 - 0.2, 0.14]} p={[x + 0.02, hit.y1 + 0.2 + (h - 0.08 - hit.y1 - 0.2) / 2, 0]} t="lumber" /></group>;
      return <TBox key={i} s={[0.04, h - 0.12, 0.14]} p={[x + 0.02, h / 2, 0]} t="lumber" />; })}
    {ops.map((o, i) => <group key={i}><TBox s={[o.w + 0.1, 0.2, 0.14]} p={[o.x, o.y1 + 0.1, 0]} t="lumber" />{!o.door && <TBox s={[o.w + 0.1, 0.04, 0.14]} p={[o.x, o.y0 - 0.02, 0]} t="lumber" />}</group>)}
  </group>; };
/** exterior skin with openings (siding), plus window/door units */
const Skin: React.FC<{ len: number; h: number; ops: Op[]; col: string; layer?: "siding" | "osb" | "wrap" }> = ({ len, h, ops, col, layer = "siding" }) => {
  const [tex, tile] = layer === "siding" ? TEXS.siding(col) : layer === "osb" ? TEXS.osb() : TEXS.wrap();
  const geo = useMemo(() => { const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(len, 0); sh.lineTo(len, h); sh.lineTo(0, h); sh.lineTo(0, 0);
    ops.forEach((o) => { const p = new THREE.Path(); p.moveTo(o.x - o.w / 2, o.y0); p.lineTo(o.x - o.w / 2, o.y1); p.lineTo(o.x + o.w / 2, o.y1); p.lineTo(o.x + o.w / 2, o.y0); p.lineTo(o.x - o.w / 2, o.y0); sh.holes.push(p); });
    const g = new THREE.ExtrudeGeometry(sh, { depth: 0.025, bevelEnabled: false }); const uv = g.getAttribute("uv") as THREE.BufferAttribute;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / tile, uv.getY(i) / tile); uv.needsUpdate = true; return g; }, [len, h, tile, JSON.stringify(ops)]);
  return <mesh geometry={geo} castShadow receiveShadow><meshStandardMaterial map={tex} bumpMap={layer === "siding" ? tex : undefined} bumpScale={0.6} roughness={0.75} /></mesh>; };
const Unit: React.FC<{ o: Op; lit?: number }> = ({ o, lit = 0 }) => { const t = 0.07, cx = o.x, cy = (o.y0 + o.y1) / 2, w = o.w, hh = o.y1 - o.y0;
  return <group position={[0, 0, 0.03]}>
    {[[cx, o.y1 + t / 2, w + 2 * t, t], [cx, o.y0 - t / 2, w + 2 * t, t], [cx - w / 2 - t / 2, cy, t, hh], [cx + w / 2 + t / 2, cy, t, hh]].map(([x, y, a, b], i) =>
      (o.door && i === 1) ? null : <mesh key={i} position={[x, y, 0.02]} castShadow><boxGeometry args={[a, b, 0.06]} /><meshStandardMaterial color="#f4f2ec" roughness={0.5} /></mesh>)}
    {o.door ? <group><mesh position={[cx, cy, -0.02]} castShadow><boxGeometry args={[w, hh, 0.05]} /><meshStandardMaterial color="#7a2a22" roughness={0.45} /></mesh>
      <mesh position={[cx + w * 0.35, cy, 0.02]}><sphereGeometry args={[0.035, 16, 12]} /><meshStandardMaterial color="#d8b25a" metalness={1} roughness={0.25} /></mesh></group>
      : <group><mesh position={[cx, cy, -0.03]}><boxGeometry args={[w, hh, 0.01]} /><meshStandardMaterial color={lit ? "#ffd28a" : "#9fb6c4"} emissive={lit ? "#ffb85a" : "#000"} emissiveIntensity={lit} metalness={0.1} roughness={0.04} envMapIntensity={1.6} /></mesh>
        <mesh position={[cx, cy, -0.015]}><boxGeometry args={[0.035, hh, 0.03]} /><meshStandardMaterial color="#f4f2ec" /></mesh><mesh position={[cx, cy, -0.015]}><boxGeometry args={[w, 0.035, 0.03]} /><meshStandardMaterial color="#f4f2ec" /></mesh></group>}
  </group>; };
const Truss: React.FC<{ span: number; rise: number }> = ({ span, rise }) => { const h = span / 2, w = 0.04, d = 0.09;
  return <group>
    <Beam a={[0, 0.05, -h]} b={[0, 0.05, h]} w={w} d={d} c={LUM} /><Beam a={[0, 0.05, -h]} b={[0, rise, 0]} w={w} d={d} c={LUM} /><Beam a={[0, 0.05, h]} b={[0, rise, 0]} w={w} d={d} c={LUM} />
    {[[-h / 2, 0], [h / 2, 0], [-h / 4, -h / 2], [h / 4, h / 2]].map(([a, b], i) => <Beam key={i} a={[0, 0.05, b]} b={[0, rise * (1 - Math.abs(a) / h), a]} w={w * 0.9} d={d * 0.8} c="#cfae7c" />)}
  </group>; };

export const FRONT: Op[] = [{ x: 2.2, w: 1.4, y0: 1.0, y1: 2.2 }, { x: 5.0, w: 1.0, y0: 0.0, y1: 2.1, door: true }, { x: 7.8, w: 1.4, y0: 1.0, y1: 2.2 }];
const SIDE: Op[] = [{ x: 3.9, w: 1.2, y0: 1.0, y1: 2.1 }]; const BACK: Op[] = [{ x: 3.0, w: 1.2, y0: 1.0, y1: 2.1 }, { x: 7.0, w: 1.2, y0: 1.0, y1: 2.1 }];

/** e: explode amount 0..1 (vertical layer separation + skins pulled outwards) */
export const ExplodedHouse: React.FC<{ e: number; sidingC?: string; lit?: number; basement?: boolean; gap?: number }> = ({ e, sidingC = "#9db0b8", lit = 0, basement = true, gap = 1 }) => {
  const { HX, HZ, FTG, FTOP, DECK, WH, RISE, OV } = H; const L = (k: number) => e * k * gap; const out = e * 1.1 * gap;
  const walls: [V3, number, number, Op[]][] = [[[-HX, 0, HZ], 0, 2 * HX, FRONT], [[HX, 0, -HZ], Math.PI, 2 * HX, BACK], [[HX, 0, HZ - 0.07], Math.PI / 2, 2 * HZ - 0.14, SIDE], [[-HX, 0, -HZ + 0.07], -Math.PI / 2, 2 * HZ - 0.14, SIDE]];
  const halfL = Math.hypot(HZ + OV, RISE * (HZ + OV) / HZ); const ang = Math.atan2(RISE, HZ);
  const gableGeo = useMemo(() => { const s = new THREE.Shape(); s.moveTo(-HZ, 0); s.lineTo(HZ, 0); s.lineTo(0, RISE); s.lineTo(-HZ, 0); const g = new THREE.ExtrudeGeometry(s, { depth: 0.025, bevelEnabled: false });
    const uv = g.getAttribute("uv") as THREE.BufferAttribute; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 1.2, uv.getY(i) / 1.2); uv.needsUpdate = true; return g; }, []);
  return <group>
    {/* 1 foundation: footings, basement walls, slab */}
    {basement && <group>
      {[[0, HZ], [0, -HZ]].map(([x, z], i) => <group key={i}><TBox s={[2 * HX + 0.8, 0.3, 0.7]} p={[x, FTG + 0.15, z]} t="concrete" tint="#d6d6d2" /><TBox s={[2 * HX + 0.2, FTOP - FTG - 0.3, 0.22]} p={[x, (FTOP + FTG + 0.3) / 2, z]} t="concrete" /></group>)}
      {[[HX, 0], [-HX, 0]].map(([x, z], i) => <group key={i}><TBox s={[0.7, 0.3, 2 * HZ - 0.7]} p={[x, FTG + 0.15, z]} t="concrete" tint="#d6d6d2" /><TBox s={[0.22, FTOP - FTG - 0.3, 2 * HZ - 0.22]} p={[x, (FTOP + FTG + 0.3) / 2, z]} t="concrete" /></group>)}
      <TBox s={[2 * HX - 0.2, 0.1, 2 * HZ - 0.2]} p={[0, FTG + 0.35, 0]} t="concrete" tint="#c8c8c4" />
    </group>}
    {/* 2 floor system */}
    <group position={[0, L(1.3), 0]}>
      {Array.from({ length: 27 }, (_, i) => <TBox key={i} s={[0.045, 0.24, 2 * HZ - 0.05]} p={[-HX + 0.1 + i * 0.38, FTOP + 0.12, 0]} t="lumber" />)}
      {[-1, 1].map((d) => <TBox key={d} s={[2 * HX, 0.24, 0.045]} p={[0, FTOP + 0.12, d * (HZ - 0.03)]} t="lumber" />)}
      <TBox s={[2 * HX, 0.022, 2 * HZ]} p={[0, DECK - 0.011, 0]} t="osb" />
    </group>
    {/* 3 walls: framing + skins (sheathing, wrap, siding) pulled out */}
    <group position={[0, L(2.7), 0]}>
      {walls.map(([p, ry, len, ops], i) => <group key={i} position={[p[0], DECK, p[2]]} rotation={[0, ry, 0]}>
        <group position={[0, 0, -0.07]}><WallFrame len={len} h={WH} ops={ops} /></group>
        <group position={[0, 0, 0.0 + out * 0.35]}><Skin len={len} h={WH} ops={ops} col={sidingC} layer="osb" /></group>
        <group position={[0, 0, 0.03 + out * 0.7]}><Skin len={len} h={WH} ops={ops} col={sidingC} layer="wrap" /></group>
        <group position={[0, -0.32, 0.06 + out * 1.05]}><Skin len={len} h={WH + 0.32} ops={ops.map((o) => ({ ...o, y0: o.door ? 0.32 : o.y0 + 0.32, y1: o.y1 + 0.32 }))} col={sidingC} />{ops.map((o, k) => <group key={k} position={[0, 0.32, 0]}><Unit o={o} lit={lit} /></group>)}</group>
      </group>)}
    </group>
    {/* 4 trusses + gable ends */}
    <group position={[0, L(4.2), 0]}>
      {Array.from({ length: 17 }, (_, i) => <group key={i} position={[-HX + 0.08 + i * (2 * HX - 0.16) / 16, DECK + WH, 0]}><Truss span={2 * HZ + 0.25} rise={RISE} /></group>)}
      {[-1, 1].map((d) => <mesh key={d} geometry={gableGeo} position={[d * (HX + 0.09 + out * 1.05), DECK + WH, 0]} rotation={[0, d * Math.PI / 2, 0]} castShadow receiveShadow>
        <meshStandardMaterial map={TEXS.siding(sidingC)[0]} bumpMap={TEXS.siding(sidingC)[0]} bumpScale={0.6} roughness={0.75} side={THREE.DoubleSide} /></mesh>)}
    </group>
    {/* 5 roof: sheathing + shingles */}
    <group position={[0, L(5.6), 0]}>
      {[-1, 1].map((d) => <group key={d} position={[0, DECK + WH + RISE / 2 + 0.2, d * HZ / 2]} rotation={[d * ang, 0, 0]}>
        <TBox s={[2 * HX + 0.7, 0.02, halfL + 0.05]} p={[0, -0.02 - e * 0.25 * gap, d * 0.02]} t="osb" />
        <TBox s={[2 * HX + 0.8, 0.05, halfL + 0.1]} p={[0, 0.03, d * 0.03]} t="shingles" bump={0.8} rough={0.9} />
        <mesh position={[0, -0.04, d * (halfL / 2 + 0.06)]} castShadow><boxGeometry args={[2 * HX + 0.8, 0.18, 0.03]} /><meshStandardMaterial color="#f2f0ea" roughness={0.6} /></mesh>
      </group>)}
      <mesh position={[0, DECK + WH + RISE + 0.27, 0]} rotation={[0, 0, Math.PI / 2]} castShadow><cylinderGeometry args={[0.07, 0.07, 2 * HX + 0.8, 4]} /><meshStandardMaterial color="#35373b" roughness={0.9} /></mesh>
    </group>
  </group>; };

/** exploded wall section (layers along +z, inside -> outside) */
export const ExplodedWall: React.FC<{ e: number; sidingC?: string }> = ({ e, sidingC = "#9db0b8" }) => { const W = 2.4, Hh = 2.4, g = 0.45 * e; const xs = [0, 0.406, 0.812, 1.218, 1.624, 2.03, W - 0.04];
  return <group position={[-W / 2, 0, 0]}>
    <TBox s={[W, Hh, 0.013]} p={[W / 2 - 0.5 * g, Hh / 2, -0.09 - 2 * g]} t="drywall" />
    <mesh position={[W / 2 - 0.25 * g, Hh / 2, -0.078 - g]}><boxGeometry args={[W, Hh, 0.002]} /><meshPhysicalMaterial color="#e8f2f8" transparent opacity={0.4} roughness={0.15} transmission={0} clearcoat={1} /></mesh>
    <group>{xs.map((x, i) => <TBox key={i} s={[0.04, Hh - 0.12, 0.14]} p={[x + 0.02, Hh / 2, 0]} t="lumber" />)}
      <TBox s={[W, 0.04, 0.14]} p={[W / 2, 0.02, 0]} t="lumber" /><TBox s={[W, 0.08, 0.14]} p={[W / 2, Hh - 0.04, 0]} t="lumber" />
      {xs.slice(0, -1).map((x, i) => <TBox key={i} s={[(xs[i + 1] - x) - 0.045, Hh - 0.13, 0.13]} p={[x + 0.04 + ((xs[i + 1] - x) - 0.045) / 2, Hh / 2, 0.0]} t="insul" bump={0.9} rough={1} />)}
    </group>
    <TBox s={[W, Hh, 0.012]} p={[W / 2 + 0.25 * g, Hh / 2, 0.08 + g]} t="osb" />
    <TBox s={[W, Hh, 0.002]} p={[W / 2 + 0.5 * g, Hh / 2, 0.09 + 2 * g]} t="wrap" />
    <TBox s={[W, Hh, 0.02]} p={[W / 2 + 0.75 * g, Hh / 2, 0.11 + 3 * g]} t="siding" col={sidingC} bump={0.6} />
  </group>; };
