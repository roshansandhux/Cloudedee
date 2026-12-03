// paycheck-48h kit: palette, plates, grain, phone UI (lock / bank / messages / calendar), receipts, charge tags,
// handwritten reveals, rain, light pools, shot shell.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, spring, staticFile } from "remotion";
import { clamp, eio, prog, useSec } from "../../styles/stickstory/core";

export const SLUG = "paycheck-48h";
export const C = { ink: "#2b2a2e", paper: "#f4efe3", graphite: "#45464d", red: "#e0483e", green: "#2fae5f", amber: "#ffb259", night: "#0c1330", blue: "#3d7bf5" };
export const UI = "Montserrat, Arial, sans-serif"; export const HAND = "Kalam, 'Comic Sans MS', cursive";
export const file = (n: string) => staticFile(`${SLUG}/${n}`);
export const Plate: React.FC<{ n: string; style?: React.CSSProperties }> = ({ n, style }) =>
  <Img src={file(`plate_${n}.png`)} style={{ position: "absolute", left: -240, top: -160, width: 2400, height: 1400, ...style }} />;

/** shot shell: visible in [a,b); optional fade in/out (s) for soft dissolves; fades from/to black when `black` */
export const Sh: React.FC<{ a: number; b: number; fi?: number; fo?: number; children: React.ReactNode; bg?: string }> = ({ a, b, fi = 0, fo = 0, children, bg = "#000" }) => {
  const { s } = useSec(); if (s < a || s >= b) return null;
  const o = Math.min(fi > 0 ? interpolate(s, [a, a + fi], [0, 1], clamp) : 1, fo > 0 ? interpolate(s, [b - fo, b], [1, 0], clamp) : 1);
  return <AbsoluteFill style={{ background: bg }}><AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill></AbsoluteFill>;
};

/** paper grain + soft vignette over everything (baked texture, jittered like film) */
export const Grain: React.FC<{ o?: number }> = ({ o = 0.5 }) => { const { f } = useSec(); const j = Math.floor(f / 2);
  return <AbsoluteFill style={{ pointerEvents: "none" }}>
    <Img src={file("plate_PcGrain.png")} style={{ position: "absolute", left: -40 + (random(`gx${j}`) * 30), top: -30 + random(`gy${j}`) * 24, width: 2400 * 0.84, height: 1400 * 0.84, mixBlendMode: "multiply", opacity: o }} />
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 78% 72% at 50% 50%, rgba(0,0,0,0) 58%, rgba(0,0,0,0.42) 100%)" }} />
  </AbsoluteFill>; };

/** colour grade overlays */
export const Grade: React.FC<{ kind: "night" | "morning" | "day" | "amber" | "rain" | "fridge"; k?: number }> = ({ kind, k = 1 }) => {
  const m: Record<string, [string, string, number]> = {
    night: ["rgba(40,58,130,1)", "multiply", 0.62], morning: ["rgba(205,214,226,1)", "multiply", 0.55], day: ["rgba(236,238,232,1)", "multiply", 0.35],
    amber: ["rgba(255,170,90,1)", "multiply", 0.42], rain: ["rgba(36,52,110,1)", "multiply", 0.66], fridge: ["rgba(60,78,140,1)", "multiply", 0.55] };
  const [c, mode, o] = m[kind];
  return <AbsoluteFill style={{ background: c, mixBlendMode: mode as any, opacity: o * k, pointerEvents: "none" }} />;
};
export const Pool: React.FC<{ x: number; y: number; r: number; c: string; o?: number; sy?: number }> = ({ x, y, r, c, o = 0.5, sy = 1 }) =>
  <div style={{ position: "absolute", left: x - r, top: y - r * sy, width: r * 2, height: r * 2 * sy, borderRadius: "50%", background: `radial-gradient(closest-side, ${c}, rgba(0,0,0,0))`, opacity: o, mixBlendMode: "screen", pointerEvents: "none" }} />;

// ================= PHONE =================
export const PW = 320, PH = 660;
/** phone body; children = screen content (296x636 box). lit 0..1 dims the screen. */
export const Phone: React.FC<{ children?: React.ReactNode; lit?: number; face?: "up" | "down"; glow?: string }> = ({ children, lit = 1, face = "up", glow = "rgba(150,190,255,0.5)" }) =>
  <div style={{ position: "absolute", left: -PW / 2, top: -PH / 2, width: PW, height: PH, borderRadius: 48, background: face === "down" ? "linear-gradient(150deg,#3a3d46,#1b1c22)" : "#121318", border: "5px solid #2b2a2e", boxShadow: `0 18px 40px rgba(0,0,0,0.55)${lit > 0.2 && face === "up" ? `, 0 0 ${70 * lit}px ${glow}` : ""}` }}>
    {face === "up" ? <div style={{ position: "absolute", left: 10, top: 10, width: PW - 30, height: PH - 30, borderRadius: 38, overflow: "hidden", background: "#05060a" }}>
      {children}
      <div style={{ position: "absolute", left: (PW - 30) / 2 - 42, top: 10, width: 84, height: 22, borderRadius: 11, background: "#05060a" }} />
      <div style={{ position: "absolute", inset: 0, background: "#000", opacity: 1 - lit }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(125deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0) 38%)" }} />
    </div> : <><div style={{ position: "absolute", left: 30, top: 30, width: 96, height: 120, borderRadius: 26, background: "#2a2c34", border: "3px solid #15161b" }}>
      {[[22, 22], [62, 22], [22, 70]].map(([x, y], i) => <div key={i} style={{ position: "absolute", left: x - 6, top: y - 6, width: 34, height: 34, borderRadius: 17, background: "#0b0c10", border: "3px solid #3d404a" }} />)}</div></>}
  </div>;

const SW = PW - 30;
export const Wall: React.FC<{ tone?: "night" | "day" }> = ({ tone = "night" }) => <div style={{ position: "absolute", inset: 0, background: tone === "night" ? "radial-gradient(ellipse at 30% 20%, #3b3a78 0%, #1a1a3c 45%, #0b0b1c 100%)" : "linear-gradient(160deg,#dfe6ef,#c4cfdd)" }}>
  <div style={{ position: "absolute", left: -60, top: 360, width: 300, height: 300, borderRadius: "50%", background: "rgba(120,110,220,0.25)", filter: "blur(30px)" }} /></div>;

export type Notif = { t: number; app?: string; title: string; amount?: string; color?: string };
/** lock screen with stacking notifications (newest on top) */
export const Lock: React.FC<{ time: string; date: string; notifs: Notif[] }> = ({ time, date, notifs }) => {
  const { s } = useSec(); const shown = notifs.filter((n) => s >= n.t);
  return <div style={{ position: "absolute", inset: 0 }}><Wall />
    <div style={{ position: "absolute", top: 54, width: "100%", textAlign: "center", fontFamily: UI, fontWeight: 700, fontSize: 22, color: "rgba(255,255,255,0.85)" }}>{date}</div>
    <div style={{ position: "absolute", top: 76, width: "100%", textAlign: "center", fontFamily: UI, fontWeight: 800, fontSize: 92, color: "#fff", letterSpacing: -2 }}>{time}</div>
    {shown.map((n, i) => { const order = shown.length - 1 - i; let y = 230; for (let j = shown.length - 1; j > i; j--) y += interpolate(s, [shown[j].t, shown[j].t + 0.35], [0, 138], { ...clamp, easing: eio });
      const p = interpolate(s, [n.t, n.t + 0.35], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.3)) });
      return <div key={i} style={{ position: "absolute", left: 10, top: y, width: SW - 20, transform: `translateY(${(1 - p) * -40}px) scale(${0.9 + 0.1 * p})`, opacity: Math.min(1, p * 1.4) * (order > 2 ? 0 : 1), background: "rgba(248,248,250,0.94)", borderRadius: 24, padding: "14px 16px 14px 16px", boxSizing: "border-box", boxShadow: "0 8px 20px rgba(0,0,0,0.35)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: UI, fontWeight: 700, fontSize: 15, color: "#6b6f7a" }}>
          <div style={{ width: 26, height: 26, borderRadius: 8, background: n.color ?? C.green, color: "#fff", fontWeight: 900, fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center" }}>$</div>{n.app ?? "BANK"} · now</div>
        <div style={{ fontFamily: UI, fontWeight: 900, fontSize: 21, color: "#16171c", marginTop: 6, letterSpacing: 0.2 }}>{n.title}</div>
        {n.amount && <div style={{ fontFamily: UI, fontWeight: 900, fontSize: 34, color: n.amount.startsWith("+") ? C.green : "#1c1d22", lineHeight: 1.1 }}>{n.amount}</div>}
      </div>; })}
  </div>;
};
/** banking app balance screen; optional roll from a previous amount */
export const Bank: React.FC<{ amount: number; from?: number; t?: number; label?: string; red?: boolean }> = ({ amount, from, t = -9, label = "Available balance", red }) => {
  const { s } = useSec(); const v = from === undefined ? amount : Math.round(interpolate(s, [t, t + 0.7], [from, amount], { ...clamp, easing: Easing.out(Easing.cubic) }));
  return <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,#f6f7fb,#e9ecf3)", fontFamily: UI }}>
    <div style={{ position: "absolute", top: 58, left: 22, fontWeight: 800, fontSize: 17, color: "#7a7f8c" }}>CHECKING ••4821</div>
    <div style={{ position: "absolute", top: 150, left: 0, width: "100%", textAlign: "center", fontWeight: 700, fontSize: 21, color: "#5b606c" }}>{label}</div>
    <div style={{ position: "absolute", top: 186, left: 0, width: "100%", textAlign: "center", fontWeight: 900, fontSize: 82, color: red ? "#c2362d" : "#17181d", letterSpacing: -2 }}>${v.toLocaleString("en-US")}</div>
    <div style={{ position: "absolute", top: 320, left: 22, right: 22, height: 2, background: "#d7dbe4" }} />
    {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", top: 350 + i * 62, left: 22, right: 22, height: 44, borderRadius: 12, background: "#fff", opacity: 0.9 }}>
      <div style={{ position: "absolute", left: 14, top: 14, width: 90 + i * 30, height: 14, borderRadius: 7, background: "#e3e6ee" }} />
      <div style={{ position: "absolute", right: 14, top: 14, width: 50, height: 14, borderRadius: 7, background: "#e3e6ee" }} /></div>)}
  </div>;
};
export type Op = { t: number; type: "type" | "del"; text?: string; n?: number; cps?: number };
export const composer = (s: number, ops: Op[]) => { let txt = ""; for (const o of ops) { if (s < o.t) break; const cps = o.cps ?? 11; const n = Math.floor((s - o.t) * cps) + 1;
  if (o.type === "type") txt += (o.text ?? "").slice(0, Math.min(n, (o.text ?? "").length)); else txt = txt.slice(0, Math.max(0, txt.length - Math.min(n, o.n ?? 0))); } return txt; };
export type Msg = { t: number; me?: boolean; text: string };
/** messages thread with Jules; optional composer (typing ops) + keyboard; send at tSend clears the composer */
export const Messages: React.FC<{ msgs: Msg[]; ops?: Op[]; tSend?: number; keyboard?: boolean }> = ({ msgs, ops = [], tSend = 1e9, keyboard }) => {
  const { s, f } = useSec(); const shown = msgs.filter((m) => s >= m.t); const typed = s < tSend ? composer(s, ops) : "";
  const kb = keyboard ? 250 : 0; const cursor = Math.floor(f / 15) % 2 === 0;
  let y = PH - 30 - kb - 84; const items: React.ReactNode[] = [];
  for (let i = shown.length - 1; i >= 0; i--) { const m = shown[i]; const p = interpolate(s, [m.t, m.t + 0.3], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.4)) }); const lines = Math.ceil(m.text.length / 17); const h = 30 + lines * 28;
    y -= h + 12; items.push(<div key={i} style={{ position: "absolute", top: y, [m.me ? "right" : "left"]: 14, maxWidth: SW * 0.74, padding: "12px 16px", borderRadius: 22, background: m.me ? C.blue : "#e6e7ec", color: m.me ? "#fff" : "#16171c", fontFamily: UI, fontWeight: 700, fontSize: 23, lineHeight: "28px", transform: `scale(${0.7 + 0.3 * p})`, transformOrigin: m.me ? "100% 100%" : "0 100%", opacity: p }}>{m.text}</div>); }
  return <div style={{ position: "absolute", inset: 0, background: "#fbfbfd", fontFamily: UI }}>
    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 128, background: "#f1f2f6", borderBottom: "2px solid #e2e3e8", textAlign: "center" }}>
      <div style={{ width: 52, height: 52, borderRadius: 26, background: "#d9a23a", margin: "44px auto 0", color: "#fff", fontWeight: 900, fontSize: 26, lineHeight: "52px" }}>J</div>
      <div style={{ fontWeight: 800, fontSize: 17, color: "#16171c", marginTop: 2 }}>Jules</div></div>
    {items}
    <div style={{ position: "absolute", left: 12, right: 12, bottom: kb + 20, minHeight: 52, borderRadius: 26, border: "2px solid #d5d7de", background: "#fff", padding: "11px 18px", boxSizing: "border-box", fontWeight: 700, fontSize: 23, color: typed ? "#16171c" : "#a4a8b3" }}>
      {typed || (ops.length ? "" : "Message")}{ops.length > 0 && s < tSend && cursor && <span style={{ display: "inline-block", width: 3, height: 26, background: C.blue, marginLeft: 2, verticalAlign: "middle" }} />}</div>
    {keyboard && <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: kb, background: "#d4d6dd", padding: "14px 4px", boxSizing: "border-box" }}>
      {["qwertyuiop", "asdfghjkl", "zxcvbnm"].map((row, r) => <div key={r} style={{ display: "flex", justifyContent: "center", gap: 4, marginBottom: 9 }}>
        {row.split("").map((ch) => { const hot = ops.length > 0 && s < tSend && typed.length > 0 && typed[typed.length - 1].toLowerCase() === ch && (f % 6) < 4;
          return <div key={ch} style={{ width: 24, height: 40, borderRadius: 6, background: hot ? "#9aa0ad" : "#fff", boxShadow: "0 2px 0 #9ea2ad", fontWeight: 700, fontSize: 17, color: "#1d1e24", textAlign: "center", lineHeight: "40px" }}>{ch}</div>; })}</div>)}
      <div style={{ margin: "0 auto", width: 160, height: 40, borderRadius: 6, background: "#fff", boxShadow: "0 2px 0 #9ea2ad" }} />
    </div>}
  </div>;
};
/** calendar: week strip that swipes forward one week per swipe time; Friday 20 = PAYDAY (November 2026: Nov 1 is a Sunday) */
export const Calendar: React.FC<{ swipes: number[]; tPick: number }> = ({ swipes, tPick }) => {
  const { s } = useSec(); let w = 0; for (const t of swipes) w += interpolate(s, [t, t + 0.4], [0, 1], { ...clamp, easing: eio });
  const cell = SW / 7; const picked = s >= tPick; const pp = prog(s, tPick, 0.35, Easing.out(Easing.back(1.5)));
  return <div style={{ position: "absolute", inset: 0, background: "#fbfbfd", fontFamily: UI }}>
    <div style={{ position: "absolute", top: 58, left: 20, fontWeight: 900, fontSize: 30, color: "#16171c" }}>November</div>
    <div style={{ position: "absolute", top: 108, left: 0, width: SW, display: "flex" }}>{"SMTWTFS".split("").map((d, i) => <div key={i} style={{ width: cell, textAlign: "center", fontWeight: 800, fontSize: 15, color: "#8b8f9a" }}>{d}</div>)}</div>
    <div style={{ position: "absolute", top: 134, left: 0, width: SW, height: 70, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: -w * SW, top: 0, display: "flex" }}>{Array.from({ length: 21 }, (_, i) => { const d = i + 1; const today = d === 7, pay = d === 20;
        return <div key={d} style={{ width: cell, height: 70, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <div style={{ width: 38, height: 38, borderRadius: 19, lineHeight: "38px", textAlign: "center", fontWeight: 900, fontSize: 20, background: today ? "#e0483e" : pay && picked ? C.green : "transparent", color: today || (pay && picked) ? "#fff" : "#16171c" }}>{d}</div>
          {pay && <div style={{ width: 7, height: 7, borderRadius: 4, background: C.green, marginTop: 4 }} />}</div>; })}</div></div>
    <div style={{ position: "absolute", top: 214, left: 16, right: 16, height: 2, background: "#e2e3e8" }} />
    <div style={{ position: "absolute", top: 236, left: 20, fontWeight: 800, fontSize: 19, color: "#6b6f7a" }}>{picked ? "Friday, Nov 20" : "Saturday, Nov 7"}</div>
    {!picked ? <div style={{ position: "absolute", top: 276, left: 20, fontWeight: 700, fontSize: 19, color: "#a4a8b3" }}>No events</div> :
      <div style={{ position: "absolute", top: 276, left: 16, right: 16, borderRadius: 16, background: "rgba(47,174,95,0.14)", borderLeft: `8px solid ${C.green}`, padding: "16px 18px", transform: `scale(${0.85 + 0.15 * pp})`, opacity: pp, transformOrigin: "0 0" }}>
        <div style={{ fontWeight: 900, fontSize: 34, color: "#16171c" }}>PAYDAY</div>
        <div style={{ fontWeight: 800, fontSize: 20, color: C.green, marginTop: 4 }}>in 13 days</div></div>}
  </div>;
};

// ================= PAPER =================
/** receipt (HTML), centred at 0,0 */
export const Receipt: React.FC<{ label: string; amount: string; w?: number; h?: number; rot?: number }> = ({ label, amount, w = 230, h = 300, rot = 0 }) => {
  const zz = Array.from({ length: 13 }, (_, i) => `${100 - (i / 12) * 100}% ${i % 2 ? 96 : 100}%`).join(", ");
  return <div style={{ position: "absolute", left: -w / 2, top: -h / 2, width: w, height: h, transform: `rotate(${rot}deg)`, filter: "drop-shadow(0 8px 10px rgba(0,0,0,0.35))" }}>
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,#fbfaf6,#efece3)", clipPath: `polygon(0 0, 100% 0, ${zz})`, padding: "22px 20px", boxSizing: "border-box", fontFamily: UI }}>
      <div style={{ height: 8, width: "55%", margin: "0 auto 14px", background: "#d7d3c8", borderRadius: 4 }} />
      <div style={{ fontWeight: 900, fontSize: 28, color: "#26272c", textAlign: "center", letterSpacing: 1 }}>{label}</div>
      <div style={{ borderTop: "2px dashed #bdb8ab", margin: "14px 0" }} />
      {[70, 52, 60].map((ww, i) => <div key={i} style={{ height: 8, width: `${ww}%`, background: "#dedad0", borderRadius: 4, marginBottom: 10 }} />)}
      <div style={{ borderTop: "2px dashed #bdb8ab", margin: "12px 0 10px" }} />
      <div style={{ fontWeight: 900, fontSize: 36, color: "#26272c", textAlign: "right" }}>{amount}</div>
    </div></div>;
};
/** handwritten pencil text revealed left -> right */
export const Pencil: React.FC<{ x: number; y: number; text: string; t: number; d?: number; size?: number; color?: string; align?: "left" | "right"; w?: number }> = ({ x, y, text, t, d = 0.8, size = 46, color = "#33343b", align = "left", w = 420 }) => {
  const { s } = useSec(); const p = prog(s, t, d, Easing.linear); if (p <= 0) return null;
  return <div style={{ position: "absolute", left: align === "left" ? x : x - w, top: y, width: w, textAlign: align, fontFamily: HAND, fontWeight: 700, fontSize: size, color, lineHeight: 1, whiteSpace: "nowrap",
    clipPath: align === "left" ? `inset(-20% ${(1 - p) * 100}% -20% -5%)` : `inset(-20% -5% -20% ${(1 - p) * 100}%)` }}>{text}</div>;
};
/** expense tag (screen space): handwritten label + red amount; springs in at t, fades at t2 */
export const Charge: React.FC<{ x: number; y: number; label: string; amount: string; t: number; t2: number; color?: string }> = ({ x, y, label, amount, t, t2, color = C.red }) => {
  const { s, f, fr, fps } = useSec(); if (s < t || s > t2) return null; const p = spring({ frame: f - fr(t), fps, config: { damping: 11, stiffness: 190, mass: 0.6 } }); const o = interpolate(s, [t2 - 0.25, t2], [1, 0], clamp);
  return <div style={{ position: "absolute", left: x, top: y, opacity: o, transform: `scale(${0.6 + 0.4 * p}) rotate(${(1 - p) * -6}deg)`, transformOrigin: "0 50%", background: "rgba(16,16,20,0.84)", borderLeft: `9px solid ${color}`, borderRadius: 6, padding: "10px 26px 12px 20px", boxShadow: "0 8px 24px rgba(0,0,0,0.45)" }}>
    <div style={{ fontFamily: HAND, fontWeight: 700, fontSize: 40, color: "#fff", lineHeight: 1.05, whiteSpace: "nowrap" }}>{label}</div>
    <div style={{ fontFamily: UI, fontWeight: 900, fontSize: 58, color, lineHeight: 1.05, whiteSpace: "nowrap" }}>{amount}</div></div>;
};
/** small handwritten place/time tag (screen space) */
export const Note: React.FC<{ x: number; y: number; text: string; t: number; t2: number; size?: number }> = ({ x, y, text, t, t2, size = 44 }) => {
  const { s } = useSec(); if (s < t || s > t2) return null; const n = Math.min(text.length, Math.floor((s - t) * 16) + 1); const o = interpolate(s, [t, t + 0.15, t2 - 0.3, t2], [0, 1, 1, 0], clamp);
  return <div style={{ position: "absolute", left: x, top: y, opacity: o, fontFamily: HAND, fontWeight: 700, fontSize: size, color: "#fff", textShadow: "0 3px 12px rgba(0,0,0,0.7)", whiteSpace: "pre", letterSpacing: 1 }}>{text.slice(0, n)}</div>;
};

// ================= WEATHER / ATMOSPHERE =================
export const Rain: React.FC<{ n?: number; w?: number; h?: number; slant?: number; len?: number; o?: number; seed?: string; speed?: number }> = ({ n = 140, w = 1920, h = 1080, slant = 0.18, len = 46, o = 0.45, seed = "r", speed = 1900 }) => {
  const { s } = useSec();
  return <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>{Array.from({ length: n }, (_, i) => {
    const sp = speed * (0.75 + random(`${seed}s${i}`) * 0.5); const x0 = random(`${seed}x${i}`) * (w + 300) - 150; const y = ((random(`${seed}y${i}`) * (h + 200) + s * sp) % (h + 200)) - 100; const x = x0 - (y + 100) * slant;
    return <line key={i} x1={x} y1={y} x2={x - len * slant} y2={y - len} stroke="#cfe0ff" strokeWidth={1.6 + random(`${seed}w${i}`) * 1.2} opacity={o * (0.5 + random(`${seed}o${i}`) * 0.5)} strokeLinecap="round" />; })}</svg>;
};
/** drops on glass: static beads + a few running streaks */
export const GlassDrops: React.FC<{ x: number; y: number; w: number; h: number; seed?: string }> = ({ x, y, w, h, seed = "g" }) => {
  const { s } = useSec();
  return <svg width={w} height={h} style={{ position: "absolute", left: x, top: y, overflow: "hidden", pointerEvents: "none" }}>
    {Array.from({ length: 120 }, (_, i) => { const r = 1.5 + random(`${seed}r${i}`) * 4; return <g key={i}><ellipse cx={random(`${seed}x${i}`) * w} cy={random(`${seed}y${i}`) * h} rx={r} ry={r * 1.15} fill="rgba(200,220,255,0.18)" stroke="rgba(230,240,255,0.45)" strokeWidth={1} /></g>; })}
    {Array.from({ length: 12 }, (_, i) => { const st = random(`${seed}t${i}`) * 6; const per = 2.5 + random(`${seed}p${i}`) * 3; const u = ((s + st) % per) / per; const xx = random(`${seed}sx${i}`) * w; const yy = u * (h + 80) - 40;
      return <g key={`s${i}`}><path d={`M${xx},${yy - 70 * u - 10} Q${xx + 3},${yy - 30} ${xx},${yy}`} stroke="rgba(220,235,255,0.35)" strokeWidth={2.4} fill="none" /><circle cx={xx} cy={yy} r={4.5} fill="rgba(220,235,255,0.5)" /></g>; })}
  </svg>;
};
export const Steam: React.FC<{ x: number; y: number; n?: number; o?: number; h?: number }> = ({ x, y, n = 4, o = 0.4, h = 120 }) => {
  const { s } = useSec();
  return <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>{Array.from({ length: n }, (_, i) => { const ph = (s * 0.45 + i / n) % 1;
    return <path key={i} d={`M${x + (i - n / 2) * 14 + Math.sin(ph * 7 + i) * 8},${y - ph * h} q10,-16 0,-32 q-10,-16 0,-32`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={Math.sin(ph * Math.PI) * o} />; })}</svg>;
};
export const Bokeh: React.FC<{ n?: number; colors: string[]; seed?: string; drift?: number; y0?: number; h?: number; r0?: number }> = ({ n = 26, colors, seed = "bk", drift = 0, y0 = 0, h = 1080, r0 = 20 }) => {
  const { s } = useSec();
  return <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>{Array.from({ length: n }, (_, i) => {
    const x = ((random(`${seed}x${i}`) * 2400 + s * drift * (0.6 + random(`${seed}d${i}`))) % 2400 + 2400) % 2400 - 240; const r = r0 + random(`${seed}r${i}`) * r0 * 2;
    return <circle key={i} cx={x} cy={y0 + random(`${seed}y${i}`) * h} r={r} fill={colors[i % colors.length]} opacity={0.35 + random(`${seed}o${i}`) * 0.3} style={{ filter: "blur(6px)" }} />; })}</svg>;
};
/** pencil-drawn highlight ring around a bbox (draws on) */
export const PencilRing: React.FC<{ x: number; y: number; w: number; h: number; t: number; d?: number; pad?: number; color?: string }> = ({ x, y, w, h, t, d = 0.5, pad = 12, color = "#c2362d" }) => {
  const { s } = useSec(); const p = prog(s, t, d, Easing.inOut(Easing.quad)); if (p <= 0) return null;
  const cx = x + w / 2, cy = y + h / 2, rx = (w / 2) * Math.SQRT2 + pad, ry = (h / 2) * Math.SQRT2 + pad; const pts: string[] = [];
  for (let i = 0; i <= 72; i++) { const u = i / 72; const a = -Math.PI * 0.8 + u * Math.PI * 2.1; const wob = 1 + 0.015 * Math.sin(a * 3) + u * 0.04; pts.push(`${(cx + Math.cos(a) * rx * wob).toFixed(1)},${(cy + Math.sin(a) * ry * wob).toFixed(1)}`); }
  return <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><path d={"M" + pts.join("L")} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} fill="none" stroke={color} strokeWidth={5} strokeLinecap="round" opacity={0.9} /></svg>;
};
export const buzz = (s: number, t: number, d = 0.9) => s >= t && s < t + d ? (Math.sin((s - t) * 140) * 3.2) * (Math.sin((s - t) * Math.PI / d * 2) > 0 ? 1 : 0.15) : 0;
