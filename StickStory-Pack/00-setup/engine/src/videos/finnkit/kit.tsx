// Finn Sticks shared 2D kit (from millionaire-50, generalised): word timing, talking rig wrapper with accessories,
// walk cycle, sparkles, arrows, boxes, captions, the standard like/subscribe end card + wordmark.
import React, { createContext, useContext } from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { clamp, eio, prog, useSec } from "../../styles/stickstory/core";
import { BASE, FINN, Look, Pose, poseAt, PK, Stick } from "../paycheck-48h/finn";
import { At, BLUE, GOLD, INK, Monocle, Pop, pp, RED, Rays, Shadow, SVG, TopHat, UI, usePop } from "../millionaire-50/props";

export type Word = { l: string; w: string; s: number; e: number };
export type Line = { id: string; t: number; d: number; text: string };
const nm = (x: string) => x.toLowerCase().replace(/[^a-z0-9-]/g, "");
/** w(line, word, nth) -> start time of that spoken word */
export const makeW = (WORDS: Word[]) => (l: string, word: string, n = 0) => {
  const m = WORDS.filter((x) => x.l === l && nm(x.w) === nm(word)); if (!m.length) throw new Error(`word ${word} not in ${l}`); return m[Math.min(n, m.length - 1)].s; };

export const P = (p: Partial<Pose>): Pose => ({ ...BASE, ...p });
export const pz = (s: number, k: PK[], base: Pose = BASE) => poseAt(k, s, base);
export const walk = (p: Pose, s: number, on: boolean, sp = 1.9): Pose => { if (!on) return p; const a = Math.sin(s * sp * Math.PI * 2);
  return { ...p, ll: 8 + 26 * a, rl: 8 - 26 * a, lk: Math.max(0, -28 * a), rk: Math.max(0, 28 * a), la: 14 - 18 * a, ra: 14 + 18 * a, dy: -Math.abs(Math.cos(s * sp * Math.PI * 2)) * 7 }; };

/** per-frame mouth openness strings per speaker letter ("0".."3") */
export const MouthCtx = createContext<Record<string, string>>({});
const MOUTHS: Pose["mouth"][] = ["soft", "o", "grin", "laugh"];

export type Acc = { hat?: boolean; mono?: boolean; glasses?: boolean; shades?: boolean; stache?: boolean; whiteHair?: boolean; chain?: boolean; cap?: string; hair?: string; crown?: boolean };
const Accessories: React.FC<Acc> = ({ hat, mono, glasses, shades, stache, whiteHair, cap, hair, crown }) => <g>
  {hair && <g fill={hair} stroke={INK} strokeWidth={3.5} strokeLinejoin="round"><circle cx={-50} cy={-6} r={17} /><path d="M-50,22 Q-60,-44 0,-54 Q60,-44 50,22 L40,20 Q42,-22 8,-30 Q-14,-12 -40,-10 L-42,20Z" /></g>}
  {crown && <path d="M-34,-40 L-38,-78 L-18,-58 L0,-86 L18,-58 L38,-78 L34,-40Z" fill="#f2b134" stroke={INK} strokeWidth={4} strokeLinejoin="round" />}
  {whiteHair && <g fill="#f4f4f6" stroke={INK} strokeWidth={3.5}><path d="M-48,-6 Q-62,-30 -40,-40 Q-50,-20 -38,-14Z" /><path d="M48,-6 Q62,-30 40,-40 Q50,-20 38,-14Z" /><path d="M-14,-46 Q0,-58 14,-46 Q0,-50 -14,-46Z" /></g>}
  {glasses && <g fill="rgba(220,240,255,0.35)" stroke={INK} strokeWidth={3.5}><circle cx={-15} cy={-3} r={12} /><circle cx={15} cy={-3} r={12} /><path d="M-3,-4 L3,-4" /></g>}
  {shades && <g><path d="M-32,-12 L-2,-12 L-5,6 Q-18,12 -29,4Z M2,-12 L32,-12 L29,4 Q18,12 5,6Z" fill="#14151b" stroke={INK} strokeWidth={3} /><path d="M-2,-10 L2,-10" stroke={INK} strokeWidth={4} /><path d="M-24,-8 L-16,-8" stroke="#fff" strokeWidth={3} opacity={0.6} strokeLinecap="round" /></g>}
  {stache && <path d="M-20,13 Q-10,4 0,11 Q10,4 20,13 Q10,18 0,14 Q-10,18 -20,13Z" fill="#f4f4f6" stroke={INK} strokeWidth={3} strokeLinejoin="round" />}
  {cap && <g><path d="M-44,-16 Q-44,-56 0,-58 Q44,-56 44,-16Z" fill={cap} stroke={INK} strokeWidth={4} /><path d="M10,-18 L72,-14 Q76,-8 70,-6 L8,-8Z" fill={cap} stroke={INK} strokeWidth={4} strokeLinejoin="round" /></g>}
  {mono && <Monocle />}{hat && <TopHat />}
</g>;

/** rig + accessories (head space) + chain (body space). talkAs = speaker letter whose mouth data drives the mouth */
export const Guy: React.FC<{ x: number; y: number; k?: number; p: Pose; id: string; L?: Look; rProp?: React.ReactNode; lProp?: React.ReactNode; flip?: boolean; talkAs?: string; only?: "head"; glow?: string; clipY?: number } & Acc> =
  ({ x, y, k = 1.2, p, id, L = FINN, rProp, lProp, flip, talkAs, only, glow, clipY, chain, ...acc }) => {
    const { f } = useSec(); const M = useContext(MouthCtx); let pp2 = p;
    if (talkAs) { const d = +((M[talkAs] ?? "")[f] ?? "0"); if (d > 0) pp2 = { ...p, mouth: MOUTHS[d] }; }
    const T = L.tall ?? 1; const any = Object.values(acc).some(Boolean);
    const base = `translate(${x},${y + pp2.dy * k}) scale(${flip ? -k : k},${k}) rotate(${only ? 0 : pp2.lean})`;
    return <g>
      <Stick x={x} y={y} k={k} p={pp2} id={id} L={L} rProp={rProp} lProp={lProp} flip={flip} only={only} faceLight={glow} clipY={clipY} />
      {chain && !only && <g transform={base}><path d={`M-20,${-118 * T + 6} Q0,${-118 * T + 46} 20,${-118 * T + 6}`} stroke={GOLD} strokeWidth={6} fill="none" /><circle cx={0} cy={-118 * T + 46} r={9} fill={GOLD} stroke={INK} strokeWidth={3} /></g>}
      {any && <g transform={`${base} translate(${pp2.hx},${-118 * T + pp2.sh - 50 + pp2.hy}) rotate(${pp2.ht})`}><Accessories {...acc} /></g>}
    </g>;
  };

export const Sparkle: React.FC<{ x: number; y: number; t: number; c?: string; n?: number; r?: number }> = ({ x, y, t, c = GOLD, n = 8, r = 120 }) => {
  const { s } = useSec(); const u = s - t; if (u < 0 || u > 0.9) return null; const e = Easing.out(Easing.cubic)(Math.min(1, u / 0.6));
  return <g>{Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 + 0.3; const d = r * e; const sz = 16 * (1 - u / 0.9);
    return <path key={i} transform={`translate(${x + Math.cos(a) * d},${y + Math.sin(a) * d}) rotate(${u * 200})`} d={`M0,${-sz} L${sz * 0.3},${-sz * 0.3} L${sz},0 L${sz * 0.3},${sz * 0.3} L0,${sz} L${-sz * 0.3},${sz * 0.3} L${-sz},0 L${-sz * 0.3},${-sz * 0.3}Z`} fill={c} stroke={INK} strokeWidth={2} />; })}</g>;
};
export const Arrow: React.FC<{ x1: number; y1: number; x2: number; y2: number; t: number; c?: string; label?: string; bend?: number; sw?: number }> = ({ x1, y1, x2, y2, t, c = INK, label, bend = 0, sw = 12 }) => {
  const { s } = useSec(); const p = prog(s, t, 0.6, eio); if (p <= 0) return null; const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 - bend; const ang = Math.atan2(y2 - my, x2 - mx) * 180 / Math.PI;
  return <g><path d={`M${x1},${y1} Q${mx},${my} ${x2},${y2}`} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} stroke={c} strokeWidth={sw} fill="none" strokeLinecap="round" />
    {p > 0.95 && <path transform={`translate(${x2},${y2}) rotate(${ang})`} d="M-34,-22 L4,0 L-34,22Z" fill={c} stroke={c} strokeWidth={4} strokeLinejoin="round" />}
    {label && p > 0.5 && <g transform={`translate(${mx},${my + bend * 0.5 - 10})`}><rect x={-60} y={-30} width={120} height={52} rx={14} fill={c} stroke={INK} strokeWidth={4} /><text y={10} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={30} fill="#fff">{label}</text></g>}</g>;
};
/** HTML card with ink border + hard shadow */
export const CardBox: React.FC<{ x: number; y: number; w: number; t: number; r?: number; bg?: string; children: React.ReactNode; pad?: string; sc?: number }> = ({ x, y, w, t, r = 0, bg = "#fff", children, pad = "22px 30px", sc = 1 }) => {
  const { s } = useSec(); const p = pp(s, t); if (p <= 0) return null;
  return <At x={x} y={y} r={r} sc={p * sc}><div style={{ position: "absolute", transform: "translate(-50%,-50%)", width: w, background: bg, border: `7px solid ${INK}`, borderRadius: 26, boxShadow: `0 14px 0 ${INK}`, padding: pad, boxSizing: "border-box", fontFamily: UI, color: INK }}>{children}</div></At>;
};
export const BigMoney: React.FC<{ t: number; x: number; y: number; from?: number; to: number; d?: number; c?: string; size?: number; suffix?: string; prefix?: string; r?: number; bg?: string }> = ({ t, x, y, from = 0, to, d = 1.2, c = "#fff", size = 140, suffix = "", prefix = "$", r = -3, bg }) => {
  const { s } = useSec(); const p = pp(s, t); if (p <= 0) return null; const v = Math.round(interpolate(s, [t, t + d], [from, to], { ...clamp, easing: Easing.out(Easing.cubic) }));
  return <At x={x} y={y} sc={p} r={r}><div style={{ position: "absolute", transform: "translate(-50%,-50%)", background: bg, border: bg ? `8px solid ${INK}` : undefined, borderRadius: 30, boxShadow: bg ? `0 14px 0 ${INK}` : undefined, padding: bg ? "12px 40px" : 0, fontFamily: UI, fontWeight: 900, fontSize: size, color: c, WebkitTextStroke: `${size * 0.09}px ${INK}`, paintOrder: "stroke fill", whiteSpace: "nowrap", textShadow: bg ? undefined : `0 ${size * 0.07}px 0 ${INK}` }}>{v < 0 ? "-" : ""}{prefix}{Math.abs(v).toLocaleString("en-US")}<span style={{ fontSize: size * 0.45 }}>{suffix}</span></div></At>;
};

/** word-synced captions: chunks of <=5 words, current word gold. names: speaker letter -> label */
export const Captions: React.FC<{ WORDS: Word[]; LINES: Line[]; hide: [number, number][]; names?: Record<string, string> }> = ({ WORDS, LINES, hide, names = {} }) => {
  const { s } = useSec(); const hidden = hide.some(([a, b]) => s > a && s < b);
  const chunks = React.useMemo(() => { const out: { l: string; ws: Word[] }[] = []; let cur: Word[] = []; let l = ""; const raw = Object.fromEntries(LINES.map((x) => [x.id, x.text.split(/\s+/)])); const idx: Record<string, number> = {};
    for (const wd of WORDS) { if (wd.l !== l && cur.length) { out.push({ l, ws: cur }); cur = []; } l = wd.l; cur.push(wd); const i = idx[l] = (idx[l] ?? -1) + 1; const tok = raw[l]?.[i] ?? "";
      if (cur.length >= 5 || (/[.,?:!]$/.test(tok) && cur.length >= 2)) { out.push({ l, ws: cur }); cur = []; } }
    if (cur.length) out.push({ l, ws: cur }); return out; }, [WORDS, LINES]);
  if (hidden) return null;
  const i = chunks.findIndex((c, k) => s >= c.ws[0].s - 0.05 && (k === chunks.length - 1 || s < chunks[k + 1].ws[0].s - 0.05) && s < c.ws[c.ws.length - 1].e + 0.6);
  if (i < 0) return null; const c = chunks[i]; const who = names[c.l[0]];
  return <div style={{ position: "absolute", left: 0, right: 0, bottom: 64, textAlign: "center", pointerEvents: "none" }}>
    <span style={{ display: "inline-block", fontFamily: UI, fontWeight: 900, fontSize: 54, letterSpacing: 0.5, padding: "6px 22px", borderRadius: 16, background: "rgba(20,18,26,0.55)" }}>
      {who && <span style={{ color: "#ffd27a", fontSize: 34, marginRight: 12, verticalAlign: "middle" }}>{who}:</span>}
      {c.ws.map((x, k) => <span key={k} style={{ color: s >= x.s && s < (c.ws[k + 1]?.s ?? x.e + 0.5) ? GOLD : "#fff", marginRight: 14, WebkitTextStroke: `7px ${INK}`, paintOrder: "stroke fill" }}>{x.w.toUpperCase()}</span>)}</span></div>;
};

/** section pill (top-left) + big banner when a section starts */
export const SectionHUD: React.FC<{ secs: [number, string, string, string][]; from: number; to: number }> = ({ secs, from, to }) => {
  const { s } = useSec(); if (s < from || s > to) return null; const cur = secs.filter((d) => s >= d[0]); if (!cur.length) return null; const [t0, tag, title, c] = cur[cur.length - 1];
  const ban = interpolate(s, [t0, t0 + 0.35, t0 + 2.4, t0 + 2.8], [0, 1, 1, 0], clamp); const pill = interpolate(s, [t0 + 2.4, t0 + 2.8], [0, 1], clamp) * interpolate(s, [to - 0.4, to], [1, 0], clamp);
  return <AbsoluteFill style={{ pointerEvents: "none" }}>
    {ban > 0 && <div style={{ position: "absolute", left: 960, top: 120, transform: `translate(-50%,0) translateX(${(1 - ban) * -1500}px) rotate(-2deg)`, display: "flex", border: `7px solid ${INK}`, borderRadius: 24, overflow: "hidden", boxShadow: `0 12px 0 ${INK}`, fontFamily: UI, fontWeight: 900, whiteSpace: "nowrap" }}>
      <div style={{ background: INK, color: "#fff", fontSize: 72, padding: "8px 30px" }}>{tag}</div><div style={{ background: c, color: "#fff", fontSize: 60, padding: "16px 34px", WebkitTextStroke: `6px ${INK}`, paintOrder: "stroke fill" }}>{title}</div></div>}
    <div style={{ position: "absolute", left: 40, top: 40, opacity: pill, display: "flex", border: `5px solid ${INK}`, borderRadius: 16, overflow: "hidden", fontFamily: UI, fontWeight: 900, fontSize: 30, boxShadow: `0 6px 0 ${INK}` }}>
      <div style={{ background: INK, color: "#fff", padding: "6px 14px" }}>{tag}</div><div style={{ background: c, color: "#fff", padding: "6px 16px", WebkitTextStroke: `3px ${INK}`, paintOrder: "stroke fill" }}>{title}</div></div>
  </AbsoluteFill>;
};

// ---------- standard ending: like + subscribe, then wordmark ----------
const LikeBtn: React.FC<{ t: number; tp: number; s: number }> = ({ t, tp, s }) => { const p = pp(s, t); if (p <= 0) return null; const on = s > tp; const press = s > tp && s < tp + 0.15 ? 0.9 : 1;
  return <At x={1180} y={400} sc={1.35 * p * press}><div style={{ position: "absolute", transform: "translate(-50%,-50%)", display: "flex", alignItems: "center", gap: 18, background: on ? BLUE : "#fff", border: `7px solid ${INK}`, borderRadius: 80, padding: "14px 44px", boxShadow: `0 12px 0 ${INK}`, fontFamily: UI, fontWeight: 900, fontSize: 64, color: on ? "#fff" : INK, whiteSpace: "nowrap" }}>
    <svg width={70} height={70} viewBox="-35 -35 70 70"><path d="M-26,-2 L-12,-2 L-12,28 L-26,28Z M-8,-2 L4,-26 Q14,-30 14,-16 L10,-4 L24,-4 Q32,-2 30,8 L24,24 Q22,30 14,30 L-8,30Z" fill={on ? "#fff" : GOLD} stroke={INK} strokeWidth={4} strokeLinejoin="round" /></svg>LIKE</div></At>; };
const SubBtn: React.FC<{ t: number; tp: number; s: number }> = ({ t, tp, s }) => { const p = pp(s, t); if (p <= 0) return null; const on = s > tp; const press = s > tp && s < tp + 0.15 ? 0.9 : 1; const ring = s > tp + 0.25 && s < tp + 1.3 ? Math.sin(s * 40) * 18 : 0;
  return <At x={1180} y={660} sc={1.35 * p * press}><div style={{ position: "absolute", transform: "translate(-50%,-50%)", display: "flex", alignItems: "center", gap: 18, whiteSpace: "nowrap" }}>
    <div style={{ background: on ? "#9aa0ad" : RED, border: `7px solid ${INK}`, borderRadius: 24, padding: "16px 44px", boxShadow: `0 12px 0 ${INK}`, fontFamily: UI, fontWeight: 900, fontSize: 64, color: "#fff" }}>{on ? "SUBSCRIBED ✓" : "SUBSCRIBE"}</div>
    <svg width={110} height={110} viewBox="-55 -55 110 110" style={{ transform: `rotate(${ring}deg)`, opacity: s > tp + 0.2 ? 1 : 0 }}><path d="M-30,20 Q-30,-34 0,-36 Q30,-34 30,20 L38,28 L-38,28Z" fill={GOLD} stroke={INK} strokeWidth={6} strokeLinejoin="round" /><circle cx={0} cy={36} r={9} fill={GOLD} stroke={INK} strokeWidth={5} /></svg></div></At>; };
export const EndCard: React.FC<{ tLike: number; tSub: number; tEnd: number; rays?: [string, string]; hat?: boolean }> = ({ tLike, tSub, tEnd, rays = ["#ff8a5c", "#ff9d72"], hat = true }) => {
  const { s } = useSec();
  if (s >= tEnd) return <>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, #2e3a7a, #121736)" }} />
    <SVG><Guy id="wm" x={960} y={420 + 168 * 1.6} k={1.6} only="head" p={P({ eyes: "happy", mouth: "grin" })} hat /></SVG>
    <Pop t={tEnd + 0.1} x={960} y={660} text="FINN STICKS" size={150} c={GOLD} />
    <Pop t={tEnd + 0.5} x={960} y={790} text="money, explained with sticks" size={48} />
  </>;
  return <>
    <SVG><Rays c1={rays[0]} c2={rays[1]} cx={1180} cy={520} speed={5} /><Shadow x={480} y={958} rx={100} />
      <Guy id="ls" x={480} y={775} k={1.3} hat={hat} talkAs="f" p={s < tLike ? P({ eyes: "happy", mouth: "smile", ra: 60, re: -20 }) : P({ ra: 95, re: -5, eyes: "happy", mouth: "smile", lookX: 1 })} />
      <Sparkle x={1180} y={400} t={tLike + 0.3} c="#fff" /><Sparkle x={1180} y={660} t={tSub + 0.3} />
    </SVG>
    <LikeBtn t={tLike - 0.1} tp={tLike + 0.3} s={s} /><SubBtn t={tSub - 0.1} tp={tSub + 0.35} s={s} />
  </>;
};
export { usePop };
