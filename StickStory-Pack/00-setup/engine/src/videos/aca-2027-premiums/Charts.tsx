// Reusable chart pieces for the ACA video: help-vs-income chart (cliff / no cliff), timeline floor, people crowd.
import React from "react";
import { Easing, interpolate, random } from "remotion";
import { clamp, prog, S, useSec } from "../../styles/stickstory/core";
import { Person, PCOL, SKINS } from "./Kit";

// ---------- help vs income chart (screen space SVG) ----------
export const HC = { x0: 300, x1: 1660, yb: 860, yt: 330 };
const P0 = 100, P1 = 600; // income axis, % of poverty line
export const hx = (p: number) => HC.x0 + (p - P0) / (P1 - P0) * (HC.x1 - HC.x0);
const hy = (v: number) => HC.yb - v * (HC.yb - HC.yt);
// illustrative help amounts (share of a fixed benchmark price)
export const helpOld = (p: number) => (p > 400 ? 0 : 0.95 - (p - 100) / 300 * 0.55);
export const helpArp = (p: number) => Math.max(0, 1.0 - (p - 100) / 300 * 0.45 - Math.max(0, p - 400) / 200 * 0.35);
/** arp: 0 = original rules (cliff), 1 = 2021-2025 rules (no cliff). draw: 0..1 reveal. fall: 0..1 the area past the edge drops away */
export const HelpChart: React.FC<{ draw: number; arp: number; fall?: number; dot?: { p: number; drop: number } | null; edgeGlow?: number; labels?: boolean }> = ({ draw, arp, fall = 0, dot, edgeGlow = 0, labels = true }) => {
  const N = 120; const pts: string[] = []; const pMax = P0 + (P1 - P0) * draw;
  for (let i = 0; i <= N; i++) { const p = P0 + (P1 - P0) * (i / N); if (p > pMax) break; const old = helpOld(p), nw = helpArp(p); let v = old + (nw - old) * arp; if (p > 400) v *= 1 - fall; pts.push(`${hx(p).toFixed(1)},${hy(v).toFixed(1)}`);
    if (Math.abs(p - 400) < (P1 - P0) / N / 2 + 0.01 && arp < 1) { /* vertical drop at the edge */ } }
  const area = pts.length ? `M${hx(P0)},${HC.yb} L${pts.join(" L")} L${pts[pts.length - 1].split(",")[0]},${HC.yb}Z` : "";
  const line = pts.length ? `M${pts.join(" L")}` : "";
  return <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <defs><linearGradient id="hcg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#5dff8f" stopOpacity="0.85" /><stop offset="100%" stopColor="#0f5a2e" stopOpacity="0.35" /></linearGradient></defs>
    {[0.25, 0.5, 0.75, 1].map((g) => <line key={g} x1={HC.x0} x2={HC.x1} y1={hy(g)} y2={hy(g)} stroke="rgba(255,255,255,0.08)" strokeWidth={2} />)}
    <path d={area} fill="url(#hcg)" />
    <path d={line} fill="none" stroke="#b6ffcb" strokeWidth={6} strokeLinejoin="round" style={{ filter: "drop-shadow(0 0 10px #5dff8f)" }} />
    <line x1={HC.x0} x2={HC.x1 + 30} y1={HC.yb} y2={HC.yb} stroke="#fff" strokeWidth={5} />
    <line x1={HC.x0} x2={HC.x0} y1={HC.yb} y2={HC.yt - 40} stroke="#fff" strokeWidth={5} />
    {labels && [100, 200, 300, 400, 500, 600].map((p) => <text key={p} x={hx(p)} y={HC.yb + 52} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={30} fill={p === 400 ? S.accent.gold : "#cfd8ff"}>{p}%</text>)}
    {labels && <text x={(HC.x0 + HC.x1) / 2} y={HC.yb + 104} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={36} fill="#cfd8ff">income, as % of the poverty line →</text>}
    {labels && <text x={HC.x0 - 30} y={HC.yt - 60} textAnchor="start" fontFamily={S.hand} fontWeight={700} fontSize={36} fill="#b6ffcb">↑ your tax credit (help)</text>}
    {edgeGlow > 0 && <line x1={hx(400)} x2={hx(400)} y1={HC.yt - 50} y2={HC.yb} stroke={S.accent.red} strokeWidth={8} opacity={edgeGlow} style={{ filter: `drop-shadow(0 0 16px ${S.accent.red})` }} />}
    {dot && (() => { const old = helpOld(dot.p), nw = helpArp(dot.p); const v = (old + (nw - old) * arp) * (1 - dot.drop); return <g transform={`translate(${hx(dot.p)},${hy(v)})`}>
      <circle r={26} fill={dot.drop > 0.5 ? S.accent.red : S.accent.gold} stroke={S.ink} strokeWidth={5} style={{ filter: `drop-shadow(0 0 14px ${dot.drop > 0.5 ? S.accent.red : S.accent.gold})` }} /><circle r={9} cx={-7} cy={-7} fill="#fff" opacity={0.6} /></g>; })()}
  </svg>;
};

// ---------- crowd of person icons (SVG) ----------
export const crowd = (n: number, seed: string, w: number, h: number) => Array.from({ length: n }, (_, i) => ({ x: random(`${seed}x${i}`) * w, y: random(`${seed}y${i}`) * h, c: PCOL[Math.floor(random(`${seed}c${i}`) * PCOL.length)], sk: SKINS[Math.floor(random(`${seed}k${i}`) * SKINS.length)], d: random(`${seed}d${i}`), hh: 0.85 + random(`${seed}h${i}`) * 0.3 }));
/** grid of people; `fill` = fraction visible (pop-in order), `gone` = fraction that greys out & fades (from the end) */
export const PeopleGrid: React.FC<{ x: number; y: number; cols: number; rows: number; gap: number; h: number; t: number; fillD?: number; goneFrac?: number; goneT?: number; seed?: string }> = ({ x, y, cols, rows, gap, h, t, fillD = 1.2, goneFrac = 0, goneT = 1e9, seed = "pg" }) => {
  const { s } = useSec(); const n = cols * rows; const goneN = Math.round(n * goneFrac);
  return <g transform={`translate(${x},${y})`}>{Array.from({ length: n }, (_, i) => { const c = i % cols, r = Math.floor(i / cols); const order = random(`${seed}o${i}`); const on = prog(s, t + order * fillD, 0.25, Easing.out(Easing.back(2)));
    const isGone = random(`${seed}g${i}`) < goneFrac * 1.0 && i < n; const g = isGone ? prog(s, goneT + order * 0.8, 0.4) : 0;
    if (on <= 0) return null; return <g key={i} transform={`translate(${c * gap + (r % 2) * gap * 0.5},${r * gap * 1.25}) scale(${on})`}><g transform={`translate(${g * 60},${g * 20})`} opacity={1 - g * 0.85}><Person h={h} c={g > 0.1 ? "#6b6f7a" : PCOL[i % PCOL.length]} skin={SKINS[i % SKINS.length]} /></g></g>; })}
    {goneN < 0 && null}</g>;
};
export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
export { interpolate, clamp };
