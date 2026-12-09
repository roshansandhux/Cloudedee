// Cinematic "dark short film" layer for Finn Sticks: world-space darkness with light pools, rain, lightning, grain, letterbox, title cards.
import React from "react";
import { AbsoluteFill, Img, interpolate, random, staticFile } from "remotion";
import { clamp, useSec } from "../../styles/stickstory/core";
import { INK, UI } from "../millionaire-50/props";

/** darkness over the world with soft light pools [x, y, r] (world coords, place inside <SVG>) */
export const Dark: React.FC<{ id: string; a?: number; c?: string; lights?: [number, number, number][] }> = ({ id, a = 0.78, c = "#050814", lights = [] }) => <>
  <defs><radialGradient id={`lg_${id}`}><stop offset="0" stopColor="#000" stopOpacity={1} /><stop offset="0.45" stopColor="#000" stopOpacity={0.85} /><stop offset="1" stopColor="#000" stopOpacity={0} /></radialGradient>
    <mask id={`dm_${id}`} maskUnits="userSpaceOnUse" x={-800} y={-800} width={3520} height={2680}><rect x={-800} y={-800} width={3520} height={2680} fill="#fff" />{lights.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={`url(#lg_${id})`} />)}</mask></defs>
  <rect x={-800} y={-800} width={3520} height={2680} fill={c} opacity={a} mask={`url(#dm_${id})`} /></>;
/** warm/cool glow pool drawn additively (place inside <SVG>) */
export const Glow: React.FC<{ id: string; x: number; y: number; r: number; c?: string; o?: number }> = ({ id, x, y, r, c = "#ffd27a", o = 0.35 }) => <>
  <defs><radialGradient id={`gl_${id}`}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs>
  <circle cx={x} cy={y} r={r} fill={`url(#gl_${id})`} /></>;
export const Rain: React.FC<{ n?: number; o?: number; slant?: number }> = ({ n = 120, o = 0.45, slant = -14 }) => { const { s } = useSec();
  return <g opacity={o}>{Array.from({ length: n }, (_, i) => { const sp = 1400 + random(`rs${i}`) * 700; const x = random(`rx${i}`) * 2600 - 300; const y = ((s * sp + random(`ry${i}`) * 1400) % 1400) - 200;
    return <line key={i} x1={x - (y / 1000) * slant * 10} y1={y} x2={x - (y / 1000) * slant * 10 + slant} y2={y + 46} stroke="#bcd3ff" strokeWidth={2.5} strokeLinecap="round" />; })}</g>; };
/** lightning flash opacity at time s for strike times */
export const flash = (s: number, strikes: number[]) => strikes.reduce((m, t) => { const u = s - t; if (u < 0 || u > 0.7) return m; return Math.max(m, u < 0.08 ? 1 : u < 0.16 ? 0.2 : u < 0.24 ? 0.85 : Math.max(0, 0.85 - (u - 0.24) * 2)); }, 0);
export const Flash: React.FC<{ strikes: number[]; c?: string }> = ({ strikes, c = "#dfe8ff" }) => { const { s } = useSec(); const f = flash(s, strikes); return f > 0 ? <AbsoluteFill style={{ background: c, opacity: f * 0.7, mixBlendMode: "screen", pointerEvents: "none" }} /> : null; };
export const Grain: React.FC<{ o?: number }> = ({ o = 0.08 }) => { const { f } = useSec();
  return <AbsoluteFill style={{ pointerEvents: "none", opacity: o, mixBlendMode: "overlay" }}><Img src={staticFile(`rent-vs-buy/grain${Math.floor(f / 2) % 4}.png`)} style={{ width: "100%", height: "100%", imageRendering: "auto" }} /></AbsoluteFill>; };
export const Letterbox: React.FC<{ h?: number }> = ({ h = 54 }) => <><div style={{ position: "absolute", left: 0, right: 0, top: 0, height: h, background: "#000" }} /><div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: h, background: "#000" }} /></>;
export const Vignette: React.FC<{ a?: number }> = ({ a = 0.6 }) => <AbsoluteFill style={{ pointerEvents: "none", background: `radial-gradient(ellipse 75% 70% at 50% 50%, rgba(0,0,0,0) 45%, rgba(0,0,0,${a}) 100%)` }} />;
/** colour grade: tint multiplied over everything */
export const Tint: React.FC<{ c: string; o?: number }> = ({ c, o = 0.35 }) => <AbsoluteFill style={{ pointerEvents: "none", background: c, opacity: o, mixBlendMode: "multiply" }} />;

/** black film card: white line + red line (fades in, slow scale) */
export const FilmCard: React.FC<{ a: number; b: number; top: string; bottom?: string; small?: string }> = ({ a, b, top, bottom, small }) => { const { s } = useSec();
  const o = interpolate(s, [a, a + 0.6, b - 0.5, b], [0, 1, 1, 0], clamp); const sc = interpolate(s, [a, b], [1.0, 1.06], clamp);
  return <AbsoluteFill style={{ background: "#000", alignItems: "center", justifyContent: "center" }}>
    <div style={{ opacity: o, transform: `scale(${sc})`, textAlign: "center", fontFamily: UI }}>
      {small && <div style={{ color: "#8a8f9c", fontWeight: 800, fontSize: 34, letterSpacing: 8, marginBottom: 18 }}>{small}</div>}
      <div style={{ color: "#fff", fontWeight: 900, fontSize: 120, lineHeight: 1, letterSpacing: -2 }}>{top}</div>
      {bottom && <div style={{ color: "#e0312b", fontWeight: 900, fontSize: 92, lineHeight: 1.1, marginTop: 10, fontStyle: "italic" }}>{bottom}</div>}
    </div></AbsoluteFill>;
};
/** quiet white subtitle-like statement text (for big lines), fades */
export const Line: React.FC<{ t: number; t2?: number; x?: number; y: number; children: React.ReactNode; size?: number; c?: string }> = ({ t, t2: t2r = 1e9, x = 960, y, children, size = 64, c = "#fff" }) => { const { s } = useSec(); const t2 = Math.max(t2r, t + 1.2);
  const o = interpolate(s, [t, t + 0.5, t2 - 0.4, t2], [0, 1, 1, 0], clamp); if (o <= 0) return null;
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) translateY(${(1 - Math.min(1, (s - t) * 2)) * 14}px)`, opacity: o, fontFamily: UI, fontWeight: 900, fontSize: size, color: c, textAlign: "center", whiteSpace: "nowrap", textShadow: "0 6px 24px rgba(0,0,0,0.8)", WebkitTextStroke: `${size * 0.06}px ${INK}`, paintOrder: "stroke fill" }}>{children}</div>;
};
