// Kit for "Nvidia's CEO Was Grilled for 3 Hours": generic hearing room (silhouettes only, no likenesses),
// investor Maya's living room, stock chart, quote cards, supply-chain diagram, timeline.
import React from "react";
import { AbsoluteFill, Easing, interpolate, random } from "remotion";
import { clamp, Depth, prog, S, useSec } from "../../styles/stickstory/core";
import { Character, Look2, Expr, P2, Pose2 } from "../../styles/stickstory/rig2";
import { Particles } from "../../styles/stickstory/fx";
import { svgFull } from "../aca-2027-premiums/Kit";
export { Card, Slam, Stamp, DarkStage, Source, Person, ChapterCard, chap, svgFull, Phone, Laptop } from "../aca-2027-premiums/Kit";
export type { ChData } from "../aca-2027-premiums/Kit";
export { ip, Money, Bubble } from "../blackstone-explained/BKit";

export const MAYA: Look2 = { hair: "bob", hairColor: "#1f1a2e", hairLight: "#4a4068", outfit: "hoodie", hoodie: ["#6d5bd0", "#4a3a9e", "#9d8cf0"], earrings: "#ffd166", lips: "#b8505e", skin: ["#d9a27a", "#b97c53", "#7f4d2e"], brow: "#1f1a2e" };
P2.sofa = { ls: 28, le: -60, rs: 28, re: -60, lookX: -0.6, lookY: 0 };
P2.phoneLow = { ls: 26, le: -60, rs: 34, re: -92, rh: "fist", lookX: 0.2, lookY: 0.6, tilt: 6 };
P2.phoneUp = { ls: 30, le: -70, rs: 50, re: -128, rh: "fist", lookX: 0.3, lookY: 0.4, tilt: 4 };
P2.handsHead = { ls: 165, le: 12, rs: 165, re: 12, lh: "open", rh: "open", lookX: -0.5 };
P2.thinkChin = { ls: 22, le: -40, rs: 40, re: -150, rh: "fist", lookX: -0.3, lookY: -0.3, tilt: -5 };
P2.tvPoint = { ls: 20, le: -30, rs: 100, re: -10, rh: "point", lookX: -0.9 };
P2.palmsUp = { ls: 60, le: -100, rs: 60, re: -100, lh: "open", rh: "open", lookX: 0.2 };
type PS = { pose: Pose2; impact: number }; type EX = { e: Expr; at: number };

export const NV = "#76b900"; // brand-neutral green used for "chip company" accents
export const RED = "#ff4d4d", GOLD = S.accent.gold;
export const big = (txt: React.ReactNode, size = 60, color = "#fff") => <div style={{ fontFamily: S.bold, fontWeight: 900, fontSize: size, color, textShadow: "0 6px 16px rgba(0,0,0,0.5)", lineHeight: 1.1 }}>{txt}</div>;

/** silhouette bust (feet-less): shoulders bottom-centre at (0,0), height ~ h. arm: 0 none, 1 pointing right, -1 pointing left */
export const Sil: React.FC<{ h?: number; c?: string; rim?: string; arm?: number; back?: boolean; bob?: number }> = ({ h = 300, c = "#14161f", rim = "#7fa3ff", arm = 0, back, bob = 0 }) => {
  const k = h / 300;
  return <g transform={`translate(0,${bob})`}>
    {arm !== 0 && <path d={`M${arm * 60 * k},${-150 * k} Q${arm * 150 * k},${-200 * k} ${arm * 230 * k},${-235 * k}`} stroke={c} strokeWidth={34 * k} strokeLinecap="round" fill="none" />}
    {arm !== 0 && <circle cx={arm * 236 * k} cy={-238 * k} r={20 * k} fill={c} />}
    <path d={`M${-120 * k},0 Q${-120 * k},${-150 * k} ${-50 * k},${-170 * k} L${50 * k},${-170 * k} Q${120 * k},${-150 * k} ${120 * k},0Z`} fill={c} stroke={rim} strokeOpacity={0.55} strokeWidth={4 * k} />
    <rect x={-22 * k} y={-196 * k} width={44 * k} height={40 * k} fill={c} />
    <ellipse cx={0} cy={-238 * k} rx={50 * k} ry={60 * k} fill={c} stroke={rim} strokeOpacity={0.55} strokeWidth={4 * k} />
    {!back && <path d={`M${-30 * k},${-282 * k} Q0,${-305 * k} ${40 * k},${-280 * k}`} stroke={rim} strokeOpacity={0.4} strokeWidth={6 * k} fill="none" />}
  </g>;
};
export const Mic: React.FC<{ k?: number; on?: boolean }> = ({ k = 1, on }) => <g transform={`scale(${k})`}>
  <ellipse cx={0} cy={0} rx={40} ry={10} fill="#2a2a30" stroke={S.ink} strokeWidth={4} />
  <path d="M0,-4 Q10,-60 -30,-110" stroke="#3a3a44" strokeWidth={8} fill="none" />
  <rect x={-44} y={-128} width={28} height={22} rx={8} fill="#1d1d22" stroke={S.ink} strokeWidth={4} transform="rotate(-30 -30 -117)" />
  {on && <circle cx={-6} cy={-8} r={5} fill="#ff3b30" />}
</g>;
export const Nameplate: React.FC<{ text: string; w?: number }> = ({ text, w = 260 }) => <g>
  <path d={`M${-w / 2},0 L${w / 2},0 L${w / 2 - 14},-50 L${-w / 2 + 14},-50Z`} fill="#f3ead6" stroke={S.ink} strokeWidth={4} />
  <text y={-16} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={24} fill="#2b2333">{text}</text></g>;

/** hearing room, wide. senators = silhouettes on a curved dais; witness seen from behind at the front table. */
export const HearingRoom: React.FC<{ id: string; flash?: boolean; witness?: boolean; children?: React.ReactNode; tense?: number; pointer?: number }> = ({ id, flash = true, witness = true, children, tense = 0, pointer = -1 }) => {
  const { s, f } = useSec();
  const flashes = flash ? [0, 1, 2, 3, 4, 5].map((i) => { const ph = (s * 0.7 + random(`${id}fl${i}`) * 7) % 3.3; return { i, a: ph < 0.12 ? 1 - ph / 0.12 : 0 }; }) : [];
  return <AbsoluteFill style={{ background: "#0c1626" }}>
    <Depth d={2}><svg width={1920} height={1080} style={svgFull}>
      <defs><linearGradient id={`hw${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#24384f" /><stop offset="1" stopColor="#13202f" /></linearGradient>
        <linearGradient id={`cu${id}`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1c2c55" /><stop offset="0.5" stopColor="#2e4583" /><stop offset="1" stopColor="#1c2c55" /></linearGradient></defs>
      <rect x={-400} y={-300} width={2720} height={1400} fill={`url(#hw${id})`} />
      {[-80, 300, 1560, 1940].map((x) => <g key={x}><rect x={x} y={-100} width={110} height={760} fill="#d9d2c2" opacity={0.18} /><rect x={x + 16} y={-100} width={14} height={760} fill="#fff" opacity={0.06} /></g>)}
      <rect x={520} y={-40} width={880} height={560} fill={`url(#cu${id})`} />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={540 + i * 72} y={-40} width={18} height={560} fill="#0e1736" opacity={0.35} />)}
      <circle cx={960} cy={190} r={120} fill="#c9a24e" stroke="#7a5d22" strokeWidth={10} /><circle cx={960} cy={190} r={92} fill="#20325f" stroke="#e8c66a" strokeWidth={5} />
      {Array.from({ length: 13 }, (_, i) => { const a = (i / 13) * Math.PI * 2; return <circle key={i} cx={960 + Math.cos(a) * 70} cy={190 + Math.sin(a) * 70} r={6} fill="#f3e2a8" />; })}
      <text x={960} y={202} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={30} fill="#f3e2a8">U.S.</text>
    </svg></Depth>
    <svg width={1920} height={1080} style={svgFull}>
      {/* senators behind dais */}
      {[230, 470, 710, 960, 1210, 1450, 1690].map((x, i) => { const y = 520 + Math.abs(x - 960) * 0.09; const pt = i === pointer;
        return <g key={x} transform={`translate(${x},${y})`}><Sil h={200} c="#0f121b" rim={tense > 0.5 ? "#ff9a8a" : "#8fb0ff"} arm={pt ? (x < 960 ? 1 : -1) * Math.min(1, tense * 2) : 0} bob={Math.sin(f / 40 + i) * 2} /></g>; })}
      <path d="M40,560 Q960,470 1880,560 L1880,700 Q960,610 40,700Z" fill="#6b4226" stroke={S.ink} strokeWidth={6} />
      <path d="M40,560 Q960,470 1880,560" stroke="#a5683c" strokeWidth={10} fill="none" />
      {[230, 470, 710, 960, 1210, 1450, 1690].map((x) => { const y = 600 + Math.abs(x - 960) * 0.1 - 40 + Math.pow((x - 960) / 920, 2) * 40; return <g key={x} transform={`translate(${x},${y - 10})`}><Nameplate text="SENATOR" w={170} /></g>; })}
      {/* floor */}
      <path d="M0,690 Q960,610 1920,690 L1920,1080 L0,1080Z" fill="#2c3a52" />
      <path d="M0,760 L1920,760" stroke="#354766" strokeWidth={3} opacity={0.5} />
      {/* press silhouettes */}
      {[[120, 900], [1800, 900], [300, 960], [1640, 960]].map(([x, y], i) => <g key={i} transform={`translate(${x},${y})`}><Sil h={240} c="#0a0d14" rim="#55688f" back /><rect x={-40} y={-260} width={70} height={46} rx={8} fill="#22252e" stroke={S.ink} strokeWidth={4} />
        {flashes[i] && flashes[i].a > 0 && <circle cx={-5} cy={-240} r={60 + 80 * flashes[i].a} fill="#fff" opacity={flashes[i].a * 0.8} />}</g>)}
      {/* witness table + witness from behind */}
      {witness && <g>
        <rect x={620} y={820} width={680} height={40} rx={8} fill="#7a4b2a" stroke={S.ink} strokeWidth={6} />
        <rect x={640} y={860} width={640} height={260} fill="#5a3720" stroke={S.ink} strokeWidth={6} />
        <g transform="translate(860,822)"><Mic k={0.9} on /></g><g transform="translate(1120,822) scale(-1,1)"><Mic k={0.9} on /></g>
        <g transform="translate(960,1090)"><Sil h={420} c="#0b0d13" rim="#ffd79a" back bob={Math.sin(f / 30) * 2} /></g>
      </g>}
      {children}
    </svg>
    {flashes.map((fl) => fl.a > 0.5 && <AbsoluteFill key={fl.i} style={{ background: `rgba(255,255,255,${(fl.a - 0.5) * 0.12})`, pointerEvents: "none" }} />)}
    <svg width={1920} height={1080} style={{ ...svgFull, pointerEvents: "none" }}><Particles w={1920} h={900} n={30} color="rgba(255,236,190,0.35)" seed={`d${id}`} rise={8} size={2.2} /></svg>
    {tense > 0 && <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 40%, rgba(120,0,0,${0.35 * tense}))`, pointerEvents: "none" }} />}
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.45))", pointerEvents: "none" }} />
  </AbsoluteFill>;
};

/** witness close-up: silhouette facing camera behind table, mic, nameplate. */
export const WitnessCU: React.FC<{ id: string; children?: React.ReactNode; label?: string; heat?: number }> = ({ id, children, label = "WITNESS · NVIDIA CEO", heat = 0 }) => {
  const { s, f } = useSec(); const fl = ((s * 0.6 + 1.3) % 2.7) < 0.1;
  return <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 40%, #2a3f66 0%, #0a1020 75%)` }}>
    <svg width={1920} height={1080} style={svgFull}>
      <rect x={0} y={0} width={1920} height={1080} fill="#1a2846" opacity={0.3} />
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={i * 240} y={0} width={30} height={700} fill="#0e1736" opacity={0.3} />)}
      <g transform={`translate(960,${830 + Math.sin(f / 28) * 2})`}><Sil h={640} c="#0b0d13" rim={heat > 0.5 ? "#ff8f7a" : "#ffd79a"} /></g>
      <rect x={300} y={780} width={1320} height={50} rx={10} fill="#7a4b2a" stroke={S.ink} strokeWidth={6} />
      <rect x={320} y={830} width={1280} height={300} fill="#5a3720" stroke={S.ink} strokeWidth={6} />
      <g transform="translate(800,784) scale(-1,1)"><Mic k={1.5} on /></g>
      <g transform="translate(1260,782)"><Nameplate text={label} w={420} /></g>
      <g transform="translate(560,782)"><rect x={-26} y={-80} width={52} height={80} rx={6} fill="rgba(200,230,255,0.35)" stroke="#dfefff" strokeWidth={4} /><rect x={-22} y={-40} width={44} height={36} fill="rgba(150,200,255,0.4)" /></g>
      {children}
    </svg>
    {fl && <AbsoluteFill style={{ background: "rgba(255,255,255,0.12)" }} />}
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 50%, rgba(0,0,0,0.5))" }} />
  </AbsoluteFill>;
};

/** Maya's living room (night). TV on the left shows `tv` (drawn in a 640x360 box). Maya sits on the sofa at right. */
export const MAYA_X = 1260, MAYA_NECK = 520, SOFA = 700;
export const LivingRoom: React.FC<{ id: string; mp: PS; me: EX; prop?: React.ReactNode; tv?: React.ReactNode; front?: React.ReactNode; day?: boolean }> = ({ id, mp, me, prop, tv, front, day }) => {
  const { f } = useSec();
  return <AbsoluteFill style={{ background: "#2a2240" }}>
    <svg width={1920} height={1080} style={svgFull}>
      <defs><linearGradient id={`lw${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={day ? "#c9d6e8" : "#3d3360"} /><stop offset="1" stopColor={day ? "#a6b6cf" : "#271f40"} /></linearGradient></defs>
      <rect x={0} y={0} width={1920} height={1080} fill={`url(#lw${id})`} />
      {/* window */}
      <rect x={1520} y={110} width={300} height={380} fill={day ? "#9fd3ff" : "#0e1636"} stroke="#5a4a32" strokeWidth={16} />
      {!day && Array.from({ length: 10 }, (_, i) => <circle key={i} cx={1540 + random(`${id}s${i}`) * 260} cy={130 + random(`${id}t${i}`) * 200} r={2.5} fill="#fff" opacity={0.6 + 0.4 * Math.sin(f / 10 + i)} />)}
      {!day && <circle cx={1760} cy={170} r={30} fill="#f6f0d0" opacity={0.9} />}
      <line x1={1670} x2={1670} y1={110} y2={490} stroke="#5a4a32" strokeWidth={10} />
      {/* TV */}
      <rect x={110} y={150} width={720} height={420} rx={16} fill="#111" stroke={S.ink} strokeWidth={8} />
      <svg x={150} y={180} width={640} height={360} viewBox="0 0 640 360"><rect width={640} height={360} fill="#0b1426" />{tv}</svg>
      <rect x={110} y={150} width={720} height={420} rx={16} fill="none" stroke="#333" strokeWidth={3} />
      <rect x={380} y={570} width={180} height={22} fill="#222" /><rect x={160} y={592} width={620} height={30} rx={6} fill="#6b4a32" stroke={S.ink} strokeWidth={5} />
      <ellipse cx={470} cy={360} rx={520} ry={330} fill={`rgba(120,170,255,${day ? 0.05 : 0.14})`} style={{ filter: "blur(40px)" }} />
      {/* lamp */}
      <line x1={1840} x2={1840} y1={520} y2={860} stroke={S.ink} strokeWidth={8} /><path d="M1780,520 L1900,520 L1870,440 L1810,440Z" fill="#f3d27a" stroke={S.ink} strokeWidth={5} />
      <ellipse cx={1840} cy={520} rx={180} ry={160} fill="rgba(255,214,140,0.18)" style={{ filter: "blur(30px)" }} />
      {/* floor */}
      <rect x={0} y={840} width={1920} height={240} fill={day ? "#8a6a4c" : "#3a2b22"} />
      <Character id={`M${id}`} x={MAYA_X} y={MAYA_NECK} R={92} L={MAYA} pose={mp.pose} impact={mp.impact} expr={me} clipY={SOFA} rim={day ? "#fff0d0" : "#8fb0ff"} prop={prop} />
      {/* sofa */}
      <rect x={900} y={SOFA - 10} width={760} height={90} rx={30} fill="#c0553f" stroke={S.ink} strokeWidth={6} />
      <rect x={860} y={SOFA + 60} width={840} height={140} rx={30} fill="#a8432f" stroke={S.ink} strokeWidth={6} />
      <rect x={830} y={SOFA - 40} width={90} height={230} rx={36} fill="#b64b36" stroke={S.ink} strokeWidth={6} /><rect x={1640} y={SOFA - 40} width={90} height={230} rx={36} fill="#b64b36" stroke={S.ink} strokeWidth={6} />
      <rect x={900} y={SOFA + 200} width={24} height={40} fill={S.ink} /><rect x={1640} y={SOFA + 200} width={24} height={40} fill={S.ink} />
      {front}
    </svg>
    {!day && <AbsoluteFill style={{ background: "rgba(20,24,60,0.18)", mixBlendMode: "multiply", pointerEvents: "none" }} />}
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.4))", pointerEvents: "none" }} />
  </AbsoluteFill>;
};

/** tiny hearing scene for the TV (640x360 coords) */
export const TvHearing: React.FC<{ live?: boolean }> = ({ live = true }) => { const { f } = useSec(); return <g>
  <rect width={640} height={360} fill="#1e3050" /><rect x={200} y={0} width={240} height={180} fill="#2e4583" />
  <path d="M0,170 Q320,130 640,170 L640,220 Q320,180 0,220Z" fill="#6b4226" />
  {[60, 160, 260, 380, 480, 580].map((x, i) => <g key={x} transform={`translate(${x},${165 - (x > 200 && x < 440 ? 10 : 0)})`}><Sil h={70} c="#0f121b" /></g>)}
  <rect x={200} y={290} width={240} height={70} fill="#5a3720" /><g transform={`translate(320,${350 + Math.sin(f / 30) * 1})`}><Sil h={150} c="#0b0d13" rim="#ffd79a" back /></g>
  {live && <g><rect x={20} y={20} width={90} height={36} rx={6} fill="#d3261b" /><text x={65} y={46} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={22} fill="#fff">LIVE</text></g>}
  <rect x={0} y={310} width={640} height={50} fill="rgba(10,10,20,0.85)" /><text x={20} y={343} fontFamily={S.bold} fontWeight={900} fontSize={22} fill="#fff">SENATE HEARING · CHIP CEO TESTIFIES</text>
</g>; };
/** tiny stock ticker for the TV/phone */
export const TvTicker: React.FC<{ pct: number }> = ({ pct }) => <g><rect width={640} height={360} fill="#0b1426" />
  <text x={320} y={120} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={60} fill="#fff">NVDA</text>
  <text x={320} y={230} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={96} fill={pct < 0 ? RED : NV}>{pct < 0 ? "▼" : "▲"} {Math.abs(pct).toFixed(1)}%</text></g>;

/** phone held by Maya showing a mini chart going down */
export const PhoneChart: React.FC<{ p: number }> = ({ p }) => <g transform="translate(-10,-60) rotate(-8)">
  <rect x={-50} y={-90} width={100} height={180} rx={14} fill="#1b1b22" stroke={S.ink} strokeWidth={5} />
  <rect x={-42} y={-78} width={84} height={150} rx={6} fill="#0f1626" />
  <polyline points={[[-36, -40], [-20, -46], [-6, -30], [8, -10], [22, 10], [36, 30]].slice(0, Math.max(2, Math.ceil(p * 6))).map((q) => q.join(",")).join(" ")} fill="none" stroke={RED} strokeWidth={5} />
  <text x={0} y={60} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={18} fill={RED}>NVDA ▼</text></g>;

/** line chart. pts in value space; drawn between t and t2. (screen space svg) */
export const LineChart: React.FC<{ x: number; y: number; w: number; h: number; pts: { l: string; v: number; hi?: boolean }[]; vmin: number; vmax: number; t: number; t2: number; color?: string; fmt?: (v: number) => string; yl?: string }> = ({ x, y, w, h, pts, vmin, vmax, t, t2, color = RED, fmt = (v) => `${v}`, yl }) => {
  const { s } = useSec(); const p = interpolate(s, [t, t2], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const X = (i: number) => x + (i / (pts.length - 1)) * w, Y = (v: number) => y + h - ((v - vmin) / (vmax - vmin)) * h;
  const n = p * (pts.length - 1); const k = Math.floor(n); const fr = n - k;
  const shown = pts.slice(0, k + 1).map((q, i) => [X(i), Y(q.v)]);
  if (k < pts.length - 1) shown.push([X(k) + (X(k + 1) - X(k)) * fr, Y(pts[k].v) + (Y(pts[k + 1].v) - Y(pts[k].v)) * fr]);
  return <g opacity={prog(s, t - 0.4, 0.4)}>
    {[0, 0.25, 0.5, 0.75, 1].map((g) => <g key={g}><line x1={x} x2={x + w} y1={y + h * g} y2={y + h * g} stroke="rgba(255,255,255,0.12)" strokeWidth={2} />
      <text x={x - 16} y={y + h * g + 8} textAnchor="end" fontFamily={S.bold} fontWeight={800} fontSize={22} fill="rgba(255,255,255,0.55)">{fmt(vmax - (vmax - vmin) * g)}</text></g>)}
    {yl && <text x={x} y={y - 24} fontFamily={S.bold} fontWeight={900} fontSize={24} fill="rgba(255,255,255,0.7)">{yl}</text>}
    <polyline points={shown.map((q) => q.join(",")).join(" ")} fill="none" stroke={color} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" style={{ filter: `drop-shadow(0 0 10px ${color})` }} />
    {pts.map((q, i) => i <= n + 0.01 && <g key={i}><circle cx={X(i)} cy={Y(q.v)} r={q.hi ? 12 : 7} fill={q.hi ? "#fff" : color} stroke={S.ink} strokeWidth={3} />
      <text x={X(i)} y={y + h + 40} textAnchor="middle" fontFamily={S.bold} fontWeight={800} fontSize={22} fill="rgba(255,255,255,0.75)">{q.l}</text></g>)}
  </g>;
};

/** quote card (HTML): big quote, who said it, source line */
export const Quote: React.FC<{ x: number; y: number; w: number; t: number; out?: number; text: React.ReactNode; who: string; src?: string; size?: number; accent?: string }> = ({ x, y, w, t, out = 1e9, text, who, src, size = 52, accent = GOLD }) => {
  const { s } = useSec(); if (s < t || s > out + 0.4) return null; const p = prog(s, t, 0.45, Easing.out(Easing.back(1.4))); const o = prog(s, out, 0.3);
  return <div style={{ position: "absolute", left: x, top: y, width: w, transform: `translateY(${(1 - p) * 60}px) scale(${0.9 + 0.1 * p})`, opacity: Math.min(1, p * 2) * (1 - o), background: "rgba(10,12,22,0.88)", border: `4px solid ${accent}`, borderRadius: 20, padding: "28px 36px", boxSizing: "border-box", boxShadow: "0 30px 60px rgba(0,0,0,0.5)" }}>
    <div style={{ fontFamily: S.bold, fontWeight: 900, fontSize: 90, lineHeight: 0.6, color: accent, height: 40 }}>“</div>
    <div style={{ fontFamily: S.bold, fontWeight: 900, fontSize: size, color: "#fff", lineHeight: 1.15 }}>{text}</div>
    <div style={{ fontFamily: S.bold, fontWeight: 800, fontSize: 26, color: accent, marginTop: 18 }}>— {who}</div>
    {src && <div style={{ fontFamily: S.bold, fontWeight: 700, fontSize: 18, color: "rgba(255,255,255,0.55)", marginTop: 6 }}>{src}</div>}
  </div>;
};

/** "MOMENT n" banner */
export const Moment: React.FC<{ n: number; title: string; t: number; out?: number }> = ({ n, title, t, out = 1e9 }) => {
  const { s } = useSec(); if (s < t || s > out + 0.4) return null; const p = prog(s, t, 0.4); const o = prog(s, out, 0.3);
  return <div style={{ position: "absolute", left: 90, top: 90, transform: `translateX(${(1 - p) * -700 - o * 900}px)` }}>
    <div style={{ display: "inline-block", background: S.accent.red, color: "#fff", fontFamily: S.bold, fontWeight: 900, fontSize: 30, padding: "8px 18px", letterSpacing: 6 }}>MOMENT {n}</div>
    <div style={{ background: "rgba(10,12,22,0.88)", color: "#fff", fontFamily: S.bold, fontWeight: 900, fontSize: 60, padding: "10px 24px", borderLeft: `8px solid ${S.accent.red}` }}>{title}</div>
  </div>;
};

/** "ALLEGATION / NOT PROVEN" label */
export const Claim: React.FC<{ x: number; y: number; t: number; text?: string }> = ({ x, y, t, text = "HER CLAIM · NOT PROVEN" }) => { const { s } = useSec(); if (s < t) return null;
  return <div style={{ position: "absolute", left: x, top: y, opacity: prog(s, t, 0.3), background: "#fff3c4", color: "#5a4200", fontFamily: S.bold, fontWeight: 900, fontSize: 30, padding: "8px 18px", borderRadius: 8, whiteSpace: "nowrap", border: `4px solid ${S.ink}`, transform: `rotate(-2deg) scale(${0.8 + 0.2 * prog(s, t, 0.3, Easing.out(Easing.back(2)))})` }}>⚠ {text}</div>; };

/** simple factory/company box (svg, centre) */
export const Box: React.FC<{ label: string; c?: string; w?: number; sub?: string; icon?: string }> = ({ label, c = "#2c6fb3", w = 260, sub, icon }) => <g>
  <rect x={-w / 2} y={-80} width={w} height={160} rx={22} fill={c} stroke={S.ink} strokeWidth={6} />
  <rect x={-w / 2 + 8} y={-72} width={w - 16} height={40} rx={14} fill="#fff" opacity={0.15} />
  {icon && <text y={-8} textAnchor="middle" fontSize={54}>{icon}</text>}
  <text y={icon ? 46 : 12} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={w * 0.11} fill="#fff">{label}</text>
  {sub && <text y={118} textAnchor="middle" fontFamily={S.bold} fontWeight={800} fontSize={24} fill="rgba(255,255,255,0.75)">{sub}</text>}
</g>;
