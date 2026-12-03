// Shared kit for the full "Obamacare +13%" video: timing helper, bakery set (any time of day), stages, cards, icons.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, staticFile } from "remotion";
import { clamp, Depth, eio, prog, S, useSec } from "../../styles/stickstory/core";
import { Character, Look2, P2, Pose2, Expr } from "../../styles/stickstory/rig2";
import { Particles } from "../../styles/stickstory/fx";
import { WIN } from "./Plates";

export const SLUG = "aca-2027-premiums";
export type W = { word: string; start: number; end: number };
/** T(word, nth) for one chapter's words.json (case/punctuation-insensitive) */
export const makeT = (words: W[]) => (w: string, n = 1) => {
  const norm = (x: string) => x.toLowerCase().replace(/[^a-z0-9']/g, "");
  const m = words.filter((x) => norm(x.word) === norm(w)); if (!m.length) throw new Error("word not found: " + w);
  return m[Math.min(n, m.length) - 1].start;
};
export const endOf = (words: W[]) => words[words.length - 1].end;
export const fmt = (v: number) => "$" + Math.round(v).toLocaleString("en-US");
export const plate = (n: string) => <Img src={staticFile(`${SLUG}/plate_AcaPlate${n}.png`)} style={{ position: "absolute", left: -240, top: -160, width: 2400, height: 1400 }} />;
export const svgFull = { position: "absolute" as const, left: 0, top: 0, overflow: "visible" as const };

// ---------- cast ----------
export const LINDA: Look2 = { hair: "bob", hairColor: "#9c5f3e", hairLight: "#d39a72", outfit: "tshirt", hoodie: ["#d9606f", "#a63a4a", "#f08a96"], apron: "#f7f0e4", earrings: "#ffd166", lips: "#c25a6a", wrinkles: true, brow: "#8a7a6a" };
export const TOM: Look2 = { hair: "side", hairColor: "#bdbdc4", hairLight: "#ececf0", glasses: "round", mustache: true, wrinkles: true, outfit: "tshirt", hoodie: ["#3f6fa8", "#244a78", "#6a98d0"], apron: "#f7f0e4", skin: ["#f3c9a0", "#d9a173", "#a8683f"], brow: "#8c8c94" };
P2.lookLeft = { ...P2.counterRest, lookX: -0.8 };
P2.lookRight = { ...P2.counterRest, lookX: 0.8 };
// extra generic poses
P2.typing = { ls: 40, le: -96, rs: 40, re: -92, lean: 7, dy: 8, lookX: 0.1, lookY: 0.8, lh: "fist", rh: "fist" };
P2.mugUp = { ls: 30, le: -64, rs: 34, re: -128, rh: "fist", lookX: -0.4, lookY: 0.1 };
P2.phoneEar = { ls: 30, le: -64, rs: 40, re: -150, rh: "fist", lookX: 0.5, lookY: -0.1, tilt: 6 };
P2.armsCross = { ls: 34, le: -118, rs: 34, re: -118, lookX: 0, dy: 2 };
P2.cheer = { ls: 150, le: 20, rs: 150, re: 20, dy: -10, lh: "fist", rh: "fist", lookY: -0.3 };
P2.thumbsUp = { ls: 30, le: -64, rs: 50, re: -120, rh: "fist", lookX: 0, tilt: 3 };
P2.pointLeft = { ls: 14, le: -10, rs: 96, re: -4, rh: "point", lookX: -0.8 };
P2.present = { ls: 70, le: -40, rs: 20, re: -20, lh: "open", lookX: -0.6, dy: -2 };
P2.facepalm = { ls: 14, le: -10, rs: 50, re: -160, rh: "open", lookY: 0.4, tilt: -5, dy: 4 };
export const LX = 770, TX = 1170, NECK = 590, R = 90, CLIP = 714;

// ---------- bakery set (plates from the cold open), any mood ----------
export type Mood = "day" | "evening" | "night";
export const Bakery: React.FC<{ id: string; mood?: Mood; lp: { pose: Pose2; impact: number }; tp: { pose: Pose2; impact: number }; le: { e: Expr; at: number }; te: { e: Expr; at: number };
  lProp?: React.ReactNode; tProp?: React.ReactNode; sweat?: boolean; front?: React.ReactNode; wall?: React.ReactNode }> = ({ id, mood = "day", lp, tp, le, te, lProp, tProp, sweat, front, wall }) => {
  const { s, f } = useSec(); const lampFlick = 0.92 + 0.08 * Math.sin(f * 0.37) * Math.sin(f * 0.11);
  const night = mood !== "day"; const tint = mood === "night" ? "rgba(20,30,70,0.5)" : mood === "evening" ? "rgba(90,50,80,0.28)" : "rgba(0,0,0,0)";
  return <>
    <Depth d={2.6}>{plate("Street")}<div style={{ position: "absolute", left: WIN.x - 260, top: WIN.y - 160, width: WIN.w + 520, height: WIN.h + 300, background: mood === "night" ? "rgba(8,14,40,0.78)" : mood === "evening" ? "rgba(255,120,60,0.32)" : "transparent", mixBlendMode: mood === "evening" ? "multiply" : "normal" }} /></Depth>
    {plate("Wall")}
    {wall}
    <svg width={1920} height={1080} style={{ ...svgFull, mixBlendMode: "screen", pointerEvents: "none" }}>
      <defs><filter id={`sb${id}`}><feGaussianBlur stdDeviation="14" /></filter></defs>
      {!night && <polygon points={`${WIN.x + 20},${WIN.y} ${WIN.x + WIN.w},${WIN.y} ${WIN.x + WIN.w + 620},720 ${WIN.x + 260},720`} fill="rgba(255,241,207,0.16)" filter={`url(#sb${id})`} />}
      {[560, 1330].map((x) => <ellipse key={x} cx={x} cy={300} rx={260} ry={190} fill={`rgba(255,214,140,${(night ? 0.34 : 0.22) * lampFlick})`} filter={`url(#sb${id})`} />)}
    </svg>
    <svg width={1920} height={1080} style={svgFull}><g transform="translate(60,80)"><Particles w={1100} h={620} n={30} color="rgba(255,236,190,0.5)" seed={`d${id}`} rise={8} size={2.2} /></g></svg>
    {plate("Back")}
    <svg width={1920} height={1080} style={svgFull}>
      {[0, 1, 2].map((i) => { const ph = (s * 0.45 + i / 3) % 1; return <path key={i} d={`M${1540 + i * 12 + Math.sin(ph * 6 + i) * 8},${440 - ph * 90} q8,-12 0,-24`} stroke="#fff" strokeWidth={5} fill="none" opacity={(1 - ph) * 0.4} strokeLinecap="round" />; })}
      <Character id={`L${id}`} x={LX} y={NECK} R={R} L={LINDA} pose={lp.pose} impact={lp.impact} expr={le} sweat={sweat} clipY={CLIP} rim={night ? "#ffcf8a" : "#ffe1a8"} prop={lProp} />
      <Character id={`T${id}`} x={TX} y={NECK} R={R} L={TOM} pose={tp.pose} impact={tp.impact} expr={te} sweat={sweat} clipY={CLIP} rim={night ? "#ffcf8a" : "#ffe1a8"} prop={tProp} />
    </svg>
    {plate("Counter")}
    {front}
    <Depth d={0.72}>{plate("Fg")}</Depth>
    <AbsoluteFill style={{ background: tint, mixBlendMode: "multiply", pointerEvents: "none" }} />
    {night && <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, rgba(255,190,110,0.18), rgba(0,0,0,0) 55%)", mixBlendMode: "screen", pointerEvents: "none" }} />}
  </>;
};

// ---------- props ----------
export const Envelope: React.FC<{ w?: number }> = ({ w = 120 }) => <g>
  <rect x={-w / 2} y={-w * 0.33} width={w} height={w * 0.66} rx={4} fill="#fbf7ef" stroke={S.ink} strokeWidth={4} />
  <path d={`M${-w / 2},${-w * 0.33} L0,${w * 0.06} L${w / 2},${-w * 0.33}`} fill="none" stroke={S.ink} strokeWidth={3.5} />
</g>;
export const Mug: React.FC<{ w?: number; steam?: boolean }> = ({ w = 60, steam = true }) => { const { s } = useSec();
  return <g><rect x={-w / 2} y={-w * 0.9} width={w} height={w * 0.9} rx={8} fill="#f4efe6" stroke={S.ink} strokeWidth={4} /><rect x={-w / 2 + 4} y={-w * 0.85} width={w - 8} height={10} fill="#5a3520" />
    <path d={`M${w / 2},${-w * 0.7} q${w * 0.4},${w * 0.05} 0,${w * 0.45}`} stroke={S.ink} strokeWidth={6} fill="none" />
    {steam && [0, 1].map((i) => { const ph = (s * 0.6 + i / 2) % 1; return <path key={i} d={`M${-8 + i * 14},${-w - ph * 50} q8,-12 0,-24`} stroke="#fff" strokeWidth={4} fill="none" opacity={(1 - ph) * 0.6} strokeLinecap="round" />; })}</g>; };
export const Phone: React.FC<{ w?: number; ring?: boolean }> = ({ w = 44, ring }) => { const { f } = useSec(); const sh = ring ? Math.sin(f * 2.2) * 6 : 0;
  return <g transform={`rotate(${sh})`}><rect x={-w / 2} y={-w * 1.9} width={w} height={w * 1.9} rx={8} fill="#22252c" stroke={S.ink} strokeWidth={4} /><rect x={-w / 2 + 5} y={-w * 1.9 + 8} width={w - 10} height={w * 1.9 - 18} rx={4} fill={ring ? "#47d7ff" : "#3a4a66"} /></g>; };
/** laptop sitting on the counter (world coords, base centre at x,y) with HTML screen content */
export const Laptop: React.FC<{ x: number; y: number; w?: number; children?: React.ReactNode; flip?: boolean }> = ({ x, y, w = 360, children, flip }) => {
  const h = w * 0.62;
  return <div style={{ position: "absolute", left: x - w / 2, top: y - h - 14, width: w, height: h + 30 }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, background: "#2a2d34", border: `5px solid ${S.ink}`, borderRadius: 12, boxSizing: "border-box", overflow: "hidden", transform: flip ? "scaleX(-1)" : undefined }}>
      {flip ? <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 50% 50%, #9aa3b5 0 10%, #3a3f4a 11%)" }} /> : <div style={{ position: "absolute", inset: 6, borderRadius: 6, background: "#f4f7fb", overflow: "hidden" }}>{children}</div>}
    </div>
    <div style={{ position: "absolute", left: -w * 0.08, top: h - 4, width: w * 1.16, height: 22, background: "linear-gradient(#cfd4dc,#8f96a3)", border: `5px solid ${S.ink}`, borderRadius: "4px 4px 14px 14px", boxSizing: "border-box" }} />
  </div>;
};

// ---------- stages ----------
export const DarkStage: React.FC<{ c1?: string; c2?: string; dust?: string; seed?: string; children?: React.ReactNode }> = ({ c1 = "#1c2448", c2 = "#05060f", dust = "rgba(120,170,255,0.3)", seed = "ds", children }) =>
  <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 35%, ${c1} 0%, ${c2} 75%)` }}>
    <svg width={1920} height={1080} style={{ position: "absolute" }}><Particles w={1920} h={1080} n={50} color={dust} seed={seed} rise={20} /></svg>
    {children}
  </AbsoluteFill>;
/** tilted CSS-3D floor stage; children are placed in floor coords (0,0 = centre) and may use Standee */
export const Floor3D: React.FC<{ x: number; y: number; z: number; tilt: number; rz?: number; grid?: string; base?: string; children?: React.ReactNode; oy?: number }> = ({ x, y, z, tilt, rz = 0, grid = "rgba(120,170,255,0.22)", base = "#0b1430", children, oy = 690 }) =>
  <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transformStyle: "preserve-3d", transform: `translate(960px,${oy}px) rotateX(${tilt}deg) rotateZ(${rz}deg) scale(${z}) translate(${-x}px,${-y}px)` }}>
    <div style={{ position: "absolute", left: -3000, top: -2000, width: 6000, height: 4000, background: `repeating-linear-gradient(0deg, ${grid} 0 2px, transparent 2px 120px), repeating-linear-gradient(90deg, ${grid} 0 2px, transparent 2px 120px), radial-gradient(ellipse at 50% 50%, ${base}, #02040c 70%)` }} />
    {children}
  </div>;
export type MK = { t: number; x: number; y: number; z: number; tilt: number; rz?: number };
export const mk = (keys: MK[], s: number, p: keyof MK) => interpolate(s, keys.map((k) => k.t), keys.map((k) => (k[p] as number) ?? 0), { ...clamp, easing: eio });

// ---------- type & cards ----------
/** big slam number/text (screen space) */
export const Slam: React.FC<{ x: number; y: number; t: number; text: React.ReactNode; size?: number; color?: string; sub?: string; w?: number; out?: number }> = ({ x, y, t, text, size = 150, color = S.accent.red, sub, w = 1200, out = 1e9 }) => {
  const { s } = useSec(); if (s < t - 0.05 || s > out + 0.3) return null; const k = interpolate(s, [t - 0.05, t + 0.1, t + 0.28], [0.3, 1.12, 1], clamp); const o = 1 - prog(s, out, 0.3);
  return <div style={{ position: "absolute", left: x - w / 2, top: y, width: w, textAlign: "center", opacity: o, transform: `scale(${k})` }}>
    <div style={{ fontFamily: S.bold, fontWeight: 900, fontSize: size, lineHeight: 1, color, WebkitTextStroke: `${size / 22}px #14070a`, paintOrder: "stroke fill", textShadow: `0 0 40px ${color}88` }}>{text}</div>
    {sub && <div style={{ fontFamily: S.hand, fontWeight: 700, fontSize: size * 0.3, color: "#fff", marginTop: 6, textShadow: "0 3px 10px #000" }}>{sub}</div>}
  </div>;
};
/** white paper card that pops in (screen or world space) */
export const Card: React.FC<{ x: number; y: number; w: number; h: number; t: number; rot?: number; out?: number; children: React.ReactNode; bg?: string; from?: "pop" | "up" | "left" | "right" }> = ({ x, y, w, h, t, rot = 0, out = 1e9, children, bg = "linear-gradient(180deg,#fffef9,#f3eee3)", from = "pop" }) => {
  const { s } = useSec(); if (s < t || s > out + 0.4) return null; const p = prog(s, t, 0.45, Easing.out(Easing.back(1.5))); const o = prog(s, out, 0.35, Easing.in(Easing.cubic));
  const tr = from === "pop" ? `scale(${p * (1 - o * 0.3)})` : from === "up" ? `translateY(${(1 - p) * 700 + o * -900}px)` : `translateX(${(1 - p) * (from === "left" ? -1400 : 1400) + o * (from === "left" ? -1600 : 1600)}px)`;
  return <div style={{ position: "absolute", left: x, top: y, width: w, height: h, transform: `${tr} rotate(${rot}deg)`, opacity: from === "pop" ? Math.min(1, p * 2) * (1 - o) : 1, background: bg, borderRadius: 16, boxShadow: "0 30px 60px rgba(0,0,0,0.5), 0 4px 10px rgba(0,0,0,0.3)", border: `5px solid ${S.ink}`, boxSizing: "border-box", fontFamily: S.bold, color: "#2b2b30", overflow: "hidden" }}>{children}</div>;
};
export const Source: React.FC<{ text: string; t?: number }> = ({ text, t = 0 }) => { const { s } = useSec();
  return <div style={{ position: "absolute", left: 70, bottom: 36, fontFamily: S.bold, fontWeight: 800, fontSize: 18, color: "rgba(255,255,255,0.6)", opacity: prog(s, t, 0.4), textShadow: "0 2px 6px #000" }}>{text}</div>; };

// ---------- icons ----------
/** flat person icon (SVG, feet at 0,0) */
export const Person: React.FC<{ h?: number; c?: string; skin?: string; walk?: number; hair?: string; dim?: number }> = ({ h = 120, c = "#47d7ff", skin = "#f1b583", walk = 0, hair = "#3a2a20", dim = 0 }) => {
  const k = h / 120; const sw = Math.sin(walk) * 18;
  return <g opacity={1 - dim * 0.7} style={{ filter: dim ? "grayscale(1)" : undefined }}>
    <path d={`M${-8 * k},${-44 * k} L${-8 * k - sw * k * 0.6},0 M${8 * k},${-44 * k} L${8 * k + sw * k * 0.6},0`} stroke={S.ink} strokeWidth={9 * k} strokeLinecap="round" />
    <rect x={-20 * k} y={-92 * k} width={40 * k} height={54 * k} rx={16 * k} fill={c} stroke={S.ink} strokeWidth={4 * k} />
    <circle cx={0} cy={-106 * k} r={16 * k} fill={skin} stroke={S.ink} strokeWidth={4 * k} />
    <path d={`M${-16 * k},${-108 * k} Q0,${-130 * k} ${16 * k},${-108 * k} Q0,${-116 * k} ${-16 * k},${-108 * k}Z`} fill={hair} />
  </g>;
};
export const PCOL = ["#47d7ff", "#ffc23d", "#76ff3a", "#ff7ab0", "#9b6bff", "#ff9a3d", "#5be3b0"];
export const SKINS = ["#f1b583", "#d9a173", "#a8683f", "#7a4a2a", "#ffd9ad"];
/** red rubber stamp (HTML) */
export const Stamp: React.FC<{ x: number; y: number; t: number; text: string; color?: string; rot?: number; size?: number }> = ({ x, y, t, text, color = "#d3261b", rot = -12, size = 80 }) => {
  const { s } = useSec(); if (s < t) return null; const k = interpolate(s, [t, t + 0.12, t + 0.22], [2.2, 0.92, 1], clamp);
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${k})`, opacity: prog(s, t, 0.08), border: `${size / 10}px solid ${color}`, borderRadius: 12, padding: `${size * 0.05}px ${size * 0.3}px`, fontFamily: S.bold, fontWeight: 900, fontSize: size, color, letterSpacing: 4, whiteSpace: "nowrap", background: "rgba(255,255,255,0.08)" }}>{text}</div>;
};
/** chapter title card (black, number + title), 3 s */
export const ChapterCard: React.FC<{ n: number; title: string; sub?: string }> = ({ n, title, sub }) => {
  const { s } = useSec(); const a = prog(s, 0.15, 0.5); const o = 1 - prog(s, 2.55, 0.4);
  return <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, #1d1a24 0%, #050407 70%)", opacity: o }}>
    <svg width={1920} height={1080} style={{ position: "absolute" }}><Particles w={1920} h={1080} n={40} color="rgba(255,194,61,0.3)" seed={`cc${n}`} rise={25} /></svg>
    <div style={{ position: "absolute", left: 0, top: 360, width: 1920, textAlign: "center", fontFamily: S.bold }}>
      <div style={{ fontWeight: 900, fontSize: 34, letterSpacing: 14, color: S.accent.gold, opacity: a }}>CHAPTER {n}</div>
      <div style={{ width: 120 * a, height: 6, background: S.accent.red, margin: "22px auto 26px" }} />
      <div style={{ fontWeight: 900, fontSize: 96, color: "#fff", opacity: a, transform: `translateY(${(1 - a) * 30}px)`, letterSpacing: 2 }}>{title}</div>
      {sub && <div style={{ fontFamily: S.hand, fontWeight: 700, fontSize: 44, color: "rgba(255,255,255,0.7)", marginTop: 14, opacity: prog(s, 0.6, 0.5) }}>{sub}</div>}
    </div>
  </AbsoluteFill>;
};
/** soft vertical light sweep across text (decor) */
export const rnd = random;

export type ChData = { words: W[]; lines: { text: string; start: number; end: number; w0: number }[] };
/** timing for one chapter: T(word,n), L(i) = start of line i, Le(i) = end of line i, END = last word end */
export const chap = (d: ChData) => ({ T: makeT(d.words), L: (i: number) => d.lines[i].start, Le: (i: number) => d.lines[i].end, END: endOf(d.words),
  /** word k (0-based) inside line i */ Wd: (i: number, k: number) => d.words[d.lines[i].w0 + k].start });
