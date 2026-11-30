// ai-trillion-day: scenes B - USA map, phone night, leverage room, index chart, boardroom, living room, bubble, dashboard.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile } from "remotion";
import { Cam, clamp, Depth, Flash, K, prog, S, useSec } from "../../styles/stickstory/core";
import { Character, usePose2, useExpr2 } from "../../styles/stickstory/rig2";
import { HandArrow, HandText, Particles, Shock, Sparkle, Tag } from "../../styles/stickstory/fx";
import { RamStick2, RingBox, Standee } from "../../styles/stickstory/fx2";
import { ALEX, ANALYST, Badge, C, Calendar, Chip, DataCenter, Glow, INK, Label, LineDraw, MAYA, Money, MoneyBag, rnd, Slam, StageBg, T, T2, W } from "./kit";
import { STATE, uxy } from "./UsaMap";

// ================= USA MAP (paras 25-36) =================
type MK = { t: number; x: number; y: number; z: number; tilt: number; rz?: number };
const mk = (keys: MK[], s: number, p: keyof MK) => interpolate(s, keys.map((k) => k.t), keys.map((k) => (k[p] as number) ?? 0), { ...clamp, easing: Easing.bezier(0.65, 0, 0.35, 1) });
const TX = uxy(-99.0, 31.2), AUSTIN = uxy(-97.74, 30.27), OH = uxy(-82.8, 40.3), GA = uxy(-83.4, 32.7), SD = uxy(-117.16, 32.72), CENTER = uxy(-96, 38.5);
const BeamUp: React.FC<{ t: number; h: number; color: string; w?: number }> = ({ t, h, color, w = 30 }) => { const { s } = useSec(); const p = prog(s, t, 0.6, Easing.out(Easing.back(1.3))); if (p <= 0) return null;
  return <div style={{ position: "absolute", left: -w / 2, top: -h * p, width: w, height: h * p, background: `linear-gradient(to top, ${color}, rgba(255,255,255,0))`, boxShadow: `0 0 40px ${color}`, opacity: 0.9 }} />; };
const Pop3D: React.FC<{ t: number; w: number; h: number; children: React.ReactNode; dy?: number }> = ({ t, w, h, children, dy = 0 }) => { const { s } = useSec(); if (s < t) return null; const sc = prog(s, t, 0.45, Easing.out(Easing.back(1.7)));
  return <svg width={w} height={h} style={{ position: "absolute", left: -w / 2, top: -h + dy, overflow: "visible" }}><g transform={`translate(${w / 2},${h}) scale(${sc})`}>{children}</g></svg>; };
const StateGlow: React.FC<{ name: string; t: number; color: string; t2?: number }> = ({ name, t, color, t2 = 1e9 }) => { const { s } = useSec(); const o = prog(s, t, 0.5) * interpolate(s, [t2, t2 + 0.5], [1, 0.25], clamp); if (o <= 0) return null;
  return <path d={STATE(name)} fill={color} fillOpacity={0.35 * o} stroke={color} strokeWidth={8} strokeOpacity={o} style={{ filter: `drop-shadow(0 0 18px ${color})` }} />; };
export const MapScene: React.FC = () => {
  const { s } = useSec();
  const keys: MK[] = [{ t: T(25) - 0.3, x: CENTER[0], y: CENTER[1] + 100, z: 0.5, tilt: 18 }, { t: T(27) - 0.2, x: CENTER[0], y: CENTER[1], z: 0.6, tilt: 30 }, { t: T(28), x: CENTER[0], y: CENTER[1], z: 0.85, tilt: 42 },
    { t: T(29) - 0.3, x: CENTER[0], y: CENTER[1], z: 0.85, tilt: 42 }, { t: T(29) + 0.6, x: TX[0], y: TX[1], z: 1.25, tilt: 48, rz: -6 }, { t: T(31) - 0.2, x: TX[0], y: TX[1], z: 1.3, tilt: 50, rz: -6 },
    { t: T(31) + 0.6, x: (TX[0] + OH[0]) / 2, y: (TX[1] + OH[1]) / 2, z: 0.75, tilt: 38, rz: 0 }, { t: T(32) - 0.2, x: (TX[0] + OH[0]) / 2, y: (TX[1] + OH[1]) / 2, z: 0.78, tilt: 38 },
    { t: T(32) + 0.5, x: TX[0], y: TX[1], z: 1.15, tilt: 52, rz: -4 }, { t: T(34) - 0.1, x: TX[0], y: TX[1], z: 1.2, tilt: 52, rz: -4 }, { t: T(34) + 1.2, x: CENTER[0], y: CENTER[1] + 60, z: 0.55, tilt: 25 },
    { t: T(35) + 0.2, x: CENTER[0], y: CENTER[1] + 60, z: 0.55, tilt: 25 }, { t: T(35) + 1.2, x: SD[0], y: SD[1], z: 1.3, tilt: 48, rz: 5 }, { t: T2(36) + 0.5, x: SD[0] + 30, y: SD[1], z: 1.4, tilt: 50, rz: 5 }];
  const x = mk(keys, s, "x"), y = mk(keys, s, "y"), z = mk(keys, s, "z"), tilt = mk(keys, s, "tilt"), rz = mk(keys, s, "rz");
  const dcs: [number, number][] = [[-97.3, 32.8], [-96.6, 33.1], [-98.5, 29.5], [-95.4, 29.9], [-97.7, 30.5], [-101.8, 33.6]].map(([a, b]) => uxy(a, b));
  return <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 35%, #0b1f45 0%, #040b1e 70%)", perspective: 1500, perspectiveOrigin: "50% 35%" }}>
    <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transformStyle: "preserve-3d", transform: `translate(960px,600px) rotateX(${tilt}deg) rotateZ(${rz}deg) scale(${z}) translate(${-x}px,${-y}px)` }}>
      <div style={{ position: "absolute", left: -3000, top: -3000, width: 9840, height: 8160, background: "#03102a" }} />
      <Img src={staticFile("ai-trillion-day/usa.jpg")} style={{ position: "absolute", left: 0, top: 0, width: 3840, height: 2160 }} />
      <svg width={3840} height={2160} style={{ position: "absolute", left: 0, top: 0 }}>
        {s < T(29) && ["California", "New York", "Florida", "Illinois", "Pennsylvania", "Arizona", "Michigan", "Nevada", "Virginia", "Wisconsin"].map((n, i) => { const on = s > T(25) + 0.3 + i * 0.2; const pulse = 0.5 + 0.5 * Math.sin(s * 5 + i);
          return on ? <path key={n} d={STATE(n)} fill="#cfe2ff" fillOpacity={0.08 + 0.08 * pulse} stroke="#cfe2ff" strokeOpacity={0.4} strokeWidth={4} /> : null; })}
        <StateGlow name="Texas" t={T(29)} color={C.gold} />
        <StateGlow name="Ohio" t={W(31, "ohio")} color={C.cyan} />
        <StateGlow name="Georgia" t={W(31, "georgia")} color={C.cyan} />
        {s > T(35) + 0.8 && <circle cx={SD[0]} cy={SD[1]} r={46 * prog(s, T(35) + 0.8, 0.5)} fill="none" stroke={C.red} strokeWidth={6} />}
      </svg>
      {/* standees */}
      <Standee x={CENTER[0]} y={CENTER[1]}>{s < T(29) && <Pop3D t={T(27)} w={420} h={520}><BallotBox open={prog(s, T(27) + 0.4, 0.5)} /></Pop3D>}</Standee>
      <Standee x={CENTER[0] + 420} y={CENTER[1] + 120}>{s < T(29) && <Pop3D t={T(28)} w={520} h={420}><g transform="scale(0.6)"><DataCenter w={520} /></g><g transform="translate(-130,-300)"><Bolt /></g><g transform="translate(150,-290)"><Drop /></g></Pop3D>}</Standee>
      <Standee x={AUSTIN[0]} y={AUSTIN[1]}><BeamUp t={T(29) + 0.3} h={320} color={C.gold} /></Standee>
      {s > T(32) && s < T(34) + 0.6 && dcs.map((p, i) => <Standee key={i} x={p[0]} y={p[1]}><Pop3D t={T(32) + 0.2 + i * 0.12} w={300} h={220}><g transform="scale(0.32)"><DataCenter w={520} glow={C.gold} /></g></Pop3D></Standee>)}
      <Standee x={OH[0]} y={OH[1]}><BeamUp t={W(31, "ohio")} h={260} color={C.cyan} /></Standee>
      <Standee x={GA[0]} y={GA[1]}><BeamUp t={W(31, "georgia")} h={260} color={C.cyan} /></Standee>
      <Standee x={SD[0]} y={SD[1]}><BeamUp t={T(35) + 0.9} h={300} color={C.red} /><div style={{ position: "absolute", left: 0, top: -260 }}><Pop3D t={T(35) + 1.0} w={300} h={360}><PhoneTower /></Pop3D></div></Standee>
    </div>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 360, background: "linear-gradient(#040b1e 0%, rgba(4,11,30,0.85) 35%, rgba(4,11,30,0) 100%)" }} />
    <Tag x={70} y={70} text="TUESDAY, NOV 3" sub="US MIDTERM ELECTIONS" t={T(25) + 0.1} cps={20} color={C.cyan} size={40} />
    {s > T(27) && s < T(29) && <Slam x={960} y={210} t={W(27, "ballot") - 0.1} text="DATA CENTERS ON THE BALLOT" size={74} color="#fff" rot={-2} t2={T(28)} />}
    {s > T(28) && s < T(29) && <Label x={960} y={170} t={T(28) + 0.3} center text="huge amounts of electricity ⚡ and water 💧" size={46} />}
    {s > T(29) && s < T(31) && <Tag x={1150} y={720} text="TEXAS · GOV.-ELECT" sub="GINA HINOJOSA (D)" t={W(29, "hinojosa")} cps={22} color={C.gold} size={44} />}
    {s > T(30) && s < T(31) && <><Tag x={70} y={760} text="CAMPAIGN PROMISE:" sub="PAUSE NEW DATA CENTERS" t={T(30) + 0.2} cps={24} color={C.red} size={40} /><Tag x={70} y={880} text="+ ROLL BACK" sub="SOME TAX BREAKS" t={W(30, "rolling")} cps={24} color={C.red} size={40} /></>}
    {s > T(31) && s < T(32) && <><Tag x={1300} y={300} text="OHIO" sub="NEW GOVERNOR" t={W(31, "ohio")} cps={22} color={C.cyan} size={40} /><Tag x={1300} y={460} text="GEORGIA" sub="NEW GOVERNOR" t={W(31, "georgia")} cps={22} color={C.cyan} size={40} /></>}
    {s > T(32) && s < T(33) && <Label x={960} y={160} t={T(32) + 0.3} center text="one of the biggest data-center states" size={50} color={C.gold} />}
    {s > T(33) && s < T(34) + 0.3 && <Label x={960} y={160} t={W(33, "buildings")} center text="AI's buildings… harder to build?" size={54} />}
    {s > T(34) && s < T(35) && <Label x={960} y={160} t={W(34, "push")} center text="…it needed one more push" size={54} color={C.gold} />}
    {s > T(35) && <Calendar x={1660} y={330} t={T(35) + 0.1} month="NOV" day="4" />}
    {s > T(35) + 0.9 && <Tag x={70} y={760} text="QUALCOMM" sub="SAN DIEGO · RESULTS 4:05 PM" t={T(35) + 0.9} cps={22} color={C.red} size={44} />}
    {s > T(36) && <Label x={960} y={160} t={T(36) + 0.2} center text="chips inside huge numbers of Android phones" size={46} />}
    <Flash t={T(29)} d={0.3} color="255,210,120" max={0.25} />
  </AbsoluteFill>;
};
const BallotBox: React.FC<{ open: number }> = ({ open }) => <g>
  <rect x={-170} y={-260} width={340} height={260} rx={14} fill="#e9eef7" stroke={INK} strokeWidth={8} /><rect x={-170} y={-260} width={340} height={60} rx={14} fill="#3d63ff" stroke={INK} strokeWidth={8} />
  <rect x={-90} y={-238} width={180} height={18} rx={9} fill={INK} /><text x={0} y={-120} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={54} fill="#3d63ff">VOTE</text>
  <g transform={`translate(0,${-250 - open * 160}) scale(${0.25 + open * 0.15})`} opacity={open}><DataCenter w={520} /></g></g>;
const Bolt: React.FC = () => { const { s } = useSec(); return <path d="M10,-70 L-30,10 L0,10 L-15,70 L35,-15 L5,-15 L20,-70Z" fill={C.gold} stroke={INK} strokeWidth={6} opacity={0.7 + 0.3 * Math.sin(s * 14)} style={{ filter: `drop-shadow(0 0 12px ${C.gold})` }} />; };
const Drop: React.FC = () => <path d="M0,-60 Q40,0 30,30 Q0,70 -30,30 Q-40,0 0,-60Z" fill={C.cyan} stroke={INK} strokeWidth={6} style={{ filter: `drop-shadow(0 0 12px ${C.cyan})` }} />;
const PhoneTower: React.FC = () => <g><rect x={-80} y={-300} width={160} height={300} rx={26} fill="#1b2233" stroke={INK} strokeWidth={8} /><rect x={-64} y={-270} width={128} height={230} rx={10} fill="#3d63ff" />
  <text x={0} y={-140} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#fff">QCOM</text><circle cx={0} cy={-20} r={10} fill="#5a6888" /></g>;

// ================= PHONE NIGHT (paras 37-43) =================
export const PhoneNight: React.FC = () => {
  const { s } = useSec(); const t0 = T(37);
  const cam: K[] = [{ t: t0 - 0.3, x: 960, y: 540, z: 1.0 }, { t: T(38), x: 960, y: 540, z: 1.05 }];
  const bar = s < T(38); const why = s >= T(38) && s < T(39); const ram = s >= T(39) && s < T(40); const glob = s >= T(40) && s < T(41); const apple = s >= T(41) && s < T(42); const analyst = s >= T(42) && s < T(43); const ah = s >= T(43);
  return <AbsoluteFill style={{ background: "#04030c" }}>
    <Cam keys={cam}>
      <StageBg hue="#16214a" floor="rgba(61,99,255,0.22)" />
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        {bar && <HandsetBars />}
        {ram && <RamSqueeze />}
        {glob && <PhoneRow />}
        {apple && <AppleWalk />}
      </svg>
      {analyst && <AnalystShot />}
    </Cam>
    {bar && <><Tag x={70} y={80} text="QUALCOMM · PHONE CHIPS" sub="QUARTER ENDING SEPT 2026" t={t0 + 0.1} cps={22} color={C.red} size={40} /><Slam x={1420} y={300} t={W(37, "fell")} text="−26%" size={150} /><Label x={1260} y={420} t={W(37, "analysts")} text="expected: $5.25B" size={44} color={C.gold} /></>}
    {why && <HandText x={960} y={420} text="Why?" t={T(38)} size={160} align="center" />}
    {ram && <><Tag x={70} y={80} text="THE MEMORY CRISIS" sub="RAM PRICES ↑ → FEWER PHONES" t={T(39) + 0.1} cps={22} color={C.violet} size={40} /></>}
    {glob && <><Tag x={70} y={80} text="SMARTPHONE SHIPMENTS" sub="SEPT QUARTER · COUNTERPOINT" t={T(40) + 0.1} cps={22} color={C.cyan} size={40} /><Slam x={1480} y={300} t={W(40, "fell")} text="−20%" size={140} /><Label x={1300} y={400} t={W(40, "fourteen")} text="14-year low" size={56} color={C.gold} /></>}
    {apple && <Tag x={70} y={80} text="APPLE" sub="SWITCHING TO ITS OWN MODEMS" t={T(41) + 0.1} cps={22} color="#c9ccd6" size={40} />}
    {ah && <AfterHours />}
  </AbsoluteFill>;
};
const HandsetBars: React.FC = () => { const { s, f, fr, fps } = useSec(); const t = T(37); const shrink = f >= fr(W(37, "fell")) ? spring({ frame: f - fr(W(37, "fell")), fps, config: { damping: 12, stiffness: 120 } }) : 0;
  const h0 = 520, h1 = h0 * 5.14 / 6.95; const g = prog(s, t + 0.1, 0.6); const hNow = (h0 - (h0 - h1) * shrink) * g; const hExp = h0 * 5.25 / 6.95;
  return <g transform="translate(0,880)">
    {[[520, h0 * g, "#3d63ff", "YEAR AGO", "≈ $6.95B"], [900, hNow, C.red, "NOW", "$5.14B"]].map(([x, h, c, l, v], i) => <g key={i}><rect x={(x as number) - 130} y={-(h as number)} width={260} height={h as number} rx={10} fill={c as string} stroke={INK} strokeWidth={8} />
      <rect x={(x as number) - 120} y={-(h as number) + 8} width={40} height={Math.max(0, (h as number) - 16)} rx={8} fill="rgba(255,255,255,0.2)" />
      <text x={x as number} y={70} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={44} fill="#dfe6f5">{l}</text>
      <text x={x as number} y={-(h as number) - 26} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={54} fill="#fff" opacity={g}>{v}</text></g>)}
    {s > W(37, "analysts") && <line x1={740} y1={-hExp} x2={1080} y2={-hExp} stroke={C.gold} strokeWidth={6} strokeDasharray="20 14" />}
  </g>; };
const RamSqueeze: React.FC = () => { const { s } = useSec(); const t = T(39); const sq = prog(s, t + 0.6, 1.4); const tag = 89 + Math.round(prog(s, t + 0.3, 1.5) * 130);
  return <g>
    <g transform={`translate(${560 + sq * 140},540) rotate(-10)`}><RamStick2 w={520} id="sq" /></g>
    <g transform={`translate(1240,560) scale(${1 - sq * 0.35},1)`}><rect x={-130} y={-250} width={260} height={500} rx={44} fill="#1b2233" stroke={INK} strokeWidth={10} /><rect x={-108} y={-210} width={216} height={410} rx={16} fill="#47d7ff" opacity={0.6} /></g>
    <g transform="translate(560,280) rotate(-8)"><rect x={-130} y={-50} width={260} height={100} rx={14} fill={C.red} stroke={INK} strokeWidth={7} /><text x={0} y={22} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={62} fill="#fff">${tag}</text></g>
    {sq > 0.6 && [0, 1, 2].map((i) => <path key={i} d={`M${1400 + i * 20},${360 + i * 30} q30,-10 50,10`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.7} />)}
  </g>; };
const PhoneRow: React.FC = () => { const { s } = useSec(); const t = W(40, "fell");
  return <g>{Array.from({ length: 10 }, (_, i) => { const gone = i >= 8 ? prog(s, t + (i - 8) * 0.2, 0.4) : 0; const x = 220 + i * 120;
    return <g key={i} transform={`translate(${x},${700 + gone * 120})`} opacity={1 - gone}><rect x={-44} y={-160} width={88} height={160} rx={16} fill="#1b2233" stroke={INK} strokeWidth={6} /><rect x={-36} y={-148} width={72} height={124} rx={6} fill={gone > 0 ? "#552" : "#3d63ff"} opacity={0.8} /></g>; })}
    {s > t && <g><rect x={1170} y={520} width={250} height={200} rx={10} fill="none" stroke={C.red} strokeWidth={6} strokeDasharray="14 10" /></g>}</g>; };
const AppleWalk: React.FC = () => { const { s } = useSec(); const t = T(41); const walk = prog(s, t + 0.6, 2.2, Easing.inOut(Easing.quad));
  return <g transform={`translate(${760 + walk * 700},640)`}>
    {[0, 1].map((j) => <rect key={j} x={-40 + j * 50} y={70} width={24} height={60 + Math.sin(s * 14 + j * 3) * 14 * (walk > 0 && walk < 1 ? 1 : 0)} rx={10} fill="#3a3f4f" stroke={INK} strokeWidth={5} />)}
    <path d="M0,-110 Q100,-140 110,-20 Q110,80 0,90 Q-110,80 -110,-20 Q-100,-140 0,-110Z" fill="#c9ccd6" stroke={INK} strokeWidth={8} /><path d="M0,-110 q10,-50 50,-60" stroke={INK} strokeWidth={8} fill="none" />
    <circle cx={-30} cy={-30} r={10} fill={INK} /><circle cx={30} cy={-30} r={10} fill={INK} /><path d="M-25,20 q25,20 50,0" stroke={INK} strokeWidth={6} fill="none" />
    <g transform="translate(130,0) rotate(10)"><Chip w={90} color={C.cyan} label="MODEM" /></g>
    {walk < 0.2 && <g transform="translate(-420,-10)"><Chip w={120} color="#3d63ff" label="QCOM" /><text x={0} y={110} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={36} fill="#fff">bye…</text></g>}
  </g>; };
const AnalystShot: React.FC = () => { const t = T(42); const { pose, impact } = usePose2([{ t: 0, p: "idle" }, { t: t + 0.3, p: "present" }, { t: W(42, "lousy") - 0.1, p: "shrug" }]); const expr = useExpr2([{ t: 0, e: "focused" }, { t: W(42, "lousy") - 0.1, e: "smirk" }]);
  const { s } = useSec();
  return <>
    <div style={{ position: "absolute", left: 420, top: 160, width: 1080, height: 600, borderRadius: 16, background: "linear-gradient(#e9e3d4,#cfc6b0)", border: "10px solid #3a2f22" }}>
      {[0, 1, 2, 3].map((i) => <div key={i} style={{ position: "absolute", left: 40 + i * 260, top: 30, width: 220, height: 330, background: "#a9926f", border: "6px solid #3a2f22" }}>{Array.from({ length: 5 }, (_, j) => <div key={j} style={{ position: "absolute", left: 16, top: 20 + j * 60, width: 180, height: 44, background: ["#8a3a2a", "#2f3b57", "#5a3bb8", "#0f9d8a", "#b07d10"][(i + j) % 5] }} />)}</div>)}
    </div>
    <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}><Character id="analyst" x={760} y={620} R={110} L={ANALYST} pose={pose} impact={impact} expr={expr} clipY={1080} talk={0.5 + 0.5 * Math.sin(s * 18)} />
      <rect x={-100} y={880} width={2200} height={300} fill="#3a2f22" stroke={INK} strokeWidth={8} /></svg>
    <Tag x={70} y={80} text="BERNSTEIN ANALYST" sub="STACY RASGON" t={t + 0.1} cps={22} color={C.gold} size={40} />
    <div style={{ position: "absolute", left: 1080, top: 300, padding: "26px 46px", borderRadius: 30, background: "#fff", border: "8px solid #17110d", fontFamily: S.hand, fontWeight: 700, fontSize: 58, color: INK, transform: `scale(${prog(s, W(42, "lousy") - 0.1, 0.3, Easing.out(Easing.back(1.8)))})`, transformOrigin: "0 100%" }}>
      margin outlook is<br /><span style={{ color: C.red, fontFamily: S.bold, fontWeight: 900, fontSize: 96 }}>“LOUSY”</span></div>
  </>; };
const AfterHours: React.FC = () => { const { s } = useSec(); const t = T(43);
  return <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, #13183a 0%, #05060f 70%)" }}>
    <svg width={1920} height={1080} style={{ position: "absolute" }}>
      <g transform="translate(330,300)"><rect x={0} y={0} width={1260} height={420} rx={16} fill="#07090f" stroke="#1b2130" strokeWidth={10} />
        <LineDraw pts={[[30, 120], [200, 110], [380, 130], [520, 120], [600, 300], [760, 320], [960, 330], [1220, 340]]} t={t + 0.2} d={1.4} color={C.red} fillTo={410} /></g>
    </svg>
    <div style={{ position: "absolute", left: 370, top: 320, fontFamily: S.bold, fontWeight: 900, fontSize: 46, color: "#dfe6f5" }}>QCOM · AFTER HOURS <span style={{ color: C.red }}>▼</span></div>
    {s > W(43, "two") && <><Tag x={420} y={790} text="WORRY #1" sub="POLITICS" t={W(43, "politics")} cps={22} color={C.gold} size={46} /><Tag x={1080} y={790} text="WORRY #2" sub="CHIPS" t={W(43, "chips")} cps={22} color={C.red} size={46} /></>}
    {/* moon / bedtime */}
    <svg width={1920} height={1080} style={{ position: "absolute" }}><g transform="translate(1720,150)" opacity={prog(s, W(43, "bed"), 0.4)}><circle r={60} fill="#ffe9b0" /><circle cx={26} cy={-14} r={54} fill="#13183a" /><text x={-120} y={30} fontFamily="Kalam" fontWeight={700} fontSize={40} fill="#9fb3d9">zzz</text></g></svg>
  </AbsoluteFill>; };

// ================= LEVERAGE ROOM (paras 54-63) =================
export const Leverage: React.FC = () => {
  const { s } = useSec(); const t0 = T(54);
  const { pose, impact } = usePose2([{ t: 0, p: "idle" }, { t: T(56), p: "present" }, { t: T(57), p: "armsUp", stiff: 220 }, { t: T(58), p: "point" }, { t: W(59, "fall"), p: "recoil", stiff: 250 }, { t: W(59, "owe"), p: "facepalm" },
    { t: W(60, "lender"), p: "phone", stiff: 220 }, { t: T(61), p: "present" }, { t: T(62), p: "headGrab" }, { t: T(63), p: "slump" }]);
  const expr = useExpr2([{ t: 0, e: "focused" }, { t: T(56), e: "smirk" }, { t: T(57), e: "laugh" }, { t: T(58), e: "focused" }, { t: W(59, "fall"), e: "shock" }, { t: W(59, "owe"), e: "worried" }, { t: W(60, "lender"), e: "shock" }, { t: T(61), e: "worried" }, { t: T(63), e: "sad" }]);
  const cam: K[] = [{ t: t0 - 0.3, x: 960, y: 540, z: 1.0 }, { t: T(56) - 0.2, x: 960, y: 540, z: 1.0 }, { t: T(56) + 0.5, x: 600, y: 520, z: 1.12 }, { t: T(58) - 0.2, x: 860, y: 520, z: 1.15 }, { t: T(58) + 0.5, x: 1240, y: 460, z: 1.3 },
    { t: T(60) - 0.2, x: 1240, y: 460, z: 1.32 }, { t: T(60) + 0.4, x: 820, y: 470, z: 1.45 }, { t: T(61) - 0.1, x: 820, y: 470, z: 1.5 }, { t: T(61) + 0.5, x: 960, y: 540, z: 1.0 }];
  const ring = (s > W(60, "lender") && s < T(62) + 2) ? Math.sin(s * 60) * 4 : 0;
  return <AbsoluteFill style={{ background: "#0a0d14" }}>
    <Cam keys={cam} shake={[{ t: W(59, "fall"), amp: 10 }, { t: W(60, "lender"), amp: 8 }]}>
      <div style={{ position: "absolute", left: -400, top: -300, width: 2720, height: 1680, background: "linear-gradient(#2a3346 0%, #1d2433 60%, #10141d 100%)" }} />
      <Depth d={1.3}><div style={{ position: "absolute", left: -200, top: 80, width: 520, height: 420, borderRadius: 10, background: "linear-gradient(#0b1a33,#1d3a66)", border: "12px solid #3a4256" }}>{Array.from({ length: 9 }, (_, i) => <div key={i} style={{ position: "absolute", left: 20 + i * 54, bottom: 0, width: 40, height: 80 + rnd(`w${i}`) * 220, background: "#0a1222" }} />)}</div></Depth>
      {/* whiteboard */}
      <div style={{ position: "absolute", left: 980, top: 110, width: 820, height: 500, background: "#f4f6f8", border: "14px solid #9aa3b5", borderRadius: 10, boxShadow: "0 20px 50px rgba(0,0,0,0.5)" }}><BoardMath /></div>
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        <Character id="alex" x={780} y={560} R={100} L={ALEX} pose={pose} impact={impact} expr={expr} sweat={s > W(59, "fall")} clipY={790}
          prop={s > W(60, "lender") && s < T(61) ? <g transform={`translate(${ring},-20) rotate(-20)`}><rect x={-22} y={-44} width={44} height={88} rx={10} fill="#1b2233" stroke={INK} strokeWidth={5} /><rect x={-16} y={-36} width={32} height={64} rx={4} fill={C.red} /></g> : undefined} />
        <rect x={-300} y={780} width={2520} height={400} fill="#5a4330" stroke={INK} strokeWidth={8} /><rect x={-300} y={780} width={2520} height={24} fill="#7a5c40" stroke={INK} strokeWidth={6} />
        <Tower />
        {s > W(60, "lender") && s < T(62) && Array.from({ length: s > T(61) ? 6 : 1 }, (_, i) => { const p = [[300, 300], [1500, 700], [200, 620], [1700, 260], [880, 200], [1300, 880]][i]; const r = Math.sin(s * 50 + i) * 6;
          return <g key={i} transform={`translate(${p[0] + r},${p[1]})`} opacity={prog(s, W(60, "lender") + i * 0.25, 0.2)}><rect x={-40} y={-70} width={80} height={140} rx={14} fill="#1b2233" stroke={INK} strokeWidth={6} /><rect x={-32} y={-60} width={64} height={100} rx={6} fill={C.red} />
            <text x={0} y={-90} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={34} fill="#fff">RING!</text></g>; })}
        {s > T(62) && s < T(63) && <g transform={`translate(1400,560) rotate(${(s - T(62)) * 400})`}><path d="M0,-150 A150,150 0 1 1 -106,-106" fill="none" stroke={C.red} strokeWidth={22} strokeLinecap="round" /><path d="M-150,-80 L-106,-106 L-90,-150" fill="none" stroke={C.red} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" /></g>}
      </svg>
    </Cam>
    {s < T(56) && <AbsoluteFill style={{ background: "rgba(4,5,10,0.7)" }}>
      <HandText x={960} y={360} text="A 6% crash from one election + one phone report?" t={t0 + 0.4} wps={4.5} size={62} align="center" />
      {s > T(55) && <Slam x={960} y={640} t={W(55, "borrowed")} text="BORROWED MONEY" color={C.gold} size={120} rot={-3} />}
    </AbsoluteFill>}
    {s >= T(56) && s < T(58) && <Tag x={70} y={80} text="LEVERAGE" sub="= INVESTING WITH LOANS" t={W(56, "leverage")} cps={22} color={C.gold} size={44} />}
    {s >= T(57) && s < T(58) && <Slam x={500} y={190} t={W(57, "twice")} text="2× GAINS" color={C.green} size={110} />}
    {s >= T(60) && s < T(61) && <Slam x={960} y={160} t={W(60, "margin call")} text="MARGIN CALL" size={120} />}
    {s >= T(61) && s < T(62) && <Label x={960} y={960} t={T(61) + 0.2} center text="sell → price ↓ → more calls → sell…" size={54} />}
    {s >= T(62) && s < T(63) && <Label x={960} y={960} t={T(62) + 0.1} center text="a loop that feeds itself" size={60} color={C.red} />}
    {s >= T(63) && <div style={{ position: "absolute", left: 1080, top: 220, width: 700, padding: 30, background: "#f4f0e6", border: "8px solid #17110d", transform: `rotate(3deg) scale(${prog(s, T(63), 0.4, Easing.out(Easing.back(1.5)))})`, fontFamily: S.bold, color: INK }}>
      <div style={{ fontWeight: 900, fontSize: 34, borderBottom: "4px solid #17110d", paddingBottom: 8 }}>CNN · NOV 6, 2026</div>
      <div style={{ fontFamily: S.hand, fontWeight: 700, fontSize: 40, marginTop: 14 }}>Investors who borrowed heavily to bet on the boom were under pressure to sell.</div></div>}
  </AbsoluteFill>;
};
const Tower: React.FC = () => { const { s } = useSec(); const show = s >= T(56) && s < T(60); if (!show) return null;
  const loanIn = prog(s, W(56, "loans"), 0.5, Easing.out(Easing.back(1.4))); const rise = prog(s, T(57), 1.0); const fall = prog(s, W(59, "fall"), 0.6);
  const blocks = 6; const bh = 52;
  return <g transform="translate(340,780)">
    <rect x={-120} y={-60} width={240} height={60} rx={8} fill="#2fbf4a" stroke={INK} strokeWidth={6} /><text x={0} y={-18} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill="#fff">MINE</text>
    <g opacity={loanIn} transform={`translate(0,${(1 - loanIn) * -200})`}><rect x={-120} y={-120} width={240} height={60} rx={8} fill={C.gold} stroke={INK} strokeWidth={6} /><text x={0} y={-78} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill={INK}>LOAN</text></g>
    {Array.from({ length: blocks }, (_, i) => { const ap = prog(s, T(57) + i * 0.15, 0.3); const drop = i >= blocks - Math.round(fall * 3) ? 1 : 0;
      return <g key={i} transform={`translate(${drop ? 300 + i * 30 : 0},${-120 - (i + 1) * bh * (1 + rise * 0.15) + (drop ? 240 : 0)}) rotate(${drop ? 30 : 0})`} opacity={ap * (drop ? 0.6 : 1)}><rect x={-100} y={0} width={200} height={bh - 6} rx={6} fill={["#3d63ff", "#9b6bff", "#47d7ff"][i % 3]} stroke={INK} strokeWidth={5} /><text x={0} y={34} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={24} fill="#fff">CHIP STOCK</text></g>; })}
  </g>; };
const BoardMath: React.FC = () => { const { s } = useSec(); const a = T(58), b = T(59);
  const line = (t: number, txt: React.ReactNode, y: number, c = "#1d2a6a", sz = 48) => s >= t ? <div style={{ position: "absolute", left: 40, top: y, fontFamily: S.hand, fontWeight: 700, fontSize: sz, color: c, opacity: prog(s, t, 0.2), whiteSpace: "nowrap" }}>{txt}</div> : null;
  if (s < a) return null;
  if (s < b) return <>{line(W(58, "you have"), "My money:     $10,000", 30)}{line(W(58, "borrow"), "+ Loan:         $10,000", 100, "#a06400")}{line(W(58, "buy"), "= Stocks:      $20,000", 180, "#2a7a1a", 56)}</>;
  return <>{line(b, "Stocks −25%:  $15,000", 30, C.red)}{line(W(59, "owe"), "− Loan:          $10,000", 100, "#a06400")}{line(W(59, "own money"), "= Mine:          $5,000", 180, C.red, 58)}
    {s > W(59, "half") && <div style={{ position: "absolute", left: 40, top: 300, fontFamily: S.bold, fontWeight: 900, fontSize: 54, whiteSpace: "nowrap", color: C.red, transform: `rotate(-4deg) scale(${prog(s, W(59, "half"), 0.3, Easing.out(Easing.back(2)))})` }}>HALF OF MY MONEY GONE!</div>}</>; };

// ================= INDEX CHART (paras 65-69, 81-86) =================
// Illustrative Nasdaq-100 path relative to its Oct 6 record (=0%). Key points from reporting: Nov 5 −6.36%, Nov 19 ≈ −15%, Nov 20 intraday ≈ −20%, Nov 23 +6.5%.
const PATH: [string, number][] = [["OCT 6", 0], ["OCT 20", -2], ["NOV 4", -4.5], ["NOV 5", -10.6], ["NOV 10", -9], ["NOV 13", -8.5], ["NOV 16", -6.5], ["NOV 18", -12], ["NOV 19", -15], ["NOV 20", -18.5], ["NOV 23", -13.2], ["NOV 25", -14.5]];
const cx = (i: number) => 140 + i * 140, cy = (v: number) => 120 - v * 26;
export const IndexChart: React.FC<{ part: 1 | 2 }> = ({ part }) => {
  const { s } = useSec(); const t0 = part === 1 ? T(65) : T(81);
  const upto = part === 1 ? 9 : 11; const pts = PATH.slice(0, upto + 1).map(([, v], i) => [cx(i), cy(v)] as [number, number]);
  const cam: K[] = part === 1 ? [{ t: t0 - 0.3, x: 960, y: 560, z: 0.95 }, { t: T(67) - 0.2, x: 960, y: 560, z: 1.0 }, { t: T(67) + 0.6, x: 1300, y: 640, z: 1.3 }, { t: T(69) - 0.2, x: 1340, y: 700, z: 1.35 }, { t: T(69) + 0.4, x: 960, y: 560, z: 1.0 }]
    : [{ t: t0 - 0.3, x: 1400, y: 600, z: 1.3 }, { t: T(83) - 0.2, x: 1400, y: 600, z: 1.3 }, { t: T(83) + 0.5, x: 960, y: 560, z: 1.0 }];
  const drawT = part === 1 ? T(66) + 0.4 : -10; const drawD = part === 1 ? 2.4 : 0.1;
  return <AbsoluteFill style={{ background: "#05040d" }}>
    <Cam keys={cam}>
      <StageBg hue="#2a0f3a" floor="rgba(255,59,48,0.18)" />
      <div style={{ position: "absolute", left: 150, top: 160, width: 1720, height: 760, borderRadius: 20, background: "rgba(8,8,18,0.85)", border: "8px solid #241d3a" }}>
        <svg width={1720} height={760} style={{ position: "absolute", overflow: "visible" }}>
          {[0, -5, -10, -15, -20].map((v) => <g key={v}><line x1={100} x2={1700} y1={cy(v)} y2={cy(v)} stroke={v === -20 ? C.red : "rgba(255,255,255,0.12)"} strokeWidth={v === -20 ? 4 : 2} strokeDasharray={v === -20 ? "16 12" : undefined} opacity={v === -20 ? prog(s, part === 1 ? T(68) : -9, 0.3) : 1} />
            <text x={86} y={cy(v) + 10} textAnchor="end" fontFamily="Montserrat" fontWeight={800} fontSize={26} fill="#8f97b8">{v}%</text></g>)}
          {PATH.slice(0, upto + 1).map(([d], i) => i % 2 === 0 || i === upto ? <text key={d} x={cx(i)} y={740} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={22} fill="#8f97b8">{d}</text> : null)}
          <LineDraw pts={pts.slice(0, part === 1 ? 10 : 12)} t={drawT} d={drawD} color={part === 1 ? C.red : C.cyan} fillTo={720} />
          {part === 1 && s > T(66) && <rect x={cx(6) - 20} y={20} width={cx(9) - cx(6) + 40} height={690} fill="rgba(255,59,48,0.08)" stroke={C.red} strokeWidth={3} strokeDasharray="10 10" opacity={prog(s, T(66) + 0.2, 0.4)} />}
          {part === 2 && <><circle cx={cx(10)} cy={cy(-13.2)} r={14} fill={C.green} /><circle cx={cx(11)} cy={cy(-14.5)} r={14} fill={C.cyan} /></>}
        </svg>
        <div style={{ position: "absolute", left: 30, top: 18, fontFamily: S.bold, fontWeight: 900, fontSize: 30, color: "#dfe6f5" }}>NASDAQ-100 vs ITS OCT 6 RECORD <span style={{ fontSize: 20, color: "#8f97b8" }}>(illustrative path)</span></div>
      </div>
      {part === 1 && s > T(68) && s < T(69) && <BearPaw t={W(68, "bear")} />}
    </Cam>
    {part === 1 && <>
      {s < T(66) + 0.3 && <><Calendar x={960} y={520} t={t0 + 0.05} t2={t0 + 0.7} month="NOV" day="6" w={200} /><Calendar x={960} y={520} t={t0 + 0.7} t2={t0 + 1.4} month="NOV" day="12" w={200} /><Calendar x={960} y={520} t={t0 + 1.4} month="NOV" day="16" w={200} color={C.red} /></>}
      {s > T(66) && <Tag x={70} y={60} text="NOV 16 – 20" sub="THE WORST WEEK" t={T(66) + 0.1} cps={22} color={C.red} size={40} />}
      {s > T(67) && s < T(68) && <Slam x={1000} y={300} t={W(67, "ten")} text="−10.4% IN 5 DAYS" size={96} />}
      {s > T(67) + 1.2 && s < T(68) && <Label x={1000} y={380} t={W(67, "worst")} center text="worst week since March 2020" size={46} />}
      {s > T(68) && s < T(69) && <Tag x={1100} y={250} text="−20% = BEAR MARKET" sub="TOUCHED DURING TRADING ONLY" t={W(68, "bear")} cps={22} color={C.red} size={40} />}
      {s >= T(69) && <NvidiaElevator />}
    </>}
    {part === 2 && <>
      {s < T(82) + 0.3 && <><Tag x={70} y={60} text="NOV 23 REBOUND…" sub="…THEN IT FADED" t={t0 + 0.1} cps={22} color={C.cyan} size={40} /></>}
      {s > T(83) && s < T(84) && <Tag x={600} y={60} text="NOV 25 · S&P 500" sub="STILL −8.1% FROM ITS RECORD" t={T(83) + 0.1} cps={22} color={C.gold} size={42} />}
      {s >= T(84) && <MonthRed />}
    </>}
  </AbsoluteFill>;
};
const BearPaw: React.FC<{ t: number }> = ({ t }) => { const { s } = useSec(); const u = prog(s, t, 0.5, Easing.inOut(Easing.cubic)); const out = prog(s, t + 1.6, 0.6); if (s < t) return null;
  return <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}><g transform={`translate(${1700 - u * 500 - out * 1200},${560 + Math.sin(u * 3.14) * -60}) rotate(-20)`} opacity={1 - out}>
    <ellipse cx={0} cy={0} rx={150} ry={130} fill="#5a3a22" stroke={INK} strokeWidth={10} /><ellipse cx={0} cy={20} rx={80} ry={64} fill="#3a2414" />
    {[-90, -30, 30, 90].map((x) => <g key={x}><ellipse cx={x} cy={-130} rx={36} ry={42} fill="#5a3a22" stroke={INK} strokeWidth={8} /><path d={`M${x - 10},${-168} l10,-40 l10,40`} fill="#f4f0e6" stroke={INK} strokeWidth={5} /></g>)}</g>
    {[0, 1, 2].map((i) => <path key={i} d={`M${1400 - i * 40},${380 + i * 50} L${900 - i * 40},${720 + i * 50}`} stroke="#fff" strokeWidth={10} opacity={prog(s, t + 0.3, 0.3) * (1 - out)} strokeLinecap="round" />)}</svg>; };
const NvidiaElevator: React.FC = () => { const { s } = useSec(); const t = T(69); const d = prog(s, t + 0.3, 1.8, Easing.in(Easing.quad));
  return <AbsoluteFill style={{ background: "rgba(5,4,13,0.86)" }}>
    <svg width={1920} height={1080} style={{ position: "absolute" }}><rect x={760} y={0} width={400} height={1080} fill="#101425" stroke="#2a3146" strokeWidth={10} />{[0, 1].map((i) => <line key={i} x1={830 + i * 260} y1={0} x2={830 + i * 260} y2={1080} stroke="#3a4256" strokeWidth={8} />)}
      <g transform={`translate(960,${180 + d * 560})`}><rect x={-170} y={-150} width={340} height={300} rx={10} fill="#1d2433" stroke={INK} strokeWidth={8} /><Chip w={170} color={C.green} label="NVDA" /></g>
      {[0, 1, 2, 3].map((i) => <line key={i} x1={880 + i * 50} y1={60 + d * 500 - 100} x2={880 + i * 50} y2={60 + d * 500 - 260} stroke="#fff" strokeWidth={5} opacity={d > 0.1 ? 0.5 : 0} />)}</svg>
    <Tag x={1220} y={300} text="NVIDIA ≈ −23%" sub="THAT WEEK" t={W(69, "twenty")} cps={22} color={C.red} size={48} />
    <Label x={1230} y={470} t={W(69, "worst")} text="worst week since Oct 2008" size={46} color={C.gold} />
    <Label x={1230} y={540} t={W(69, "crisis")} text="(the financial crisis)" size={38} color="#9fb3d9" />
  </AbsoluteFill>; };
const MonthRed: React.FC = () => { const { s } = useSec(); const t = T(84);
  return <AbsoluteFill style={{ background: "rgba(5,4,13,0.88)" }}>
    <div style={{ position: "absolute", left: 210, top: 170, width: 700, height: 700, borderRadius: 20, background: "#f7f3ea", border: "10px solid #17110d", overflow: "hidden" }}>
      <div style={{ height: 120, background: C.red, borderBottom: "10px solid #17110d", fontFamily: S.bold, fontWeight: 900, fontSize: 72, color: "#fff", textAlign: "center", lineHeight: "120px" }}>NOVEMBER</div>
      {Array.from({ length: 30 }, (_, i) => <div key={i} style={{ position: "absolute", left: 20 + (i % 7) * 95, top: 140 + Math.floor(i / 7) * 106, width: 84, height: 94, borderRadius: 8, background: s > t + 0.3 + i * 0.04 && i < 25 ? "rgba(255,59,48,0.75)" : "#e6e0d0", fontFamily: S.bold, fontWeight: 900, fontSize: 30, color: INK, textAlign: "center", lineHeight: "94px" }}>{i + 1}</div>)}
    </div>
    <Tag x={1000} y={260} text="NASDAQ −7.28%" sub="NOVEMBER, BEFORE BLACK FRIDAY" t={W(84, "nasdaq")} cps={22} color={C.red} size={48} />
    <Tag x={1000} y={430} text="S&P 500 −5.24%" t={W(84, "five hundred")} cps={22} color={C.red} size={48} />
    {s > T(85) && <Slam x={1420} y={680} t={T(85) + 0.2} text="WORST NOVEMBER SINCE 2008?" size={54} color={C.gold} rot={-3} />}
    {s > T(86) && <Label x={1350} y={800} t={T(86) + 0.2} center text="…and the big questions are still open" size={44} />}
  </AbsoluteFill>; };

// ================= BOARDROOM (paras 70-80) =================
export const Boardroom: React.FC = () => {
  const { s } = useSec(); const t0 = T(70);
  const cam: K[] = [{ t: t0 - 0.3, x: 960, y: 540, z: 1.0 }, { t: T(70) + 1.5, x: 960, y: 520, z: 1.25 }, { t: T(72), x: 960, y: 520, z: 1.3 }, { t: T(73), x: 960, y: 600, z: 1.05 }, { t: T(74) - 0.2, x: 960, y: 600, z: 1.08 },
    { t: T(74) + 0.6, x: 960, y: 480, z: 0.92 }, { t: T(76) - 0.2, x: 960, y: 480, z: 0.95 }, { t: T(76) + 0.5, x: 960, y: 520, z: 1.3 }, { t: T(78) - 0.2, x: 960, y: 520, z: 1.32 }, { t: T(78) + 0.4, x: 960, y: 540, z: 1.0 }];
  const back = prog(s, W(76, "bring"), 0.7, Easing.out(Easing.back(1.4))); const storm = s > T(74) && s < T(76); const flash = storm && (Math.floor(s * 3) % 5 === 0);
  const rocket = s >= T(78);
  return <AbsoluteFill style={{ background: "#07060c" }}>
    <Cam keys={cam} shake={storm ? [{ t: T(74) + 0.5, amp: 8 }] : []}>
      <div style={{ position: "absolute", left: -400, top: -300, width: 2720, height: 1680, background: "linear-gradient(#1c1a24 0%, #14121a 60%, #0b0a10 100%)" }} />
      {/* window wall */}
      <Depth d={1.4}><div style={{ position: "absolute", left: -100, top: 40, width: 2120, height: 520, background: flash ? "#cfd8ff" : "linear-gradient(#0a1022,#1a2445)", borderTop: "16px solid #2a2733", borderBottom: "16px solid #2a2733" }}>
        {Array.from({ length: 22 }, (_, i) => <div key={i} style={{ position: "absolute", left: i * 100, bottom: 0, width: 80, height: 120 + rnd(`b${i}`) * 300, background: flash ? "#8a93b8" : "#070b18" }}>{Array.from({ length: 6 }, (_, j) => <div key={j} style={{ position: "absolute", left: 14 + (j % 2) * 30, top: 14 + Math.floor(j / 2) * 40, width: 18, height: 22, background: rnd(`l${i}${j}`) > 0.4 ? "#ffd27a" : "transparent", opacity: 0.6 }} />)}</div>)}
        {Array.from({ length: 9 }, (_, i) => <div key={i} style={{ position: "absolute", left: i * 240, top: 0, width: 14, height: "100%", background: "#2a2733" }} />)}
        {storm && Array.from({ length: 40 }, (_, i) => <div key={i} style={{ position: "absolute", left: (rnd(`r${i}`) * 2100 + s * 200) % 2100, top: ((rnd(`ry${i}`) * 520 + s * 900) % 560) - 40, width: 3, height: 40, background: "rgba(180,200,255,0.5)", transform: "rotate(12deg)" }} />)}
      </div></Depth>
      {/* screen with NVDA chart */}
      <div style={{ position: "absolute", left: 1320, top: 100, width: 520, height: 300, borderRadius: 12, background: "#060912", border: "10px solid #2a2733" }}>
        <svg width={500} height={280} style={{ position: "absolute" }}>{rocket ? <LineDraw pts={[[20, 240], [140, 250], [260, 245], [330, 120], [480, 60]]} t={T(78) + 0.2} d={0.8} color={C.green} fillTo={280} /> : <LineDraw pts={[[20, 60], [140, 100], [260, 180], [380, 230], [480, 250]]} t={-10} d={0.1} color={C.red} fillTo={280} />}</svg>
        <div style={{ position: "absolute", left: 16, top: 10, fontFamily: S.bold, fontWeight: 900, fontSize: 26, color: "#dfe6f5" }}>NVDA</div></div>
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        {/* side chairs */}
        {[340, 560, 1360, 1580].map((x) => <g key={x}><rect x={x - 70} y={560} width={140} height={200} rx={30} fill="#2a2430" stroke={INK} strokeWidth={7} /></g>)}
        {/* CEO chair */}
        <g transform="translate(960,560)"><rect x={-120} y={-200} width={240} height={330} rx={40} fill="#3a2f3d" stroke={INK} strokeWidth={9} /><rect x={-100} y={-180} width={60} height={290} rx={20} fill="rgba(255,255,255,0.06)" />
          {/* leather jacket: on hanger until back, then drapes on chair */}
          <g transform={`translate(0,${-40 - (1 - back) * 0 + (back > 0 ? 0 : 0)}) scale(${1 + back * 0.05})`} opacity={s > T(70) - 0.5 ? 1 : 0}>
            <path d="M-110,-120 L-40,-150 L0,-110 L40,-150 L110,-120 L130,120 L-130,120Z" fill="#141217" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
            <path d="M-40,-150 L0,-60 L40,-150" fill="#222027" stroke={INK} strokeWidth={6} /><path d="M6,-60 L10,120" stroke="#c9ccd6" strokeWidth={5} strokeDasharray="6 4" />
            <path d="M-100,-90 l50,30 M100,-90 l-50,30" stroke="#3a3a44" strokeWidth={6} />
            {back > 0.2 && <path d="M-130,-150 L130,-150" stroke={C.gold} strokeWidth={0} />}</g></g>
        {/* spotlight */}
        {s < T(73) && <polygon points="900,-50 1020,-50 1180,800 740,800" fill="rgba(255,240,200,0.10)" />}
        {/* table */}
        <path d="M120,760 L1800,760 L2000,1100 L-80,1100Z" fill="#4a3426" stroke={INK} strokeWidth={9} /><path d="M120,760 L1800,760 L1810,790 L110,790Z" fill="#6b4c36" stroke={INK} strokeWidth={6} />
        {s > T(73) && <><NamePlate x={640} t={W(73, "colette")} a="COLETTE KRESS" b="INTERIM CEO" /><NamePlate x={1280} t={W(73, "harvey")} a="HARVEY JONES" b="BOARD CHAIR" /></>}
        {s > T(77) && s < T(78) && <g transform={`translate(960,850) rotate(-4) scale(${prog(s, T(77), 0.4, Easing.out(Easing.back(1.5)))})`}><rect x={-230} y={-90} width={460} height={180} rx={12} fill="#d9b25a" stroke={INK} strokeWidth={8} /><rect x={-230} y={-120} width={180} height={40} rx={10} fill="#d9b25a" stroke={INK} strokeWidth={8} />
          <g transform={`rotate(-10) scale(${interpolate(s, [W(77, "independent"), W(77, "independent") + 0.15, W(77, "independent") + 0.3], [0, 1.25, 1], clamp)})`}><rect x={-200} y={-50} width={400} height={100} rx={8} fill="none" stroke={C.red} strokeWidth={8} /><text x={0} y={14} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={40} fill={C.red}>INVESTIGATION</text><text x={0} y={42} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={22} fill={C.red}>ONGOING</text></g></g>}
      </svg>
      {flash && <div style={{ position: "absolute", left: -400, top: -300, width: 2720, height: 1680, background: "rgba(200,210,255,0.12)" }} />}
    </Cam>
    {s < T(71) && <Label x={960} y={940} t={T(70) + 0.4} center text="a problem nobody else had" size={50} />}
    <Calendar x={260} y={330} t={T(71)} t2={T(72) - 0.2} month="NOV" day="12" />
    {s > T(71) && s < T(72) && <Tag x={460} y={180} text="NVIDIA ANNOUNCES:" sub="CEO JENSEN HUANG STEPS DOWN" t={W(71, "announced")} cps={24} color={C.red} size={44} />}
    {s > T(72) && s < T(73) && <Timeline t={T(72)} />}
    {s > T(74) && s < T(75) && <Label x={960} y={940} t={T(74) + 0.3} center text="the AI boom's most important company… in a storm" size={46} />}
    {s > T(75) && s < T(76) && <Meter t={T(75)} />}
    <Calendar x={260} y={330} t={T(76)} t2={T(77)} month="NOV" day="23" color={C.green} />
    {s > T(76) && s < T(77) && <><Tag x={460} y={180} text="BOARD VOTES UNANIMOUSLY" sub="HUANG REINSTATED · CEO, PRESIDENT, DIRECTOR" t={W(76, "board")} cps={26} color={C.green} size={40} /><Label x={460} y={330} t={W(76, "eleven")} text="11 days after he left" size={44} color={C.gold} /></>}
    {rocket && <Rocket />}
  </AbsoluteFill>;
};
const NamePlate: React.FC<{ x: number; t: number; a: string; b: string }> = ({ x, t, a, b }) => { const { s } = useSec(); const p = prog(s, t, 0.45, Easing.out(Easing.back(1.6)));
  return <g transform={`translate(${x + (1 - p) * 300},770)`} opacity={p}><path d="M-170,0 L170,0 L150,-90 L-150,-90Z" fill="#c9a55a" stroke={INK} strokeWidth={7} /><text x={0} y={-50} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={28} fill={INK}>{a}</text><text x={0} y={-18} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={26} fill="#4a3426">{b}</text></g>; };
const Timeline: React.FC<{ t: number }> = ({ t }) => { const { s } = useSec(); const p = prog(s, t + 0.3, 1.4);
  return <div style={{ position: "absolute", left: 360, top: 160, width: 1200 }}>
    <div style={{ position: "absolute", left: 0, top: 40, width: 1200 * p, height: 14, borderRadius: 7, background: C.green, boxShadow: `0 0 14px ${C.green}` }} />
    <div style={{ position: "absolute", left: -20, top: 70, fontFamily: S.bold, fontWeight: 900, fontSize: 44, color: "#fff" }}>1993</div><div style={{ position: "absolute", left: 1100, top: 70, fontFamily: S.bold, fontWeight: 900, fontSize: 44, color: "#fff", opacity: p }}>2026</div>
    <div style={{ position: "absolute", left: 300, top: -30, fontFamily: S.hand, fontWeight: 700, fontSize: 44, color: C.gold, opacity: prog(s, W(72, "more"), 0.3) }}>co-founder · led it 30+ years</div></div>; };
const Meter: React.FC<{ t: number }> = ({ t }) => { const { s } = useSec(); const a = interpolate(s, [t + 0.3, t + 1.2], [-70, 70], { ...clamp, easing: Easing.out(Easing.back(1.6)) }) + Math.sin(s * 40) * 2;
  return <svg width={1920} height={1080} style={{ position: "absolute" }}><g transform="translate(960,900)"><path d="M-260,0 A260,260 0 0 1 260,0" fill="none" stroke="#2a2d36" strokeWidth={60} /><path d="M-260,0 A260,260 0 0 1 260,0" fill="none" stroke="url(#mg)" strokeWidth={46} />
    <defs><linearGradient id="mg"><stop offset="0%" stopColor="#2fbf4a" /><stop offset="60%" stopColor="#ffc23d" /><stop offset="100%" stopColor="#ff3b30" /></linearGradient></defs>
    <g transform={`rotate(${a})`}><path d="M-10,0 L0,-230 L10,0Z" fill="#fff" stroke={INK} strokeWidth={4} /></g><circle r={22} fill="#fff" stroke={INK} strokeWidth={5} />
    <text x={0} y={-300} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={46} fill="#fff">UNCERTAINTY</text></g></svg>; };
const Rocket: React.FC = () => { const { s } = useSec(); const t = T(78); const up = prog(s, t + 0.2, 1.2, Easing.in(Easing.cubic)); const split = s >= T(80);
  return <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 60%, #0d2a14 0%, #040a06 70%)" }}>
    {!split && <><svg width={1920} height={1080} style={{ position: "absolute" }}><Particles w={1920} h={1080} n={50} color="rgba(118,255,58,0.45)" seed="rk" rise={90} />
      <g transform={`translate(600,${820 - up * 420})`}><path d="M-30,110 Q0,200 30,110Z" fill={C.gold} opacity={0.6 + 0.4 * Math.sin(s * 40)} /><Chip w={180} color={C.green} label="NVDA" /></g></svg>
      <Slam x={1250} y={360} t={W(78, "thirty")} text="≈ +31%" color={C.green} size={170} />
      <Label x={1250} y={480} t={W(78, "single")} center text="in a single day" size={52} />
      {s > T(79) && <><Tag x={980} y={600} text="NASDAQ +6.5%" t={W(79, "nasdaq")} cps={22} color={C.green} size={46} /><Tag x={980} y={710} text="S&P 500 +4.7%" t={W(79, "four")} cps={22} color={C.green} size={46} /><Label x={980} y={830} t={W(79, "best")} text="best days since April 2025" size={42} color={C.gold} /></>}</>}
    {split && <><div style={{ position: "absolute", left: 0, top: 0, width: 960, height: 1080, background: "radial-gradient(ellipse at 50% 50%, #3a0b0e, #0c0406)" }} /><div style={{ position: "absolute", left: 960, top: 0, width: 960, height: 1080, background: "radial-gradient(ellipse at 50% 50%, #0d3a18, #040c06)" }} />
      <div style={{ position: "absolute", left: 950, top: 0, width: 20, height: 1080, background: "#fff", boxShadow: "0 0 30px #fff" }} />
      <Slam x={480} y={460} t={T(80) + 0.2} text="WORST WEEK" color={C.red} size={96} rot={-3} /><Label x={480} y={560} t={T(80) + 0.4} center text="since 2008" size={50} />
      <Slam x={1440} y={460} t={W(80, "giant")} text="GIANT COMEBACK" color={C.green} size={90} rot={3} /><Label x={1440} y={560} t={W(80, "giant") + 0.2} center text="one day: ≈ +31%" size={50} />
      <Label x={960} y={160} t={T(80)} center text="within three weeks" size={56} /></>}
  </AbsoluteFill>; };

// ================= LIVING ROOM (paras 87-93) =================
export const LivingRoom: React.FC = () => {
  const { s } = useSec(); const t0 = T(87);
  const { pose, impact } = usePose2([{ t: 0, p: "idle" }, { t: t0 + 0.4, p: "shrug" }, { t: T(88), p: "think" }, { t: T(89), p: "present" }, { t: T(91), p: "point" }, { t: T(92), p: "facepalm" }, { t: T(93), p: "shrug" }]);
  const expr = useExpr2([{ t: 0, e: "neutral" }, { t: t0 + 0.4, e: "smirk" }, { t: T(88), e: "worried" }, { t: T(89), e: "focused" }, { t: T(91), e: "shock" }, { t: T(92), e: "angry" }, { t: T(93), e: "worried" }]);
  const cam: K[] = [{ t: t0 - 0.3, x: 700, y: 560, z: 1.15 }, { t: T(89) - 0.2, x: 700, y: 560, z: 1.18 }, { t: T(89) + 0.5, x: 1280, y: 480, z: 1.25 }, { t: T(90) - 0.2, x: 1280, y: 480, z: 1.28 }, { t: T(90) + 0.5, x: 1500, y: 380, z: 1.5 },
    { t: T(91) - 0.2, x: 1500, y: 380, z: 1.5 }, { t: T(91) + 0.5, x: 960, y: 540, z: 1.0 }, { t: T(93), x: 800, y: 560, z: 1.1 }];
  return <AbsoluteFill style={{ background: "#17110d" }}>
    <Cam keys={cam}>
      <div style={{ position: "absolute", left: -400, top: -300, width: 2720, height: 1680, background: "linear-gradient(#3b2f4a 0%, #2c2338 62%, #3a2a22 62%, #2a1d17 100%)" }} />
      <Depth d={1.15}><div style={{ position: "absolute", left: 1260, top: 140, width: 480, height: 360, background: "linear-gradient(#ffb27a,#ff7a5a 60%,#8a3a5c)", border: "18px solid #4a3a2c", borderRadius: 6 }}>
        <svg width={444} height={324} style={{ position: "absolute" }}>{[0, 1].map((i) => { const stop = s > T(90) + 0.8 ? 0 : 1; const sw = Math.sin(s * 1.5 + i) * 10 * stop; return <g key={i} transform={`translate(${120 + i * 200},324)`}><rect x={-60} y={-160} width={120} height={160} fill="#3a2a40" /><line x1={0} y1={-160} x2={0} y2={-300} stroke="#ffc23d" strokeWidth={10} /><line x1={-80} y1={-290} x2={110} y2={-290} stroke="#ffc23d" strokeWidth={10} transform={`rotate(${sw} 0 -290)`} /></g>; })}</svg>
        {s > T(90) + 0.8 && s < T(91) && <div style={{ position: "absolute", left: 60, top: 120, fontFamily: S.bold, fontWeight: 900, fontSize: 50, color: C.red, background: "#fff", padding: "4px 14px", transform: "rotate(-6deg)" }}>PAUSED</div>}</div></Depth>
      {/* fridge with electricity bill */}
      <div style={{ position: "absolute", left: 1820, top: 220, width: 300, height: 640, borderRadius: 20, background: "linear-gradient(90deg,#e9eef7,#c9d1df)", border: "8px solid #17110d" }}>
        {s > T(92) && <div style={{ position: "absolute", left: 30, top: 80, width: 220, padding: 14, background: "#fff", border: "4px solid #17110d", fontFamily: S.bold, color: INK, transform: "rotate(-4deg)" }}><div style={{ fontWeight: 900, fontSize: 24 }}>⚡ POWER BILL</div><div style={{ fontWeight: 900, fontSize: 48, color: C.red }}>${Math.round(110 + prog(s, T(92) + 0.3, 2) * 60)}</div></div>}</div>
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        <Character id="maya" x={700} y={600} R={100} L={MAYA} pose={pose} impact={impact} expr={expr} clipY={760} />
        <path d="M260,700 Q260,640 330,640 L1080,640 Q1150,640 1150,700 L1150,900 L260,900Z" fill="#5a3bb8" stroke={INK} strokeWidth={9} />
        <rect x={200} y={720} width={140} height={220} rx={40} fill="#4a2f9a" stroke={INK} strokeWidth={9} /><rect x={1070} y={720} width={140} height={220} rx={40} fill="#4a2f9a" stroke={INK} strokeWidth={9} />
        <rect x={300} y={760} width={820} height={130} rx={20} fill="#6b4ad0" stroke={INK} strokeWidth={8} />
        {s > T(89) && s < T(91) + 0.5 && <Jar t={T(89)} />}
        {s > T(91) && s < T(92) && <g transform="translate(1500,420) rotate(-12)"><RamStick2 w={420} id="liv" /><g transform="translate(0,-130)"><rect x={-120} y={-44} width={240} height={88} rx={12} fill={C.red} stroke={INK} strokeWidth={6} />
          <text x={0} y={20} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={56} fill="#fff">${Math.round(89 + prog(s, T(91) + 0.3, 1.6) * 130)}</text></g></g>}
        {s > T(93) && <g transform={`translate(1300,760) scale(${prog(s, T(93), 0.4, Easing.out(Easing.back(1.6)))})`}><rect x={-160} y={-100} width={320} height={200} rx={24} fill="#6b4423" stroke={INK} strokeWidth={8} /><rect x={-160} y={-100} width={320} height={60} rx={24} fill="#8a5a30" stroke={INK} strokeWidth={8} /><g transform="translate(0,20)"><Chip w={90} color={C.green} label="AI" /></g></g>}
      </svg>
    </Cam>
    {s < T(88) && <Tag x={70} y={80} text={'"I DON\'T OWN ANY NVIDIA."'} t={t0 + 0.3} cps={26} color={C.violet} size={44} />}
    {s > T(88) && s < T(89) && <Label x={960} y={140} t={W(88, "good")} center text="…you probably do, without knowing it" size={52} color={C.gold} />}
    {s > T(89) && s < T(90) && <Tag x={70} y={80} text="RETIREMENT ACCOUNTS · INDEX FUNDS" sub="OFTEN A BIG SLICE OF TECH GIANTS" t={T(89) + 0.1} cps={26} color={C.cyan} size={38} />}
    {s > T(90) && s < T(91) && <Tag x={70} y={80} text="DATA CENTERS = JOBS + BIG BUYERS" sub="POWER · CHIPS · MEMORY" t={T(90) + 0.1} cps={26} color={C.gold} size={38} />}
    {s > T(91) && s < T(92) && <Tag x={70} y={80} text="MEMORY PRICES ↑" sub="AI BUYS FIRST · PHONES & PCs GET THE REST" t={T(91) + 0.1} cps={26} color={C.violet} size={38} />}
    {s > T(92) && s < T(93) && <Tag x={70} y={80} text="LOCAL POWER BILLS" sub="THE BALLOT-BOX FIGHT" t={T(92) + 0.1} cps={26} color={C.red} size={38} />}
    {s > T(93) && <Label x={960} y={140} t={T(93) + 0.2} center text="boom or bust: it's already in your wallet" size={52} />}
  </AbsoluteFill>;
};
const Jar: React.FC<{ t: number }> = ({ t }) => { const { s } = useSec(); const p = prog(s, t + 0.2, 0.5, Easing.out(Easing.back(1.5))); const slice = prog(s, t + 1.0, 0.8);
  const arc = (a0: number, a1: number, r: number) => { const p0 = [Math.cos(a0) * r, Math.sin(a0) * r], p1 = [Math.cos(a1) * r, Math.sin(a1) * r]; return `M0,0 L${p0[0]},${p0[1]} A${r},${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${p1[0]},${p1[1]}Z`; };
  return <g transform={`translate(1280,520) scale(${p})`}><rect x={-200} y={-240} width={400} height={480} rx={60} fill="rgba(200,230,255,0.18)" stroke="#cfe2ff" strokeWidth={8} /><rect x={-150} y={-280} width={300} height={50} rx={12} fill="#c9a55a" stroke={INK} strokeWidth={6} />
    <text x={0} y={-300} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={40} fill="#fff">MY RETIREMENT</text>
    <g transform="translate(0,20)"><path d={arc(-Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * 0.62, 150)} fill="#3d63ff" stroke={INK} strokeWidth={5} /><path d={arc(-Math.PI / 2 + Math.PI * 2 * 0.62, Math.PI * 1.5, 150)} fill={C.gold} stroke={INK} strokeWidth={5} transform={`translate(${slice * 30},${-slice * 20})`} style={{ filter: slice > 0 ? `drop-shadow(0 0 16px ${C.gold})` : undefined }} />
      {slice > 0.5 && <text x={140} y={-120} fontFamily="Kalam" fontWeight={700} fontSize={36} fill={C.gold}>TECH GIANTS</text>}</g>
    <text x={0} y={220} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={26} fill="#9fb3d9">(example)</text></g>; };

// ================= BUBBLE OR NOT (paras 94-101) =================
export const Bubble: React.FC = () => {
  const { s } = useSec(); const t0 = T(94); const flash = s >= T(99) && s < T(101);
  const tiltA = s < T(95) ? 0 : s < T(97) ? -12 : s < T(99) ? 10 : s >= T(101) ? Math.sin(s * 3) * 2 * Math.max(0, 1 - (s - T(101)) / 2) : 0;
  const tilt = interpolate(s, [s - 0.01, s], [tiltA, tiltA]);
  return <AbsoluteFill style={{ background: "#06050f" }}>
    {!flash && <>
      <StageBg hue="#1f2a5a" floor="rgba(71,215,255,0.2)" />
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        <defs><radialGradient id="bub" cx="35%" cy="30%" r="70%"><stop offset="0%" stopColor="rgba(255,255,255,0.55)" /><stop offset="45%" stopColor="rgba(160,200,255,0.12)" /><stop offset="85%" stopColor="rgba(155,107,255,0.25)" /><stop offset="100%" stopColor="rgba(255,79,163,0.5)" /></radialGradient></defs>
        <g transform={`translate(960,${300 + Math.sin(s * 1.4) * 14}) scale(${prog(s, t0, 0.5, Easing.out(Easing.back(1.5)))})`}><circle r={210} fill="url(#bub)" stroke="rgba(255,255,255,0.5)" strokeWidth={4} /><ellipse cx={-80} cy={-90} rx={50} ry={26} fill="#fff" opacity={0.6} transform="rotate(-35 -80 -90)" />
          <text x={0} y={40} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={150} fill="#fff" opacity={0.92}>AI</text></g>
        {/* scale */}
        <g transform="translate(960,960)"><path d="M-60,0 L60,0 L20,-380 L-20,-380Z" fill="#8a8f9c" stroke={INK} strokeWidth={8} />
          <g transform={`translate(0,-380) rotate(${tiltA})`} style={{ transition: "none" }}><rect x={-560} y={-12} width={1120} height={24} rx={12} fill="#c9ccd6" stroke={INK} strokeWidth={7} />
            {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 520},0) rotate(${-tiltA})`}><line x1={-100} y1={0} x2={0} y2={-0} stroke="#c9ccd6" /><line x1={0} y1={0} x2={-110} y2={140} stroke="#c9ccd6" strokeWidth={5} /><line x1={0} y1={0} x2={110} y2={140} stroke="#c9ccd6" strokeWidth={5} />
              <path d="M-150,140 L150,140 Q120,200 0,200 Q-120,200 -150,140Z" fill={d < 0 ? "#7a1a1a" : "#1a5a2a"} stroke={INK} strokeWidth={7} />
              <text x={0} y={186} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={40} fill="#fff">{d < 0 ? "WORRIED" : "CALM"}</text></g>)}</g>
          <circle cx={0} cy={-380} r={26} fill="#c9ccd6" stroke={INK} strokeWidth={7} /></g>
      </svg>
      <Tag x={70} y={70} text="IS THE AI BUBBLE POPPING?" sub="BOTH SIDES" t={t0 + 0.1} cps={24} color={C.violet} size={40} />
      {s > T(95) && s < T(97) && <><Tag x={70} y={200} text="SPENDING ≈ $720–815B / YR" t={W(95, "spending")} cps={26} color={C.red} size={36} /><Tag x={70} y={290} text="CASH FLOW TURNING NEGATIVE" t={W(95, "cash")} cps={26} color={C.red} size={36} /><Tag x={70} y={380} text="DEBT ≈ 3× LAST YEAR" t={W(95, "debt")} cps={26} color={C.red} size={36} />
        {s > T(96) && <Label x={70} y={480} t={T(96) + 0.3} text={'"priced for perfection"'} size={48} color={C.gold} />}</>}
      {s > T(97) && s < T(99) && <><Tag x={1240} y={200} text="STILL VERY PROFITABLE" t={W(97, "money")} cps={26} color={C.green} size={36} /><Tag x={1240} y={290} text="AMD SALES +45%" t={W(97, "amd")} cps={26} color={C.green} size={36} /><Tag x={1240} y={380} text="QCOM DATA CENTER: BEAT" t={W(97, "qualcomm")} cps={26} color={C.green} size={36} />
        {s > T(98) && <Label x={1240} y={480} t={T(98) + 0.2} text="correction ≠ collapse" size={52} color={C.gold} />}</>}
      {s > T(101) && <Label x={960} y={985} t={T(101) + 0.3} center text="real technology + too-high prices: both can be true" size={52} color={C.gold} />}
    </>}
    {flash && <DotCom />}
  </AbsoluteFill>;
};
const DotCom: React.FC = () => { const { s } = useSec(); const t = T(99); const amz = s >= T(100);
  return <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, #4a3a20 0%, #1a140a 70%)", filter: "sepia(0.45)" }}>
    <div style={{ position: "absolute", left: 70, top: 60, fontFamily: S.bold, fontWeight: 900, fontSize: 64, color: "#ffe9b0", textShadow: "0 4px 0 #000" }}>FLASHBACK · 2000</div>
    {!amz && <svg width={1920} height={1080} style={{ position: "absolute" }}>
      <g transform="translate(480,640)"><rect x={-240} y={-220} width={480} height={360} rx={30} fill="#d9d0b8" stroke={INK} strokeWidth={9} /><rect x={-200} y={-185} width={400} height={280} rx={20} fill="#1f3a2a" /><text x={0} y={-50} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={52} fill="#76ff3a">www.</text>
        <rect x={-120} y={140} width={240} height={60} fill="#c9bfa5" stroke={INK} strokeWidth={8} /></g>
      {["pets.com", "boo.com", "webvan", "eToys", "kozmo"].map((n, i) => { const pop = prog(s, t + 0.8 + i * 0.35, 0.2); const x = 1000 + (i % 3) * 280, y = 300 + Math.floor(i / 3) * 280;
        return <g key={n} transform={`translate(${x},${y + Math.sin(s * 2 + i) * 10})`}>{pop < 1 ? <><ellipse rx={110} ry={130} fill={["#ff4fa3", "#47d7ff", "#ffc23d", "#9b6bff", "#76ff3a"][i]} stroke={INK} strokeWidth={6} opacity={1 - pop} /><path d="M0,130 q-10,60 10,120" stroke="#ddd" strokeWidth={3} fill="none" />
          <text x={0} y={12} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill={INK} opacity={1 - pop}>{n}</text></> :
          <text x={0} y={0} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={70} fill="#fff">POP!</text>}</g>; })}
    </svg>}
    {!amz && <Label x={480} y={880} t={W(99, "internet")} center text="the internet stayed…" size={48} />}
    {!amz && <Label x={1280} y={880} t={W(99, "lot")} center text="…many companies didn't" size={48} color={C.red} />}
    {amz && <svg width={1920} height={1080} style={{ position: "absolute" }}>
      <g transform="translate(240,180)"><rect x={0} y={0} width={1440} height={700} rx={16} fill="#0f0c06" stroke="#3a2f1a" strokeWidth={8} />
        <LineDraw pts={[[40, 120], [260, 60], [420, 380], [560, 640], [720, 600], [900, 500], [1100, 380], [1400, 60]]} t={T(100) + 0.2} d={2.6} color={C.gold} fillTo={690} />
        <text x={480} y={680} fontFamily="Kalam" fontWeight={700} fontSize={36} fill={C.red} opacity={prog(s, W(100, "ninety"), 0.3)}>−90%+</text>
        <text x={1400} y={110} textAnchor="end" fontFamily="Kalam" fontWeight={700} fontSize={36} fill={C.green} opacity={prog(s, T(100) + 2.4, 0.3)}>…then a giant</text></g>
    </svg>}
    {amz && <Tag x={70} y={170} text="AMAZON (DOT-COM CRASH)" sub="SURVIVED · STOCK FELL >90% FIRST" t={T(100) + 0.1} cps={24} color={C.gold} size={40} />}
  </AbsoluteFill>; };

// ================= DASHBOARD (paras 102-106) =================
export const Dashboard: React.FC = () => {
  const { s } = useSec(); const t0 = T(102);
  const lights: [string, string, number, string][] = [["DEBT", "watch Oracle & Meta credit ratings", T(103), C.red], ["POLITICS", "more states pausing data centers? watch Texas", T(104), C.gold], ["NVIDIA", "the investigation isn't over", T(105), C.violet], ["PROFITS", "AI has to pay for itself", T(106), C.green]];
  const active = lights.findIndex((l, i) => s >= l[2] && (i === 3 || s < lights[i + 1][2]));
  return <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 70%, #1a1d2a 0%, #06070c 70%)" }}>
    <svg width={1920} height={1080} style={{ position: "absolute" }}>
      <path d="M100,1080 Q100,420 960,380 Q1820,420 1820,1080Z" fill="#14161f" stroke={INK} strokeWidth={12} /><path d="M160,1080 Q160,470 960,440 Q1760,470 1760,1080Z" fill="#0b0c12" />
      {lights.map(([n, , t, c], i) => { const on = s >= t; const x = 420 + i * 360; const pulse = active === i ? 0.75 + 0.25 * Math.sin(s * 8) : on ? 0.55 : 0.12;
        return <g key={n} transform={`translate(${x},640)`}><circle r={120} fill="#1b1e28" stroke={INK} strokeWidth={10} /><circle r={96} fill={c} opacity={pulse} style={on ? { filter: `drop-shadow(0 0 ${active === i ? 40 : 14}px ${c})` } : undefined} />
          <text x={0} y={14} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={n.length > 6 ? 30 : 38} fill={on ? "#0b0c12" : "#3a3f4f"}>{n}</text><text x={0} y={190} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={42} fill="#dfe6f5" opacity={on ? 1 : 0.3}>{i + 1}</text></g>; })}
    </svg>
    <HandText x={960} y={140} text="What to watch next" t={t0 + 0.1} wps={4} size={80} align="center" />
    {active >= 0 && <Label x={960} y={940} t={lights[active][2] + 0.4} center text={lights[active][1]} size={50} color={lights[active][3]} />}
  </AbsoluteFill>;
};
export { Shock, Sparkle, HandArrow, Money, MoneyBag, Badge, Glow, RingBox };
