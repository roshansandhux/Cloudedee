// "Your Paycheck Died in 48 Hours" (Finn Sticks, original short, 3:00). Voice is the clock for VO beats; scene timings follow the brief.
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, random, staticFile } from "remotion";
import { Cam, clamp, K as CK, prog, useSec } from "../../styles/stickstory/core";
import { BASE, FINN, JULES, Pose, poseAt, PK, Stick, INK } from "./finn";
import { Bank, Bokeh, buzz, C, Calendar, Charge, GlassDrops, Grade, Grain, HAND, Lock, Messages, Note, Phone, Plate, Pool, Rain, Receipt, Sh, Steam, UI, Msg } from "./kit";
import { Arm, Card, Eggs, Glass, Jar, Knife, Lunch, Onion, Pan, Reader, RING168, Scrap, SCRAP, Toast, Veg, WritingHand } from "./props";
import { PencilRing } from "./kit";

export const DURATION = 180;
const SVG: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>;
const At: React.FC<{ x: number; y: number; r?: number; sc?: number; children: React.ReactNode; z?: number }> = ({ x, y, r = 0, sc = 1, children, z }) =>
  <div style={{ position: "absolute", left: x, top: y, width: 0, height: 0, transform: `rotate(${r}deg) scale(${sc})`, zIndex: z }}>{children}</div>;
const cam = (keys: [number, number, number, number][]): CK[] => keys.map(([t, x, y, z]) => ({ t, x, y, z }));
const pz = (s: number, k: PK[], base: Pose = BASE) => poseAt(k, s, base);

// ---------- skies behind window holes (world coords) ----------
const Sky: React.FC<{ x: number; y: number; w: number; h: number; kind: "night" | "morning" }> = ({ x, y, w, h, kind }) =>
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, overflow: "hidden", background: kind === "night" ? "linear-gradient(180deg,#0a1030,#1e2a5c 70%,#3a3f78)" : "linear-gradient(180deg,#b9c6d4,#e3e7ea)" }}>
    {kind === "night" && <><div style={{ position: "absolute", left: w * 0.62, top: h * 0.18, width: 46, height: 46, borderRadius: 23, background: "#fff4d6", boxShadow: "0 0 50px 18px rgba(255,240,200,0.35)" }} />
      {Array.from({ length: 22 }, (_, i) => <div key={i} style={{ position: "absolute", left: random(`st${i}`) * w, top: random(`sy${i}`) * h * 0.6, width: 3, height: 3, borderRadius: 2, background: "#fff", opacity: 0.6 }} />)}</>}
    {Array.from({ length: 6 }, (_, i) => { const bw = 40 + random(`b${i}`) * 50, bh = 60 + random(`bh${i}`) * 120; return <div key={i} style={{ position: "absolute", left: i * (w / 6), bottom: 0, width: bw, height: bh, background: kind === "night" ? "#141a3a" : "#a7b3c0" }}>
      {kind === "night" && Array.from({ length: 6 }, (_, j) => random(`wl${i}${j}`) > 0.5 ? <div key={j} style={{ position: "absolute", left: 6 + (j % 2) * 18, top: 10 + Math.floor(j / 2) * 22, width: 10, height: 12, background: "#f3c56b", opacity: 0.8 }} /> : null)}</div>; })}
  </div>;

// ---------- held phone close-up (screen space) ----------
const Held: React.FC<{ children: React.ReactNode; tone: "night" | "morning" | "warm"; lit?: number; sc?: number }> = ({ children, tone, lit = 1, sc = 1.42 }) => {
  const { s } = useSec(); const dx = Math.sin(s * 0.9) * 6, dy = Math.cos(s * 0.7) * 5, r = Math.sin(s * 0.5) * 1.2;
  const bg = { night: ["#1b2346", "#0a0e20", ["#3b4a8a", "#7a6ab0", "#2b3a6a"]], morning: ["#cdd5dd", "#9aa6b3", ["#ffffff", "#e9eef2", "#c9d3dc"]], warm: ["#5a3a2a", "#20130c", ["#ffb259", "#ff9a4a", "#ffd28a"]] }[tone] as [string, string, string[]];
  return <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 45%, ${bg[0]}, ${bg[1]})` }}>
    <Bokeh colors={bg[2]} seed={`h${tone}`} r0={30} />
    <At x={960 + dx} y={555 + dy} r={r - 2} sc={sc}><Phone lit={lit}>{children}</Phone></At>
    <SVG><Arm x0={1640 + dx} y0={1240} x1={1150 + dx} y1={760 + dy} k={2.2} bend={60} /></SVG>
  </AbsoluteFill>;
};

// ================= SCENE 1 =================
const NightTop: React.FC<{ t0: number; notifs: { t: number; title: string; amount: string }[]; date: string; note?: boolean }> = ({ t0, notifs, date, note }) => {
  const { s } = useSec(); const lit = interpolate(s, [t0 + 0.45, t0 + 0.6], [0, 1], clamp); const bz = buzz(s, t0 + 0.5) + (t0 === 0 ? buzz(s, 8.95) : 0);
  return <>
    <Cam keys={cam([[t0, 1000, 545, 1.0], [t0 + 11, 1005, 548, 1.08]])}>
      <Plate n="PcNight" />
      {note && <At x={590} y={500} r={-4}><div style={{ position: "absolute", left: -190, top: -210, width: 380, height: 420, background: "linear-gradient(170deg,#fbf7ec,#ece4cf)", boxShadow: "0 10px 20px rgba(0,0,0,0.5)", padding: "34px 30px", boxSizing: "border-box", fontFamily: HAND, fontWeight: 700, color: "#2e2f36" }}>
        {[["Paycheck", "$1,480"], ["Essentials", "$1,312"], ["Available", "$168"]].map(([a, b], i) => <div key={i} style={{ display: "flex", justifyContent: "space-between", fontSize: 42, lineHeight: "60px", marginTop: i === 2 ? 34 : 6, color: i === 2 ? "#1f6f43" : undefined, borderTop: i === 2 ? "4px solid #3b3c44" : undefined, paddingTop: i === 2 ? 16 : 0 }}><span>{a}</span><span>{b}</span></div>)}
      </div></At>}
      <At x={1010 + bz} y={540 + bz * 0.4} r={-4} sc={1.09}><Phone lit={lit}><Lock time="12:01" date={date} notifs={notifs} /></Phone></At>
    </Cam>
    <Grade kind="night" k={0.8} />
    <Cam keys={cam([[t0, 1000, 545, 1.0], [t0 + 11, 1005, 548, 1.08]])}><Pool x={1010} y={540} r={720} c="rgba(140,170,255,0.9)" o={0.28 * lit} /></Cam>
  </>;
};
const LOCK_AM = (t: string) => <span>{t}<span style={{ fontSize: 34, marginLeft: 6 }}>AM</span></span>;
void LOCK_AM;
const BedRoom: React.FC<{ keys: CK[]; pose: Pose; sd: number; title?: boolean }> = ({ keys, pose, sd, title }) => {
  const { s } = useSec(); const k = 1.9;
  const blanket = `M560,672 Q590,${616 + sd} 690,${608 + sd} Q800,${604 + sd} 900,${630 + sd * 0.5} Q1040,646 1150,${616 + sd * 0.4} Q1300,600 1450,628 Q1600,642 1700,662 L1712,792 L556,792Z`;
  return <>
    <Cam keys={keys}>
      <Sky x={1210} y={110} w={440} h={440} kind="night" />
      <Plate n="PcBed" />
      <SVG>
        <rect x={140} y={626} width={112} height={10} rx={3} fill="#1b1d26" stroke={INK} strokeWidth={3} /><rect x={146} y={626} width={100} height={4} fill="#9fb8ff" opacity={0.9} />
        <ellipse cx={500} cy={640} rx={150} ry={44} fill="#e8ecf4" stroke={INK} strokeWidth={5} /><path d="M380,650 Q500,672 620,650" stroke="#b9c1d4" strokeWidth={4} fill="none" />
        <Stick id="finnBed" x={470} y={578 + 168 * k} k={k} only="head" p={{ ...pose, hy: 0 }} faceLight="#a9c4ff" />
        <path d={blanket} fill="#4d63a6" stroke={INK} strokeWidth={6} strokeLinejoin="round" /><path d={blanket} fill="url(#bh)" opacity={0.5} />
        <defs><pattern id="bh" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><line x1="0" y1="0" x2="0" y2="12" stroke={INK} strokeWidth="1.6" opacity="0.3" /></pattern></defs>
        {[[700, 650, 760, 760], [960, 660, 1000, 770], [1240, 640, 1300, 760]].map(([a, b, c2, d], i) => <path key={i} d={`M${a},${b} Q${(a + c2) / 2 + 20},${(b + d) / 2} ${c2},${d}`} stroke="#33447a" strokeWidth={5} fill="none" />)}
        <path d={`M600,${650 + sd * 0.6} Q660,${640 + sd} 720,${648 + sd}`} stroke="#e8ecf4" strokeWidth={14} strokeLinecap="round" fill="none" />
      </SVG>
    </Cam>
    <Grade kind="night" k={title ? 1.15 : 0.95} />
    <Cam keys={keys}><Pool x={200} y={600} r={330} c="rgba(150,180,255,0.9)" o={0.35} /><Pool x={1430} y={330} r={420} c="rgba(200,215,255,0.8)" o={0.18} /></Cam>
    {title && <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center", fontFamily: HAND, fontWeight: 700, color: "#f3e6cc", opacity: interpolate(s, [14.9, 15.5, 17.4, 17.9], [0, 1, 1, 0], clamp), transform: `translateY(${interpolate(s, [14.9, 15.6], [14, 0], { ...clamp, easing: Easing.out(Easing.cubic) })}px)`, textShadow: "0 6px 24px rgba(0,0,0,0.8)" }}>
      <div style={{ fontSize: 104, lineHeight: 1.05 }}>Your Paycheck</div><div style={{ fontSize: 104, lineHeight: 1.05 }}>Died in <span style={{ color: C.amber }}>48 Hours</span></div></div>}
  </>;
};
const bedPose = (s: number) => pz(s, [
  { t: 4.0, p: { ht: -72, eyes: "open", mouth: "soft", lookX: -0.4, lookY: -0.9 } },
  { t: 4.4, p: { lookX: -0.1, lookY: -1 }, d: 0.3 }, { t: 4.75, p: { lookX: -0.6, lookY: -0.8 }, d: 0.3 },
  { t: 5.05, p: { mouth: "smile", by: 3 }, d: 0.3 }, { t: 5.5, p: { eyes: "happy" }, d: 0.2 },
  { t: 6.0, p: { dy: 12, ht: -76 }, d: 0.7, e: "out" }, { t: 7.4, p: { eyes: "closed" }, d: 0.3 },
  { t: 11.5, p: { eyes: "one", mouth: "soft", br: -6, by: 0, lookX: -0.4, lookY: -0.8 }, d: 0.15 }, { t: 12.4, p: { mouth: "flat" }, d: 0.3 },
]);

// ================= SCENE 2 =================
const KITCHEN_SKY = (kind: "night" | "morning") => <Sky x={780} y={160} w={220} h={260} kind={kind} />;
const Kitchen: React.FC<{ keys: CK[]; sky: "night" | "morning"; children?: React.ReactNode; grade: "night" | "morning"; pools?: React.ReactNode; micro?: string; under?: React.ReactNode }> = ({ keys, sky, children, grade, pools, micro, under }) => <>
  <Cam keys={keys}>{KITCHEN_SKY(sky)}<Plate n="PcKitchen" />{micro && <div style={{ position: "absolute", left: 902, top: 500, width: 78, height: 40, fontFamily: UI, fontWeight: 800, fontSize: 24, color: "#7dff9a", textAlign: "center", lineHeight: "40px", textShadow: "0 0 8px #3dff7a" }}>{micro}</div>}{under}<SVG>{children}</SVG></Cam>
  <Grade kind={grade} k={grade === "night" ? 0.9 : 1} />
  <Cam keys={keys}><Pool x={1790} y={430} r={520} c="rgba(255,190,110,0.9)" o={grade === "night" ? 0.32 : 0.1} />{pools}</Cam>
</>;
const ToastShot: React.FC = () => { const { s } = useSec(); const keys = cam([[18, 1330, 470, 1.65], [24, 1335, 475, 1.75]]);
  const strokes = [18.9, 19.9, 20.9]; const sc = strokes.reduce((a, t) => a + interpolate(s, [t, t + 0.7], [0, 1], clamp), 0);
  const wob = strokes.some((t) => s >= t && s < t + 0.7) ? Math.sin(s * 18) * 9 : 0; const lift = prog(s, 22.0, 0.5);
  const p = pz(s, [{ t: 18, p: { eyes: "half", mouth: "flat", lean: 4, sh: 6, la: 30, le: -70, ra: 34, re: -58, lookY: 0.9, lookX: 0.1, bl: 4, br: 4 } },
    { t: 22.0, p: { la: 24, le: -128, lookY: -0.1, lookX: -0.6, lean: 0 }, d: 0.5 }, { t: 23.1, p: { eyes: "half", mouth: "tight" }, d: 0.2 }]);
  const lhx = 1330 - 33 * 1.9 - Math.sin((p.la) * Math.PI / 180) * 114; void lhx;
  return <Kitchen keys={keys} sky="morning" grade="morning">
    <g transform={`translate(${1470},${636})`}><Jar /></g>
    {lift < 0.05 && <g transform="translate(1300,672)"><Toast pb={sc / 3} /></g>}
    <Stick id="fT" x={1330} y={610} k={1.9} p={{ ...p, re: p.re + wob * 0.6 }} clipY={665} rProp={<g transform="rotate(-20)"><Knife /></g>}
      lProp={lift >= 0.05 ? <g transform="translate(10,-30) rotate(-4) scale(0.55)"><path d="M-86,10 Q-92,-16 -64,-22 L62,-22 Q90,-16 84,10 Q0,22 -86,10Z" transform="scale(1,2.2)" fill="#c98a45" stroke={INK} strokeWidth={4} /><path d="M-72,6 Q-76,-12 -56,-16 L54,-16 Q74,-12 70,6 Q0,15 -72,6Z" transform="scale(1,2.2)" fill="#f2d79e" /><path d="M-56,-10 L50,-12" stroke="#c8873f" strokeWidth={6} opacity={0.3} /></g> : undefined} />
    {lift >= 0.05 && <g transform="translate(1300,672)"><ellipse cx={0} cy={16} rx={150} ry={34} fill="#f3eee2" stroke={INK} strokeWidth={4} /></g>}
  </Kitchen>; };
const GateShot: React.FC = () => { const { s } = useSec(); const u = interpolate(s, [27.6, 28.4], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) }); const back = interpolate(s, [29.6, 30.4], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const ok = s >= 28.45; const hx = 1700 - 760 * u + 700 * back, hy = 980 - 470 * u + 400 * back;
  return <><Cam keys={cam([[27.5, 960, 540, 1.0], [31.5, 960, 530, 1.05]])}><Plate n="PcGate" />
    <div style={{ position: "absolute", left: 1300, top: 300, width: 360, height: 260, borderRadius: 18, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: UI, fontWeight: 900, fontSize: 120, color: ok ? "#7dff9a" : "#ff6a5a", textShadow: `0 0 30px ${ok ? "#3dff7a" : "#ff3b30"}` }}>{ok ? "✓" : "✕"}</div>
    <SVG><Arm x0={hx + 500} y0={hy + 500} x1={hx} y1={hy} k={2.2} bend={-40} prop={<g transform="rotate(-18) translate(-30,-40) scale(1.6)"><Card /></g>} /></SVG></Cam>
    <Grade kind="day" /><Charge x={90} y={770} label="Transit pass" amount="−$42" t={28.5} t2={31.4} /></>; };
const OfficeShot: React.FC = () => { const { s } = useSec(); const lid = prog(s, 32.0, 0.7); const bz = buzz(s, 33.6, 1.0);
  const p = pz(s, [{ t: 31.5, p: { eyes: "half", mouth: "flat", la: 40, le: -80, ra: 44, re: -80, lookY: 0.9, sh: 5 } }, { t: 31.9, p: { la: 66, le: -64 }, d: 0.4 },
    { t: 32.6, p: { la: 40, le: -80 }, d: 0.4 }, { t: 33.9, p: { lookX: 1, lookY: 0.6 }, d: 0.25 }, { t: 35.0, p: { mouth: "tight", br: 6, bl: 6 }, d: 0.2 }]);
  return <><Cam keys={cam([[31.5, 1120, 560, 1.45], [36, 1125, 565, 1.52]])}><Plate n="PcOffice" />
    <SVG><Stick id="fO" x={1060} y={700} k={1.6} p={p} clipY={652} />
      <g transform="translate(1060,712)"><Lunch lid={lid} /></g>
      <g transform={`translate(${1400 + bz},${712})`}><rect x={-70} y={-16} width={140} height={34} rx={10} fill="#16171c" stroke={INK} strokeWidth={4} /><rect x={-60} y={-12} width={120} height={22} rx={6} fill={s >= 33.6 ? "#cfe0ff" : "#20232c"} /></g></SVG></Cam>
    <Grade kind="day" /><Charge x={90} y={770} label="Utilities" amount="−$96" t={33.7} t2={35.9} /></>; };
const StoreShot: React.FC = () => { const { s } = useSec(); const belt = s * 120; const ex = interpolate(s, [36, 36.9, 37.1, 37.55, 37.9, 40.5], [300, 560, 560, 930, 960, 1260], clamp);
  const reach = interpolate(s, [36.5, 37.1], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) }); const flash = s >= 37.55 && s < 37.75;
  return <><Cam keys={cam([[36, 860, 620, 1.55], [40.5, 870, 625, 1.62]])}><Plate n="PcStore" />
    <SVG>{Array.from({ length: 30 }, (_, i) => <line key={i} x1={((i * 60 + belt) % 1800) - 240} y1={642} x2={((i * 60 + belt) % 1800) - 240} y2={778} stroke="#3c3d44" strokeWidth={3} />)}
      <rect x={910} y={668} width={260} height={84} rx={8} fill={flash ? "#ff3b30" : "#5a1d20"} opacity={flash ? 0.9 : 1} />
      {flash && <rect x={900} y={630} width={280} height={40} fill="#ff3b30" opacity={0.35} style={{ filter: "blur(8px)" }} />}
      <g transform={`translate(${ex},655)`}><Eggs w={250} /></g>
      <Arm x0={1500} y0={-120} x1={ex + 70 - (1 - reach) * 300} y1={640 - (1 - reach) * 300} sleeve="#7a2a3a" k={2.1} bend={80} /></SVG></Cam>
    <Grade kind="day" /><Charge x={90} y={770} label="Groceries" amount="−$74" t={37.7} t2={40.3} /></>; };
const FridgeShot: React.FC<{ t0: number; mode: "place" | "look" | "hold" }> = ({ t0, mode }) => { const { s } = useSec(); const light = interpolate(s, [t0 + 0.15, t0 + 0.25], [mode === "look" ? 0 : 1, 1], clamp);
  const placed = mode === "place" ? s >= t0 + 1.7 : true;
  const p = mode === "place" ? pz(s, [{ t: t0, p: { la: 40, le: -60, eyes: "half", mouth: "flat", lookX: -0.8, faceL: 0 } as any }, { t: t0 + 0.7, p: { la: 84, le: -6, lean: -6 }, d: 0.8 }, { t: t0 + 2.0, p: { la: 18, le: -10, lean: 0 }, d: 0.6 }, { t: t0 + 2.8, p: { lookX: -0.6, lookY: 0.2, sh: 8 }, d: 0.5 }])
    : mode === "look" ? pz(s, [{ t: t0, p: { la: 60, le: -40, eyes: "open", mouth: "soft", lookX: -0.8, lookY: -0.4 } }, { t: t0 + 0.9, p: { lookX: -1, lookY: 0.3 }, d: 0.4 }, { t: t0 + 1.6, p: { lookX: -1, lookY: 0.9, eyes: "half" }, d: 0.5 }, { t: t0 + 3.4, p: { br: -6, bl: -6, by: 4, mouth: "tight" }, d: 0.6 }])
    : pz(s, [{ t: t0, p: { la: 30, le: -118, ra: 14, re: -10, eyes: "down", lookY: 1, lookX: -0.4, mouth: "tight", ht: 4 } }, { t: t0 + 1.2, p: { ht: 6, by: -2, bl: 4, br: 4 }, d: 0.8 }]);
  const keys = mode === "hold" ? cam([[t0, 1250, 340, 1.5], [t0 + 2.5, 1255, 345, 1.58]]) : mode === "look" ? cam([[t0, 980, 520, 1.0], [t0 + 6, 960, 560, 1.12]]) : cam([[t0, 960, 520, 1.0], [t0 + 5.5, 965, 525, 1.05]]);
  const eggsAt = mode === "place" && !placed ? null : <g transform="translate(1010,338)"><Eggs w={240} /></g>;
  return <><Cam keys={keys}><Plate n="PcFridgeIn" /><div style={{ position: "absolute", left: 340, top: -20, width: 900, height: 930, background: "radial-gradient(ellipse at 50% 10%, rgba(255,255,240,0.5), rgba(255,255,255,0) 70%)", opacity: light }} />
    <SVG>{mode !== "hold" && eggsAt}{mode !== "place" && <><g transform="translate(990,646)"><Veg /></g><g transform="translate(720,650)"><Onion r={46} /></g></>}
      <Stick id={`fF${mode}`} x={1330} y={559} k={2.4} p={p} faceLight="#e8f4ff" lProp={mode === "place" && !placed ? <g transform="translate(-60,-10)"><Eggs w={240} /></g> : mode === "hold" ? <g transform="translate(40,-20) scale(0.95)"><Eggs w={240} /></g> : undefined} /></SVG></Cam>
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 60% 70% at 46% 45%, rgba(0,0,0,0) 40%, rgba(10,16,40,${0.75 - 0.25 * light}) 100%)` }} />
    <AbsoluteFill style={{ background: "rgba(10,14,40,1)", opacity: 1 - light }} /></>; };
const TableSit: React.FC<{ keys: CK[]; p: Pose; phone?: number; id: string }> = ({ keys, p, phone, id }) => <Kitchen keys={keys} sky="night" grade="night"
  pools={phone ? <Pool x={1340} y={560} r={260} c="rgba(150,180,255,0.9)" o={0.3 * phone} /> : undefined}>
  {phone !== undefined && <g transform="translate(1340,676)"><rect x={-60} y={-8} width={120} height={18} rx={6} fill="#16171c" stroke={INK} strokeWidth={3} /><rect x={-52} y={-6} width={104} height={10} rx={4} fill="#9fb8ff" opacity={phone} /></g>}
  <Stick id={id} x={1330} y={722} k={1.9} p={p} clipY={664} />
</Kitchen>;

// ================= SCENE 3 =================
const LivingDrop: React.FC = () => { const { s } = useSec(); const keys = cam([[55, 960, 540, 1.3], [58.5, 960, 548, 1.38]]); const k = 1.9;
  const p = pz(s, [{ t: 55, p: { dy: 72, la: 14, le: -10, ra: 20, re: -30, eyes: "half", mouth: "flat", sh: 8, lookY: 0.3 } }, { t: 55.35, p: { dy: 84, ll: 14, lk: 20, rl: 14, rk: 20, la: 40, ra: 40 }, d: 0.25 },
    { t: 55.65, p: { dy: 0, seat: 1, ll: 30, lk: -24, rl: 30, rk: -24, la: 70, le: -20, ra: 66, re: -30, ht: -6, lean: -4 }, d: 0.32, e: "back" }, { t: 56.3, p: { la: 30, le: -60, ra: 40, re: -70, eyes: "closed", sh: 12 }, d: 0.6 }, { t: 57.6, p: { eyes: "half", lookY: 0.8, lookX: 0.4 }, d: 0.3 }]);
  const puff = prog(s, 55.95, 0.8);
  return <><Cam keys={keys}><Sky x={1340} y={170} w={300} h={300} kind="night" /><Plate n="PcLiving" />
    <SVG><Stick id="fL" x={960} y={650} k={k} p={p} rProp={s > 57.2 ? <g transform="rotate(10)"><rect x={-18} y={-34} width={36} height={64} rx={6} fill="#16171c" stroke={INK} strokeWidth={3} /><rect x={-14} y={-30} width={28} height={54} rx={4} fill="#9fb8ff" /></g> : undefined} />
      {puff > 0 && puff < 1 && Array.from({ length: 10 }, (_, i) => <circle key={i} cx={960 + Math.cos(i * 0.7 - 2.6) * 300 * puff} cy={640 - Math.abs(Math.sin(i * 0.7 - 2.6)) * 80 * puff} r={14 * (1 - puff) + 4} fill="#d8d2c2" opacity={0.6 * (1 - puff)} />)}</SVG></Cam>
    <Grade kind="night" k={0.85} /><Cam keys={keys}><Pool x={500} y={420} r={500} c="rgba(255,190,110,0.9)" o={0.35} /></Cam></>; };
const Booth: React.FC = () => { const { s, f } = useSec(); const keys = cam([[67.5, 960, 540, 1.22], [75.5, 980, 545, 1.32]]); const k = 1.8;
  const talking = s < 71.4; const flap = talking && Math.floor(f / 5) % 2 === 0;
  const jp = pz(s, [{ t: 67.5, p: { la: 70, le: -90, ra: 120, re: -50, eyes: "open", mouth: "grin", lookX: 0.6 } }, { t: 68.3, p: { la: 120, le: -30, ra: 150, re: -10, lean: 4 }, d: 0.35 },
    { t: 69.1, p: { la: 40, le: -110, ra: 100, re: -80, lean: -2 }, d: 0.3 }, { t: 69.8, p: { la: 150, le: 0, ra: 150, re: 0, eyes: "wide", lean: 0 }, d: 0.25, e: "back" }, { t: 70.6, p: { la: 80, le: -100, ra: 80, re: -100, eyes: "open" }, d: 0.3 },
    { t: 71.4, p: { eyes: "happy", mouth: "laugh", lean: -8, la: 30, le: -80, ra: 40, re: -90 }, d: 0.3 }, { t: 74.2, p: { mouth: "grin", lean: 0 }, d: 0.5 }]);
  const shake = s > 69.6 && s < 74.3 ? Math.sin(s * 34) * 4 : 0;
  const fp = pz(s, [{ t: 67.5, p: { la: 34, le: -96, ra: 34, re: -96, eyes: "open", mouth: "smile", lookX: -0.8 } }, { t: 68.8, p: { mouth: "grin", eyes: "happy" }, d: 0.3 },
    { t: 69.6, p: { mouth: "laugh", lean: -10, ht: -8, la: 40, le: -110 }, d: 0.3 }, { t: 71.1, p: { lean: 10, ht: 6, ra: 70, re: -40, dy: 6 }, d: 0.25 },
    { t: 72.5, p: { eyes: "wide", mouth: "o", ra: 60, re: -20, lean: 6 }, d: 0.12 }, { t: 73.2, p: { eyes: "happy", mouth: "laugh", ra: 40, re: -60, lean: -4 }, d: 0.3 },
    { t: 74.1, p: { la: 120, le: -140, mouth: "grin" }, d: 0.4 }, { t: 75.0, p: { la: 34, le: -96, mouth: "smile", eyes: "happy" }, d: 0.4 }]);
  const tip = interpolate(s, [72.3, 72.55, 72.8, 73.05, 73.4], [0, 22, 30, 8, 0], clamp);
  const candle = 0.85 + 0.15 * Math.sin(s * 13) * Math.sin(s * 7.3);
  return <><Cam keys={keys}><Plate n="PcRest" />
    <SVG><Stick id="jB" x={640} y={810} k={k * 1.0} L={JULES} p={{ ...jp, dy: jp.dy + shake * 0.4, mouth: talking ? (flap ? "o" : "grin") : jp.mouth }} clipY={782} />
      <Stick id="fB" x={1300} y={810} k={k} p={{ ...fp, dy: fp.dy + shake }} clipY={782} />
      <g transform="translate(520,782)"><Glass /></g><g transform={`translate(1470,782) rotate(${tip} 24 40)`}><Glass fill={0.7} /></g>
      {tip > 18 && Array.from({ length: 5 }, (_, i) => <circle key={i} cx={1470 + 30 + i * 8} cy={700 + i * 6} r={4} fill="#9fc8ff" opacity={0.8} />)}
      <g transform="translate(960,800)"><rect x={-14} y={-60} width={28} height={50} rx={4} fill="#f3eee2" stroke={INK} strokeWidth={3} /><path d={`M0,-62 q${-8 * candle},-14 0,${-28 * candle} q${8 * candle},14 0,${28 * candle}`} fill="#ffcf5a" stroke="#d98a2a" strokeWidth={2} /></g></SVG></Cam>
    <Grade kind="amber" /><Cam keys={keys}><Pool x={960} y={730} r={360} c="rgba(255,200,110,1)" o={0.35 * candle} /><Pool x={640} y={160} r={420} c="rgba(255,190,110,1)" o={0.3} /><Pool x={1280} y={160} r={420} c="rgba(255,190,110,1)" o={0.3} /></Cam></>; };
const ReaderShot: React.FC = () => { const { s } = useSec(); const slide = interpolate(s, [75.6, 76.2], [1, 0], { ...clamp, easing: Easing.out(Easing.cubic) }); const tap = interpolate(s, [76.3, 76.8], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) }); const ok = s >= 76.85;
  const keys = cam([[75.5, 1250, 640, 2.0], [79, 1255, 645, 2.08]]);
  return <><Cam keys={keys}><Plate n="PcRest" />
    <SVG><g transform={`translate(${1380 + slide * 700},700) rotate(-6)`}><Reader ok={ok} amount="$46.00" /></g><Arm x0={2100 + slide * 700} y0={980} x1={1430 + slide * 700} y1={790} sleeve="#1d1d22" k={1.8} bend={40} />
      <Arm x0={900} y0={1200} x1={1150 + tap * 150} y1={860 - tap * 120} k={1.8} bend={-50} prop={<g transform="rotate(-24) translate(10,-30)"><Card c="#3d7bf5" /></g>} /></SVG></Cam>
    <Grade kind="amber" /><Cam keys={keys}><Pool x={1380} y={640} r={200} c={ok ? "rgba(120,255,160,1)" : "rgba(120,170,255,1)"} o={0.25} /></Cam>
    <Charge x={90} y={770} label="Dinner" amount="−$46" t={76.9} t2={78.9} /></>; };
const StreetShot: React.FC = () => { const { s } = useSec(); const keys = cam([[79, 720, 640, 1.3], [80.2, 880, 640, 1.38], [84, 900, 650, 1.44]]); const k = 1.6;
  const walkU = interpolate(s, [79, 80.0], [0, 1], clamp); const x = 330 + walkU * 560; const walking = s < 80.0; const ph = s * 9;
  const p = pz(s, [{ t: 79, p: { eyes: "happy", mouth: "smile", la: 20, ra: 20 } }, { t: 80.0, p: { eyes: "wide", mouth: "o", ll: 7, lk: 0, rl: 7, rk: 0, dy: 4 }, d: 0.12 },
    { t: 80.45, p: { eyes: "down", mouth: "flat", lookY: 1, ht: 8, sh: 8 }, d: 0.35 }, { t: 81.0, p: { sh: 14, la: 8, ra: 8, le: 0, re: 0 }, d: 0.5 },
    { t: 81.7, p: { ra: 30, re: -120, ht: 2, lookY: 0.7, lookX: 0.4, eyes: "half", sh: 10 }, d: 0.4 }]);
  const pw = walking ? { ...p, ll: 7 + Math.sin(ph) * 22, rl: 7 - Math.sin(ph) * 22, lk: Math.max(0, Math.sin(ph)) * -20, rk: Math.max(0, -Math.sin(ph)) * -20, la: 14 - Math.sin(ph) * 14, ra: 14 + Math.sin(ph) * 14, dy: Math.abs(Math.cos(ph)) * -5 } : p;
  const splash = prog(s, 80.0, 0.7);
  return <><Cam keys={keys}><Plate n="PcStreet" />
    <SVG><ellipse cx={900} cy={1004} rx={150} ry={26} fill="#6f7ca8" stroke={INK} strokeWidth={3} opacity={0.85} /><ellipse cx={900} cy={1004} rx={150} ry={26} fill="#ffe2a8" opacity={0.15} />
      {[0, 0.33, 0.66].map((o, i) => { const u = (s * 0.8 + o) % 1; return <ellipse key={i} cx={900 + (i - 1) * 50} cy={1004} rx={10 + u * 50} ry={3 + u * 9} fill="none" stroke="#cfe0ff" strokeWidth={2} opacity={(1 - u) * 0.6} />; })}
      {splash > 0 && splash < 1 && Array.from({ length: 12 }, (_, i) => { const a = -Math.PI * (0.1 + 0.8 * (i / 11)); return <circle key={i} cx={900 + Math.cos(a) * 160 * splash} cy={1000 + Math.sin(a) * 120 * splash + 160 * splash * splash} r={6} fill="#cfe0ff" opacity={1 - splash} />; })}
      <Stick id="fS" x={x} y={773} k={k} p={pw} faceLight={s > 81.8 ? "#a9c4ff" : undefined} rProp={s > 81.8 ? <g transform="rotate(-4)"><rect x={-18} y={-34} width={36} height={64} rx={6} fill="#16171c" stroke={INK} strokeWidth={3} /><rect x={-14} y={-30} width={28} height={54} rx={4} fill="#9fb8ff" /></g> : undefined} /></SVG>
    </Cam>
    <Grade kind="rain" /><Rain n={170} o={0.5} seed="st" /><Cam keys={keys}><Pool x={1600} y={140} r={380} c="rgba(255,220,160,1)" o={0.3} /><Pool x={270} y={640} r={420} c="rgba(255,190,110,1)" o={0.3} /></Cam>
    <Charge x={90} y={770} label="Ride" amount="−$24" t={82.5} t2={83.95} /></>; };
const CarShot: React.FC = () => { const { s } = useSec(); const keys = cam([[84, 900, 520, 1.0], [87.6, 960, 530, 1.06], [88.5, 1440, 880, 2.3], [92, 1442, 882, 2.36]]);
  const p = pz(s, [{ t: 84, p: { eyes: "half", mouth: "soft", lookX: -1, lookY: -0.1, ht: -6, la: 30, le: -90, ra: 34, re: -100 } }, { t: 85.6, p: { mouth: "flat" }, d: 0.4 }, { t: 87.4, p: { lookX: -0.2, lookY: 1, ht: 4 }, d: 0.5 }]);
  return <><Cam keys={keys}>
    <div style={{ position: "absolute", left: 150, top: 120, width: 1100, height: 520, overflow: "hidden", background: "linear-gradient(180deg,#0b1030,#1d2550)" }}>
      <div style={{ position: "absolute", left: -150, top: -120 }}><Bokeh colors={["#ffcf7a", "#ff8a5a", "#7fb0ff", "#ffe2a8"]} seed="car" drift={-420} y0={200} h={380} r0={22} /></div>
      <div style={{ position: "absolute", left: 0, top: 0 }}><Rain n={80} w={1100} h={520} slant={-1.4} len={30} o={0.35} seed="cr" speed={900} /></div>
      <GlassDrops x={0} y={0} w={1100} h={520} />
      <div style={{ position: "absolute", left: 760, top: 160, opacity: 0.22, transform: "scaleX(-1)", filter: "blur(1.2px)" }}><svg width={1} height={1} style={{ overflow: "visible" }}><Stick id="fRef" x={0} y={260} k={1.5} only="head" p={{ ...p, lookX: 1 }} boil={false} /></svg></div>
    </div>
    <Plate n="PcCar" />
    <SVG><Stick id="fC" x={1470} y={960} k={2.4} p={p} clipY={1300} faceLight="#7f95d0" /></SVG>
    {s > 87.4 && <At x={1440} y={905} r={-8} sc={0.42}><Phone><Bank amount={98} from={168} t={-9} /></Phone></At>}
  </Cam><Grade kind="rain" k={0.7} /><Cam keys={keys}><Pool x={1470} y={900} r={300} c="rgba(150,180,255,1)" o={0.3} /></Cam></>; };

// ================= SCENE 4 =================
const StoveShot: React.FC = () => { const { s } = useSec(); const keys = cam([[92, 650, 440, 1.95], [96, 660, 445, 2.05]]);
  const p = pz(s, [{ t: 92, p: { la: 58, le: -52, ra: 14, re: -10, eyes: "half", mouth: "flat", lookX: -0.9, lookY: 0.9, sh: 6 } }]);
  const flip = Math.sin(s * 3) * 6;
  return <Kitchen keys={keys} sky="night" grade="night" pools={<><Pool x={580} y={420} r={300} c="rgba(255,210,140,1)" o={0.35} /><Pool x={600} y={580} r={160} c="rgba(255,140,60,1)" o={0.2} /></>}
    under={<Steam x={600} y={560} n={5} o={0.45} h={160} />}>
    <g transform="translate(600,566)"><Pan sz={1} /></g>
    <Stick id="fK" x={830} y={610} k={1.9} p={{ ...p, le: p.le + flip }} lProp={<g transform="rotate(75)"><rect x={-5} y={-4} width={10} height={70} rx={4} fill="#3a2a1e" /><rect x={-20} y={60} width={40} height={36} rx={6} fill="#4a4c53" stroke={INK} strokeWidth={3} /></g>} />
    <g transform="translate(742,588)"><rect x={-40} y={-6} width={80} height={12} rx={4} fill="#16171c" stroke={INK} strokeWidth={3} /></g>
  </Kitchen>; };
const Counter: React.FC<{ children: React.ReactNode }> = ({ children }) => <AbsoluteFill style={{ background: "linear-gradient(170deg,#cfcabd,#a9a395)" }}>
  <AbsoluteFill style={{ background: "repeating-linear-gradient(100deg, rgba(0,0,0,0.03) 0 3px, rgba(0,0,0,0) 3px 9px)" }} />
  {children}<Steam x={1650} y={420} n={5} o={0.4} h={300} /><Grade kind="night" k={0.85} />
  <Pool x={1700} y={200} r={520} c="rgba(255,190,110,1)" o={0.25} />
</AbsoluteFill>;
const SubShot: React.FC = () => { const { s } = useSec(); const lit = interpolate(s, [96.1, 96.25], [0, 1], clamp);
  return <Counter><At x={960 + buzz(s, 96.1)} y={540} r={-6} sc={1.25}><Phone lit={lit}><Lock time="8:14" date="Saturday, Nov 7" notifs={[{ t: 96.2, title: "SUBSCRIPTION RENEWED", amount: "−$19" }]} /></Phone></At>
    <Pool x={960} y={540} r={600} c="rgba(150,180,255,1)" o={0.25 * lit} /></Counter>; };
const StareShot: React.FC = () => { const { s } = useSec(); const keys = cam([[98.4, 830, 330, 3.0], [100, 830, 335, 3.1]]);
  const p = pz(s, [{ t: 98.4, p: { eyes: "half", mouth: "flat", lookX: -0.5, lookY: 1, la: 58, le: -52, sh: 6 } }, { t: 99.2, p: { eyes: "open", lookY: 1, bl: 0, br: 0 }, d: 0.1 }, { t: 99.5, p: { eyes: "half", mouth: "tight" }, d: 0.2 }]);
  return <Kitchen keys={keys} sky="night" grade="night" pools={<Pool x={820} y={320} r={200} c="rgba(150,180,255,1)" o={0.25} />} under={<Steam x={640} y={470} n={6} o={0.5} h={200} />}>
    <Stick id="fK2" x={830} y={610} k={1.9} p={p} faceLight="#9fb8ff" /></Kitchen>; };
const FlipShot: React.FC = () => { const { s } = useSec(); const u = interpolate(s, [100.4, 100.8], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) }); const sy = Math.cos(u * Math.PI); const reach = interpolate(s, [100.0, 100.4, 101.2, 101.8], [1, 0, 0, 1], clamp);
  return <Counter><At x={960} y={540} r={-6} sc={1.25}><div style={{ transform: `scaleY(${Math.abs(sy) < 0.02 ? 0.02 : Math.abs(sy)})` }}><Phone lit={1} face={sy >= 0 ? "up" : "down"}><Lock time="8:14" date="Saturday, Nov 7" notifs={[{ t: 0, title: "SUBSCRIPTION RENEWED", amount: "−$19" }]} /></Phone></div></At>
    <SVG><Arm x0={1700} y0={-200} x1={1180 + reach * 400} y1={420 - reach * 300} k={2.6} bend={60} /></SVG></Counter>; };

// ================= SCENE 5 =================
const PAPER = { x: 440, y: 120 };
const TableTop: React.FC = () => { const { s } = useSec(); const keys = cam([[120, 960, 540, 1.0], [134, 962, 545, 1.04], [146, 960, 540, 1.08]]);
  const R1 = [{ t: 123.0, l: "RENT", a: "$1,100.00", x: 1240, y: 300, r: -5 }, { t: 124.4, l: "TRANSIT", a: "$42.00", x: 1520, y: 310, r: 4 }, { t: 125.8, l: "UTILITIES", a: "$96.00", x: 1250, y: 690, r: 3 }, { t: 127.2, l: "GROCERIES", a: "$74.00", x: 1525, y: 700, r: -4 }];
  const R2 = [{ t: 134.6, l: "DINNER", a: "$46.00", x: 210, y: 240, r: 5 }, { t: 135.6, l: "RIDE", a: "$24.00", x: 200, y: 560, r: -3 }, { t: 136.6, l: "RENEWAL", a: "$19.00", x: 215, y: 880, r: 4 }];
  const rec = (r: typeof R1[0], from: number) => { const u = interpolate(s, [r.t, r.t + 0.45], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) }); if (u <= 0) return null;
    return <At key={r.l} x={r.x + (1 - u) * from} y={r.y + (1 - u) * 60} r={r.r + (1 - u) * 12} sc={1}><Receipt label={r.l} amount={r.a} w={240} h={320} /></At>; };
  return <><Cam keys={keys}><Plate n="PcTable" />
    <div style={{ position: "absolute", left: PAPER.x, top: PAPER.y, transform: "rotate(-1.5deg)", transformOrigin: "0 0" }}><Scrap /></div>
    {R1.map((r) => rec(r, 700))}{R2.map((r) => rec(r, -700))}
    <div style={{ position: "absolute", left: PAPER.x, top: PAPER.y, transform: "rotate(-1.5deg)", transformOrigin: "0 0" }}><PencilRing x={RING168.x} y={RING168.y} w={RING168.w} h={RING168.h} t={131.3} pad={8} color="#1f6f43" /></div>
    <WritingHand px={PAPER.x} py={PAPER.y} k={2.2} />
  </Cam><Grade kind="night" k={0.55} /><Cam keys={keys}><Pool x={1300} y={200} r={900} c="rgba(255,200,130,1)" o={0.3} /></Cam></>; };
const PinShot: React.FC = () => { const { s } = useSec(); const keys = cam([[146, 1270, 390, 1.75], [149.5, 1280, 395, 1.85], [155, 1240, 420, 1.6]]);
  const pinned = s >= 148.4; const u = interpolate(s, [146.2, 148.3], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const p = pz(s, [{ t: 146, p: { ra: 150, re: -20, la: 14, le: -10, lookX: 0.7, lookY: -0.6, ht: 4, eyes: "open", mouth: "flat" } }, { t: 148.4, p: { ra: 150, re: -10 }, d: 0.1 },
    { t: 149.0, p: { ra: 14, re: -10, lookX: 0.6, lookY: -0.7 }, d: 0.6 }, { t: 150.6, p: { ht: 8, mouth: "tight", eyes: "half", bl: -4, br: -4 }, d: 0.6 }]);
  const sx = 1340, sy = 300; const sc = 0.42;
  return <Kitchen keys={keys} sky="night" grade="night" under={<div style={{ position: "absolute", left: sx - (SCRAP.w * sc) / 2, top: sy - 40 + (1 - u) * 60, transform: `scale(${sc}) rotate(${pinned ? 2 : -6 + u * 4}deg)`, transformOrigin: "0 0" }}><Scrap all />
      {pinned && <div style={{ position: "absolute", left: SCRAP.w / 2 - 22, top: 10, width: 44, height: 44, borderRadius: 22, background: "#e0483e", border: "5px solid #2b2a2e" }} />}</div>}>
    <Stick id="fP" x={1150} y={610} k={1.9} p={p} clipY={668} />
  </Kitchen>; };

// ================= SCENE 6 =================
const PHONE_THREAD: Msg[] = [{ t: -9, text: "Dinner? We're already here." }, { t: -9, me: true, text: "On my way" }];
const WordMark: React.FC = () => { const { s } = useSec(); const o = interpolate(s, [179.0, 179.15, 179.85, 180], [0, 1, 1, 0], clamp);
  return <AbsoluteFill style={{ background: "#000", alignItems: "center", justifyContent: "center", opacity: o }}>
    <div style={{ display: "flex", alignItems: "center", gap: 26 }}><svg width={120} height={140} style={{ overflow: "visible" }}><Stick id="wm" x={60} y={188} k={0.7} only="head" p={{ ...BASE, eyes: "open", mouth: "smile" }} boil={false} /></svg>
      <div style={{ fontFamily: HAND, fontWeight: 700, fontSize: 120, color: "#f3e6cc", letterSpacing: 4 }}>FINN STICKS</div></div></AbsoluteFill>; };

export const Paycheck: React.FC = () => { const { s } = useSec();
  return <AbsoluteFill style={{ background: "#000" }}>
    {/* SCENE 1 */}
    <Sh a={0} b={4.0}><NightTop t0={0} date="Friday, Nov 6" notifs={[{ t: 1.0, title: "DIRECT DEPOSIT", amount: "+$1,480" }, { t: 9.0, title: "RENT PAYMENT", amount: "−$1,100" }]} /></Sh>
    <Sh a={4.0} b={9.0}><BedRoom keys={cam([[4, 540, 600, 1.9], [9, 545, 605, 2.0]])} pose={bedPose(s)} sd={interpolate(s, [6.6, 7.3], [0, 12], clamp)} /></Sh>
    <Sh a={9.0} b={11.2}><NightTop t0={0} date="Friday, Nov 6" notifs={[{ t: 1.0, title: "DIRECT DEPOSIT", amount: "+$1,480" }, { t: 9.05, title: "RENT PAYMENT", amount: "−$1,100" }]} /></Sh>
    <Sh a={11.2} b={14.6}><BedRoom keys={cam([[11.2, 470, 585, 3.0], [14.6, 472, 588, 3.1]])} pose={bedPose(s)} sd={12} /></Sh>
    <Sh a={14.6} b={18.0} fo={0.4}><BedRoom keys={cam([[14.6, 960, 560, 1.0], [18, 960, 560, 1.05]])} pose={bedPose(s)} sd={12} title /></Sh>
    {/* SCENE 2 */}
    <Sh a={18.0} b={24.0} fi={0.3}><ToastShot /><Note x={80} y={70} text="FRIDAY" t={18.3} t2={21.6} /></Sh>
    <Sh a={24.0} b={27.5}><Held tone="morning"><Bank amount={380} /></Held></Sh>
    <Sh a={27.5} b={31.5}><GateShot /></Sh>
    <Sh a={31.5} b={36.0}><OfficeShot /></Sh>
    <Sh a={36.0} b={40.5}><StoreShot /></Sh>
    <Sh a={40.5} b={46.0}><FridgeShot t0={40.5} mode="place" /></Sh>
    <Sh a={46.0} b={50.4}><Held tone="night"><Bank amount={168} from={380} t={46.3} /></Held></Sh>
    <Sh a={50.4} b={55.0} fo={0.3}><TableSit id="fTs1" keys={cam([[50.4, 1340, 480, 1.9], [55, 1345, 490, 2.0]])} phone={1} p={pz(s, [{ t: 50.4, p: { la: 40, le: -80, ra: 40, re: -80, eyes: "half", mouth: "flat", lookY: 0.9 } }, { t: 51.6, p: { lean: -6, ht: -8, la: 20, le: -20, ra: 20, re: -20, lookY: -0.4, lookX: 0.3, eyes: "half", sh: 12 }, d: 0.9 }, { t: 53.2, p: { eyes: "closed" }, d: 0.4 }])} /></Sh>
    {/* SCENE 3 */}
    <Sh a={55.0} b={58.5} fi={0.3}><LivingDrop /></Sh>
    <Sh a={58.5} b={61.5}><Held tone="night"><Messages msgs={[{ t: 58.8, text: "Dinner? We're already here." }]} /></Held></Sh>
    <Sh a={61.5} b={67.5}><Held tone="night" sc={1.42}><Messages keyboard msgs={[{ t: -9, text: "Dinner? We're already here." }, { t: 66.7, me: true, text: "On my way" }]} tSend={66.7}
      ops={[{ t: 61.8, type: "type", text: "Gonna stay in", cps: 10 }, { t: 64.4, type: "del", n: 13, cps: 22 }, { t: 65.3, type: "type", text: "On my way", cps: 10 }]} /></Held></Sh>
    <Sh a={67.5} b={75.5}><Booth /></Sh>
    <Sh a={75.5} b={79.0}><ReaderShot /></Sh>
    <Sh a={79.0} b={84.0}><StreetShot /></Sh>
    <Sh a={84.0} b={92.0} fo={0.35}><CarShot /></Sh>
    {/* SCENE 4 */}
    <Sh a={92.0} b={96.0} fi={0.3}><StoveShot /><Note x={80} y={70} text="SATURDAY" t={92.3} t2={95.6} /></Sh>
    <Sh a={96.0} b={98.4}><SubShot /></Sh>
    <Sh a={98.4} b={100.0}><StareShot /></Sh>
    <Sh a={100.0} b={102.5}><FlipShot /></Sh>
    <Sh a={102.5} b={104.0}><Kitchen keys={cam([[102.5, 940, 520, 3.3], [104, 940, 522, 3.4]])} sky="night" grade="night" micro="11:52" /><Note x={80} y={70} text="11:52 PM" t={102.6} t2={104.0} /></Sh>
    <Sh a={104.0} b={107.5}><Held tone="night"><Bank amount={79} from={98} t={104.2} red /></Held></Sh>
    <Sh a={107.5} b={114.0}><Held tone="night"><Calendar swipes={[108.6, 109.8]} tPick={110.6} /></Held></Sh>
    <Sh a={114.0} b={120.0} fo={0.4}><TableSit id="fTs2" keys={cam([[114, 1340, 470, 2.0], [120, 1340, 478, 2.12]])} phone={1} p={{ ...BASE, la: 40, le: -84, ra: 40, re: -84, eyes: "half", mouth: "flat", lookY: 0.95, sh: 10, lean: 3 }} /></Sh>
    {/* SCENE 5 */}
    <Sh a={120.0} b={146.0} fi={0.4}><TableTop /></Sh>
    <Sh a={146.0} b={155.0} fo={0.3}><PinShot /></Sh>
    {/* SCENE 6 */}
    <Sh a={155.0} b={161.0} fi={0.2}><NightTop t0={155} note date="Friday, Nov 20" notifs={[{ t: 156.0, title: "DIRECT DEPOSIT", amount: "+$1,480" }]} /></Sh>
    <Sh a={161.0} b={164.0}><Held tone="warm"><Messages msgs={[...PHONE_THREAD, { t: 161.3, text: "Dinner again?" }]} /></Held><Note x={80} y={70} text="FRIDAY EVENING" t={161.1} t2={163.8} /></Sh>
    <Sh a={164.0} b={170.0}><FridgeShot t0={164.0} mode="look" /></Sh>
    <Sh a={170.0} b={173.0}><Held tone="warm"><Messages keyboard msgs={[...PHONE_THREAD, { t: -9, text: "Dinner again?" }, { t: 172.5, me: true, text: "Come over. I'm making something." }]} tSend={172.5} ops={[{ t: 170.2, type: "type", text: "Come over. I'm making something.", cps: 16 }]} /></Held></Sh>
    <Sh a={173.0} b={175.5}><Held tone="warm"><Messages msgs={[...PHONE_THREAD, { t: -9, text: "Dinner again?" }, { t: -9, me: true, text: "Come over. I'm making something." }, { t: 173.4, text: "Is it eggs again?" }]} /></Held></Sh>
    <Sh a={175.5} b={178.0}><FridgeShot t0={175.5} mode="hold" /></Sh>
    <WordMark />
    <Grain o={0.42} />
    <Audio src={staticFile("paycheck-48h/mix.wav")} />
  </AbsoluteFill>; };
