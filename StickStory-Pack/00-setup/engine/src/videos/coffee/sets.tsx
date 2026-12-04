// 3D sets for "The $6 Coffee That Cost Me $2,190".
import React, { useMemo } from "react";
import * as THREE from "three";
import { random } from "remotion";
import { useSec } from "../../styles/stickstory/core";
import { Ball, Box, Cup, CupPile, Cyl, INK, RBox, roundRect, Seg, TexPlane, V3, cl, Mat } from "./three";

const MONT = "Montserrat", KAL = "Kalam";

// ---------- small reusable pieces ----------
export const Floor: React.FC<{ c?: string; tex?: "tiles" | "wood" | "none"; size?: number; y?: number }> = ({ c = "#c9a37a", tex = "none", size = 40, y = 0 }) =>
  tex === "none" ? <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, y, 0]} receiveShadow><planeGeometry args={[size, size]} /><Mat c={c} r={0.85} /></mesh>
    : <TexPlane w={size} h={size} px={40} k={`floor${tex}${c}`} rotation={[-Math.PI / 2, 0, 0]} position={[0, y, 0]} shadow draw={(g, W, H) => {
      const n = tex === "tiles" ? size * 2 : 1; const s = W / n;
      if (tex === "tiles") for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = (i + j) % 2 ? "#efe2c8" : "#b8654a"; g.fillRect(i * s, j * s, s, s); }
      else { g.fillStyle = c; g.fillRect(0, 0, W, H); for (let i = 0; i < W; i += 28) { g.fillStyle = `rgba(60,30,10,${0.05 + random(`w${i}`) * 0.08})`; g.fillRect(i, 0, 2, H); } }
    }} />;
export const Wall: React.FC<{ w: number; h: number; p: V3; r?: V3; c: string; wains?: string }> = ({ w, h, p, r, c, wains }) => <group position={p} rotation={r}>
  <mesh receiveShadow><planeGeometry args={[w, h]} /><Mat c={c} r={0.95} /></mesh>
  {wains && <Box s={[w, 1.1, 0.06]} p={[0, -h / 2 + 0.55, 0.03]} c={wains} rough={0.8} />}
  {wains && <Box s={[w, 0.06, 0.1]} p={[0, -h / 2 + 1.12, 0.05]} c="#e9dcc0" />}
</group>;

/** window showing an outside: sky colour, ground strip, optional tree + weather particles */
export type Season = "spring" | "summer" | "autumn" | "winter" | "night" | "morning";
const SKY: Record<Season, [string, string]> = { spring: ["#bfe3f5", "#9fd18a"], summer: ["#7cc8f2", "#79b85a"], autumn: ["#f2c79a", "#c98a45"], winter: ["#d9e2ea", "#f4f7fa"], night: ["#16204a", "#2a3050"], morning: ["#ffd9a8", "#a7c98a"] };
const TREE: Record<Season, string> = { spring: "#f2b8c9", summer: "#4f9a4a", autumn: "#d9772f", winter: "#e8eef2", night: "#243a2a", morning: "#5fa35a" };
export const Window: React.FC<{ p: V3; r?: V3; w: number; h: number; season: Season; frame?: string; t0?: number }> = ({ p, r, w, h, season, frame = "#f4eee2", t0 = 0 }) => {
  const { s } = useSec(); const [sky, gr] = SKY[season]; const ts = s - t0;
  const parts = season === "spring" || season === "autumn" || season === "winter" ? Array.from({ length: 26 }, (_, i) => {
    const sp = season === "winter" ? 0.35 : 0.5; const y = h / 2 - (((random(`py${i}`) * h + ts * sp * (0.6 + random(`ps${i}`))) % h));
    const x = -w / 2 + random(`px${i}`) * w + Math.sin(ts * 1.3 + i) * 0.08; return <Ball key={i} rad={season === "winter" ? 0.025 : 0.02} p={[x, y, -0.25]} s={season === "winter" ? undefined : [1.4, 0.6, 1]} c={season === "winter" ? "#ffffff" : TREE[season]} cast={false} e={season === "winter" ? "#ffffff" : undefined} ei={0.4} />;
  }) : null;
  return <group position={p} rotation={r}>
    <mesh position={[0, 0, -0.6]}><planeGeometry args={[w * 1.6, h * 1.6]} /><meshBasicMaterial color={sky} /></mesh>
    <mesh position={[0, -h * 0.35, -0.55]}><planeGeometry args={[w * 1.6, h * 0.5]} /><meshBasicMaterial color={gr} /></mesh>
    {season === "night" && Array.from({ length: 9 }, (_, i) => <group key={i} position={[-w / 2 + (i + 0.5) * (w / 9), -h / 2 + 0.3 + random(`bh${i}`) * h * 0.5, -0.5]}>
      <mesh><planeGeometry args={[w / 10, 0.6 + random(`bh${i}`) * h]} /><meshBasicMaterial color="#0d1330" /></mesh>
      {Array.from({ length: 4 }, (_, j) => random(`bw${i}${j}`) > 0.4 ? <mesh key={j} position={[(j % 2 - 0.5) * 0.08, 0.1 + Math.floor(j / 2) * 0.16, 0.01]}><planeGeometry args={[0.04, 0.06]} /><meshBasicMaterial color="#ffcf73" /></mesh> : null)}</group>)}
    {season === "summer" && <mesh position={[w * 0.3, h * 0.3, -0.5]}><circleGeometry args={[0.18, 24]} /><meshBasicMaterial color="#fff3b0" /></mesh>}
    {season !== "night" && <group position={[-w * 0.18, -h * 0.25, -0.45]}><Cyl rt={0.05} h={h * 0.7} p={[0, 0, 0]} c="#6b4a33" cast={false} /><Ball rad={h * 0.28} p={[0, h * 0.35, 0]} c={TREE[season]} cast={false} /><Ball rad={h * 0.2} p={[h * 0.22, h * 0.25, 0.02]} c={TREE[season]} cast={false} /></group>}
    {parts}
    {/* glass + frame */}
    <mesh><planeGeometry args={[w, h]} /><meshStandardMaterial color="#cfe6ff" transparent opacity={0.08} roughness={0.05} /></mesh>
    {[[0, h / 2, w + 0.12, 0.1], [0, -h / 2, w + 0.12, 0.1], [0, 0, w, 0.05]].map(([x, y, ww, hh], i) => <Box key={i} s={[ww, hh, 0.12]} p={[x, y, 0]} c={frame} />)}
    {[[-w / 2, 0], [w / 2, 0], [0, 0]].map(([x], i) => <Box key={`v${i}`} s={[i === 2 ? 0.05 : 0.1, h, 0.12]} p={[x, 0, 0]} c={frame} />)}
    <Box s={[w + 0.3, 0.06, 0.3]} p={[0, -h / 2 - 0.06, 0.12]} c={frame} />
  </group>;
};
export const Plant: React.FC<{ p: V3; sc?: number }> = ({ p, sc = 1 }) => <group position={p} scale={sc}>
  <Cyl rt={0.16} rb={0.12} h={0.3} p={[0, 0.15, 0]} c="#c76f43" />
  {Array.from({ length: 7 }, (_, i) => { const a = (i / 7) * Math.PI * 2; return <mesh key={i} position={[Math.cos(a) * 0.1, 0.5, Math.sin(a) * 0.1]} rotation={[Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5]} scale={[0.6, 1.6, 0.25]} castShadow><sphereGeometry args={[0.12, 12, 10]} /><Mat c={i % 2 ? "#4f9a4a" : "#3d7f3c"} /></mesh>; })}
</group>;
export const Lamp: React.FC<{ p: V3; on?: boolean; c?: string; i?: number }> = ({ p, on = true, c = "#ffcf8a", i = 6 }) => <group position={p}>
  <Seg a={[0, 0, 0]} b={[0, 1.2, 0]} rad={0.008} c={INK} />
  <mesh position={[0, -0.12, 0]} castShadow><coneGeometry args={[0.26, 0.26, 24, 1, true]} /><meshStandardMaterial color="#2f4f46" side={THREE.DoubleSide} roughness={0.6} /></mesh>
  <Ball rad={0.07} p={[0, -0.2, 0]} c="#fff4d6" e="#ffd58a" ei={on ? 3 : 0} cast={false} />
  {on && <pointLight position={[0, -0.35, 0]} color={c} intensity={i} distance={7} decay={1.6} />}
</group>;

// ---------- CAFÉ interior ----------
export const MenuBoard: React.FC<{ p: V3 }> = ({ p }) => <TexPlane w={2.6} h={1.3} px={300} k="menu" position={p} emissive={0.15} draw={(g, W, H) => {
  g.fillStyle = "#23302b"; g.fillRect(0, 0, W, H); g.strokeStyle = "#b5793f"; g.lineWidth = 18; g.strokeRect(9, 9, W - 18, H - 18);
  g.fillStyle = "#f4ead2"; g.font = `700 64px ${KAL}`; g.textAlign = "center"; g.fillText("~ Daily Grind ~", W / 2, 90);
  const rows = [["Espresso", "3.50"], ["Americano", "4.25"], ["Latte", "5.50"], ["OAT LATTE (L)", "6.00"], ["Muffin", "3.75"]];
  g.textAlign = "left"; rows.forEach(([a, b], i) => { const y = 160 + i * 52; g.font = `${i === 3 ? 800 : 700} ${i === 3 ? 44 : 40}px ${i === 3 ? MONT : KAL}`; g.fillStyle = i === 3 ? "#ffcf5a" : "#f4ead2"; g.fillText(a, 70, y); g.textAlign = "right"; g.fillText(`$${b}`, W - 70, y); g.textAlign = "left"; });
}} />;
export const Espresso: React.FC<{ p: V3; gold?: boolean; steam?: number }> = ({ p, gold, steam = 0 }) => { const { s } = useSec(); const body = gold ? "#d9b154" : "#c9ccd2";
  return <group position={p}>
    <RBox s={[1.0, 0.55, 0.55]} p={[0, 0.3, 0]} c={body} metal={0.85} rough={0.25} rad={0.06} />
    <RBox s={[1.04, 0.08, 0.6]} p={[0, 0.6, 0]} c={gold ? "#b08a35" : "#9aa0a8"} metal={0.8} rough={0.3} />
    {[-0.25, 0.25].map((x) => <group key={x} position={[x, 0.16, 0.3]}><Cyl rt={0.07} h={0.08} p={[0, 0, 0]} c="#2b2a2e" metal={0.6} rough={0.3} /><Seg a={[0, -0.02, 0]} b={[0, -0.02, 0.18]} rad={0.015} c="#1d1c20" /></group>)}
    <Seg a={[0.45, 0.35, 0.2]} b={[0.52, 0.05, 0.32]} rad={0.012} c="#cfd3d8" />
    {[-0.3, -0.1, 0.1, 0.3].map((x) => <Cup key={x} p={[x, 0.64, 0]} lid={false} sleeve="#f7f3ea" sc={0.8} />)}
    {gold && <TexPlane w={0.62} h={0.18} px={600} k="plaque" position={[0, 0.34, 0.281]} draw={(g, W, H) => {
      const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#f8e1a0"); gr.addColorStop(1, "#b9882e"); g.fillStyle = gr; roundRect(g, 0, 0, W, H, 18); g.fill();
      g.strokeStyle = "#7a5a1e"; g.lineWidth = 6; roundRect(g, 6, 6, W - 12, H - 12, 14); g.stroke();
      g.fillStyle = "#4a3410"; g.textAlign = "center"; g.font = `800 26px ${MONT}`; g.fillText("MADE POSSIBLE BY", W / 2, 44); g.font = `900 46px ${MONT}`; g.fillText("FINN", W / 2, 92);
    }} />}
    {steam > 0 && Array.from({ length: 8 }, (_, i) => { const u = ((s * 0.7 + i / 8) % 1); return <Ball key={i} rad={0.05 + u * 0.08} p={[0.5 + Math.sin(i * 2 + s) * 0.05, 0.1 + u * 0.8, 0.35]} c="#ffffff" o={(1 - u) * 0.35 * steam} cast={false} />; })}
  </group>; };
export const Reader: React.FC<{ p: V3; ok?: boolean }> = ({ p, ok }) => <group position={p} rotation={[-0.5, 0, 0]}>
  <RBox s={[0.2, 0.3, 0.05]} c="#26282e" rad={0.02} />
  <mesh position={[0, 0.06, 0.026]}><planeGeometry args={[0.15, 0.1]} /><meshStandardMaterial color={ok ? "#2fae5f" : "#1b2b3a"} emissive={ok ? "#2fae5f" : "#28456a"} emissiveIntensity={1.2} /></mesh>
</group>;
export const Cafe: React.FC<{ season?: Season; t0?: number; gold?: boolean; steam?: number; readerOk?: boolean; extraCups?: number }> = ({ season = "morning", t0 = 0, gold, steam = 0, readerOk }) => <group>
  <Floor tex="tiles" size={14} />
  <Wall w={14} h={5} p={[0, 2.5, -3.2]} c="#e9d6b4" wains="#2f5d50" />
  <Wall w={10} h={5} p={[-5, 2.5, 1.5]} r={[0, Math.PI / 2, 0]} c="#e2cda8" wains="#2f5d50" />
  <MenuBoard p={[-0.6, 3.1, -3.15]} />
  <Window p={[2.9, 2.35, -3.15]} w={1.9} h={1.6} season={season} t0={t0} />
  {/* shelves */}
  {[1.9, 2.4].map((y) => <group key={y}><Box s={[1.6, 0.05, 0.3]} p={[-3.4, y, -3.0]} c="#8a5a3a" />{[-3.95, -3.65, -3.35, -3.05, -2.75].map((x, i) => <Cyl key={x} rt={0.07} h={0.13} p={[x, y + 0.09, -3.0]} c={["#e07a5f", "#f2cc8f", "#81b29a", "#3d405b", "#f4f1de"][(i + (y > 2 ? 2 : 0)) % 5]} />)}</group>)}
  {/* counter */}
  <RBox s={[4.6, 1.05, 0.9]} p={[0, 0.525, -1.3]} c="#7a4a2c" rad={0.04} />
  {Array.from({ length: 11 }, (_, i) => <Box key={i} s={[0.02, 0.9, 0.02]} p={[-2.2 + i * 0.44, 0.5, -0.84]} c="#5e381f" cast={false} />)}
  <RBox s={[4.8, 0.07, 1.0]} p={[0, 1.085, -1.3]} c="#f1ece4" rough={0.3} rad={0.02} />
  <Espresso p={[-1.5, 1.12, -1.45]} gold={gold} steam={steam} />
  <Reader p={[0.85, 1.28, -1.0]} ok={readerOk} />
  {/* pastry dome */}
  <group position={[1.75, 1.12, -1.35]}><Cyl rt={0.3} h={0.03} p={[0, 0.015, 0]} c="#f1ece4" /><mesh position={[0, 0.03, 0]}><sphereGeometry args={[0.28, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color="#e8f4ff" transparent opacity={0.25} roughness={0.05} /></mesh>
    {[[-0.1, 0], [0.1, 0.05], [0, -0.1]].map(([x, z], i) => <Ball key={i} rad={0.07} p={[x, 0.08, z]} s={[1, 0.8, 1]} c="#b5793f" />)}</group>
  <Lamp p={[-1.4, 3.6, -1.3]} /><Lamp p={[1.4, 3.6, -1.3]} />
  <Plant p={[4.2, 0, -2.6]} sc={1.4} />
  {/* door (right) with bell */}
  <group position={[5.2, 0, 0.5]} rotation={[0, -Math.PI / 2, 0]}><RBox s={[1.1, 2.4, 0.08]} p={[0, 1.2, 0]} c="#2f5d50" rad={0.03} /><mesh position={[0, 1.55, 0.05]}><planeGeometry args={[0.8, 1.0]} /><meshStandardMaterial color="#ffe6b8" emissive="#ffe6b8" emissiveIntensity={0.6} /></mesh>
    <Ball rad={0.06} p={[0.35, 2.5, 0.12]} c="#d9b154" metal={0.8} rough={0.3} /></group>
</group>;

// ---------- STREET (morning) ----------
const Stripes: React.FC<{ p: V3; w: number; d: number }> = ({ p, w, d }) => <TexPlane w={w} h={d} px={120} k={`awn${w}`} position={p} rotation={[-0.55, 0, 0]} draw={(g, W, H) => { for (let i = 0; i < 12; i++) { g.fillStyle = i % 2 ? "#f4ead2" : "#2f5d50"; g.fillRect((i * W) / 12, 0, W / 12 + 1, H); } }} />;
export const Building: React.FC<{ p: V3; w: number; h: number; c: string; seed: string }> = ({ p, w, h, c, seed }) => <group position={p}>
  <Box s={[w, h, 1.5]} p={[0, h / 2, -0.75]} c={c} rough={0.9} />
  {Array.from({ length: Math.floor(w / 0.9) * Math.floor((h - 2.8) / 1.1) }, (_, i) => { const cols = Math.floor(w / 0.9); const x = -w / 2 + 0.45 + (i % cols) * 0.9 + (w - cols * 0.9) / 2, y = 3.3 + Math.floor(i / cols) * 1.1;
    return <group key={i} position={[x, y, 0.01]}><Box s={[0.5, 0.7, 0.04]} c="#f4eee2" cast={false} /><Box s={[0.42, 0.62, 0.05]} c={random(`${seed}${i}`) > 0.7 ? "#ffe0a3" : "#6f8fb0"} e={random(`${seed}${i}`) > 0.7 ? "#ffcf73" : undefined} ei={0.3} cast={false} /></group>; })}
  <Box s={[w + 0.1, 0.15, 1.6]} p={[0, h, -0.75]} c="#00000022" />
</group>;
export const Tree: React.FC<{ p: V3; c?: string }> = ({ p, c = "#5fa35a" }) => <group position={p}><Cyl rt={0.08} rb={0.12} h={1.8} p={[0, 0.9, 0]} c="#6b4a33" /><Ball rad={0.75} p={[0, 2.2, 0]} c={c} /><Ball rad={0.55} p={[0.45, 1.9, 0.2]} c={c} /><Ball rad={0.5} p={[-0.45, 2.0, -0.1]} c={c} /></group>;
export const Street: React.FC<{ open?: number }> = ({ open = 0 }) => <group>
  <Floor c="#7d8691" size={60} />
  <Box s={[60, 0.16, 4]} p={[0, 0.08, -1]} c="#cfc6b8" rough={0.95} />
  <Box s={[60, 0.18, 0.2]} p={[0, 0.09, 1.0]} c="#b0a796" />
  {/* café facade */}
  <group position={[0, 0, -3]}>
    <Box s={[5, 3.2, 1.5]} p={[0, 1.6, -0.75]} c="#2f5d50" rough={0.8} />
    <Box s={[5, 1.6, 1.5]} p={[0, 4.0, -0.75]} c="#e9d6b4" />
    {Array.from({ length: 4 }, (_, i) => <group key={i} position={[-1.8 + i * 1.2, 4.0, 0.01]}><Box s={[0.6, 0.8, 0.04]} c="#f4eee2" cast={false} /><Box s={[0.52, 0.72, 0.05]} c="#8fb0cf" cast={false} /></group>)}
    <mesh position={[-1.2, 1.55, 0.02]}><planeGeometry args={[2.4, 1.7]} /><meshStandardMaterial color="#ffd89a" emissive="#ffc46b" emissiveIntensity={0.55} roughness={0.2} /></mesh>
    {/* silhouettes of tables in window */}
    <Box s={[0.6, 0.05, 0.05]} p={[-1.4, 1.1, 0.04]} c="#5e381f" cast={false} /><Cup p={[-1.5, 1.12, 0.05]} sc={1.2} />
    <group position={[1.35, 0, 0.05]} rotation={[0, -open * 1.4, 0]}><group position={[0.5, 0, 0]}><RBox s={[1.0, 2.3, 0.08]} p={[0, 1.15, 0]} c="#23463d" rad={0.03} /><mesh position={[0, 1.5, 0.05]}><planeGeometry args={[0.7, 1.0]} /><meshStandardMaterial color="#ffe6b8" emissive="#ffd08a" emissiveIntensity={0.5} /></mesh><Ball rad={0.04} p={[0.38, 1.1, 0.08]} c="#d9b154" metal={0.8} /></group></group>
    <Stripes p={[0, 3.05, 0.55]} w={5.2} d={1.3} />
    <TexPlane w={2.8} h={0.55} px={300} k="cafesign" position={[0, 3.55, 1.0]} draw={(g, W, H) => { g.fillStyle = "#f4ead2"; roundRect(g, 0, 0, W, H, 30); g.fill(); g.fillStyle = "#2f5d50"; g.font = `700 112px ${KAL}`; g.textAlign = "center"; g.fillText("Daily Grind", W / 2, H * 0.73); }} />
    <group position={[-2.1, 0.16, 0.9]}><TexPlane w={0.6} h={0.9} px={300} k="aboard" position={[0, 0.5, 0]} rotation={[-0.15, 0.3, 0]} draw={(g, W, H) => { g.fillStyle = "#23302b"; g.fillRect(0, 0, W, H); g.fillStyle = "#f4ead2"; g.font = `700 40px ${KAL}`; g.textAlign = "center"; g.fillText("TODAY:", W / 2, 70); g.font = `800 34px ${MONT}`; g.fillStyle = "#ffcf5a"; g.fillText("OAT LATTE", W / 2, 140); g.font = `900 64px ${MONT}`; g.fillText("$6", W / 2, 220); }} /></group>
  </group>
  <Building p={[-5.4, 0, -3]} w={5.6} h={7} c="#d98c6a" seed="b1" />
  <Building p={[5.6, 0, -3]} w={6} h={6.2} c="#9fb3c8" seed="b2" />
  <Building p={[-11.4, 0, -3.5]} w={6} h={8} c="#e8c77e" seed="b3" />
  <Building p={[11.8, 0, -3.5]} w={6} h={7.5} c="#c58aa0" seed="b4" />
  <Tree p={[-3.4, 0.16, -1.3]} /><Tree p={[4.0, 0.16, -1.3]} c="#6faf5f" />
  <group position={[2.8, 0.16, 0.6]}><Cyl rt={0.05} h={3.4} p={[0, 1.7, 0]} c="#2b3a44" metal={0.5} /><Ball rad={0.16} p={[0, 3.45, 0]} c="#fff4d6" e="#ffe3a8" ei={0.3} /></group>
</group>;

// ---------- APARTMENT (night) with cup mountain ----------
export const cupMound = (n: number, cx: number, cz: number, rad: number, hgt: number, seed: string, holeR = 0) => {
  const out: { p: V3; r: V3; s?: number }[] = [];
  for (let i = 0; i < n; i++) {
    const a = random(`${seed}a${i}`) * Math.PI * 2, rr = Math.sqrt(random(`${seed}r${i}`)) * rad; if (rr < holeR) continue;
    const y = Math.max(0.06, hgt * (1 - (rr / rad) ** 1.6) * (0.75 + 0.25 * random(`${seed}y${i}`)));
    out.push({ p: [cx + Math.cos(a) * rr, y, cz + Math.sin(a) * rr], r: [(random(`${seed}x${i}`) - 0.5) * 3, random(`${seed}q${i}`) * 6, (random(`${seed}z${i}`) - 0.5) * 3], s: 1.6 });
  }
  return out;
};
export const Apartment: React.FC<{ cups?: number }> = ({ cups = 0 }) => { const items = useMemo(() => cupMound(cups, 0, 0, 2.2, 1.15, "apt"), [cups]);
  return <group>
    <Floor tex="wood" c="#8a5a3a" size={16} />
    <Wall w={16} h={5} p={[0, 2.5, -3]} c="#34406e" />
    <Wall w={10} h={5} p={[-5, 2.5, 1.5]} r={[0, Math.PI / 2, 0]} c="#2e3963" />
    <Window p={[2.4, 2.4, -2.95]} w={2.2} h={1.8} season="night" />
    {/* couch */}
    <group position={[-2.8, 0, -2.2]}><RBox s={[2.4, 0.5, 0.9]} p={[0, 0.35, 0]} c="#8a4a5a" rad={0.12} /><RBox s={[2.4, 0.8, 0.25]} p={[0, 0.8, -0.35]} c="#7a3e4e" rad={0.1} /><RBox s={[0.25, 0.65, 0.9]} p={[-1.2, 0.55, 0]} c="#7a3e4e" rad={0.1} /><RBox s={[0.25, 0.65, 0.9]} p={[1.2, 0.55, 0]} c="#7a3e4e" rad={0.1} /></group>
    {/* floor lamp */}
    <group position={[-4.3, 0, -2.4]}><Cyl rt={0.2} h={0.04} p={[0, 0.02, 0]} c={INK} /><Cyl rt={0.02} h={1.7} p={[0, 0.85, 0]} c={INK} /><mesh position={[0, 1.8, 0]} castShadow><cylinderGeometry args={[0.18, 0.3, 0.35, 24, 1, true]} /><meshStandardMaterial color="#f4d9a0" emissive="#ffb85a" emissiveIntensity={0.9} side={THREE.DoubleSide} /></mesh><pointLight position={[0, 1.7, 0.2]} color="#ffb766" intensity={9} distance={9} decay={1.5} /></group>
    <CupPile items={items} />
  </group>; };

// ---------- OFFICE with cup tower ----------
export const towerItems = (n: number) => { // pyramid rows on desk, base 8
  const out: { p: V3; r: V3 }[] = []; let row = 0, left = n;
  while (left > 0 && row < 14) { const cnt = Math.max(1, 9 - Math.floor(row / 2)); const k = Math.min(cnt, left);
    for (let i = 0; i < k; i++) out.push({ p: [(i - (cnt - 1) / 2) * 0.115 + (row % 2) * 0.03, row * 0.17, (row % 2) * 0.02], r: [0, i * 0.7 + row, 0] }); left -= k; row++; }
  return out;
};
export const Office: React.FC<{ cups?: number; drop?: number; screen?: "sheet" | "calc"; calcT?: number; season?: Season; t0?: number; chair?: boolean }> = ({ cups = 0, drop = 0, screen = "sheet", calcT = 0, season = "summer", t0 = 0, chair = true }) => {
  const items = useMemo(() => towerItems(cups), [cups]);
  const d = items.length ? items[items.length - 1] : null;
  return <group>
    <Floor c="#9aa3ad" size={20} />
    <Wall w={20} h={5} p={[0, 2.5, -2.6]} c="#dfe3e6" />
    <Window p={[-3.2, 2.5, -2.55]} w={2.2} h={1.6} season={season} t0={t0} />
    {/* cubicle panels */}
    <Box s={[0.08, 1.5, 2.4]} p={[-1.9, 0.75, -1.2]} c="#7c8b9c" rough={1} /><Box s={[0.08, 1.5, 2.4]} p={[1.9, 0.75, -1.2]} c="#7c8b9c" rough={1} /><Box s={[3.8, 1.5, 0.08]} p={[0, 0.75, -2.4]} c="#7c8b9c" rough={1} />
    {/* desk */}
    <RBox s={[3.4, 0.07, 1.3]} p={[0, 0.78, -1.6]} c="#c9a37a" rad={0.02} />
    {[[-1.6, -2.15], [1.6, -2.15], [-1.6, -1.05], [1.6, -1.05]].map(([x, z], i) => <Box key={i} s={[0.06, 0.76, 0.06]} p={[x, 0.38, z]} c="#555" />)}
    {/* monitor */}
    <group position={[-0.55, 0.82, -1.9]}><Box s={[0.08, 0.35, 0.08]} p={[0, 0.17, 0]} c="#2b2a2e" /><RBox s={[1.1, 0.68, 0.06]} p={[0, 0.66, 0]} c="#1d1c20" rad={0.03} />
      <TexPlane w={1.0} h={0.58} px={500} k={`scr${screen}`} position={[0, 0.66, 0.035]} emissive={0.9} draw={(g, W, H) => {
        g.fillStyle = "#f4f6f8"; g.fillRect(0, 0, W, H);
        if (screen === "sheet") { g.strokeStyle = "#c9d2db"; for (let x = 0; x < W; x += 60) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); } for (let y = 0; y < H; y += 26) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); } g.fillStyle = "#2fae5f"; g.fillRect(0, 0, W, 26); }
      }} /></group>
    <Plant p={[1.3, 0.82, -2.0]} sc={0.7} />
    {/* tower of cups */}
    <group position={[0.75, 0.815, -1.55]}><CupPile items={items.map((it) => ({ ...it, p: [it.p[0], it.p[1] + 0.09, it.p[2]] as V3 }))} /></group>
    {drop > 0 && d && null}
    {/* chair */}
    {chair && <group position={[0, 0, -0.3]}><Cyl rt={0.3} h={0.05} p={[0, 0.03, 0]} c={INK} /><Cyl rt={0.03} h={0.45} p={[0, 0.25, 0]} c="#444" /><RBox s={[0.6, 0.1, 0.55]} p={[0, 0.5, 0]} c="#3d4a5c" rad={0.05} /><RBox s={[0.6, 0.7, 0.1]} p={[0, 0.9, 0.28]} c="#3d4a5c" rad={0.05} /></group>}
    {void calcT}
  </group>;
};

// ---------- HOME KITCHEN (morning) ----------
export const CoffeeMaker: React.FC<{ p: V3; fill: number; shake?: number; drip?: boolean }> = ({ p, fill, shake = 0, drip }) => { const { s } = useSec(); const j = shake ? Math.sin(s * 60) * 0.008 * shake : 0;
  return <group position={[p[0] + j, p[1], p[2]]}>
    <RBox s={[0.5, 0.75, 0.45]} p={[0, 0.42, -0.05]} c="#1f1f24" rad={0.05} rough={0.4} />
    <RBox s={[0.52, 0.12, 0.55]} p={[0, 0.78, 0.02]} c="#2b2b31" rad={0.04} />
    <RBox s={[0.5, 0.06, 0.45]} p={[0, 0.03, 0.05]} c="#2b2b31" rad={0.02} />
    <Ball rad={0.025} p={[0.18, 0.62, 0.18]} c="#ff5a3a" e="#ff3b20" ei={2} cast={false} />
    <group position={[0, 0.06, 0.12]}>
      <mesh position={[0, fill * 0.13, 0]}><cylinderGeometry args={[0.135, 0.12, Math.max(0.005, fill * 0.26), 24]} /><meshStandardMaterial color="#3a2412" roughness={0.3} /></mesh>
      <mesh position={[0, 0.15, 0]}><cylinderGeometry args={[0.15, 0.13, 0.3, 24, 1, true]} /><meshStandardMaterial color="#dfeaf5" transparent opacity={0.28} roughness={0.05} side={THREE.DoubleSide} /></mesh>
      <Seg a={[0.15, 0.05, 0]} b={[0.22, 0.22, 0]} rad={0.015} c="#1d1c20" />
    </group>
    {drip && Array.from({ length: 4 }, (_, i) => { const u = (s * 2.2 + i / 4) % 1; return <Ball key={i} rad={0.012} p={[0, 0.5 - u * 0.25, 0.12]} c="#3a2412" cast={false} />; })}
  </group>; };
export const Kitchen: React.FC<{ children?: React.ReactNode }> = ({ children }) => <group>
  <Floor tex="wood" c="#b07a50" size={14} />
  <Wall w={14} h={5} p={[0, 2.5, -2.4]} c="#f2e6cf" />
  <Window p={[1.6, 2.45, -2.35]} w={1.8} h={1.4} season="winter" />
  {/* tiles splash */}
  <TexPlane w={4.6} h={0.6} px={100} k="splash" position={[-0.4, 1.35, -2.37]} draw={(g, W, H) => { const s = H / 3; for (let i = 0; i < W / s; i++) for (let j = 0; j < 3; j++) { g.fillStyle = (i + j) % 2 ? "#e9f0f2" : "#cfe1e6"; g.fillRect(i * s, j * s, s - 2, s - 2); } }} />
  <RBox s={[4.6, 0.95, 0.8]} p={[-0.4, 0.475, -1.95]} c="#4f7a8c" rad={0.03} />
  <RBox s={[4.7, 0.07, 0.85]} p={[-0.4, 0.98, -1.95]} c="#efe7da" rad={0.02} rough={0.35} />
  {[-2.0, -0.85, 0.3, 1.45].map((x) => <Box key={x} s={[0.05, 0.4, 0.02]} p={[x + 0.5, 0.6, -1.54]} c="#d9b154" metal={0.7} />)}
  <RBox s={[2.2, 0.8, 0.45]} p={[-1.6, 3.0, -2.15]} c="#4f7a8c" rad={0.03} />
  <Plant p={[0.9, 1.01, -2.1]} sc={0.55} />
  {children}
</group>;

// ---------- WHAT $2,190 BUYS (stylised void) ----------
export const Plane: React.FC = () => <group scale={1.0}>
  <mesh rotation={[0, 0, Math.PI / 2]} castShadow><capsuleGeometry args={[0.16, 1.1, 8, 24]} /><Mat c="#f4f6f8" r={0.3} /></mesh>
  <Box s={[0.4, 0.04, 1.6]} p={[0.05, -0.02, 0]} c="#3d7bf5" /><Box s={[0.25, 0.04, 0.6]} p={[-0.62, 0.02, 0]} c="#3d7bf5" /><Box s={[0.25, 0.35, 0.04]} p={[-0.65, 0.2, 0]} r={[0, 0, -0.4]} c="#3d7bf5" />
  {[-0.3, -0.1, 0.1, 0.3].map((x) => <Ball key={x} rad={0.035} p={[x, 0.06, 0.15]} c="#26364d" cast={false} />)}
</group>;
export const Laptop: React.FC<{ open?: number }> = ({ open = 1 }) => <group>
  <RBox s={[1.0, 0.04, 0.68]} c="#b9bec6" metal={0.7} rough={0.35} rad={0.015} />
  <group position={[0, 0.02, -0.33]} rotation={[-open * 1.75, 0, 0]}><RBox s={[1.0, 0.03, 0.66]} p={[0, 0, 0.33]} c="#b9bec6" metal={0.7} rough={0.35} rad={0.015} />
    <mesh position={[0, -0.017, 0.33]} rotation={[Math.PI / 2, 0, 0]}><planeGeometry args={[0.9, 0.56]} /><meshStandardMaterial color="#5aa0ff" emissive="#3d7bf5" emissiveIntensity={0.8} side={THREE.DoubleSide} /></mesh></group>
</group>;
export const Groceries: React.FC = () => <group>
  <RBox s={[0.6, 0.7, 0.4]} p={[0, 0.35, 0]} c="#c9a36a" rad={0.02} rough={1} />
  <Ball rad={0.12} p={[-0.12, 0.78, 0]} c="#e0483e" /><Ball rad={0.1} p={[0.12, 0.76, 0.05]} c="#f2cc4f" /><Cyl rt={0.03} h={0.45} p={[0.05, 0.85, -0.08]} r={[0, 0, 0.3]} c="#e5c07b" /><Ball rad={0.13} p={[0.02, 0.8, 0.12]} s={[1, 0.7, 1]} c="#5fa35a" />
</group>;
export const Jar: React.FC<{ fill: number }> = ({ fill }) => <group>
  {Array.from({ length: Math.floor(fill * 40) }, (_, i) => <Cyl key={i} rt={0.07} h={0.02} p={[(random(`jx${i}`) - 0.5) * 0.25, 0.03 + Math.floor(i / 4) * 0.024, (random(`jz${i}`) - 0.5) * 0.2]} r={[(random(`jr${i}`) - 0.5) * 0.6, 0, (random(`jq${i}`) - 0.5) * 0.6]} c="#e8c25a" metal={0.85} rough={0.3} />)}
  <mesh position={[0, 0.3, 0]}><cylinderGeometry args={[0.24, 0.24, 0.6, 32, 1, true]} /><meshStandardMaterial color="#dff0ff" transparent opacity={0.22} roughness={0.05} side={THREE.DoubleSide} /></mesh>
  <Cyl rt={0.25} h={0.08} p={[0, 0.63, 0]} c="#d9b154" metal={0.8} rough={0.3} />
</group>;
export { cl };
