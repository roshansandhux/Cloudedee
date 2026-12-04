// "The $6 Coffee That Cost Me $2,190" - Finn Sticks, 3D, 2:00. Fiction.
import React from "react";
import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, Audio, Easing, interpolate, random, spring, staticFile, useVideoConfig } from "remotion";
import { clamp, useSec } from "../../styles/stickstory/core";
import { Charge, HAND, Sh, UI } from "../paycheck-48h/kit";
import { FontGate, Ball, CamKey, CamRig, Char, Cup, FINN, JULES, Lights, P0, PKey, Pose, pose, ramp, RBox, ROSA, talk, TexPlane, V3, walk, roundRect, cl, CupPile } from "./three";
import { Apartment, Cafe, CoffeeMaker, Groceries, Jar, Kitchen, Laptop, Office, Plane, Street, towerItems } from "./sets";

export const DURATION = 120;
const D2R = Math.PI / 180;

// ---------- lines (start, duration) ----------
type Line = { t: number; d: number; who: "finn" | "rosa" | "jules"; text: string; file: string };
export const LINES: Line[] = [
  { t: 0.6, d: 3.84, who: "finn", text: "$2,190. On coffee.", file: "f1" },
  { t: 9.6, d: 4.18, who: "finn", text: "It started with one coffee. Six dollars. Basically nothing.", file: "f3" },
  { t: 15.4, d: 1.62, who: "rosa", text: "Morning! What can I get you?", file: "r1" },
  { t: 17.8, d: 1.6, who: "finn", text: "Large oat latte.", file: "f2" },
  { t: 40.3, d: 1.11, who: "rosa", text: "The usual, Finn?", file: "r2" },
  { t: 50.0, d: 4.27, who: "finn", text: "Six dollars a day doesn't feel like money. It feels like Tuesday.", file: "f4" },
  { t: 62.6, d: 1.43, who: "jules", text: "Dude. Every single day?", file: "j1" },
  { t: 64.6, d: 1.45, who: "finn", text: "It's six dollars.", file: "f5" },
  { t: 67.3, d: 2.39, who: "jules", text: "Times 365. That's two grand.", file: "j2" },
  { t: 81.0, d: 3.97, who: "finn", text: "Two grand. That's a trip. A laptop. Three months of groceries.", file: "f6" },
  { t: 98.0, d: 4.95, who: "finn", text: "So I bought a $30 coffee maker. It makes terrible coffee. I love it.", file: "f7" },
];
const speaking = (who: Line["who"], s: number) => LINES.some((l) => l.who === who && s >= l.t + 0.05 && s < l.t + l.d - 0.15);

// ---------- 3D shell ----------
const Scene: React.FC<{ bg: string; cam: CamKey[]; children: React.ReactNode; shake?: number; fog?: [string, number, number] }> = ({ bg, cam, children, shake, fog }) => {
  const { width, height } = useVideoConfig();
  return <ThreeCanvas width={width} height={height} shadows gl={{ antialias: true }} style={{ background: bg }}>
    <color attach="background" args={[bg]} />{fog && <fog attach="fog" args={fog} />}
    <CamRig keys={cam} shake={shake} />{children}
  </ThreeCanvas>;
};
const ck = (t: number, p: V3, l: V3, fov = 35): CamKey => ({ t, p, l, fov });

// ---------- overlays ----------
const COL = { finn: "#ffffff", rosa: "#7fe0d6", jules: "#ffcf5a" };
const Captions: React.FC = () => { const { s } = useSec(); const l = LINES.find((x) => s >= x.t && s < x.t + x.d + 0.25); if (!l) return null;
  const words = l.text.split(" "); const n = Math.min(words.length, Math.floor(((s - l.t) / (l.d * 0.85)) * words.length) + 1);
  const o = interpolate(s, [l.t, l.t + 0.12, l.t + l.d + 0.1, l.t + l.d + 0.25], [0, 1, 1, 0], clamp);
  return <div style={{ position: "absolute", left: 0, right: 0, bottom: 70, display: "flex", justifyContent: "center", opacity: o }}>
    <div style={{ maxWidth: 1300, textAlign: "center", fontFamily: UI, fontWeight: 900, fontSize: 52, lineHeight: 1.18, color: COL[l.who], textShadow: "0 4px 0 #000, 0 0 18px rgba(0,0,0,0.75)", WebkitTextStroke: "2px #111", paintOrder: "stroke" as any }}>
      {l.who !== "finn" && <span style={{ fontSize: 30, letterSpacing: 2, display: "block", marginBottom: 2 }}>{l.who.toUpperCase()}</span>}
      {words.map((w, i) => <span key={i} style={{ opacity: i < n ? 1 : 0.0 }}>{w} </span>)}</div></div>; };
const Counter: React.FC<{ t: number; t2: number; day: number; total: string; big?: boolean }> = ({ t, t2, day, total }) => { const { s, f, fps } = useSec(); if (s < t || s >= t2) return null;
  const p = spring({ frame: f - Math.round(t * fps), fps, config: { damping: 12, stiffness: 200, mass: 0.6 } });
  return <div style={{ position: "absolute", left: 70, top: 60, transform: `scale(${0.7 + 0.3 * p})`, transformOrigin: "0 0", display: "flex", alignItems: "stretch", fontFamily: UI, boxShadow: "0 10px 30px rgba(0,0,0,0.35)", borderRadius: 14, overflow: "hidden" }}>
    <div style={{ background: "#2b2a2e", color: "#f4ead2", padding: "12px 22px", fontWeight: 800, fontSize: 34 }}>DAY {day}</div>
    <div style={{ background: "#ffcf5a", color: "#2b2a2e", padding: "12px 22px", fontWeight: 900, fontSize: 40 }}>{total}</div></div>; };
const Slam: React.FC<{ t: number; t2: number; text: string; sub?: string; color?: string; y?: number; size?: number }> = ({ t, t2, text, sub, color = "#e0483e", y = 380, size = 190 }) => { const { s, f, fps } = useSec(); if (s < t || s >= t2) return null;
  const p = spring({ frame: f - Math.round(t * fps), fps, config: { damping: 9, stiffness: 220, mass: 0.7 } }); const o = interpolate(s, [t2 - 0.3, t2], [1, 0], clamp);
  return <div style={{ position: "absolute", left: 0, right: 0, top: y, textAlign: "center", opacity: o, transform: `scale(${2.2 - 1.2 * p}) rotate(${(1 - p) * -8}deg)` }}>
    <div style={{ fontFamily: UI, fontWeight: 900, fontSize: size, color, WebkitTextStroke: "8px #1a1a1e", paintOrder: "stroke" as any, textShadow: "0 14px 0 rgba(0,0,0,0.35)", lineHeight: 1 }}>{text}</div>
    {sub && <div style={{ fontFamily: HAND, fontWeight: 700, fontSize: 54, color: "#fff", textShadow: "0 4px 14px rgba(0,0,0,0.8)", marginTop: 10 }}>{sub}</div>}</div>; };
const Tag: React.FC<{ t: number; t2: number; x: number; y: number; label: string; amount: string; color?: string }> = ({ t, t2, x, y, label, amount, color = "#3d7bf5" }) => { const { s, f, fps } = useSec(); if (s < t || s >= t2) return null;
  const p = spring({ frame: f - Math.round(t * fps), fps, config: { damping: 11, stiffness: 200, mass: 0.6 } }); const o = interpolate(s, [t2 - 0.25, t2], [1, 0], clamp);
  return <div style={{ position: "absolute", left: x, top: y, opacity: o, transform: `translate(-50%,-50%) scale(${p})`, background: "#fff", borderRadius: 16, padding: "10px 24px", boxShadow: "0 10px 26px rgba(0,0,0,0.3)", borderBottom: `8px solid ${color}`, textAlign: "center" }}>
    <div style={{ fontFamily: HAND, fontWeight: 700, fontSize: 36, color: "#2b2a2e" }}>{label}</div><div style={{ fontFamily: UI, fontWeight: 900, fontSize: 54, color }}>{amount}</div></div>; };
const DayCard: React.FC<{ t: number; t2: number; text: string }> = ({ t, t2, text }) => { const { s } = useSec(); if (s < t || s >= t2) return null; const o = interpolate(s, [t, t + 0.15, t2 - 0.2, t2], [0, 1, 1, 0], clamp);
  return <div style={{ position: "absolute", right: 70, top: 62, opacity: o, fontFamily: HAND, fontWeight: 700, fontSize: 46, color: "#fff", textShadow: "0 3px 12px rgba(0,0,0,0.7)" }}>{text}</div>; };
const Title: React.FC = () => { const { s, f, fps } = useSec(); if (s < 4.9 || s >= 8.9) return null; const p = spring({ frame: f - Math.round(5.0 * fps), fps, config: { damping: 10, stiffness: 160 } }); const p2 = spring({ frame: f - Math.round(5.5 * fps), fps, config: { damping: 9, stiffness: 180 } });
  const o = interpolate(s, [8.4, 8.9], [1, 0], clamp);
  return <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: o, background: "radial-gradient(ellipse at 50% 50%, rgba(10,12,30,0.55), rgba(10,12,30,0) 70%)" }}>
    <div style={{ textAlign: "center", fontFamily: UI, fontWeight: 900, lineHeight: 0.95, WebkitTextStroke: "7px #16161a", paintOrder: "stroke" as any }}>
      <div style={{ fontSize: 120, color: "#f4ead2", transform: `scale(${p})` }}>THE $6 COFFEE</div>
      <div style={{ fontSize: 96, color: "#f4ead2", transform: `scale(${p})` }}>THAT COST ME</div>
      <div style={{ fontSize: 190, color: "#ffcf5a", transform: `scale(${p2}) rotate(${(1 - p2) * -10}deg)`, textShadow: "0 16px 0 rgba(0,0,0,0.35)" }}>$2,190</div></div></AbsoluteFill>; };
const Calc: React.FC<{ t: number; t2: number }> = ({ t, t2 }) => { const { s, f, fps } = useSec(); if (s < t || s >= t2) return null; const p = spring({ frame: f - Math.round(t * fps), fps, config: { damping: 13, stiffness: 180 } });
  const typed = "6 × 365 ="; const n = Math.min(typed.length, Math.floor((s - t - 0.2) * 10)); const res = s >= t + 2.2;
  return <div style={{ position: "absolute", right: 150, top: 170, width: 520, transform: `translateY(${(1 - p) * 500}px) rotate(4deg)`, background: "#1d1c20", borderRadius: 50, padding: 26, boxShadow: "0 20px 50px rgba(0,0,0,0.5)" }}>
    <div style={{ background: "#f4f6f8", borderRadius: 26, height: 300, padding: "30px 34px", boxSizing: "border-box", fontFamily: UI, textAlign: "right" }}>
      <div style={{ fontWeight: 800, fontSize: 56, color: "#5b606c" }}>{typed.slice(0, Math.max(0, n))}</div>
      <div style={{ fontWeight: 900, fontSize: 120, color: res ? "#e0483e" : "#2b2a2e", marginTop: 14 }}>{res ? "2,190" : "0"}</div></div></div>; };
const Wordmark: React.FC = () => { const { s } = useSec(); if (s < 118.6) return null; const o = interpolate(s, [119.0, 119.15, 119.85, 120], [0, 1, 1, 0], clamp);
  return <AbsoluteFill style={{ background: "#000", alignItems: "center", justifyContent: "center" }}><div style={{ fontFamily: HAND, fontWeight: 700, fontSize: 120, color: "#f3e6cc", letterSpacing: 4, opacity: o }}>FINN STICKS</div></AbsoluteFill>; };
const Vignette: React.FC = () => <AbsoluteFill style={{ pointerEvents: "none", background: "radial-gradient(ellipse 80% 75% at 50% 50%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.38) 100%)" }} />;

// ---------- props ----------
const PhoneProp: React.FC<{ amount?: string }> = ({ amount = "$2,190" }) => <group rotation={[-1.2, 0, 0]} position={[0, -0.02, 0.06]}>
  <RBox s={[0.1, 0.012, 0.2]} c="#16171c" rad={0.005} />
  <TexPlane w={0.09} h={0.18} px={2200} k={`ph${amount}`} position={[0, 0.0065, 0]} rotation={[-Math.PI / 2, 0, 0]} emissive={1.1} draw={(g, W, H) => {
    g.fillStyle = "#f6f7fb"; g.fillRect(0, 0, W, H); g.fillStyle = "#7a7f8c"; g.textAlign = "center"; g.font = `800 ${W * 0.07}px Montserrat`; g.fillText("COFFEE THIS YEAR", W / 2, H * 0.3);
    g.fillStyle = "#e0483e"; g.font = `900 ${W * 0.2}px Montserrat`; g.fillText(amount, W / 2, H * 0.45); g.fillStyle = "#c9d2db"; for (let i = 0; i < 4; i++) { roundRect(g, W * 0.1, H * (0.55 + i * 0.09), W * 0.8, H * 0.06, 10); g.fill(); }
  }} /></group>;
const NameCup: React.FC<{ write: number }> = ({ write }) => <group>
  <Cup sc={1} />
  <TexPlane w={0.1} h={0.05} px={3000} k="finncup" position={[0, 0.11, 0.053]} draw={(g, W, H) => { g.clearRect(0, 0, W, H); g.fillStyle = "#2b2a2e"; g.font = `700 ${H * 0.8}px Kalam`; g.textAlign = "center"; g.fillText("Finn ♥", W / 2, H * 0.8); }} />
  {write < 1 && <mesh position={[(write - 0.5) * 0.1 + 0.05, 0.11, 0.055]}><planeGeometry args={[0.1 - write * 0.1, 0.05]} /><meshStandardMaterial color="#f7f3ea" /></mesh>}
</group>;
const Marker: React.FC = () => <group rotation={[0, 0, 0.4]}><mesh><cylinderGeometry args={[0.012, 0.012, 0.14, 12]} /><meshStandardMaterial color="#2b2a2e" /></mesh><mesh position={[0, -0.08, 0]}><coneGeometry args={[0.012, 0.03, 12]} /><meshStandardMaterial color="#111" /></mesh></group>;
const Mug: React.FC = () => <group><mesh castShadow><cylinderGeometry args={[0.055, 0.05, 0.12, 24]} /><meshStandardMaterial color="#e0483e" roughness={0.4} /></mesh><mesh position={[0, 0.058, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.05, 24]} /><meshStandardMaterial color="#3a2412" /></mesh><mesh position={[0.065, 0, 0]} rotation={[0, 0, Math.PI / 2]}><torusGeometry args={[0.03, 0.01, 8, 16]} /><meshStandardMaterial color="#e0483e" /></mesh></group>;
const Thermos: React.FC = () => <group><mesh castShadow><cylinderGeometry args={[0.045, 0.045, 0.22, 20]} /><meshStandardMaterial color="#3d7bf5" metalness={0.5} roughness={0.3} /></mesh><mesh position={[0, 0.125, 0]}><cylinderGeometry args={[0.047, 0.047, 0.04, 20]} /><meshStandardMaterial color="#2b2a2e" /></mesh></group>;

const CardTap: React.FC<{ t: number }> = ({ t }) => { const { s } = useSec(); const u = ramp(s, t, 0.45) - ramp(s, t + 1.0, 0.5);
  return <group position={[0.85 + 0.6 * (1 - u), 1.36 + 0.25 * (1 - u), -0.95 + 0.4 * (1 - u)]} rotation={[-0.5, 0.3 * (1 - u), 0.2]}><RBox s={[0.17, 0.11, 0.006]} c="#3d7bf5" rad={0.008} metal={0.3} rough={0.4} />
    <mesh position={[-0.045, 0.015, 0.004]}><planeGeometry args={[0.035, 0.028]} /><meshStandardMaterial color="#e8c25a" metalness={0.8} roughness={0.3} /></mesh></group>; };
// poses
const SIP: Partial<Pose> = { ra: -12, rf: 55, re: 118, nod: -8, eyes: "closed", mouth: "flat" };
const HOLD: Partial<Pose> = { ra: 6, rf: 30, re: 70 };
const finnWalk = (s: number, base: Pose, speed = 9): Pose => walk(base, s * speed, 1);

// ================= SHOTS =================
const S1: React.FC = () => { const { s } = useSec();
  const p = talk(pose([{ t: 0, p: { ...HOLD, rf: 45, re: 85, nod: 16, eyes: "half", mouth: "flat", lookY: -1 } }, { t: 3.4, p: { nod: 0, turn: 0, lookY: 0, eyes: "half", bl: -4, br: -4 }, d: 0.5 }, { t: 6.5, p: { eyes: "open", mouth: "flat", by: 2 }, d: 0.3 }], s), s, speaking("finn", s));
  return <Scene bg="#0e1330" cam={[ck(0, [0.35, 1.5, 1.7], [0.1, 1.25, 0.1], 32), ck(3.0, [0.3, 1.55, 2.0], [0.05, 1.3, 0], 32), ck(4.6, [0, 2.8, 6.5], [0, 1.0, 0], 34), ck(9, [0, 2.9, 7.2], [0, 1.0, 0], 34)]}>
    <Lights sun={[2, 6, 4]} sunC="#9fb3ff" sunI={0.9} sky="#3a4a8a" ground="#1a1420" amb={0.5} rim="#ffb766" rimI={1.4} />
    <Apartment cups={520} />
    <Char id="f1" p={p} pos={[0, -0.62, 0.2]} hideLegs rHand={<PhoneProp />} />
  </Scene>; };
const StreetShot: React.FC<{ t0: number; t1: number; open: number; cam: CamKey[]; finnX: [number, number]; thermos?: boolean; rosa?: boolean }> = ({ t0, t1, open, cam, finnX, thermos, rosa }) => { const { s } = useSec();
  const u = cl((s - t0) / (t1 - t0)); const x = finnX[0] + (finnX[1] - finnX[0]) * u; const moving = finnX[0] !== finnX[1];
  const base = pose([{ t: 0, p: { mouth: "smile", eyes: "open", ...(thermos ? { ra: 6, rf: 20, re: 60 } : {}) } }], s);
  const p = talk(moving ? finnWalk(s, base) : base, s, speaking("finn", s));
  const rp = talk(pose([{ t: 0, p: { la: 130, le: 20, lf: 10, mouth: "grin", eyes: "happy", tilt: -6 } }], s), s, false);
  const wave = rosa ? { ...rp, la: 130 + Math.sin(s * 9) * 18 } : rp;
  return <Scene bg="#ffd9a8" cam={cam} fog={["#ffd9a8", 18, 45]}>
    <Lights sun={[-6, 8, 6]} sunC="#ffe2b8" sunI={2.4} sky="#ffe8c8" ground="#9a8a7a" amb={1.0} shadowBox={10} />
    <Street open={open} />
    <Char id="fs" p={p} pos={[x, 0.16, 0.2]} rotY={moving ? Math.PI / 2 : 0.2} rHand={thermos ? <Thermos /> : undefined} />
    {rosa && <Char id="rs" L={ROSA} p={wave} pos={[1.9, 0.16, -2.1]} rotY={-0.3} />}
  </Scene>; };
const CafeShot: React.FC<{ cam: CamKey[]; finn?: { keys: PKey[]; pos: (s: number) => V3; rotY: (s: number) => number; walkUntil?: [number, number]; hand?: React.ReactNode }; rosa?: { keys: PKey[]; hand?: React.ReactNode; lhand?: React.ReactNode }; season?: string; t0?: number; readerOkAt?: number; gold?: boolean; steam?: number; dark?: boolean; extra?: React.ReactNode }> =
  ({ cam, finn, rosa, season = "morning", t0 = 0, readerOkAt = 999, gold, steam = 0, extra }) => { const { s } = useSec();
    let fp: Pose | null = null; if (finn) { fp = pose(finn.keys, s); if (finn.walkUntil && s >= finn.walkUntil[0] && s < finn.walkUntil[1]) fp = finnWalk(s, fp); fp = talk(fp, s, speaking("finn", s)); }
    const rp = rosa ? talk(pose(rosa.keys, s), s, speaking("rosa", s)) : null;
    return <Scene bg="#e9d6b4" cam={cam}>
      <Lights sun={[3, 7, 6]} sunC="#fff0d8" sunI={1.6} sky="#fff1dc" ground="#8a5a3a" amb={1.0} rim="#ffcf8a" />
      <Cafe season={season as any} t0={t0} readerOk={s >= readerOkAt} gold={gold} steam={steam} />
      {finn && fp && <Char id="fc" p={fp} pos={finn.pos(s)} rotY={finn.rotY(s)} rHand={finn.hand} />}
      {extra}
      {rosa && rp && <Char id="rc" L={ROSA} p={rp} pos={[0.3, 0, -2.25]} rHand={rosa.hand} lHand={rosa.lhand} />}
    </Scene>; };
const OfficeShot: React.FC<{ cam: CamKey[]; cups: number; season?: string; finn?: PKey[]; finnPos?: V3; finnRot?: number; jules?: PKey[]; julesPos?: (s: number) => V3; julesWalk?: [number, number]; collapseAt?: number; dropCupAt?: number; finnHand?: React.ReactNode; shake?: number; t0?: number; chair?: boolean }> =
  ({ cam, cups, season = "summer", finn, finnPos = [0, 0, -0.55], finnRot = Math.PI, jules, julesPos, julesWalk, collapseAt, dropCupAt, finnHand, shake, t0 = 0, chair = true }) => { const { s } = useSec();
    const fp = finn ? talk(pose(finn, s), s, speaking("finn", s)) : null;
    let jp = jules ? pose(jules, s) : null; if (jp && julesWalk && s >= julesWalk[0] && s < julesWalk[1]) jp = walk(jp, s * 9); if (jp) jp = talk(jp, s, speaking("jules", s));
    // collapse: tower falls as loose cups
    const fall = collapseAt !== undefined && s >= collapseAt;
    const items = fall ? towerItems(cups).map((it, i) => { const tt = Math.max(0, s - collapseAt! - it.p[1] * 0.6 - random(`d${i}`) * 0.2); const vx = (random(`vx${i}`) - 0.5) * 2.2 + 0.4, vz = random(`vz${i}`) * 1.6 + 0.3;
      const y = Math.max(-0.75, it.p[1] + 0.09 - 4.9 * tt * tt); const k = y <= -0.75 ? Math.min(tt, Math.sqrt((it.p[1] + 0.84) / 4.9)) : tt;
      return { p: [it.p[0] + vx * k, y, it.p[2] + vz * k] as V3, r: [tt * 6 * (random(`rx${i}`) - 0.5) + (y <= -0.75 ? 1.57 : 0), it.r[1] + tt * 3, 0] as V3 }; }) : null;
    const drop = dropCupAt !== undefined ? cl((s - dropCupAt) / 1.1) : -1;
    return <Scene bg="#dfe3e6" cam={cam} shake={shake}>
      <Lights sun={[-4, 7, 5]} sunC="#f4f7ff" sunI={1.8} sky="#f2f6ff" ground="#8f969e" amb={1.0} rim="#e8f0ff" rimI={1.0} />
      <Office cups={fall ? 0 : cups} season={season as any} t0={t0} chair={chair} />
      {items && <group position={[0.75, 0.815, -1.55]}><CupPile items={items} /></group>}
      {fp && <Char id="fo" p={fp} pos={finnPos} rotY={finnRot} rHand={drop < 0 ? finnHand : undefined} />}
      {drop >= 0 && <group position={[finnPos[0] + 0.25, Math.max(0.05, 1.05 - 1.0 * drop * drop), finnPos[2] + 0.25]} rotation={[drop * 2.4, 0, drop * 0.8]}><Cup sc={1} /></group>}
      {drop >= 0.95 && Array.from({ length: 14 }, (_, i) => { const u = cl((s - dropCupAt! - 1.05) / 0.7); const a = (i / 14) * Math.PI * 2; return u > 0 && u < 1 ? <Ball key={i} rad={0.03} p={[finnPos[0] + 0.25 + Math.cos(a) * 0.5 * u, 0.05 + Math.sin(u * Math.PI) * 0.35 * (0.6 + random(`sp${i}`)), finnPos[2] + 0.25 + Math.sin(a) * 0.5 * u]} c="#6b4423" cast={false} /> : null; })}
      {drop >= 1 && <mesh position={[finnPos[0] + 0.25, 0.005, finnPos[2] + 0.25]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.35 * cl((s - dropCupAt! - 1.05) / 0.5), 24]} /><meshStandardMaterial color="#6b4423" roughness={0.2} /></mesh>}
      {jp && julesPos && <Char id="jo" L={JULES} p={jp} pos={julesPos(s)} rotY={-Math.PI / 2 - 0.4} />}
    </Scene>; };
const VoidShot: React.FC = () => { const { s } = useSec();
  const fp = talk(pose([{ t: 80, p: { eyes: "open", mouth: "flat", la: 14, ra: 14, turn: 0 } }, { t: 82.0, p: { turn: 25, lookX: 1 }, d: 0.4 }, { t: 83.2, p: { turn: -25, lookX: -1 }, d: 0.4 }, { t: 84.3, p: { turn: 20, lookX: 0.8 }, d: 0.4 }, { t: 88.6, p: { turn: 0, lookX: 0, eyes: "wide", mouth: "o", bl: 6, br: 6 }, d: 0.3 }, { t: 90.4, p: { eyes: "open", mouth: "smile", bl: -3, br: -3, ra: 140, re: 10, rf: 10 }, d: 0.4 }], s), s, speaking("finn", s));
  const pop = (t: number) => { const x = cl((s - t) / 0.5); return x <= 0 ? 0 : 1 + Math.sin(x * Math.PI) * 0.25 * (1 - x) - (1 - Easing.out(Easing.back(2))(x)); };
  const merge = cl((s - 90.0) / 0.8); const mv = (v: V3): V3 => [v[0] * (1 - merge), v[1] + (1.0 - v[1]) * merge * 0.3, v[2] * (1 - merge)];
  const planeU = cl((s - 82.0) / 1.0);
  return <Scene bg="#ffd27a" cam={[ck(80, [0, 1.8, 5.6], [0, 1.4, 0], 38), ck(90, [1.2, 2.2, 6.6], [0, 1.4, 0], 38), ck(94, [0.6, 2.0, 5.2], [0, 1.2, 0], 38)]}>
    <Lights sun={[3, 8, 5]} sunC="#fff3dc" sunI={2.2} sky="#fff1d6" ground="#e39a4a" amb={1.0} />
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><circleGeometry args={[4.5, 64]} /><meshStandardMaterial color="#f4b860" /></mesh>
    <Char id="fv" p={fp} pos={[0, 0, 0]} />
    {merge < 1 && <>
      {s >= 82.0 && <group position={mv([2.6 - planeU * 4.8, 2.6 + Math.sin(planeU * Math.PI) * 0.6, -0.6])} rotation={[0.1, Math.PI, -0.15 + Math.sin(s * 3) * 0.05]} scale={pop(82.0) * 0.9}><Plane /></group>}
      {s >= 83.2 && <group position={mv([1.9, 1.2, 0.4])} rotation={[0.3, -0.5 + Math.sin(s) * 0.1, 0]} scale={pop(83.2)}><Laptop /></group>}
      {s >= 84.3 && <group position={mv([-1.9, 0.5, 0.4])} rotation={[0, 0.4 + Math.sin(s * 0.8) * 0.1, 0]} scale={pop(84.3) * 1.2}><Groceries /></group>}
    </>}
    {s >= 90.0 && <group position={[1.4, 0, 0.6]} scale={cl((s - 90.2) / 0.4) * 1.5}><Jar fill={cl((s - 90.4) / 2.0)} /></group>}
  </Scene>; };
const KitchenShot: React.FC<{ cam: CamKey[] }> = ({ cam }) => { const { s } = useSec();
  const fill = cl((s - 97.2) / 6); const shake = s > 97.0 && s < 101 ? 1 : 0;
  const fp = talk(pose([{ t: 94, p: { ra: 30, rf: 70, re: 30, turn: -10, eyes: "open", mouth: "smile" } }, { t: 95.2, p: { ra: 8, rf: 10, re: 10 }, d: 0.4 },
    { t: 97.2, p: { eyes: "wide", mouth: "o", bl: 6, br: 6 }, d: 0.2 }, { t: 98.4, p: { eyes: "half", mouth: "flat", bl: 0, br: 0 }, d: 0.3 },
    { t: 101.0, p: { ...SIP, eyes: "closed" }, d: 0.5 }, { t: 101.7, p: { eyes: "squint", mouth: "grimace", tilt: 10, bl: -6, br: -6, nod: 6 }, d: 0.15 },
    { t: 102.6, p: { eyes: "happy", mouth: "smile", tilt: -4, bl: 0, br: 0, nod: 0, rf: 30, re: 80, ra: 6 }, d: 0.4 }, { t: 106, p: { rf: 80, re: 60, ra: 30 }, d: 0.5 }], s), s, speaking("finn", s));
  const shudder = s > 101.7 && s < 102.4 ? Math.sin(s * 70) * 3 : 0;
  return <Scene bg="#f2e6cf" cam={cam}>
    <Lights sun={[4, 7, 6]} sunC="#fff6e8" sunI={1.8} sky="#fff6e8" ground="#b07a50" amb={1.0} rim="#cfe6ff" rimI={1.2} />
    <Kitchen><CoffeeMaker p={[-0.9, 1.015, -1.95]} fill={fill} shake={shake} drip={s > 97.2 && s < 103} />
      {Array.from({ length: 6 }, (_, i) => { const u = (s * 0.8 + i / 6) % 1; return s > 97 && s < 104 ? <Ball key={i} rad={0.04 + u * 0.06} p={[-0.9 + Math.sin(i * 3 + s) * 0.05, 1.9 + u * 0.6, -1.9]} c="#ffffff" o={(1 - u) * 0.4} cast={false} /> : null; })}</Kitchen>
    <Char id="fk" p={{ ...fp, twist: fp.twist + shudder }} pos={[0.2, 0, -0.85]} rotY={-0.55} rHand={s > 100.2 ? <Mug /> : undefined} />
  </Scene>; };

// ================= FILM =================
export const Coffee: React.FC = () => { const { s } = useSec();
  return <AbsoluteFill style={{ background: "#000" }}><FontGate>
    {/* 1. HOOK */}
    <Sh a={0} b={9.0} fo={0.3}><S1 /><Title /></Sh>
    {/* 2. DAY 1 */}
    <Sh a={9.0} b={14.0} fi={0.3}><StreetShot t0={9} t1={13.6} open={ramp(s, 13.2, 0.6)} finnX={[-5.5, 0.9]} cam={[ck(9, [-3.5, 1.7, 6.0], [-3.5, 1.4, -1], 36), ck(13.6, [1.2, 1.6, 5.2], [1.0, 1.6, -1.5], 36), ck(14, [1.3, 1.6, 4.9], [1.1, 1.7, -1.5], 36)]} /><DayCard t={9.3} t2={13.8} text="Day 1" /></Sh>
    <Sh a={14.0} b={17.6}><CafeShot cam={[ck(14, [0.4, 2.4, 6.6], [0.2, 1.4, -1.2], 36), ck(17.6, [0.4, 2.3, 5.9], [0.2, 1.4, -1.2], 36)]}
      finn={{ keys: [{ t: 0, p: { mouth: "smile" } }], pos: (t) => [4.4 - 3.8 * ramp(t, 14.0, 2.4), 0, 0.9 - 1.15 * ramp(t, 14.0, 2.4)], rotY: (t) => t < 16.2 ? -Math.PI / 2 - 0.5 : Math.PI, walkUntil: [14.0, 16.3] }}
      rosa={{ keys: [{ t: 0, p: { mouth: "smile", eyes: "open" } }, { t: 15.3, p: { la: 135, le: 25, eyes: "happy", mouth: "grin" }, d: 0.3 }, { t: 16.6, p: { la: 8, le: 10, eyes: "open", mouth: "smile" }, d: 0.4 }] }} /></Sh>
    <Sh a={17.6} b={20.0}><CafeShot cam={[ck(17.6, [0.15, 2.45, -2.7], [0.6, 1.9, 0.2], 34), ck(20, [0.15, 2.45, -2.55], [0.6, 1.9, 0.2], 32)]}
      finn={{ keys: [{ t: 0, p: { mouth: "smile", eyes: "open", lookY: 0.3, ra: 20, rf: 40, re: 60 } }, { t: 18.2, p: { eyes: "happy" }, d: 0.2 }], pos: () => [0.6, 0, -0.25], rotY: () => Math.PI }}
      rosa={{ keys: [{ t: 0, p: { mouth: "smile" } }] }} /></Sh>
    <Sh a={20.0} b={23.4}><CafeShot readerOkAt={20.75} cam={[ck(20, [1.3, 1.75, 0.15], [0.85, 1.3, -1.0], 34), ck(23.4, [1.25, 1.7, 0.05], [0.85, 1.3, -1.0], 30)]}
      extra={<CardTap t={20.2} />} />
      <Charge x={90} y={780} label="Oat latte (L)" amount="−$6.00" t={20.85} t2={23.3} /></Sh>
    <Sh a={23.4} b={28.0} fo={0.25}><CafeShot cam={[ck(23.4, [0.7, 2.05, 2.5], [0.6, 1.85, -0.3], 34), ck(28, [0.7, 2.0, 2.1], [0.6, 1.85, -0.3], 32)]}
      finn={{ keys: [{ t: 0, p: { ...HOLD, mouth: "smile" } }, { t: 24.6, p: { ...SIP }, d: 0.5 }, { t: 25.6, p: { eyes: "happy", mouth: "smile", rf: 35, re: 85, nod: -4 }, d: 0.3 }, { t: 26.4, p: { tilt: -8 }, d: 0.5 }], pos: () => [0.6, 0, -0.25], rotY: () => 0.15, hand: <Cup /> }}
      rosa={{ keys: [{ t: 0, p: { mouth: "smile", la: 20 } }] }} /><Counter t={25.4} t2={28} day={1} total="$6" /></Sh>
    {/* 3. MONTAGE */}
    <Sh a={28.0} b={30.0}><StreetShot t0={28} t1={30} open={ramp(s, 29.4, 0.4)} finnX={[-1.6, 0.9]} cam={[ck(28, [0.9, 0.55, 4.8], [0.4, 1.7, -2], 40), ck(30, [1.1, 0.55, 4.4], [0.7, 1.8, -2], 40)]} /><Counter t={28} t2={30} day={2} total="$12" /></Sh>
    <Sh a={30.0} b={32.0}><CafeShot readerOkAt={30.7} cam={[ck(30, [1.3, 1.7, 0.1], [0.85, 1.3, -1.0], 30), ck(32, [1.25, 1.68, 0.05], [0.85, 1.3, -1.0], 28)]} extra={<CardTap t={30.15} />} />
      <Charge x={90} y={780} label="Oat latte (L)" amount="−$6.00" t={30.75} t2={31.95} /><Counter t={30} t2={32} day={3} total="$18" /></Sh>
    <Sh a={32.0} b={34.5}><OfficeShot cups={4 + (s > 33.2 ? 1 : 0)} season="spring" cam={[ck(32, [1.9, 1.7, 0.3], [0.5, 1.1, -1.5], 38), ck(34.5, [1.8, 1.65, 0.1], [0.5, 1.1, -1.5], 36)]}
      finn={[{ t: 0, p: { ...HOLD, eyes: "open", mouth: "smile" } }, { t: 32.6, p: { ra: -20, rf: 70, re: 20 }, d: 0.5 }, { t: 33.3, p: { ra: 6, rf: 10, re: 10 }, d: 0.4 }]} finnPos={[0.2, 0, -0.55]} finnHand={s < 33.2 ? <Cup /> : undefined} />
      <Counter t={32} t2={34.5} day={5} total="$30" /></Sh>
    <Sh a={34.5} b={37.0}><CafeShot cam={[ck(34.5, [0.35, 1.45, -0.45], [0.3, 1.2, -1.1], 30), ck(37, [0.33, 1.42, -0.55], [0.3, 1.2, -1.1], 26)]}
      rosa={{ keys: [{ t: 0, p: { la: 20, ra: 20, rf: 40, re: 60, nod: 20, eyes: "half", mouth: "smile" } }] }}
      extra={<><group position={[0.3, 1.12, -1.1]}><NameCup write={cl((s - 35.0) / 1.2)} /></group><group position={[0.3 + (cl((s - 35.0) / 1.2) - 0.5) * 0.1, 1.29 + (s > 35 && s < 36.2 ? Math.abs(Math.sin(s * 14)) * 0.01 : 0.04), -1.03]}><Marker /></group></>} />
      <Counter t={34.5} t2={37} day={12} total="$72" /></Sh>
    <Sh a={37.0} b={40.0}><OfficeShot cups={12} season="spring" t0={37} cam={[ck(37, [1.0, 1.95, -1.85], [-0.1, 1.85, -0.5], 34), ck(40, [0.9, 1.95, -1.7], [-0.1, 1.85, -0.5], 32)]}
      finn={[{ t: 0, p: { ...SIP } }, { t: 38.6, p: { eyes: "happy", mouth: "smile", rf: 30, re: 80, nod: 0 }, d: 0.4 }]} finnPos={[0.0, 0, -0.55]} finnRot={Math.PI * 1.15} finnHand={<Cup />} />
      <Counter t={37} t2={40} day={20} total="$120" /></Sh>
    <Sh a={40.0} b={43.0}><CafeShot season="spring" cam={[ck(40, [-1.4, 2.1, 2.8], [0.4, 1.6, -1.2], 36), ck(43, [-1.2, 2.0, 2.5], [0.4, 1.6, -1.2], 34)]}
      finn={{ keys: [{ t: 0, p: { mouth: "smile", eyes: "open" } }, { t: 41.5, p: { ra: 70, rf: 40, re: 70, eyes: "happy", mouth: "grin" }, d: 0.3 }], pos: () => [0.6, 0, -0.25], rotY: () => Math.PI + 0.3 }}
      rosa={{ keys: [{ t: 0, p: { ra: -5, rf: 80, re: 10, mouth: "grin", eyes: "happy" } }], hand: <Cup /> }} /><Counter t={40} t2={43} day={30} total="$180" /></Sh>
    <Sh a={43.0} b={46.0}><CafeShot season="summer" t0={43} cam={[ck(43, [3.6, 1.9, 1.6], [0.6, 1.7, -0.6], 34), ck(46, [3.3, 1.9, 1.4], [0.6, 1.7, -0.6], 34)]}
      finn={{ keys: [{ t: 0, p: { ...HOLD } }, { t: 43.6, p: { ...SIP }, d: 0.5 }, { t: 44.8, p: { ...HOLD, eyes: "happy" }, d: 0.4 }], pos: () => [0.6, 0, -0.25], rotY: () => 0.9, hand: <Cup /> }}
      rosa={{ keys: [{ t: 0, p: { la: 20, ra: 30, rf: 40, re: 60, turn: -30 } }] }} /><Counter t={43} t2={46} day={90} total="$540" /></Sh>
    <Sh a={46.0} b={49.5}><OfficeShot cups={40} season="summer" t0={46} cam={[ck(46, [0.2, 1.8, 2.9], [0.5, 1.4, -1.5], 36), ck(49.5, [0.3, 1.9, 2.4], [0.5, 1.5, -1.5], 36)]}
      finn={[{ t: 0, p: { eyes: "open", mouth: "smile", turn: 20, ra: 20, rf: 50, re: 70 } }]} finnPos={[-0.3, 0, -0.55]} finnRot={Math.PI} finnHand={<Cup />} />
      <Counter t={46} t2={49.5} day={150} total="$900" /></Sh>
    <Sh a={49.5} b={55.0}><StreetShot t0={49.5} t1={55} open={1 - ramp(s, 49.8, 0.5)} finnX={[1.3, -3.2]} cam={[ck(49.5, [1.6, 1.8, 4.2], [1.0, 1.7, -1], 34), ck(55, [-1.8, 1.9, 3.6], [-2.4, 1.7, -1], 32)]} />
      <Counter t={49.6} t2={55} day={200} total="$1,200" /></Sh>
    <Sh a={55.0} b={60.0}><OfficeShot cups={98 + Math.floor(ramp(s, 55, 3) * 8)} season="winter" t0={55} cam={[ck(55, [2.2, 2.0, 2.4], [0.7, 1.7, -1.5], 38), ck(60, [2.6, 2.4, 3.6], [0.6, 1.6, -1.5], 40)]}
      finn={[{ t: 0, p: { eyes: "open", mouth: "smile", ra: 150, rf: 20, re: 20, lookY: -1, nod: -20, turn: 20 } }, { t: 57.5, p: { ra: 6, rf: 10, re: 10, lookY: 0, nod: 0, turn: 0, eyes: "happy" }, d: 0.6 }]} finnPos={[0.3, 0, -0.75]} finnRot={Math.PI + 0.2} />
      <Counter t={55} t2={60} day={300} total="$1,800" /></Sh>
    {/* 4. JULES */}
    <Sh a={60.0} b={64.2}><OfficeShot chair={false} cups={106} season="winter" cam={[ck(60, [0.6, 2.3, 5.6], [0.6, 1.5, -1.2], 36), ck(64.2, [0.7, 2.3, 5.0], [0.6, 1.6, -1.2], 36)]}
      finn={[{ t: 0, p: { ...HOLD, mouth: "smile", turn: 0 } }, { t: 62.0, p: { turn: -40, lookX: 1 }, d: 0.4 }]} finnPos={[-0.2, 0, -0.55]} finnRot={0} finnHand={<Cup />}
      jules={[{ t: 0, p: { eyes: "open", mouth: "smile" } }, { t: 61.6, p: { eyes: "wide", mouth: "o", nod: -18, turn: -20, bl: 6, br: 6 }, d: 0.3 }, { t: 62.6, p: { la: 60, le: 40, lf: 40, nod: -8 }, d: 0.3 }]}
      julesPos={(t) => [3.8 - 2.2 * ramp(t, 60, 1.6), 0, 0.1]} julesWalk={[60, 61.6]} /></Sh>
    <Sh a={64.2} b={67.0}><OfficeShot chair={false} cups={106} season="winter" cam={[ck(64.2, [-0.6, 2.0, 1.4], [-0.2, 1.95, -0.55], 32), ck(67, [-0.55, 2.0, 1.25], [-0.2, 1.95, -0.55], 30)]}
      finn={[{ t: 0, p: { ...HOLD, mouth: "smile", turn: -30, lookX: 1 } }, { t: 64.6, p: { la: 45, le: 30, lf: 20, eyes: "half", mouth: "flat", tilt: 8 }, d: 0.3 }]} finnPos={[-0.2, 0, -0.55]} finnRot={0} finnHand={<Cup />} /></Sh>
    <Sh a={67.0} b={71.0}><OfficeShot chair={false} cups={106} season="winter" cam={[ck(67, [0.6, 2.0, 2.2], [1.6, 1.95, 0.1], 32), ck(71, [0.75, 2.0, 2.0], [1.6, 1.95, 0.1], 30)]}
      jules={[{ t: 0, p: { ra: 10, rf: 70, re: 60, eyes: "open", mouth: "flat", nod: 10, lookY: 1 } }, { t: 69.4, p: { nod: 0, lookY: 0, turn: 30, eyes: "wide", lookX: -1 }, d: 0.3 }]} julesPos={() => [1.6, 0, 0.1]} />
      <Calc t={67.2} t2={71.0} /></Sh>
    <Sh a={71.0} b={76.0}><OfficeShot chair={false} cups={106} season="winter" dropCupAt={71.6} shake={s < 71.6 ? 0.03 : 0} cam={[ck(71, [-0.25, 2.0, 1.1], [-0.2, 1.95, -0.55], 30), ck(72.0, [-0.1, 1.75, 3.0], [-0.1, 1.3, -0.4], 38), ck(76, [-0.15, 1.8, 3.3], [-0.1, 1.3, -0.4], 38)]}
      finn={[{ t: 0, p: { ...HOLD, eyes: "wide", mouth: "o", jaw: 0.6, bl: 8, br: 8, turn: -10 } }, { t: 71.6, p: { ra: 20, rf: 30, re: 10 }, d: 0.3 }]} finnPos={[-0.2, 0, -0.55]} finnRot={0} finnHand={<Cup />} />
      <Slam t={71.0} t2={75.9} text="$2,190" sub="a year. on coffee." y={700} size={170} /></Sh>
    <Sh a={76.0} b={80.0} fo={0.3}><OfficeShot chair={false} cups={106} season="winter" collapseAt={76.6} shake={s > 76.6 && s < 78 ? 0.05 : 0} cam={[ck(76, [1.2, 2.4, 4.6], [0.5, 1.6, -1.3], 38), ck(80, [1.4, 2.2, 5.4], [0.4, 1.0, -1.0], 40)]}
      finn={[{ t: 0, p: { eyes: "wide", mouth: "o", la: 20, ra: 20, turn: 40, lookX: -1, lookY: -1, nod: -20 } }, { t: 76.9, p: { la: 150, ra: 150, le: 30, re: 30, eyes: "squint", mouth: "grimace", nod: 10 }, d: 0.25 }]} finnPos={[-0.2, 0, -0.55]} finnRot={0}
      jules={[{ t: 0, p: { eyes: "wide", mouth: "o", la: 40, ra: 40, bl: 8, br: 8 } }, { t: 77.0, p: { la: 120, ra: 120, le: 60, re: 60 }, d: 0.3 }]} julesPos={() => [1.6, 0, 0.3]} /></Sh>
    {/* 5. WHAT IT BUYS */}
    <Sh a={80.0} b={94.0} fi={0.3} fo={0.3}><VoidShot />
      <Tag t={82.2} t2={90.0} x={480} y={300} label="Weekend trip" amount="$650" />
      <Tag t={83.4} t2={90.0} x={1450} y={330} label="New laptop" amount="$900" color="#2fae5f" />
      <Tag t={84.5} t2={90.0} x={420} y={600} label="3 months groceries" amount="$640" color="#e0483e" />
      <Slam t={86.6} t2={90.0} text="= $2,190" color="#ffcf5a" y={760} size={120} />
      <Tag t={90.8} t2={94.0} x={1350} y={380} label="...or an emergency fund" amount="$2,190" color="#2fae5f" /></Sh>
    {/* 6. HOME BREW */}
    <Sh a={94.0} b={110.0} fi={0.3} fo={0.4}><KitchenShot cam={[ck(94, [0.5, 1.9, 2.8], [-0.4, 1.4, -1.6], 36), ck(97, [0.3, 1.8, 2.3], [-0.6, 1.4, -1.7], 34), ck(97.4, [-0.6, 1.5, -0.6], [-0.9, 1.3, -1.95], 34), ck(100.4, [-0.5, 1.55, -0.5], [-0.9, 1.3, -1.95], 30), ck(100.6, [0.0, 2.05, 0.9], [0.15, 1.9, -0.8], 32), ck(106, [0.2, 2.0, 1.2], [0.15, 1.85, -0.8], 32), ck(110, [0.8, 2.3, 3.8], [-0.2, 1.4, -1.2], 38)]} />
      <Charge x={90} y={780} label="Coffee maker" amount="−$30" t={94.6} t2={97.2} color="#e0483e" />
      <Tag t={104.0} t2={109.5} x={1430} y={300} label="Home brew" amount="$0.40 / cup" color="#2fae5f" />
      <Tag t={105.3} t2={109.5} x={1430} y={560} label="Saved this month" amount="+$168" color="#2fae5f" /></Sh>
    {/* 7. PAYOFF */}
    <Sh a={110.0} b={112.6} fi={0.3}><StreetShot t0={110} t1={112.6} open={0} thermos finnX={[-2.4, 0.2]} cam={[ck(110, [-1.6, 1.8, 5.2], [-1.4, 1.6, -1], 34), ck(112.6, [0.2, 1.8, 5.0], [0.2, 1.7, -1.5], 34)]} /><DayCard t={110.2} t2={112.5} text="Weeks later…" /></Sh>
    <Sh a={112.6} b={115.6}><CafeShot gold steam={1} season="winter" cam={[ck(112.6, [-1.3, 1.75, 0.2], [-1.5, 1.45, -1.45], 32), ck(115.6, [-1.45, 1.55, -0.55], [-1.5, 1.45, -1.45], 30)]}
      rosa={{ keys: [{ t: 0, p: { la: 130, le: 20, mouth: "grin", eyes: "happy", turn: -20 } }] }} /></Sh>
    <Sh a={115.6} b={118.6} fo={0.4}><StreetShot t0={115.6} t1={118.6} open={1} thermos rosa finnX={[-0.4, -0.4]} cam={[ck(115.6, [0.2, 2.0, 4.6], [0.4, 1.6, -1.2], 34), ck(118.6, [-0.2, 2.0, 3.4], [-0.3, 1.9, -0.2], 30)]} /></Sh>
    <Wordmark />
    <Captions />
    <Vignette />
    </FontGate><Audio src={staticFile("coffee-2190/mix.wav")} />
  </AbsoluteFill>; };
void JULES; void FINN; void P0; void Cup;
