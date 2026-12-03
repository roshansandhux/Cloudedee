// Finn Sticks rig: minimalist stick figure (round cream head, charcoal line limbs, olive hoodie, one hair curl).
// Origin (x,y) = hip point. k = scale (1 = ~360 px tall standing). Poses are partial objects blended over time.
import React from "react";
import { Easing, interpolate, random } from "remotion";
import { useSec } from "../../styles/stickstory/core";

export const INK = "#2b2a2e";
export type Eyes = "open" | "closed" | "half" | "wide" | "happy" | "one" | "down";
export type Mouth = "flat" | "smile" | "grin" | "laugh" | "o" | "frown" | "tight" | "soft";
export type Pose = {
  lean: number; dy: number; sh: number; ht: number; hx: number; hy: number;
  la: number; le: number; ra: number; re: number; ll: number; lk: number; rl: number; rk: number; seat: number;
  lookX: number; lookY: number; bl: number; br: number; by: number; eyes: Eyes; mouth: Mouth;
};
export const BASE: Pose = { lean: 0, dy: 0, sh: 0, ht: 0, hx: 0, hy: 0, la: 12, le: -8, ra: 12, re: -8, ll: 7, lk: 0, rl: 7, rk: 0, seat: 0,
  lookX: 0, lookY: 0, bl: 0, br: 0, by: 0, eyes: "open", mouth: "soft" };
export type PK = { t: number; p: Partial<Pose>; d?: number; e?: "io" | "out" | "back" };

const NUM: (keyof Pose)[] = ["lean", "dy", "sh", "ht", "hx", "hy", "la", "le", "ra", "re", "ll", "lk", "rl", "rk", "seat", "lookX", "lookY", "bl", "br", "by"];
const mixP = (a: Pose, b: Pose, u: number): Pose => { const o: any = { ...b }; for (const k of NUM) o[k] = (a[k] as number) + ((b[k] as number) - (a[k] as number)) * u; o.eyes = u > 0.35 ? b.eyes : a.eyes; o.mouth = u > 0.35 ? b.mouth : a.mouth; return o; };
const EASE = { io: Easing.bezier(0.65, 0, 0.35, 1), out: Easing.bezier(0.22, 1, 0.36, 1), back: Easing.out(Easing.back(1.6)) };
/** pose at time s: each key blends from the pose at its start time to (that pose + its partial) */
export const poseAt = (keys: PK[], s: number, base: Pose = BASE): Pose => {
  let cur = base; let i = -1; for (let j = 0; j < keys.length; j++) if (keys[j].t <= s) i = j;
  if (i < 0) return { ...base, ...(keys[0]?.p ?? {}) } as Pose;
  const memo: Pose[] = [];
  for (let j = 0; j <= i; j++) {
    const k = keys[j]; const from = j === 0 ? { ...base, ...k.p } as Pose : cur; const to = { ...from, ...k.p } as Pose; const d = k.d ?? 0.4;
    const until = j < i ? keys[j + 1].t : s; const u = j === 0 ? 1 : interpolate(until, [k.t, k.t + d], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE[k.e ?? "io"] });
    cur = mixP(from, to, u); memo.push(cur);
  }
  return cur;
};

export type Look = { head: string; headShade: string; top: string; topD: string; topL: string; outfit: "hoodie" | "sweater" | "uniform"; hat?: string; curl?: boolean; tall?: number; freckles?: boolean };
export const FINN: Look = { head: "#f3e6cc", headShade: "#d9c6a2", top: "#6b7a3a", topD: "#4c5729", topL: "#8a9a52", outfit: "hoodie", curl: true };
export const JULES: Look = { head: "#e3b98f", headShade: "#c39670", top: "#d9a23a", topD: "#a87a22", topL: "#efc260", outfit: "sweater", hat: "#b5523b", tall: 1.08, freckles: true };

const pt = (x0: number, y0: number, side: number, a: number, L: number): [number, number] => [x0 + side * Math.sin(a * Math.PI / 180) * L, y0 + Math.cos(a * Math.PI / 180) * L];

/** Finn / any stick character. only="head" draws just the head (bed shots, reflections). clipY hides the body below a parent-y (desks/tables). */
export const Stick: React.FC<{ x: number; y: number; k?: number; p: Pose; L?: Look; id: string; only?: "head"; clipY?: number; rProp?: React.ReactNode; lProp?: React.ReactNode; rPropRot?: boolean; faceLight?: string; boil?: boolean; flip?: boolean }> =
  ({ x, y, k = 1, p, L = FINN, id, only, clipY, rProp, lProp, rPropRot, faceLight, boil = true, flip }) => {
    const { f, s } = useSec(); const T = L.tall ?? 1; const sw = 5.2;
    const breathe = Math.sin(s * 1.6) * 0.012;
    const neckY = -118 * T + p.sh; const headC: [number, number] = [p.hx, neckY - 50 + p.hy];
    // auto blink
    const blink = p.eyes === "open" && ((f + Math.floor(random(id) * 90)) % 118) < 4;
    const eyes: Eyes = blink ? "closed" : p.eyes;
    const sho = (side: number): [number, number] => [side * 33, neckY + 12];
    const arm = (side: number, a: number, e: number) => { const s0 = sho(side); const el = pt(s0[0], s0[1], side, a, 60 * T); const h = pt(el[0], el[1], side, a + e, 56 * T); return { s0, el, h }; };
    const la = arm(-1, p.la, p.le), ra = arm(1, p.ra, p.re);
    const leg = (side: number, a: number, kn: number) => { const h0: [number, number] = [side * 14, 4]; const thigh = 72 * (1 - 0.62 * p.seat); const kk = pt(h0[0], h0[1], side, a, thigh); const ft = pt(kk[0], kk[1], side, a + kn, 70); return { h0, kk, ft }; };
    const ll = leg(-1, p.ll, p.lk), rl = leg(1, p.rl, p.rk);
    const fid = `rough_${id}`; const seed = boil ? Math.floor(f / 4) % 7 : 1;
    const cid = `clip_${id}`;
    const sleeve = (a: ReturnType<typeof arm>, key: string) => <g key={key} strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d={`M${a.el[0]},${a.el[1]} L${a.h[0]},${a.h[1]}`} stroke={INK} strokeWidth={sw} />
      <circle cx={a.h[0]} cy={a.h[1]} r={6.2} fill={INK} />
      <path d={`M${a.s0[0]},${a.s0[1]} L${a.el[0]},${a.el[1]}`} stroke={INK} strokeWidth={23} />
      <path d={`M${a.s0[0]},${a.s0[1]} L${a.el[0]},${a.el[1]}`} stroke={L.top} strokeWidth={15} />
      <path d={`M${a.s0[0] + 3},${a.s0[1] + 2} L${a.el[0] + 3},${a.el[1] + 2}`} stroke={L.topD} strokeWidth={5} opacity={0.6} />
    </g>;
    const headEl = <g transform={`translate(${headC[0]},${headC[1]}) rotate(${p.ht})`}><Head L={L} p={p} eyes={eyes} faceLight={faceLight} id={id} s={s} /></g>;
    const body = only === "head" ? headEl : <g transform={`rotate(${p.lean} 0 0)`}>
      {/* legs (behind hoodie) */}
      <g clipPath={clipY !== undefined ? `url(#${cid})` : undefined}>{[ll, rl].map((g, i) => <g key={i} strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d={`M${g.h0[0]},${g.h0[1]} L${g.kk[0]},${g.kk[1]} L${g.ft[0]},${g.ft[1]}`} stroke={INK} strokeWidth={sw + 0.6} />
        <ellipse cx={g.ft[0] + (i ? 7 : -7)} cy={g.ft[1] + 2} rx={13} ry={6.5} fill={INK} />
      </g>)}</g>
      <g clipPath={clipY !== undefined ? `url(#${cid})` : undefined}>
        <g transform={`translate(0,${-breathe * 100}) scale(1,${1 + breathe})`}>
          {L.outfit === "hoodie" && <ellipse cx={0} cy={neckY + 2} rx={27} ry={10} fill={L.topD} stroke={INK} strokeWidth={4} />}
          <path d={`M-28,${neckY} Q-40,${neckY + 2} -41,${neckY + 16} L-43,6 Q0,13 43,6 L41,${neckY + 16} Q40,${neckY + 2} 28,${neckY} Q0,${neckY + 9} -28,${neckY}Z`} fill={L.top} stroke={INK} strokeWidth={4.5} strokeLinejoin="round" />
          <path d={`M18,${neckY + 6} Q36,${neckY + 10} 37,${neckY + 30} L40,4 Q30,8 22,8 Q30,${neckY + 60} 18,${neckY + 6}Z`} fill={L.topD} opacity={0.45} />
          <path d={`M-42,-6 Q0,1 42,-6 L43,6 Q0,13 -43,6Z`} fill={L.topD} stroke={INK} strokeWidth={3} />
          {L.outfit === "hoodie" && <><path d={`M-22,-40 L22,-40 L27,-12 L-27,-12Z`} fill={L.topD} opacity={0.5} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
            <path d={`M-6,${neckY + 6} l-1,22 M6,${neckY + 6} l1,22`} stroke="#efe9d8" strokeWidth={2.6} strokeLinecap="round" /></>}
          {L.outfit === "sweater" && <><path d={`M-24,${neckY + 1} Q0,${neckY + 14} 24,${neckY + 1}`} stroke={L.topD} strokeWidth={6} fill="none" />
            {[-30, -20, -10].map((yy) => <path key={yy} d={`M-38,${yy} Q0,${yy + 5} 38,${yy}`} stroke={L.topD} strokeWidth={1.6} fill="none" opacity={0.5} />)}</>}
          {L.outfit === "uniform" && <path d={`M-10,${neckY + 4} L0,${neckY + 26} L10,${neckY + 4}`} stroke="#fff" strokeWidth={3} fill="none" />}
        </g>
      </g>
      {headEl}
      {sleeve(la, "l")}{sleeve(ra, "r")}
      {rProp && <g transform={`translate(${ra.h[0]},${ra.h[1]})${rPropRot ? ` rotate(${p.ra + p.re})` : ""}`}>{rProp}</g>}
      {lProp && <g transform={`translate(${la.h[0]},${la.h[1]})`}>{lProp}</g>}
    </g>;
    return <g transform={`translate(${x},${y + p.dy * k}) scale(${flip ? -k : k},${k})`}>
      <defs>
        <filter id={fid} x="-50%" y="-50%" width="200%" height="200%"><feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed={seed} /><feDisplacementMap in="SourceGraphic" scale={2.4} /></filter>
        {clipY !== undefined && <clipPath id={cid}><rect x={-300} y={-600} width={600} height={(clipY - y - p.dy * k) / k + 600} /></clipPath>}
      </defs>
      <g filter={`url(#${fid})`}>{body}</g>
    </g>;
  };

const Head: React.FC<{ L: Look; p: Pose; eyes: Eyes; faceLight?: string; id: string; s: number }> = ({ L, p, eyes, faceLight, id }) => {
  const R = 46; const lx = p.lookX * 5, ly = p.lookY * 4.5; const ex = 15, ey = -3;
  const eye = (x: number, kind: Eyes) => {
    if (kind === "closed") return <path key={x} d={`M${x - 6},${ey + 1} Q${x},${ey + 5} ${x + 6},${ey + 1}`} stroke={INK} strokeWidth={3.4} fill="none" strokeLinecap="round" />;
    if (kind === "happy") return <path key={x} d={`M${x - 6},${ey + 3} Q${x},${ey - 5} ${x + 6},${ey + 3}`} stroke={INK} strokeWidth={3.6} fill="none" strokeLinecap="round" />;
    if (kind === "half") return <g key={x}><ellipse cx={x + lx} cy={ey + ly + 2} rx={4.4} ry={3.4} fill={INK} /><path d={`M${x - 7},${ey - 1} L${x + 7},${ey - 1}`} stroke={INK} strokeWidth={3} strokeLinecap="round" /></g>;
    if (kind === "down") return <g key={x}><ellipse cx={x + lx} cy={ey + 3 + ly} rx={4.2} ry={4.6} fill={INK} /><path d={`M${x - 7},${ey - 2} Q${x},${ey - 4} ${x + 7},${ey - 2}`} stroke={INK} strokeWidth={2.6} strokeLinecap="round" fill="none" /></g>;
    const big = kind === "wide"; return <g key={x}>{big && <ellipse cx={x} cy={ey} rx={8.5} ry={10} fill="#fffdf6" stroke={INK} strokeWidth={2.4} />}
      <ellipse cx={x + lx * (big ? 0.6 : 1)} cy={ey + ly * (big ? 0.6 : 1)} rx={big ? 3.4 : 4.3} ry={big ? 3.8 : 6} fill={INK} /></g>;
  };
  const eL: Eyes = eyes === "one" ? "closed" : eyes, eR: Eyes = eyes === "one" ? "open" : eyes;
  const brow = (x: number, side: number, ang: number) => { const yy = -21 - p.by - (eyes === "wide" ? 4 : 0); return <path key={`b${x}`} d={`M${x - 7},${yy}L${x + 7},${yy}`} transform={`rotate(${side * ang} ${x} ${yy})`} stroke={INK} strokeWidth={3.4} strokeLinecap="round" />; };
  const m = 19; const mouth = (() => {
    switch (p.mouth) {
      case "smile": return <path d={`M-9,${m - 1} Q0,${m + 6} 9,${m - 1}`} stroke={INK} strokeWidth={3.2} fill="none" strokeLinecap="round" />;
      case "grin": return <path d={`M-11,${m - 3} Q0,${m + 9} 11,${m - 3}Z`} fill="#6b2a26" stroke={INK} strokeWidth={3} strokeLinejoin="round" />;
      case "laugh": return <g><path d={`M-12,${m - 5} Q0,${m + 14} 12,${m - 5}Z`} fill="#6b2a26" stroke={INK} strokeWidth={3} strokeLinejoin="round" /><path d={`M-6,${m + 4} Q0,${m + 1} 6,${m + 4}`} stroke="#e07b70" strokeWidth={3} fill="none" /></g>;
      case "o": return <ellipse cx={0} cy={m + 2} rx={4} ry={5} fill="#6b2a26" stroke={INK} strokeWidth={2.6} />;
      case "frown": return <path d={`M-8,${m + 3} Q0,${m - 3} 8,${m + 3}`} stroke={INK} strokeWidth={3.2} fill="none" strokeLinecap="round" />;
      case "tight": return <path d={`M-5,${m + 1} L5,${m + 1}`} stroke={INK} strokeWidth={3.2} strokeLinecap="round" />;
      case "flat": return <path d={`M-8,${m + 1} L8,${m + 1}`} stroke={INK} strokeWidth={3.2} strokeLinecap="round" />;
      default: return <path d={`M-6,${m} Q0,${m + 2.5} 6,${m}`} stroke={INK} strokeWidth={3.2} fill="none" strokeLinecap="round" />;
    }
  })();
  return <g>
    <defs><radialGradient id={`hg_${id}`} cx="38%" cy="32%" r="80%"><stop offset="0%" stopColor="#fffaf0" /><stop offset="45%" stopColor={L.head} /><stop offset="100%" stopColor={L.headShade} /></radialGradient></defs>
    <circle r={R} fill={`url(#hg_${id})`} stroke={INK} strokeWidth={4.4} />
    {faceLight && <circle r={R - 2} fill={faceLight} opacity={0.35} style={{ mixBlendMode: "screen" }} />}
    {L.curl && <path d="M-6,-45 C-10,-60 6,-70 14,-61 C20,-54 12,-46 5,-51 C1,-54 4,-60 9,-60" stroke={INK} strokeWidth={4.2} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
    {L.hat && <g><path d={`M-47,-8 Q-50,-58 0,-62 Q50,-58 47,-8 Q0,-18 -47,-8Z`} fill={L.hat} stroke={INK} strokeWidth={4.2} strokeLinejoin="round" />
      <path d={`M-48,-10 Q0,-22 48,-10 L49,-1 Q0,-12 -49,-1Z`} fill="#8d3c2a" stroke={INK} strokeWidth={3.2} />
      {[-30, -15, 0, 15, 30].map((xx) => <path key={xx} d={`M${xx},-20 L${xx * 1.1},-52`} stroke="#8d3c2a" strokeWidth={2} opacity={0.6} />)}</g>}
    {L.freckles && [-26, -21, 21, 26].map((xx, i) => <circle key={i} cx={xx} cy={9 + (i % 2) * 3} r={1.6} fill="#9c6a48" />)}
    <g fill="rgba(230,120,110,0.22)"><ellipse cx={-25} cy={12} rx={8} ry={5} /><ellipse cx={25} cy={12} rx={8} ry={5} /></g>
    {eye(-ex, eL)}{eye(ex, eR)}
    {brow(-ex, -1, p.bl)}{brow(ex, 1, p.br)}
    {mouth}
  </g>;
};
