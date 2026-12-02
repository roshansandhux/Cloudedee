// Stick Story – detailed big-head caricature for THUMBNAILS (PaperBillions-style: huge head, small body, glossy eyes, thick brows,
// gritted teeth / huge grin, wrinkles, sweat drops, strong rim light). Drawn in code. Centre of head = (0,0), head radius = R.
import React from "react";

export type CaricExpr = "panic" | "grin" | "smug" | "shock" | "warm";
export type CaricLook = { hair: string; hairHi: string; skin: [string, string, string]; jacket: string; jacketHi: string; shirt?: string; glasses?: boolean; style?: "swept" | "spiky" | "neat" | "bald"; age?: number };
const INK = "#1a1216";

const Drop: React.FC<{ x: number; y: number; s: number; r?: number }> = ({ x, y, s, r = 0 }) =>
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M0,-30 Q22,8 14,22 Q0,36 -14,22 Q-22,8 0,-30Z" fill="#9fdcff" stroke={INK} strokeWidth={5} /><ellipse cx={-5} cy={6} rx={4} ry={8} fill="#fff" opacity={0.9} /></g>;

export const Caricature: React.FC<{ id: string; R?: number; L: CaricLook; e: CaricExpr; rim?: string; sweat?: number; lookX?: number; body?: boolean; children?: React.ReactNode }> =
  ({ id, R = 300, L, e, rim = "#76ff3a", sweat = 0, lookX = 0, body = true, children }) => {
    const k = R / 300; const [s0, s1, s2] = L.skin; const age = L.age ?? 1;
    const browY = e === "grin" || e === "smug" ? -R * 0.36 : e === "warm" ? -R * 0.46 : -R * 0.42; const browTilt = e === "panic" || e === "shock" ? 1 : e === "smug" ? -0.6 : e === "warm" ? 0.35 : -0.2;
    const eyeRy = e === "shock" ? R * 0.2 : e === "smug" ? R * 0.1 : e === "warm" ? R * 0.14 : R * 0.16; const pupil = e === "panic" || e === "shock" ? R * 0.05 : R * 0.075;
    const eyes = [-R * 0.34, R * 0.34];
    return <g>
      <defs>
        <radialGradient id={`sk${id}`} cx="38%" cy="32%" r="75%"><stop offset="0%" stopColor={s0} /><stop offset="60%" stopColor={s1} /><stop offset="100%" stopColor={s2} /></radialGradient>
        <linearGradient id={`hr${id}`} x1="0" y1="0" x2="0.4" y2="1"><stop offset="0%" stopColor={L.hairHi} /><stop offset="100%" stopColor={L.hair} /></linearGradient>
        <linearGradient id={`jk${id}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor={L.jacketHi} /><stop offset="100%" stopColor={L.jacket} /></linearGradient>
      </defs>
      {body && <g>
        <path d={`M${-R * 0.95},${R * 1.9} Q${-R * 0.98},${R * 0.95} ${-R * 0.5},${R * 0.8} L${R * 0.5},${R * 0.8} Q${R * 0.98},${R * 0.95} ${R * 0.95},${R * 1.9}Z`} fill={`url(#jk${id})`} stroke={INK} strokeWidth={10 * k} />
        <path d={`M${-R * 0.22},${R * 0.8} L0,${R * 1.25} L${R * 0.22},${R * 0.8}Z`} fill={L.shirt ?? "#121216"} stroke={INK} strokeWidth={7 * k} />
        <path d={`M${-R * 0.5},${R * 0.82} L${-R * 0.18},${R * 1.3} L${-R * 0.42},${R * 1.4} M${R * 0.5},${R * 0.82} L${R * 0.18},${R * 1.3} L${R * 0.42},${R * 1.4}`} fill="none" stroke={INK} strokeWidth={8 * k} strokeLinejoin="round" />
        <path d={`M${R * 0.06},${R * 1.3} L${R * 0.12},${R * 1.9}`} stroke="#c9ccd6" strokeWidth={8 * k} strokeDasharray={`${10 * k} ${7 * k}`} />
        <path d={`M${-R * 0.85},${R * 1.1} Q${-R * 0.7},${R * 0.95} ${-R * 0.45},${R * 0.95}`} fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth={14 * k} strokeLinecap="round" />
        <path d={`M${R * 0.94},${R * 1.6} Q${R * 0.96},${R * 1.05} ${R * 0.6},${R * 0.86}`} fill="none" stroke={rim} strokeWidth={12 * k} strokeLinecap="round" opacity={0.85} />
      </g>}
      {/* ears */}
      {[-1, 1].map((sd) => <g key={sd}><ellipse cx={sd * R * 0.98} cy={R * 0.05} rx={R * 0.16} ry={R * 0.22} fill={s1} stroke={INK} strokeWidth={9 * k} /><path d={`M${sd * R * 0.98},${-R * 0.06} q${sd * R * 0.06},${R * 0.1} 0,${R * 0.2}`} fill="none" stroke={s2} strokeWidth={6 * k} /></g>)}
      {/* head */}
      <ellipse rx={R} ry={R * 0.96} fill={`url(#sk${id})`} stroke={INK} strokeWidth={11 * k} />
      <path d={`M${R * 0.72},${-R * 0.62} A${R},${R * 0.96} 0 0 1 ${R * 0.62},${R * 0.74}`} fill="none" stroke={rim} strokeWidth={14 * k} strokeLinecap="round" opacity={0.85} />
      <ellipse cx={-R * 0.45} cy={-R * 0.55} rx={R * 0.22} ry={R * 0.1} fill="#fff" opacity={0.35} transform={`rotate(-30 ${-R * 0.45} ${-R * 0.55})`} />
      {/* hair */}
      {L.style === "bald" ? <g><path d={`M${-R * 0.98},${-R * 0.05} Q${-R * 1.0},${-R * 0.35} ${-R * 0.86},${-R * 0.42} L${-R * 0.8},${R * 0.05}Z M${R * 0.98},${-R * 0.05} Q${R * 1.0},${-R * 0.35} ${R * 0.86},${-R * 0.42} L${R * 0.8},${R * 0.05}Z`} fill={L.hair} stroke={INK} strokeWidth={8 * k} /><ellipse cx={-R * 0.2} cy={-R * 0.72} rx={R * 0.3} ry={R * 0.12} fill="#fff" opacity={0.45} /></g> : L.style === "spiky" ? <path d={`M${-R * 0.98},${-R * 0.15} L${-R * 1.05},${-R * 0.75} L${-R * 0.7},${-R * 0.65} L${-R * 0.6},${-R * 1.2} L${-R * 0.25},${-R * 0.85} L${-R * 0.05},${-R * 1.3} L${R * 0.2},${-R * 0.88} L${R * 0.55},${-R * 1.2} L${R * 0.62},${-R * 0.7} L${R * 1.05},${-R * 0.72} L${R * 0.95},${-R * 0.15} Q${R * 0.6},${-R * 0.62} 0,${-R * 0.6} Q${-R * 0.6},${-R * 0.62} ${-R * 0.98},${-R * 0.15}Z`} fill={`url(#hr${id})`} stroke={INK} strokeWidth={10 * k} strokeLinejoin="round" />
        : <g>
          <path d={`M${-R * 1.02},${R * 0.05} Q${-R * 1.12},${-R * 0.85} ${-R * 0.35},${-R * 1.08} Q${R * 0.35},${-R * 1.28} ${R * 0.95},${-R * 0.78} Q${R * 1.18},${-R * 0.4} ${R * 1.02},${R * 0.05} Q${R * 0.92},${-R * 0.42} ${R * 0.55},${-R * 0.5} Q${R * 0.1},${-R * 0.28} ${-R * 0.35},${-R * 0.5} Q${-R * 0.82},${-R * 0.5} ${-R * 1.02},${R * 0.05}Z`} fill={`url(#hr${id})`} stroke={INK} strokeWidth={10 * k} strokeLinejoin="round" />
          {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-R * 0.75 + i * R * 0.32},${-R * 0.62 - (i % 2) * R * 0.05} Q${-R * 0.55 + i * R * 0.34},${-R * 1.0} ${-R * 0.1 + i * R * 0.3},${-R * 1.02 + i * R * 0.06}`} fill="none" stroke={i % 2 ? L.hairHi : "rgba(255,255,255,0.55)"} strokeWidth={8 * k} strokeLinecap="round" />)}
          <path d={`M${-R * 0.95},${-R * 0.1} Q${-R * 0.98},${-R * 0.4} ${-R * 0.82},${-R * 0.5}`} fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth={7 * k} strokeLinecap="round" />
        </g>}
      {/* wrinkles */}
      {age > 0.5 && <g fill="none" stroke={s2} strokeWidth={6 * k} strokeLinecap="round" opacity={0.75}>
        <path d={`M${-R * 0.28},${-R * 0.58} Q0,${-R * 0.64} ${R * 0.28},${-R * 0.58}`} /><path d={`M${-R * 0.2},${-R * 0.66} Q0,${-R * 0.71} ${R * 0.2},${-R * 0.66}`} />
        {eyes.map((ex) => <path key={ex} d={`M${ex - R * 0.14},${R * 0.12} q${R * 0.14},${R * 0.08} ${R * 0.28},0`} />)}
        <path d={`M${-R * 0.42},${R * 0.3} q${-R * 0.06},${R * 0.2} ${R * 0.04},${R * 0.36}`} /><path d={`M${R * 0.42},${R * 0.3} q${R * 0.06},${R * 0.2} ${-R * 0.04},${R * 0.36}`} />
      </g>}
      {/* cheeks */}
      {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * R * 0.6} cy={R * 0.28} rx={R * 0.16} ry={R * 0.09} fill="#ff6a6a" opacity={0.35} />)}
      {/* eyes */}
      {eyes.map((ex, i) => { const sd = i ? 1 : -1; return <g key={ex}>
        <ellipse cx={ex} cy={-R * 0.12} rx={R * 0.17} ry={eyeRy} fill="#fff" stroke={INK} strokeWidth={8 * k} />
        {e !== "smug" ? <g><circle cx={ex + lookX * R * 0.06} cy={-R * 0.1} r={pupil} fill={INK} /><circle cx={ex + lookX * R * 0.06 - pupil * 0.35} cy={-R * 0.1 - pupil * 0.35} r={pupil * 0.35} fill="#fff" /></g>
          : <path d={`M${ex - R * 0.15},${-R * 0.12} L${ex + R * 0.15},${-R * 0.12}`} stroke={INK} strokeWidth={10 * k} />}
        {e === "smug" && <circle cx={ex + R * 0.04} cy={-R * 0.07} r={R * 0.05} fill={INK} />}
        <path d={`M${ex + sd * R * 0.22},${browY + (browTilt > 0 ? R * 0.05 : -R * 0.06)} Q${ex},${browY - R * 0.06} ${ex - sd * R * 0.2},${browY + (browTilt > 0 ? -R * 0.1 : R * 0.07)}`} fill="none" stroke={L.hair === "#141418" ? "#141418" : "#3a3a40"} strokeWidth={22 * k} strokeLinecap="round" />
      </g>; })}
      {/* glasses */}
      {L.glasses !== false && <g fill="rgba(180,220,255,0.18)" stroke={INK} strokeWidth={11 * k}>
        {eyes.map((ex) => <g key={ex}><rect x={ex - R * 0.26} y={-R * 0.32} width={R * 0.52} height={R * 0.4} rx={R * 0.07} /><path d={`M${ex - R * 0.16},${-R * 0.26} l${R * 0.2},${R * 0.22}`} stroke="rgba(255,255,255,0.75)" strokeWidth={8 * k} /></g>)}
        <path d={`M${-R * 0.08},${-R * 0.14} Q0,${-R * 0.19} ${R * 0.08},${-R * 0.14}`} fill="none" /><path d={`M${-R * 0.6},${-R * 0.16} L${-R * 0.92},${-R * 0.1} M${R * 0.6},${-R * 0.16} L${R * 0.92},${-R * 0.1}`} />
      </g>}
      {/* nose */}
      <path d={`M${-R * 0.02},${R * 0.02} Q${-R * 0.1},${R * 0.2} ${R * 0.04},${R * 0.22}`} fill="none" stroke={s2} strokeWidth={8 * k} strokeLinecap="round" />
      {/* mouth */}
      {e === "panic" && <g><rect x={-R * 0.38} y={R * 0.36} width={R * 0.76} height={R * 0.26} rx={R * 0.1} fill="#fff" stroke={INK} strokeWidth={10 * k} />
        <path d={`M${-R * 0.37},${R * 0.49} L${R * 0.37},${R * 0.49}`} stroke={INK} strokeWidth={6 * k} />{[-0.24, -0.08, 0.08, 0.24].map((u) => <path key={u} d={`M${u * R},${R * 0.37} L${u * R},${R * 0.61}`} stroke={INK} strokeWidth={5 * k} />)}</g>}
      {e === "grin" && <g><path d={`M${-R * 0.5},${R * 0.3} Q0,${R * 0.42} ${R * 0.5},${R * 0.3} Q${R * 0.42},${R * 0.85} 0,${R * 0.86} Q${-R * 0.42},${R * 0.85} ${-R * 0.5},${R * 0.3}Z`} fill="#5a1418" stroke={INK} strokeWidth={10 * k} strokeLinejoin="round" />
        <path d={`M${-R * 0.44},${R * 0.34} Q0,${R * 0.45} ${R * 0.44},${R * 0.34} L${R * 0.4},${R * 0.46} Q0,${R * 0.55} ${-R * 0.4},${R * 0.46}Z`} fill="#fff" /><ellipse cx={0} cy={R * 0.72} rx={R * 0.22} ry={R * 0.1} fill="#ff6a7a" /></g>}
      {e === "warm" && <g><path d={`M${-R * 0.42},${R * 0.34} Q0,${R * 0.7} ${R * 0.42},${R * 0.34} Q0,${R * 0.46} ${-R * 0.42},${R * 0.34}Z`} fill="#5a1418" stroke={INK} strokeWidth={10 * k} strokeLinejoin="round" /><path d={`M${-R * 0.34},${R * 0.39} Q0,${R * 0.5} ${R * 0.34},${R * 0.39} L${R * 0.3},${R * 0.46} Q0,${R * 0.54} ${-R * 0.3},${R * 0.46}Z`} fill="#fff" /></g>}
      {e === "smug" && <path d={`M${-R * 0.36},${R * 0.42} Q0,${R * 0.62} ${R * 0.42},${R * 0.3}`} fill="none" stroke={INK} strokeWidth={12 * k} strokeLinecap="round" />}
      {e === "shock" && <g><ellipse cx={0} cy={R * 0.55} rx={R * 0.2} ry={R * 0.26} fill="#5a1418" stroke={INK} strokeWidth={10 * k} /><ellipse cx={0} cy={R * 0.66} rx={R * 0.12} ry={R * 0.08} fill="#ff6a7a" /></g>}
      {/* sweat */}
      {sweat > 0 && <g><Drop x={-R * 0.92} y={-R * 0.45} s={1.6 * k} r={-15} /><Drop x={R * 0.88} y={-R * 0.55} s={1.4 * k} r={15} />{sweat > 1 && <><Drop x={-R * 0.62} y={-R * 0.85} s={1.1 * k} /><Drop x={R * 1.12} y={-R * 0.05} s={1.2 * k} r={20} /></>}</g>}
      {e === "panic" && [0, 1, 2].map((i) => <path key={i} d={`M${R * 1.15 + i * 10 * k},${-R * 0.75 + i * R * 0.18} l${R * 0.16},${-R * 0.05}`} stroke={INK} strokeWidth={10 * k} strokeLinecap="round" />)}
      {children}
    </g>;
  };

/** mitten hand (for gripping props) */
export const CHand: React.FC<{ x: number; y: number; s?: number; r?: number; skin?: string }> = ({ x, y, s = 1, r = 0, skin = "#f2c08f" }) =>
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke={INK} strokeWidth={8}>
    <ellipse rx={58} ry={50} fill={skin} />{[-30, -8, 14, 36].map((dx) => <path key={dx} d={`M${dx},-40 q4,-22 14,0`} fill={skin} strokeWidth={6} />)}<ellipse cx={-48} cy={10} rx={20} ry={30} fill={skin} transform="rotate(-25 -48 10)" />
  </g>;
