// 1-minute sample (cold open) of "Obamacare Just Got 13% More Expensive". Voice = clock: every beat is keyed to words.json.
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, random, spring, staticFile } from "remotion";
import { Cam, clamp, Depth, eio, Finish, Flash, FreezeLook, K, prog, S, Shot, useSec } from "../../styles/stickstory/core";
import { Character, Look2, P2, usePose2, useExpr2 } from "../../styles/stickstory/rig2";
import { HandText, Particles, Shock, Sparkle, Tag } from "../../styles/stickstory/fx";
import { Box3D, RingBox, Standee } from "../../styles/stickstory/fx2";
import { CITIES, uxy } from "./MapPlateUS";
import { WIN } from "./Plates";
import WORDS from "./words.json";

// ---------- timing ----------
const T = (w: string, n = 1) => { const m = (WORDS as { word: string; start: number }[]).filter((x) => x.word.toLowerCase() === w.toLowerCase()); return m[Math.min(n, m.length) - 1].start; };
const VO_END = (WORDS as { end: number }[])[WORDS.length - 1].end;
export const SAMPLE_DURATION = Math.ceil((VO_END + 2.0) * 10) / 10;
const fmt = (v: number) => "$" + Math.round(v).toLocaleString("en-US");
const SLUG = "aca-2027-premiums";
const plate = (n: string) => <Img src={staticFile(`${SLUG}/plate_AcaPlate${n}.png`)} style={{ position: "absolute", left: -240, top: -160, width: 2400, height: 1400 }} />;

// ---------- cast ----------
export const LINDA: Look2 = { hair: "bob", hairColor: "#9c5f3e", hairLight: "#d39a72", outfit: "tshirt", hoodie: ["#d9606f", "#a63a4a", "#f08a96"], apron: "#f7f0e4", earrings: "#ffd166", lips: "#c25a6a", wrinkles: true, brow: "#8a7a6a" };
export const TOM: Look2 = { hair: "side", hairColor: "#bdbdc4", hairLight: "#ececf0", glasses: "round", mustache: true, wrinkles: true, outfit: "tshirt", hoodie: ["#3f6fa8", "#244a78", "#6a98d0"], apron: "#f7f0e4", skin: ["#f3c9a0", "#d9a173", "#a8683f"], brow: "#8c8c94" };
P2.lookLeft = { ...P2.counterRest, lookX: -0.8 };
P2.lookRight = { ...P2.counterRest, lookX: 0.8 };
const LX = 770, TX = 1170, NECK = 590, R = 90, CLIP = 714;

/** hand-drawn ring sized by CSS to the element it wraps (encloses exactly: ellipse through the box corners + pad px) */
const RingFit: React.FC<{ t: number; pad?: number; sw?: number; color?: string; children: React.ReactNode }> = ({ t, pad = 10, sw = 8, color = S.accent.red, children }) => {
  const { s } = useSec(); const p = prog(s, t, 0.42, Easing.inOut(Easing.quad));
  const N = 72, pts: string[] = []; for (let i = 0; i <= N; i++) { const u = i / N; const a = -Math.PI * 0.75 + u * Math.PI * 2.08; const wob = 1 + 0.012 * Math.sin(a * 3 + 1) + 0.01 * Math.sin(a * 5 + 2) + u * 0.035;
    pts.push(`${(50 + Math.cos(a) * 50 * Math.SQRT2 * wob).toFixed(2)},${(50 + Math.sin(a) * 50 * Math.SQRT2 * wob).toFixed(2)}`); }
  return <span style={{ position: "relative", display: "inline-block" }}>{children}
    {p > 0 && <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: "absolute", left: -pad, top: -pad, width: `calc(100% + ${2 * pad}px)`, height: `calc(100% + ${2 * pad}px)`, overflow: "visible", pointerEvents: "none" }}>
      <path d={"M" + pts.join("L")} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} fill="none" stroke={color} strokeWidth={sw} vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" style={{ filter: `drop-shadow(0 0 6px ${color})` }} /></svg>}
  </span>; };

// ---------- small props ----------
const Envelope: React.FC<{ w?: number }> = ({ w = 120 }) => <g>
  <rect x={-w / 2} y={-w * 0.33} width={w} height={w * 0.66} rx={4} fill="#fbf7ef" stroke={S.ink} strokeWidth={4} />
  <path d={`M${-w / 2},${-w * 0.33} L0,${w * 0.06} L${w / 2},${-w * 0.33}`} fill="none" stroke={S.ink} strokeWidth={3.5} />
  <rect x={w * 0.22} y={-w * 0.26} width={w * 0.18} height={w * 0.16} fill="#e05a47" /><rect x={-w * 0.4} y={w * 0.12} width={w * 0.4} height={w * 0.05} fill="#9aa" />
</g>;

// live calendar on the wall (world coords). month: "DEC 2025" | "JAN 2026" | "DEC 2026"
const CAL = { x: 1770, y: 184, w: 196, h: 258 };
const calCell = (day: number, firstDow: number) => { const idx = day - 1 + firstDow; const c = idx % 7, r = Math.floor(idx / 7); const cw = (CAL.w - 20) / 7, ch = 26;
  return { x: CAL.x + 10 + c * cw, y: CAL.y + 92 + r * ch, w: cw, h: ch }; };
const Calendar: React.FC<{ month: string; firstDow: number; days: number; flipT?: number; hi?: number }> = ({ month, firstDow, days, flipT = -9, hi }) => {
  const { s } = useSec(); const flip = interpolate(s, [flipT, flipT + 0.45], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const page = (m: string, fd: number, n: number) => <g>
    <rect x={CAL.x} y={CAL.y} width={CAL.w} height={CAL.h} rx={6} fill="#fffdf8" stroke={S.ink} strokeWidth={4} />
    <rect x={CAL.x} y={CAL.y} width={CAL.w} height={56} rx={6} fill="#c8402f" stroke={S.ink} strokeWidth={4} />
    <text x={CAL.x + CAL.w / 2} y={CAL.y + 40} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={25} fill="#fff">{m}</text>
    {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => <text key={i} x={CAL.x + 10 + (i + 0.5) * (CAL.w - 20) / 7} y={CAL.y + 80} textAnchor="middle" fontFamily={S.bold} fontWeight={800} fontSize={13} fill="#8a7a6a">{d}</text>)}
    {Array.from({ length: n }, (_, i) => { const c = calCell(i + 1, fd); return <text key={i} x={c.x + c.w / 2} y={c.y + 19} textAnchor="middle" fontFamily={S.bold} fontWeight={800} fontSize={15} fill={hi === i + 1 ? "#c8402f" : "#3a3029"}>{i + 1}</text>; })}
    {[0, 1, 2].map((i) => <circle key={i} cx={CAL.x + 50 + i * 48} cy={CAL.y + 4} r={6} fill="#555" />)}
  </g>;
  return <g>{flipT > 0 && s < flipT + 0.45 ? <>{page(month, firstDow, days)}<g transform={`translate(0,${CAL.y}) scale(1,${1 - flip}) translate(0,${-CAL.y})`} opacity={1 - flip * 0.3}>{page("DEC 2025", 1, 31)}</g></> : page(month, firstDow, days)}</g>;
};
// pinned 2025 bill on the corkboard (HTML, world coords)
const BILL = { x: 1462, y: 232, w: 196, h: 178 };
const Bill2025: React.FC = () => { const { s } = useSec(); const glow = prog(s, T("six", 1), 0.3);
  return <div style={{ position: "absolute", left: BILL.x, top: BILL.y, width: BILL.w, height: BILL.h, transform: "rotate(2deg)", background: "#ffffff", boxShadow: `0 8px 14px rgba(0,0,0,0.3), 0 0 ${30 * glow}px rgba(118,255,58,${0.6 * glow})`, border: "2px solid #d8d2c6", fontFamily: S.bold, color: "#2a2a2a", padding: "12px 14px", boxSizing: "border-box" }}>
    <div style={{ position: "absolute", left: 88, top: -10, width: 18, height: 18, borderRadius: 9, background: "#e74c3c", boxShadow: "0 3px 4px rgba(0,0,0,0.4)" }} />
    <div style={{ fontSize: 14, fontWeight: 900, letterSpacing: 1, color: "#2c6e49" }}>HEALTH PLAN</div>
    <div style={{ fontSize: 12, fontWeight: 800, color: "#777" }}>MONTHLY PREMIUM · 2025</div>
    <div style={{ fontSize: 50, fontWeight: 900, lineHeight: 1.1, marginTop: 10, color: "#1f7a3a" }}>$602</div>
    <div style={{ fontSize: 14, fontWeight: 800, color: "#555" }}>per month</div>
    <div style={{ position: "absolute", right: 10, bottom: 12, transform: "rotate(-12deg)", border: "3px solid #2c9e55", color: "#2c9e55", fontSize: 15, fontWeight: 900, padding: "2px 8px", borderRadius: 4 }}>PAID</div>
  </div>; };

// ---------- the bakery (shared by shots 1, 3, 7) ----------
const Bakery: React.FC<{ part: "a" | "b" | "c" }> = ({ part }) => {
  const { s, f } = useSec();
  const lp = usePose2([{ t: 0, p: "counterRest" }, { t: T("Both"), p: "wave", stiff: 200 }, { t: T("They"), p: "counterRest" }, { t: T("arrived") + 0.1, p: "lookRight", stiff: 120 },
    { t: T("A", 4), p: "headGrab", stiff: 250 }, { t: T("deadline") - 1.5, p: "counterRest", stiff: 110 }, { t: T("trap") - 0.2, p: "lookLeft", stiff: 110 }, { t: T("here's"), p: "fingerUp", stiff: 220 }]);
  const tp = usePose2([{ t: 0, p: "counterRest" }, { t: T("Both") + 0.08, p: "wave", stiff: 200 }, { t: T("They") + 0.1, p: "counterRest" }, { t: T("eighty-five") - 0.1, p: "lookRight", stiff: 120 }, { t: T("In"), p: "counterRest" },
    { t: T("arrived"), p: "holdUp", stiff: 220 }, { t: T("A", 4) + 0.06, p: "recoil", stiff: 260 }, { t: T("A", 4) + 0.7, p: "headGrab" }, { t: T("deadline") - 1.5, p: "counterRest", stiff: 110 }, { t: T("trap"), p: "slump", stiff: 100 }, { t: T("here's") + 0.3, p: "lookLeft", stiff: 120 }]);
  const le = useExpr2([{ t: 0, e: "happy" }, { t: T("Both"), e: "laugh" }, { t: T("They") + 0.3, e: "happy" }, { t: T("arrived") + 0.3, e: "worried" }, { t: T("A", 4), e: "shock" }, { t: T("deadline") - 1.5, e: "worried" }, { t: T("here's"), e: "focused" }, { t: T("out") , e: "smirk" }]);
  const te = useExpr2([{ t: 0, e: "happy" }, { t: T("Both"), e: "laugh" }, { t: T("They") + 0.3, e: "happy" }, { t: T("eighty-five"), e: "smirk" }, { t: T("In"), e: "happy" }, { t: T("arrived"), e: "focused" }, { t: T("A", 4), e: "shock" }, { t: T("deadline") - 1.5, e: "worried" }, { t: T("trap"), e: "sad" }, { t: T("here's") + 0.3, e: "neutral" }]);
  const sweat = s > T("A", 4) && s < T("deadline") - 1;
  const snow = s > T("Then") - 0.3; const envT = T("arrived") - 0.2; const envP = interpolate(s, [envT - 0.55, envT], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const holding = s >= envT && s < T("A", 4) + 0.06;
  const month = part === "c" ? "DEC 2026" : s < T("January") ? "DEC 2025" : "JAN 2026";
  const lampFlick = 0.92 + 0.08 * Math.sin(f * 0.37) * Math.sin(f * 0.11);
  return <>
    <Depth d={2.6}>{plate("Street")}
      {snow && <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><defs><clipPath id="wclip"><rect x={WIN.x - 300} y={WIN.y - 200} width={WIN.w + 600} height={WIN.h + 400} /></clipPath></defs>
        <g clipPath="url(#wclip)">{Array.from({ length: 70 }, (_, i) => { const x0 = WIN.x - 280 + random(`sx${i}`) * (WIN.w + 560), sp = 40 + random(`ss${i}`) * 50; const y = ((random(`sy${i}`) * 900 + (s - T("Then")) * sp) % 900) + WIN.y - 200;
          return <circle key={i} cx={x0 + Math.sin(s * 1.3 + i) * 10} cy={y} r={2 + random(`sr${i}`) * 3} fill="#fff" opacity={0.85 * prog(s, T("Then") - 0.3, 0.8)} />; })}</g></svg>}
    </Depth>
    {plate("Wall")}
    {/* window light shafts + lamp glow */}
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", mixBlendMode: "screen", pointerEvents: "none" }}>
      <defs><linearGradient id="shaft" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#fff1cf" stopOpacity={snow ? 0.18 : 0.3} /><stop offset="100%" stopColor="#fff1cf" stopOpacity="0" /></linearGradient><filter id="sb"><feGaussianBlur stdDeviation="14" /></filter></defs>
      <polygon points={`${WIN.x + 20},${WIN.y} ${WIN.x + WIN.w},${WIN.y} ${WIN.x + WIN.w + 620},${720} ${WIN.x + 260},${720}`} fill="url(#shaft)" filter="url(#sb)" opacity={0.85 + 0.15 * Math.sin(s * 0.8)} />
      {[560, 1330].map((x) => <ellipse key={x} cx={x} cy={300} rx={260} ry={190} fill={`rgba(255,214,140,${0.22 * lampFlick})`} filter="url(#sb)" />)}
    </svg>
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <Calendar month={month} firstDow={month === "DEC 2025" ? 1 : month === "JAN 2026" ? 4 : 2} days={31} flipT={part === "a" ? T("January") : -9} hi={part === "c" && s > T("fifteenth") ? 15 : undefined} />
      <g transform="translate(60,80)"><Particles w={1100} h={620} n={36} color="rgba(255,236,190,0.55)" seed="dust" rise={8} size={2.2} /></g>
    </svg>
    <Bill2025 />
    {plate("Back")}
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      {[0, 1, 2].map((i) => { const ph = (s * 0.45 + i / 3) % 1; return <path key={i} d={`M${1540 + i * 12 + Math.sin(ph * 6 + i) * 8},${440 - ph * 90} q8,-12 0,-24`} stroke="#fff" strokeWidth={5} fill="none" opacity={(1 - ph) * 0.4} strokeLinecap="round" />; })}
      <Character id={`linda${part}`} x={LX} y={NECK} R={R} L={LINDA} pose={lp.pose} impact={lp.impact} expr={le} sweat={sweat} clipY={CLIP} rim="#ffe1a8" />
      <Character id={`tom${part}`} x={TX} y={NECK} R={R} L={TOM} pose={tp.pose} impact={tp.impact} expr={te} sweat={sweat} clipY={CLIP} rim="#ffe1a8"
        prop={holding ? <g transform="translate(0,-40) rotate(-14)"><Envelope w={110} /></g> : undefined} />
      {part === "a" && s > envT - 0.55 && s < envT && <g transform={`translate(${interpolate(envP, [0, 1], [2050, TX + 200])},${interpolate(envP, [0, 1], [300, 330]) - Math.sin(envP * Math.PI) * 120}) rotate(${(1 - envP) * 380})`}><Envelope w={110} /></g>}
    </svg>
    {plate("Counter")}
    <Depth d={0.72}>{plate("Fg")}</Depth>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 40% 20%, rgba(255,200,130,0.10), rgba(0,0,0,0) 60%)", pointerEvents: "none" }} />
  </>;
};

// ---------- SHOT 1: meet Linda & Tom, the 2025 bill, the envelope ----------
const Shot1: React.FC = () => {
  const { s } = useSec();
  const cam: K[] = [{ t: 0, x: 960, y: 560, z: 1.0 }, { t: T("Both") - 0.1, x: 962, y: 552, z: 1.05 }, { t: T("Both") + 0.6, x: 968, y: 500, z: 1.22 },
    { t: T("They") + 0.15, x: 968, y: 500, z: 1.24 }, { t: T("bakery") + 0.1, x: 960, y: 250, z: 1.55 }, { t: T("eighty-five") - 0.45, x: 960, y: 262, z: 1.6 }, { t: T("eighty-five") + 0.25, x: 1290, y: 560, z: 1.55 },
    { t: T("In") - 0.2, x: 1300, y: 560, z: 1.6 }, { t: T("insurance") + 0.1, x: 1596, y: 318, z: 2.55 }, { t: T("month") - 0.1, x: 1598, y: 316, z: 2.75 },
    { t: T("Then") + 0.2, x: 1050, y: 540, z: 1.12 }, { t: T("bill") - 0.3, x: 1080, y: 520, z: 1.16 }, { t: T("arrived") + 0.2, x: 1190, y: 470, z: 1.55 }, { t: 18, x: 1196, y: 470, z: 1.6 }];
  return <AbsoluteFill style={{ background: "#2a1a10" }}>
    <Cam keys={cam}><Bakery part="a" />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <Sparkle x={BILL.x + 168} y={BILL.y + 60} t={T("six") + 0.1} size={26} color={S.accent.green} />
        <Sparkle x={BILL.x + 20} y={BILL.y + 150} t={T("hundred") + 0.05} size={18} color="#fff" />
      </svg>
    </Cam>
    {s < T("In") - 0.1 && <Tag x={70} y={880} text="LINDA & TOM" sub="BOTH 60 · SMALL BAKERY OWNERS" t={T("Linda")} cps={18} color={S.accent.gold} size={42} />}
    {s >= T("eighty-five") - 0.05 && s < T("In") - 0.1 && <Tag x={70} y={760} text={"INCOME ≈ $85,000 / YEAR"} t={T("eighty-five") - 0.05} cps={24} color={S.accent.green} size={42} />}
    {s < T("Then") && <div style={{ position: "absolute", right: 40, top: 30, padding: "6px 14px", borderRadius: 6, background: "rgba(12,12,16,0.7)", fontFamily: S.bold, fontWeight: 800, fontSize: 17, color: "rgba(255,255,255,0.85)", opacity: prog(s, 0.6, 0.4) }}>Illustrative couple, based on a KFF example · Not financial or medical advice</div>}
  </AbsoluteFill>;
};
// tags must not overlap: the income tag sits above the name tag (name tag 880..~975, income 760..~850)

// ---------- SHOT 2: the renewal letter insert ----------
const LETTER = { x: 400, y: 120, w: 1120, h: 860 };
const NUM_FONT = 150; const NUM = { x: LETTER.x + 90, y: LETTER.y + 425 };
const Shot2: React.FC = () => {
  const { s } = useSec(); const t0 = T("Nearly"), t1 = T("dollars", 3) + 0.3; const v = interpolate(s, [t0, t1], [602, 2485], { ...clamp, easing: Easing.out(Easing.cubic) });
  const red = s > t0 + 0.2; const fz0 = T("A", 4), fz1 = fz0 + 0.95; const fz = s >= fz0 && s < fz1;
  const plan = { x: LETTER.x + 90, y: LETTER.y + 254, w: 640, h: 50 };
  const cam: K[] = [{ t: 17.2, x: 960, y: 560, z: 0.98 }, { t: t0 + 0.2, x: 920, y: 560, z: 1.08 }, { t: fz0 - 0.15, x: 900, y: 590, z: 1.34 }, { t: fz1, x: 900, y: 590, z: 1.36 },
    { t: T("Same") + 0.35, x: 790, y: 380, z: 1.5 }, { t: 23.3, x: 792, y: 378, z: 1.55 }];
  return <AbsoluteFill style={{ background: "#3b2414" }}>
    <Cam keys={cam} shake={[{ t: t1 - 0.25, amp: 10 }]}>
      {/* table */}
      <svg width={1920} height={1080} style={{ position: "absolute", left: -400, top: -300, overflow: "visible" }}>
        <defs><filter id="tg" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.004 0.08" numOctaves="4" seed="12" /><feColorMatrix type="matrix" values="0 0 0 0 0.35  0 0 0 0 0.2  0 0 0 0 0.1  0 0 0 1.3 -0.4" /><feComposite in2="SourceGraphic" operator="in" /></filter>
          <radialGradient id="tl" cx="45%" cy="40%" r="70%"><stop offset="0%" stopColor="#b9814f" /><stop offset="100%" stopColor="#4a2a14" /></radialGradient><filter id="cupb"><feGaussianBlur stdDeviation="10" /></filter></defs>
        <rect width={2720} height={1680} fill="url(#tl)" /><rect width={2720} height={1680} fill="#fff" filter="url(#tg)" opacity={0.6} />
        <g filter="url(#cupb)" transform="translate(2150,520)"><circle r={130} fill="#f4f4f4" /><circle r={100} fill="#5a3520" /><path d="M120,-30 Q200,0 120,40" stroke="#f4f4f4" strokeWidth={30} fill="none" /></g>
        <g filter="url(#cupb)" transform="translate(350,1250) rotate(-20)"><rect x={-60} y={-200} width={120} height={400} rx={60} fill="#d08a3a" /></g>
      </svg>
      {/* letter */}
      <div style={{ position: "absolute", left: LETTER.x, top: LETTER.y, width: LETTER.w, height: LETTER.h, background: "linear-gradient(180deg,#fffef9,#f6f1e6)", boxShadow: "0 30px 60px rgba(0,0,0,0.45), 0 4px 10px rgba(0,0,0,0.3)", transform: "rotate(-1.2deg)", transformOrigin: "0 0", fontFamily: S.bold, color: "#2b2b30" }}>
        <div style={{ position: "absolute", left: 90, top: 60, display: "flex", alignItems: "center", gap: 18 }}>
          <svg width={64} height={70}><path d="M32,4 L60,14 L56,44 Q50,60 32,66 Q14,60 8,44 L4,14Z" fill="#2c6fb3" stroke="#17365a" strokeWidth={4} /><path d="M26,22 h12 v10 h10 v12 h-10 v10 h-12 v-10 h-10 v-12 h10Z" fill="#fff" /></svg>
          <div><div style={{ fontSize: 30, fontWeight: 900, letterSpacing: 2, color: "#17365a" }}>MARKETPLACE HEALTH PLAN</div><div style={{ fontSize: 22, fontWeight: 800, color: "#8a8a92", letterSpacing: 1 }}>2026 RENEWAL NOTICE</div></div>
        </div>
        <div style={{ position: "absolute", left: 90, top: 186, fontSize: 26, fontWeight: 800, color: "#5a5a62" }}>Dear Linda &amp; Tom,</div>
        <div style={{ position: "absolute", left: plan.x - LETTER.x, top: plan.y - LETTER.y, width: plan.w, height: plan.h, display: "flex", alignItems: "center", gap: 16, fontSize: 30, fontWeight: 800 }}>
          <span style={{ color: "#8a8a92" }}>Plan:</span><span>Silver Standard</span><span style={{ fontSize: 22, color: "#2c9e55", border: "3px solid #2c9e55", borderRadius: 6, padding: "0 10px" }}>SAME AS 2025</span></div>
        <div style={{ position: "absolute", left: 90, top: 318, fontSize: 26, fontWeight: 800, color: "#8a8a92", letterSpacing: 1 }}>YOUR NEW MONTHLY PREMIUM</div>
        <div style={{ position: "absolute", left: NUM.x - LETTER.x, top: NUM.y - LETTER.y - 10, fontSize: NUM_FONT, fontWeight: 900, lineHeight: 1, color: red ? "#d3261b" : "#1f7a3a", whiteSpace: "nowrap" }}>
          <RingFit t={fz0 + 0.04} pad={4} sw={8}><span style={{ display: "inline-block", padding: "8px 6px 0px 4px", lineHeight: 0.8 }}>{fmt(v)}<span style={{ fontSize: 46, fontWeight: 800, color: "#5a5a62", marginLeft: 24 }}>/ month</span></span></RingFit></div>
        <div style={{ position: "absolute", left: 90, top: 640, fontSize: 24, fontWeight: 800, color: "#9a9aa2" }}>Last year: $602 / month · Premium tax credit: <span style={{ color: "#d3261b" }}>$0</span></div>
        <div style={{ position: "absolute", left: 90, top: 690, width: 900, height: 2, background: "#e2dccf" }} />
        {fz && <div style={{ position: "absolute", left: 90, top: 712, fontFamily: S.hand, fontWeight: 700, fontSize: 64, color: "#d3261b", opacity: prog(s, fz0 + 0.2, 0.15), whiteSpace: "nowrap", transform: "rotate(-3deg)" }}>EVERY. SINGLE. MONTH.</div>}
      </div>
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", transform: "rotate(-1.2deg)", transformOrigin: `${LETTER.x}px ${LETTER.y}px` }}>
        {s > T("Same") && <path d={`M${plan.x + 80},${plan.y + plan.h + 6} q160,-8 330,0`} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - prog(s, T("Same"), 0.35)} stroke="#ffc23d" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.9} />}
      </svg>
    </Cam>
    <FreezeLook t={fz0} t2={fz1} />
    <Flash t={t1 - 0.25} d={0.3} color="255,90,80" max={0.25} />
  </AbsoluteFill>;
};

// ---------- SHOT 3: same bakery, same two people ----------
const Shot3: React.FC = () => {
  const cam: K[] = [{ t: 23.0, x: 960, y: 262, z: 1.5 }, { t: T("Same", 3) - 0.3, x: 962, y: 268, z: 1.56 }, { t: T("Same", 3) + 0.35, x: 968, y: 488, z: 1.5 }, { t: T("people") + 0.2, x: 968, y: 486, z: 1.72 }, { t: 26.6, x: 968, y: 486, z: 1.76 }];
  return <AbsoluteFill style={{ background: "#2a1a10" }}><Cam keys={cam} shake={[{ t: T("people") + 0.05, amp: 7 }]}><Bakery part="b" /></Cam></AbsoluteFill>;
};

// ---------- SHOT 4: "So what happened?" -> Dec 31 2025 -> the subsidy shield breaks ----------
const Shield: React.FC<{ t: number; brk: number; quiet: number }> = ({ t, brk, quiet }) => {
  const { s } = useSec(); if (s < t) return null; const p = prog(s, t, 0.5, Easing.out(Easing.back(1.6))); const grey = prog(s, quiet, 0.6); const b = prog(s, brk, 1.4, Easing.in(Easing.quad));
  const gold = `rgb(${255 - 120 * grey},${194 - 70 * grey},${61 + 60 * grey})`;
  const shards = [[-1, -1], [1, -1], [-1, 1], [1, 1], [0, 1.3], [0, -1.3]];
  const body = "M0,-150 L130,-100 L118,40 Q100,130 0,170 Q-100,130 -118,40 L-130,-100Z";
  return <g transform={`scale(${p})`} style={{ filter: `drop-shadow(0 0 ${40 * (1 - grey)}px ${S.accent.gold})` }}>
    {b <= 0 ? <g><path d={body} fill={gold} stroke={S.ink} strokeWidth={10} /><path d="M0,-118 L100,-80 L92,34 Q78,104 0,136 Q-78,104 -92,34 L-100,-80Z" fill="none" stroke="#fff" strokeWidth={5} opacity={0.45} />
      <text x={0} y={22} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={84} fill="#2a1a05">$</text>
      {s > quiet + 0.25 && <path d="M-20,-140 L10,-60 L-20,0 L18,70 L-6,150" stroke={S.ink} strokeWidth={6} fill="none" opacity={prog(s, quiet + 0.25, 0.3)} />}</g>
      : shards.map(([dx, dy], i) => <g key={i} transform={`translate(${dx * 260 * b},${dy * 90 * b + 600 * b * b}) rotate(${(i % 2 ? 1 : -1) * 140 * b})`} opacity={1 - b}>
        <clipPath id={`sh${i}`}><polygon points={`0,0 ${dx * 260 - 80},${dy * 260 - 120} ${dx * 260 + 120},${dy * 260 + 80}`} /></clipPath>
        <path d={body} fill={gold} stroke={S.ink} strokeWidth={10} clipPath={`url(#sh${i})`} /></g>)}
  </g>;
};
const Shot4: React.FC = () => {
  const { s } = useSec(); const out = prog(s, T("On") - 0.25, 0.35);
  const cal = prog(s, T("December") - 0.05, 0.55, Easing.out(Easing.back(1.4)));
  const camZ = interpolate(s, [26.2, 35.3], [1, 1.07], clamp);
  return <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 55%, #1c1410 0%, #070504 72%)" }}>
    <AbsoluteFill style={{ transform: `scale(${camZ})` }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}><Particles w={1920} h={1080} n={60} color="rgba(255,194,61,0.35)" seed="c4" rise={30} /></svg>
      <div style={{ opacity: 1 - out, transform: `translateY(${-out * 140}px)` }}><HandText x={960} y={460} text="So what happened?" t={T("So")} wps={4.5} size={96} align="center" /></div>
      {/* tear-off calendar (3D flip in) */}
      {cal > 0 && <AbsoluteFill style={{ perspective: 1400 }}><div style={{ position: "absolute", left: interpolate(s, [T("extra") - 0.5, T("extra")], [750, 470], { ...clamp, easing: eio }), top: 270, width: 420, height: 520, transformOrigin: "50% 0%", transform: `rotateX(${(1 - cal) * -100}deg)`, background: "#fffdf8", borderRadius: 14, boxShadow: "0 30px 60px rgba(0,0,0,0.6)", border: `6px solid ${S.ink}`, overflow: "hidden", fontFamily: S.bold, textAlign: "center" }}>
        <div style={{ height: 120, background: "#c8402f", color: "#fff", fontWeight: 900, fontSize: 64, lineHeight: "120px", borderBottom: `6px solid ${S.ink}` }}>DEC</div>
        <div style={{ fontWeight: 900, fontSize: 250, lineHeight: "300px", color: "#2b2b30", transform: `scale(${s > T("thirty-first") ? interpolate(s, [T("thirty-first"), T("thirty-first") + 0.12, T("thirty-first") + 0.3], [0.6, 1.12, 1], clamp) : 0})` }}>31</div>
        <div style={{ fontWeight: 900, fontSize: 52, color: "#8a8a92", opacity: prog(s, T("twenty", 2) - 0.05, 0.3) }}>2025</div>
      </div></AbsoluteFill>}
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        <g transform="translate(1340,520)"><Shield t={T("extra") - 0.1} quiet={T("quietly")} brk={T("expired") + 0.05} /></g>
        <Shock x={1340} y={520} t={T("expired") + 0.05} r={520} color={S.accent.gold} />
      </svg>
      {s > T("extra") && s < T("expired") + 0.4 && <div style={{ position: "absolute", left: 1340 - 220, top: 730, width: 440, textAlign: "center", fontFamily: S.hand, fontWeight: 700, fontSize: 46, color: S.accent.gold, opacity: prog(s, T("Obamacare"), 0.25) * (1 - prog(s, T("expired"), 0.3)), textShadow: "0 3px 10px #000" }}>extra subsidies</div>}
    </AbsoluteFill>
    <Tag x={70} y={70} text="ENHANCED PREMIUM TAX CREDITS" sub="2021 – 2025 · EXPIRED DEC 31, 2025" t={T("extra")} cps={26} color={S.accent.gold} size={38} />
    <Flash t={T("expired") + 0.05} d={0.3} color="255,210,120" max={0.3} />
  </AbsoluteFill>;
};

// ---------- SHOT 5: the subsidy cliff (CSS-3D stage) ----------
type MK = { t: number; x: number; y: number; z: number; tilt: number; rz?: number };
const mk = (keys: MK[], s: number, p: keyof MK) => interpolate(s, keys.map((k) => k.t), keys.map((k) => (k[p] as number) ?? 0), { ...clamp, easing: eio });
const EDGE = 380; // world x of the 400% line on the stage
const Shot5: React.FC = () => {
  const { s, f, fps, fr } = useSec();
  const t0 = T("And", 3);
  const keys: MK[] = [{ t: 35.1, x: -120, y: -60, z: 0.7, tilt: 66 }, { t: T("dead") - 0.3, x: 0, y: -40, z: 0.8, tilt: 60 }, { t: T("cliff"), x: 120, y: -30, z: 0.92, tilt: 56 },
    { t: T("Earn", 2) + 0.2, x: 250, y: -10, z: 1.12, tilt: 52, rz: -6 }, { t: T("drops") + 0.1, x: 400, y: 40, z: 1.22, tilt: 46, rz: -8 }, { t: 43.8, x: 420, y: 60, z: 1.26, tilt: 44, rz: -8 }];
  const x = mk(keys, s, "x"), y = mk(keys, s, "y"), z = mk(keys, s, "z"), tilt = mk(keys, s, "tilt"), rz = mk(keys, s, "rz");
  const fall = prog(s, T("dead") - 0.1, 1.1, Easing.in(Easing.cubic));
  const bars = [150, 200, 250, 300, 350, 400].map((pct, i) => ({ pct, x: -760 + i * 210, h: (330 - i * 42) * prog(s, t0 + 0.12 + i * 0.12, 0.5, Easing.out(Easing.back(1.4))) }));
  const coinX = interpolate(s, [T("Earn", 2), T("line") + 0.05], [EDGE - 120, EDGE + 110], { ...clamp, easing: eio });
  const coinDrop = s > T("drops") ? spring({ frame: f - fr(T("drops")), fps, config: { damping: 200, stiffness: 40 } }) : 0;
  const zero = s >= T("zero") - 0.05;
  return <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 22%, #2a1c4a 0%, #0c0a1c 55%, #040309 100%)", perspective: 1400, perspectiveOrigin: "50% 30%" }}>
    <svg width={1920} height={1080} style={{ position: "absolute" }}><Particles w={1920} h={1080} n={50} color="rgba(155,107,255,0.35)" seed="cl" rise={22} /></svg>
    <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transformStyle: "preserve-3d", transform: `translate(960px,690px) rotateX(${tilt}deg) rotateZ(${rz}deg) scale(${z}) translate(${-x}px,${-y}px)` }}>
      {/* floor (safe side) */}
      <div style={{ position: "absolute", left: -1700, top: -900, width: 1700 + EDGE, height: 1800, background: "radial-gradient(ellipse at 70% 50%, rgba(155,107,255,0.25), rgba(10,8,30,0) 60%), repeating-linear-gradient(0deg, rgba(155,107,255,0.25) 0 2px, transparent 2px 120px), repeating-linear-gradient(90deg, rgba(155,107,255,0.25) 0 2px, transparent 2px 120px), #120e2a" }} />
      {/* the abyss glow below the edge */}
      <div style={{ position: "absolute", left: EDGE, top: -900, width: 1700, height: 1800, background: `radial-gradient(ellipse at 20% 50%, rgba(255,59,48,${0.5 * fall}), rgba(0,0,0,0) 60%)`, transform: "translateZ(-400px)" }} />
      {/* floor beyond the edge falls away */}
      <div style={{ position: "absolute", left: EDGE, top: -900, width: 1700, height: 1800, transformOrigin: "0 50%", transform: `translateZ(${-900 * fall}px) rotateY(${-25 * fall}deg)`, opacity: 1 - fall * 0.9, background: "repeating-linear-gradient(0deg, rgba(155,107,255,0.25) 0 2px, transparent 2px 120px), repeating-linear-gradient(90deg, rgba(155,107,255,0.25) 0 2px, transparent 2px 120px), #120e2a" }} />
      {/* cliff face */}
      <div style={{ position: "absolute", left: EDGE, top: -900, width: 600, height: 1800, transformOrigin: "0 0", transform: "rotateY(90deg)", background: `linear-gradient(90deg, #2a1440, #08050f)`, opacity: fall }} />
      {/* the 400% line */}
      <div style={{ position: "absolute", left: EDGE - 5, top: -900, width: 10, height: 1800, background: S.accent.red, boxShadow: `0 0 ${20 + 30 * fall}px ${S.accent.red}`, opacity: prog(s, t0 + 0.9, 0.4) }} />
      {bars.map((b, i) => <div key={i} style={{ transformStyle: "preserve-3d" }}>
        <div style={{ position: "absolute", left: b.x - 100, top: 130, width: 200, textAlign: "center", fontFamily: S.bold, fontWeight: 900, fontSize: 44, color: i === 5 ? S.accent.gold : "#cfd8ff", opacity: prog(s, t0 + 0.2 + i * 0.12, 0.3) }}>{b.pct}%</div>
        <Standee x={b.x} y={0}>{b.h > 2 && <Box3D w={150} dpt={150} h={b.h} front="linear-gradient(to top, #14603a, #2fc26b 75%, #9bf0b8)" side="linear-gradient(to top, #0c3d24, #1f8a4c)" top="#b6f5cb">
          <div style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", background: "linear-gradient(100deg, rgba(255,255,255,0.25) 0%, rgba(255,255,255,0) 40%)" }} /></Box3D>}</Standee>
      </div>)}
      <div style={{ position: "absolute", left: -900, top: 210, width: 1200, fontFamily: S.hand, fontWeight: 700, fontSize: 46, color: "#cfd8ff", opacity: prog(s, t0 + 0.8, 0.4) * (1 - prog(s, T("Earn", 2), 0.3)) }}>income, as % of the poverty line →</div>
      {/* the $1 coin */}
      {s > T("Earn", 2) - 0.1 && <Standee x={coinX} y={0}><div style={{ position: "absolute", left: -85, top: -180 + coinDrop * 900, width: 170, height: 170, borderRadius: 85, background: "radial-gradient(circle at 35% 30%, #fff3b0, #ffc23d 45%, #b97d10)", border: `6px solid ${S.ink}`, boxSizing: "border-box", fontFamily: S.bold, fontWeight: 900, fontSize: 64, lineHeight: "158px", textAlign: "center", color: "#3a2500", opacity: (1 - coinDrop) * prog(s, T("Earn", 2) - 0.1, 0.2), transform: `rotate(${coinDrop * 220}deg)`, boxShadow: `0 0 30px ${S.accent.gold}` }}>+$1</div></Standee>}
    </div>
    {zero && <div style={{ position: "absolute", left: 1180, top: 300, width: 560, textAlign: "center", fontFamily: S.bold, fontWeight: 900, fontSize: 170, lineHeight: 1, color: S.accent.red, WebkitTextStroke: "8px #2a0303", paintOrder: "stroke fill", textShadow: `0 0 40px ${S.accent.red}`, transform: `scale(${interpolate(s, [T("zero") - 0.05, T("zero") + 0.1, T("zero") + 0.3], [0.3, 1.15, 1], clamp)})` }}>$0<div style={{ fontFamily: S.hand, fontSize: 52, WebkitTextStroke: "0px", color: "#fff", textShadow: "0 3px 10px #000" }}>help</div></div>}
    <Tag x={70} y={70} text="THE SUBSIDY CLIFF" sub="400% OF THE POVERTY LINE ≈ $84,600 FOR A COUPLE (2026)" t={T("subsidy") - 0.05} cps={22} color={S.accent.red} size={42} />
    <div style={{ position: "absolute", left: 70, bottom: 36, fontFamily: S.bold, fontWeight: 800, fontSize: 18, color: "rgba(255,255,255,0.55)", opacity: prog(s, t0 + 1, 0.4) }}>Green bars = premium tax credit (illustrative) · Cliff applies from 2026 · Sources: KFF, HHS poverty guidelines</div>
    <Flash t={T("dead") - 0.05} d={0.3} color="255,80,70" max={0.22} />
  </AbsoluteFill>;
};

// ---------- SHOT 6: tilted night map of the US ----------
const PEOPLE = Array.from({ length: 170 }, (_, i) => { const c = CITIES[Math.floor(random(`pc${i}`) * 50)]; const [x, y] = uxy(c[1] + (random(`px${i}`) - 0.5) * 7, c[2] + (random(`py${i}`) - 0.5) * 4.5); return { x, y, lost: random(`pl${i}`) < 0.13, d: random(`pd${i}`) }; });
const INSURERS = [[-120.5, 44], [-111.5, 39.5], [-98.5, 35.5], [-89.5, 41.5], [-82, 34], [-76, 42.8]].map(([lo, la]) => uxy(lo, la));
const Building: React.FC<{ t: number; leave: number; i: number }> = ({ t, leave, i }) => { const { s } = useSec(); if (s < t) return null; const p = prog(s, t, 0.4, Easing.out(Easing.back(1.7))); const l = prog(s, leave + i * 0.08, 0.9, Easing.in(Easing.cubic));
  return <div style={{ position: "absolute", left: -60, top: -170 - l * 520, width: 120, height: 170, transform: `scale(${p * (1 - l * 0.5)}) rotate(${l * (i % 2 ? 25 : -25)}deg)`, transformOrigin: "50% 100%", opacity: 1 - l }}>
    <svg width={120} height={170} style={{ overflow: "visible" }}><path d="M10,170 L10,60 L60,20 L110,60 L110,170Z" fill="#e9eef6" stroke={S.ink} strokeWidth={6} /><path d="M60,58 L84,68 L82,96 Q76,112 60,118 Q44,112 38,96 L36,68Z" fill="#2c6fb3" stroke={S.ink} strokeWidth={4} />
      {[0, 1, 2].map((c) => <rect key={c} x={22 + c * 30} y={130} width={18} height={40} fill="#9fb4cc" stroke={S.ink} strokeWidth={3} />)}</svg>
    <div style={{ position: "absolute", left: -20, top: 170, width: 160, height: 18, borderRadius: 9, background: "rgba(71,215,255,0.5)", filter: "blur(6px)" }} /></div>; };
const Shot6: React.FC = () => {
  const { s } = useSec(); const t0 = T("Two", 3);
  const keys: MK[] = [{ t: 43.4, x: 1900, y: 1050, z: 0.5, tilt: 22 }, { t: T("coverage") + 0.3, x: 1920, y: 1040, z: 0.56, tilt: 30 }, { t: T("now") + 0.6, x: 1880, y: 1020, z: 0.66, tilt: 40, rz: -4 },
    { t: T("thirteen") + 0.1, x: 1900, y: 1010, z: 0.76, tilt: 46, rz: -5 }, { t: T("leaving") + 0.6, x: 1900, y: 1030, z: 0.62, tilt: 40, rz: -2 }, { t: 56.2, x: 1900, y: 1030, z: 0.6, tilt: 38 }];
  const x = mk(keys, s, "x"), y = mk(keys, s, "y"), z = mk(keys, s, "z"), tilt = mk(keys, s, "tilt"), rz = mk(keys, s, "rz");
  const counterOn = s >= t0 && s < T("now") + 0.2; const cOut = prog(s, T("now") - 0.1, 0.3);
  const tagC = uxy(-98.3, 38.6); const tagP = prog(s, T("price") - 0.05, 0.55, Easing.out(Easing.back(1.5))); const pct = s >= T("thirteen") - 0.05;
  return <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 35%, #0b1f45 0%, #040b1e 70%)", perspective: 1500, perspectiveOrigin: "50% 35%" }}>
    <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transformStyle: "preserve-3d", transform: `translate(960px,600px) rotateX(${tilt}deg) rotateZ(${rz}deg) scale(${z}) translate(${-x}px,${-y}px)` }}>
      <div style={{ position: "absolute", left: -3000, top: -3000, width: 9840, height: 8160, background: "#03102a" }} />
      <Img src={staticFile(`${SLUG}/map.jpg`)} style={{ position: "absolute", left: 0, top: 0, width: 3840, height: 2160 }} />
      <svg width={3840} height={2160} style={{ position: "absolute", left: 0, top: 0 }}>
        {PEOPLE.map((p, i) => { const on = prog(s, 43.3 + p.d * 0.4, 0.3); const gone = p.lost ? prog(s, t0 + 0.2 + p.d * 1.8, 0.4) : 0;
          const pulse = p.lost ? interpolate(gone, [0, 0.3, 1], [0, 1, 0.2]) : 0;
          return <g key={i} opacity={on * (1 - gone * 0.8)}><circle cx={p.x} cy={p.y} r={16 + 30 * pulse} fill={gone > 0.05 ? "#ff3b30" : "#76ff3a"} opacity={0.25 + 0.35 * pulse} /><circle cx={p.x} cy={p.y} r={7} fill={gone > 0.05 ? "#ff6b5e" : "#9dff6e"} /></g>; })}
      </svg>
      <div style={{ position: "absolute", left: 0, top: 0, transform: "translateZ(120px)", transformStyle: "preserve-3d" }}>
        <svg width={3840} height={2160} style={{ position: "absolute", overflow: "visible" }}>{Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx={(i * 397 + s * 22) % 4200 - 200} cy={200 + (i * 173) % 1700} rx={240 + (i % 4) * 60} ry={70 + (i % 3) * 20} fill="#cfe2ff" opacity={0.06} style={{ filter: "blur(30px)" }} />)}</svg>
      </div>
      {INSURERS.map(([ix, iy], i) => <Standee key={i} x={ix} y={iy} scale={1.6}><Building t={T("Insurers") - 0.55 + i * 0.07} leave={T("leaving") - 0.1} i={i} /></Standee>)}
      <Standee x={tagC[0]} y={tagC[1]} scale={1.25}>{tagP > 0 && <div style={{ position: "absolute", left: -210, top: -250 * tagP - 40, width: 420, height: 230, transform: `scale(${tagP}) rotate(-6deg)`, transformOrigin: "50% 100%" }}>
        <svg width={420} height={230} style={{ position: "absolute", overflow: "visible" }}><path d="M14,14 L330,14 L408,115 L330,216 L14,216Z" fill="#fff6ea" stroke={S.ink} strokeWidth={10} strokeLinejoin="round" /><circle cx={330} cy={115} r={18} fill="#1a1a1a" /><path d="M342,108 Q420,60 400,-20" stroke="#c9a46a" strokeWidth={6} fill="none" /></svg>
        <div style={{ position: "absolute", left: 30, top: 30, width: 280, fontFamily: S.bold, textAlign: "center" }}>
          <div style={{ fontSize: 28, fontWeight: 900, color: "#666", letterSpacing: 2 }}>2027 PRICE</div>
          <div style={{ fontSize: pct ? 110 : 84, fontWeight: 900, lineHeight: 1.15, color: pct ? S.accent.red : "#2b2b30" }}>{pct ? "+13%" : "$$$"}</div>
        </div></div>}</Standee>
    </div>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 300, background: "linear-gradient(#040b1e 0%, rgba(4,11,30,0.8) 40%, rgba(4,11,30,0) 100%)" }} />
    {counterOn && <div style={{ position: "absolute", left: 0, top: 70, width: 1920, textAlign: "center", opacity: prog(s, t0, 0.2) * (1 - cOut), transform: `scale(${interpolate(s, [t0, t0 + 0.12, t0 + 0.3], [0.5, 1.08, 1], clamp)})` }}>
      <div style={{ fontFamily: S.bold, fontWeight: 900, fontSize: 130, lineHeight: 1, color: S.accent.red, WebkitTextStroke: "6px #2a0303", paintOrder: "stroke fill", textShadow: `0 0 40px rgba(255,59,48,0.6)` }}>−{interpolate(s, [t0, T("million") + 0.3], [0, 2.6], { ...clamp, easing: Easing.out(Easing.cubic) }).toFixed(1)} MILLION</div>
      <div style={{ fontFamily: S.hand, fontWeight: 700, fontSize: 40, color: "#fff", marginTop: 8, opacity: prog(s, T("fewer"), 0.3) }}>fewer people kept marketplace coverage</div></div>}
    {s >= T("twenty-seven") - 0.1 && s < T("Insurers") - 0.3 && <Tag x={70} y={70} text="2027 PRICES" sub="BENCHMARK PLAN, BEFORE SUBSIDIES" t={T("twenty-seven") - 0.1} cps={22} color={S.accent.red} size={40} />}
    {s >= T("Insurers") - 0.1 && <Tag x={70} y={70} text="INSURERS LEAVING" sub="1-INSURER COUNTIES: 93 → 165" t={T("Insurers") - 0.1} cps={22} color={S.accent.cyan} size={40} />}
    <div style={{ position: "absolute", left: 70, bottom: 36, fontFamily: S.bold, fontWeight: 800, fontSize: 18, color: "rgba(255,255,255,0.55)" }}>
      {s < T("now") ? "Paid marketplace enrollment, Feb 2026 vs 2025 · Source: KFF/CMS · dots illustrative" : s < T("Insurers") ? "Avg. benchmark silver premium 2027 vs 2026 (before subsidies) · Source: KFF" : "Source: healthinsurance.org analysis · insurer icons illustrative"}</div>
    <Flash t={T("thirteen") - 0.05} d={0.25} color="255,120,110" max={0.25} />
  </AbsoluteFill>;
};

// ---------- SHOT 7: back at the bakery - the deadline, the trap, the way out ----------
const Shot7: React.FC = () => {
  const { s } = useSec(); const c15 = calCell(15, 2);
  const cam: K[] = [{ t: 55.6, x: 1846, y: 318, z: 2.7 }, { t: T("fifteenth") + 0.1, x: 1830, y: 320, z: 2.95 }, { t: T("This", 1) - 0.25, x: 1826, y: 322, z: 3.0 },
    { t: T("trap") + 0.25, x: 968, y: 500, z: 1.38 }, { t: T("here's") + 0.05, x: 960, y: 500, z: 1.4 }, { t: T("out") + 0.2, x: 800, y: 470, z: 1.85 }, { t: 64, x: 796, y: 466, z: 1.92 }];
  const end = prog(s, VO_END + 0.25, 1.2);
  return <AbsoluteFill style={{ background: "#2a1a10" }}>
    <Cam keys={cam}><Bakery part="c" />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{(() => { const p = prog(s, T("fifteenth"), 0.4); if (p <= 0) return null; const cx = c15.x + c15.w / 2, cy = c15.y + c15.h / 2 + 1, r = Math.max(c15.w, c15.h) * 0.52;
        return <circle cx={cx} cy={cy} r={r} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} fill="rgba(255,60,48,0.12)" stroke="#e0352b" strokeWidth={3.5} transform={`rotate(-110 ${cx} ${cy})`} style={{ filter: "drop-shadow(0 0 4px #e0352b)" }} />; })()}</svg>
    </Cam>
    {s < T("trap") && <Tag x={70} y={880} text="ENROLL BY DEC 15" sub="FOR COVERAGE FROM JAN 1 · OPEN ENROLLMENT ENDS JAN 15" t={T("deadline")} cps={22} color={S.accent.red} size={42} />}
    <AbsoluteFill style={{ background: `rgba(0,0,0,${end * 0.82})` }} />
    {end > 0 && <div style={{ position: "absolute", left: 0, top: 400, width: 1920, textAlign: "center", opacity: end, transform: `scale(${0.94 + 0.06 * end})` }}>
      <div style={{ fontFamily: S.bold, fontWeight: 900, fontSize: 104, color: "#fff", letterSpacing: 2 }}>THE <span style={{ color: S.accent.red }}>OBAMACARE</span> TRAP</div>
      <div style={{ fontFamily: S.hand, fontWeight: 700, fontSize: 40, color: S.accent.gold, marginTop: 10 }}>and how to get out of it</div></div>}
  </AbsoluteFill>;
};

export const AcaSample: React.FC<{ noAudio?: boolean }> = ({ noAudio }) => {
  const { s } = useSec(); const fade = interpolate(s, [SAMPLE_DURATION - 0.5, SAMPLE_DURATION], [0, 1], clamp);
  return <AbsoluteFill style={{ background: "#000" }}>
    <Shot id="s1" a={0} b={17.3} outTr="cut"><Shot1 /></Shot>
    <Shot id="s2" a={17.3} b={23.1} inTr="cut" outTr="cut"><Shot2 /></Shot>
    <Shot id="s3" a={23.1} b={26.25} inTr="cut" outTr="whip"><Shot3 /></Shot>
    <Shot id="s4" a={26.25} b={35.25} inTr="whip" outTr="zoom"><Shot4 /></Shot>
    <Shot id="s5" a={35.25} b={43.6} inTr="zoom" outTr="whip"><Shot5 /></Shot>
    <Shot id="s6" a={43.6} b={55.85} inTr="whip" outTr="whip"><Shot6 /></Shot>
    <Shot id="s7" a={55.85} b={SAMPLE_DURATION + 1} inTr="whip" dir={-1}><Shot7 /></Shot>
    <Finish />
    <AbsoluteFill style={{ background: "#000", opacity: fade }} />
    {!noAudio && <Audio src={staticFile(`${SLUG}/mix.wav`)} />}
  </AbsoluteFill>;
};
