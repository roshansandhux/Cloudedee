// ai-trillion-day: scenes A - trading floor (cold open + crash day + ending), title card, AI club, the bill, Oracle.
import React from "react";
import { AbsoluteFill, Easing, interpolate, spring } from "remotion";
import { Cam, clamp, Depth, Flash, FreezeLook, K, prog, S, useSec } from "../../styles/stickstory/core";
import { Character, usePose2, useExpr2, P2 } from "../../styles/stickstory/rig2";
import { HandArrow, HandText, Particles, Shock, Sparkle, Tag } from "../../styles/stickstory/fx";
import { RingBox } from "../../styles/stickstory/fx2";
import { Badge, C, Calendar, Chip, DANCER, DataCenter, Glow, INK, Label, LineDraw, Money, MoneyBag, rnd, SellButton, Slam, StageBg, T, T2, Ticker, TRADER, W } from "./kit";

// extra poses for this video
Object.assign(P2, {
  armsUp: { ls: 168, le: 6, rs: 168, re: 6, lh: "open", rh: "open", dy: -6 },
  dance1: { ls: 150, le: 30, rs: 40, re: -90, tilt: 6, dy: -4, lh: "fist", rh: "fist" },
  dance2: { ls: 40, le: -90, rs: 150, re: 30, tilt: -6, dy: 2, lh: "fist", rh: "fist" },
  holdCup: { ls: 14, le: -10, rs: 40, re: -120, lookX: 0.3, rh: "fist" },
  facepalm: { ls: 14, le: -10, rs: 150, re: -150, tilt: 6, dy: 6, rh: "open" },
  phone: { ls: 14, le: -10, rs: 150, re: -160, tilt: -5, lookX: 0.2, rh: "fist" },
  present: { ls: 14, le: -10, rs: 70, re: -30, rh: "open", lookX: 0.6 },
  think: { ls: 14, le: -10, rs: 140, re: -150, lookY: -0.4, lookX: 0.4, tilt: 4, rh: "fist" },
  sit: { ls: 20, le: -40, rs: 20, re: -40, dy: 4 },
});

// ================= TRADING FLOOR =================
const Board: React.FC<{ red: number; big?: React.ReactNode }> = ({ red, big }) => {
  const { s } = useSec(); const col = red > 0.5 ? C.red : C.green;
  const rows = ["NASDAQ 100", "S&P 500", "NVIDIA", "AMD", "CHIPS INDEX"]; const vals = [-6.36, -4.4, -9.3, -17.3, -12.3];
  return <div style={{ position: "absolute", left: 260, top: 70, width: 1400, height: 400, borderRadius: 26, background: "linear-gradient(#0a0d16,#04060b)", border: "10px solid #1b2130", boxShadow: `0 0 80px ${col}33, inset 0 0 40px #000`, overflow: "hidden" }}>
    <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(0deg, rgba(255,255,255,0.03) 0 2px, transparent 2px 6px)" }} />
    {big ?? rows.map((r, i) => { const v = red > 0.5 ? vals[i] * Math.min(1, red * 1.2) : 0.4 + i * 0.3 + Math.sin(s * 2 + i) * 0.1; const up = v >= 0;
      return <div key={r} style={{ position: "absolute", left: 40, top: 26 + i * 74, width: 1300, display: "flex", justifyContent: "space-between", fontFamily: S.bold, fontWeight: 900, fontSize: 50, color: up ? C.green : C.red, textShadow: `0 0 14px ${up ? C.green : C.red}` }}>
        <span style={{ color: "#dfe6f5" }}>{r}</span><span>{up ? "▲ +" : "▼ "}{v.toFixed(2)}%</span></div>; })}
  </div>;
};
const Desk: React.FC = () => <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
  <defs><linearGradient id="dk" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3a3f4f" /><stop offset="100%" stopColor="#161922" /></linearGradient></defs>
  <path d="M-200,820 L2120,820 L2120,1300 L-200,1300Z" fill="url(#dk)" stroke={INK} strokeWidth={8} />
  <rect x={-200} y={812} width={2320} height={22} fill="#596075" stroke={INK} strokeWidth={6} />
  {[300, 1380].map((x, i) => <g key={i}><rect x={x} y={600} width={300} height={190} rx={12} fill="#0b0f18" stroke={INK} strokeWidth={8} /><rect x={x + 130} y={790} width={40} height={30} fill="#262a36" stroke={INK} strokeWidth={6} /></g>)}
</svg>;
const MonitorGlow: React.FC<{ red: number }> = ({ red }) => { const { s } = useSec(); const col = red > 0.5 ? C.red : C.green;
  return <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>{[300, 1380].map((x, i) =>
    <g key={i}><polyline points={Array.from({ length: 14 }, (_, j) => `${x + 20 + j * 20},${700 + Math.sin(j * 0.9 + i + s * (red > 0.5 ? 0 : 1)) * 22 + (red > 0.5 ? j * 5 : -j * 3)}`).join(" ")} fill="none" stroke={col} strokeWidth={6} style={{ filter: `drop-shadow(0 0 6px ${col})` }} /></g>)}</svg>; };
const Crowd: React.FC<{ red: number }> = ({ red }) => { const { s } = useSec();
  return <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>{Array.from({ length: 14 }, (_, i) => { const x = 40 + i * 140 + (i % 2) * 30; const y = 640 + (i % 2) * 20; const bob = Math.sin(s * (red > 0.5 ? 9 : 2) + i) * (red > 0.5 ? 6 : 2);
    return <g key={i} transform={`translate(${x},${y + bob})`} opacity={0.55}><circle cx={0} cy={-60} r={34} fill="#1a1f2c" /><path d="M-50,40 Q-48,-20 0,-22 Q48,-20 50,40Z" fill="#1a1f2c" />
      {red > 0.5 && i % 3 === 0 && <rect x={34} y={-110} width={14} height={60} rx={7} fill="#1a1f2c" transform={`rotate(${-20 + Math.sin(s * 8 + i) * 25} 40 -50)`} />}</g>; })}</svg>; };

/** the whole trading floor world; part 1 cold open, 2 crash day, 3 ending */
const Floor: React.FC<{ part: 1 | 2 | 3; red: number; big?: React.ReactNode; poseKeys: { t: number; p: string; stiff?: number }[]; exprKeys: Parameters<typeof useExpr2>[0]; cupFall?: [number, number, number]; children?: React.ReactNode }> = ({ red, big, poseKeys, exprKeys, cupFall, children }) => {
  const { s } = useSec(); const { pose, impact } = usePose2(poseKeys); const expr = useExpr2(exprKeys);
  // cup: in hand until cupFall[0]; falls; frozen between cupFall[1]..; lands at cupFall[2]
  let cup: React.ReactNode = null;
  if (cupFall) { const [a, fz, land] = cupFall; const u = s < a ? 0 : s < fz ? (s - a) / (fz - a) * 0.45 : s < land - 0.35 ? 0.45 : interpolate(s, [land - 0.35, land], [0.45, 1], clamp);
    if (s >= a) { const x = 1120 + u * 60, y = 640 + u * 190; cup = <g transform={`translate(${x},${y}) rotate(${u * 160})`}>{u < 1 ? <><path d="M-26,-36 L26,-36 L20,34 L-20,34Z" fill="#f4f0e6" stroke={INK} strokeWidth={6} /><rect x={-28} y={-12} width={56} height={22} fill="#b9773e" stroke={INK} strokeWidth={4} />
      {u > 0.02 && u < 1 && <g>{[0, 1, 2, 3].map((j) => <circle key={j} cx={-30 - j * 16} cy={-40 - j * 12} r={9 - j * 1.5} fill="#7a4a22" opacity={0.85} />)}</g>}</> :
      <g transform="rotate(-160)">{[0, 1, 2, 3, 4, 5].map((j) => <ellipse key={j} cx={-60 + j * 26} cy={10 + (j % 2) * 8} rx={20} ry={7} fill="#7a4a22" />)}</g>}</g>; } }
  return <>
    <div style={{ position: "absolute", left: -400, top: -300, width: 2720, height: 1680, background: "radial-gradient(ellipse at 50% 20%, #1b2440 0%, #0a0d18 55%, #04050a 100%)" }} />
    <Depth d={1.8}><div style={{ position: "absolute", left: -300, top: 30, width: 2520, height: 520, background: "repeating-linear-gradient(90deg, #121828 0 180px, #0e1322 180px 190px)", opacity: 0.8 }} /></Depth>
    <Depth d={1.25}><Board red={red} big={big} /></Depth>
    <Depth d={1.25}><Glow x={960} y={300} w={1900} h={900} color={red > 0.5 ? C.red : C.green} o={0.2} /></Depth>
    <Ticker y={505} red={red} speed={red > 0.5 ? 220 : 110} />
    <Depth d={1.08}><Crowd red={red} /></Depth>
    <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
      <Character id="trader" x={960} y={600} R={96} L={TRADER} pose={pose} impact={impact} expr={expr} sweat={red > 0.5} clipY={822}
        prop={s < (cupFall?.[0] ?? -1) ? <g transform="translate(0,-30)"><path d="M-22,-30 L22,-30 L17,28 L-17,28Z" fill="#f4f0e6" stroke={INK} strokeWidth={5} /><rect x={-23} y={-10} width={46} height={18} fill="#b9773e" stroke={INK} strokeWidth={4} /></g> : undefined} />
    </svg>
    <Desk /><MonitorGlow red={red} />
    <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>{cup}</svg>
    {children}
  </>;
};

// ---------- Shot: cold open (paras 0-3) ----------
export const ColdOpen: React.FC = () => {
  const { s, f } = useSec(); const flip = W(1, "four");
  const red = s >= flip ? 1 : 0; const fz0 = W(1, "gone") - 0.1, fz1 = fz0 + 0.9;
  const cam: K[] = [{ t: 0, x: 960, y: 470, z: 1.0 }, { t: T(1) - 0.2, x: 960, y: 420, z: 1.12 }, { t: fz0 - 0.4, x: 1100, y: 640, z: 1.9 }, { t: fz1, x: 1100, y: 640, z: 1.95 }, { t: T(2) + 0.4, x: 960, y: 460, z: 1.0 }, { t: T(3), x: 960, y: 470, z: 1.04 }];
  const hand = (i: number) => { const ph = (s * 3 + rnd(`h${i}`) * 2) % 1; return ph < 0.25 ? ph / 0.25 : 1 - (ph - 0.25) / 0.75; };
  return <AbsoluteFill style={{ background: "#05060b" }}>
    <Cam keys={cam} shake={[{ t: flip, amp: 14 }]}>
      <div style={{ filter: s > fz0 && s < fz1 ? "saturate(0.55)" : undefined }}>
        <Floor part={1} red={red} cupFall={[flip + 0.1, fz0, fz1 + 0.35]}
          poseKeys={[{ t: 0, p: "holdCup" }, { t: flip, p: "recoil", stiff: 260 }, { t: flip + 0.7, p: "headGrab" }, { t: T(2), p: "shrug" }]}
          exprKeys={[{ t: 0, e: "happy" }, { t: flip - 0.05, e: "shock" }, { t: T(2), e: "worried" }]} />
      </div>
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}><RingBox x={1080} y={670} w={110} h={110} t={fz0 + 0.05} pad={4} sw={6} /></svg>
      <Label x={1230} y={600} t={fz0 + 0.25} t2={fz1} text="$2.5 TRILLION… GONE" size={42} />
    </Cam>
    <FreezeLook t={fz0} t2={fz1} />
    <Tag x={70} y={80} text="THURSDAY, NOV 5, 2026" sub="NEW YORK · 9:30 AM" t={0.3} cps={20} color={C.green} size={38} />
    {s > T(1) && s < T(2) && <div style={{ position: "absolute", left: 960, top: 800, transform: "translateX(-50%)", fontFamily: S.bold, fontWeight: 900, fontSize: 92, color: C.red, WebkitTextStroke: "8px #000", paintOrder: "stroke fill", textShadow: `0 0 30px ${C.red}` }}>
      −<Money from={0} to={2500000000000} t={W(1, "about")} d={1.6} /></div>}
    {/* no hack / no war / no bankruptcy */}
    {s > T(2) && s < T(3) && <AbsoluteFill style={{ background: "rgba(5,6,11,0.72)" }}>
      {[["HACK", W(2, "hack")], ["WAR", W(2, "war")], ["BANKRUPTCY", W(2, "bankruptcy")]].map(([w, t], i) => { const p = prog(s, t as number, 0.25); const x = prog(s, (t as number) + 0.3, 0.25);
        return <div key={w as string} style={{ position: "absolute", left: 300 + i * 480, top: 420, width: 400, textAlign: "center", opacity: p, transform: `scale(${0.6 + 0.4 * p})` }}>
          <div style={{ fontFamily: S.hand, fontWeight: 700, fontSize: 40, color: "#9fb3d9" }}>NO</div>
          <div style={{ fontFamily: S.bold, fontWeight: 900, fontSize: i === 2 ? 62 : 86, color: "#fff" }}>{w}</div>
          <svg width={400} height={200} style={{ position: "absolute", left: 0, top: 10, overflow: "visible" }}><path d="M60,30 L340,170 M340,30 L60,170" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - x} stroke={C.red} strokeWidth={16} strokeLinecap="round" style={{ filter: `drop-shadow(0 0 8px ${C.red})` }} /></svg>
        </div>; })}
    </AbsoluteFill>}
    {/* everyone presses SELL */}
    {s >= T(3) && <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, #2a0d10, #07040a 70%)" }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {Array.from({ length: 18 }, (_, i) => { const col = i % 6, row = Math.floor(i / 6); const x = 220 + col * 296 + (row % 2) * 60, y = 330 + row * 280; const pr = hand(i); const sc = 0.55 + row * 0.08;
          return <g key={i} transform={`translate(${x},${y}) scale(${sc})`} opacity={prog(s, T(3) + i * 0.04, 0.2)}><SellButton r={110} press={pr} /><g transform={`translate(${20},${-30 - (1 - pr) * 90})`}><g transform="rotate(8)"><use /></g></g>
            <g transform={`translate(20,${-36 - (1 - pr) * 90})`}><rect x={-26} y={-220} width={52} height={190} rx={20} fill={["#2f3b57", "#5a3bb8", "#0f9d8a", "#8a3a2a"][i % 4]} stroke={INK} strokeWidth={7} /><ellipse cx={0} cy={-20} rx={36} ry={30} fill={["#f2b886", "#a86d45", "#d9a072", "#6e4128"][i % 4]} stroke={INK} strokeWidth={7} /></g></g>; })}
      </svg>
      <Slam x={960} y={150} t={W(3, "sell") - 0.05} text="SELL." size={150} rot={-4} />
    </AbsoluteFill>}
  </AbsoluteFill>;
};

// ---------- Shot: crash day (paras 44-53) ----------
export const CrashDay: React.FC = () => {
  const { s } = useSec(); const bell = T(44) + 0.6; const red = s >= W(45, "selling") ? 1 : 0;
  const cam: K[] = [{ t: T(44) - 0.3, x: 960, y: 520, z: 0.95 }, { t: T(45), x: 960, y: 420, z: 1.05 }, { t: T(45) + 1.5, x: 960, y: 300, z: 1.35 }, { t: T(46) - 0.2, x: 960, y: 300, z: 1.38 }];
  const inChips = s >= T(46) && s < T(51); const inClose = s >= T(51);
  return <AbsoluteFill style={{ background: "#05060b" }}>
    <Cam keys={cam} shake={[{ t: W(45, "selling"), amp: 10 }]}>
      <Floor part={2} red={red} poseKeys={[{ t: 0, p: "sit" }, { t: W(45, "selling"), p: "recoil", stiff: 250 }, { t: W(45, "stop"), p: "headGrab" }]} exprKeys={[{ t: 0, e: "focused" }, { t: W(45, "selling"), e: "shock" }, { t: W(45, "stop"), e: "worried" }]} />
    </Cam>
    <Tag x={70} y={80} text="NOV 5 · OPENING BELL" t={T(44) + 0.2} cps={20} color={C.gold} size={38} />
    {s > bell - 0.1 && s < bell + 0.8 && <svg width={1920} height={1080} style={{ position: "absolute" }}><Shock x={960} y={300} t={bell} r={700} color={C.gold} /></svg>}
    {/* chip dominoes stage (46-50) */}
    {inChips && <ChipRow />}
    {inClose && <CloseCard />}
  </AbsoluteFill>;
};
const ChipRow: React.FC = () => {
  const { s, f, fr, fps } = useSec();
  const items = [{ n: "NVIDIA", v: "−9.3%", t: W(46, "nvidia"), c: C.green }, { n: "AMD", v: "≈ −17%", t: W(47, "amd"), c: "#ff6b3d" }, { n: "CHIP INDEX", v: "−12.3%", t: W(48, "index"), c: C.cyan }];
  const clouds = s >= T(49); const walk = prog(s, W(50, "choose"), 1.2, Easing.inOut(Easing.cubic));
  return <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 30%, #2a0d14 0%, #0b0508 60%, #030203 100%)" }}>
    <svg width={1920} height={1080} style={{ position: "absolute" }}><Particles w={1920} h={1080} n={40} color="rgba(255,80,60,0.35)" seed="cr" rise={-30} />
      <rect x={0} y={820} width={1920} height={260} fill="url(#flr)" /><defs><linearGradient id="flr" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2a1216" /><stop offset="100%" stopColor="#050203" /></linearGradient></defs>
      {!clouds && items.map((it, i) => { const fall = f >= fr(it.t) ? spring({ frame: f - fr(it.t), fps, config: { damping: 9, stiffness: 120 } }) : 0; const x = 420 + i * 540;
        return <g key={i} transform={`translate(${x},${820 - 160 + fall * 70}) rotate(${fall * (i === 1 ? 28 : 14)})`}><Chip w={240} color={it.c} label={it.n === "CHIP INDEX" ? "SOX" : it.n === "NVIDIA" ? "NVDA" : "AMD"} crack={prog(s, it.t + 0.1, 0.35)} /></g>; })}
      {clouds && ["MICROSOFT", "ALPHABET", "AMAZON", "META"].map((n, i) => { const x = 360 + i * 400 + (i === 3 ? walk * 260 : 0); const wob = Math.sin(s * 6 + i) * 3 * (1 - walk);
        return <g key={n} transform={`translate(${x},840) rotate(${wob})`} opacity={prog(s, T(49) + i * 0.15, 0.3)}><g transform="scale(0.55)"><DataCenter w={520} glow={["#47d7ff", "#ffc23d", "#ff9f40", "#3d7bff"][i]} /></g>
          <g transform="translate(0,-170)"><Badge name={n} color="#1b2233" w={230} h={58} /></g>
          {i === 3 && walk > 0 && walk < 1 && <g>{[0, 1].map((j) => <rect key={j} x={-50 + j * 70} y={-6} width={26} height={30 + Math.sin(s * 18 + j * 3) * 10} rx={10} fill="#1b2233" stroke={INK} strokeWidth={5} />)}</g>}</g>; })}
    </svg>
    {!clouds && items.map((it, i) => <div key={i}><Tag x={240 + i * 540} y={240} text={it.n} sub={it.v} t={it.t} cps={22} color={C.red} size={46} /></div>)}
    {s > W(46, "single") && s < T(47) && <Label x={330} y={880} t={W(46, "single")} text="2026 gains: wiped out" size={40} />}
    {s > W(47, "even") && !clouds && <Label x={820} y={880} t={W(47, "even")} text="…but sales +45% to $13.4B!" size={40} color={C.gold} />}
    {clouds && <Tag x={70} y={80} text="CLOUD GIANTS" sub="ONLY −2% TO −4%" t={W(49, "big")} cps={22} color={C.cyan} size={44} />}
    {clouds && <Label x={1200} y={260} t={W(50, "choose")} text="they choose where to build →" size={40} />}
  </AbsoluteFill>;
};
const CloseCard: React.FC = () => {
  const { s } = useSec(); const t3 = T(53);
  return <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, #3a0b0e 0%, #0c0406 65%, #030102 100%)" }}>
    <svg width={1920} height={1080} style={{ position: "absolute" }}><Particles w={1920} h={1080} n={50} color="rgba(255,80,60,0.4)" seed="cl" rise={-40} /><Shock x={960} y={470} t={T(51) + 0.2} r={900} color={C.red} /></svg>
    <Tag x={70} y={80} text="4:00 PM · CLOSING BELL" t={T(51)} cps={20} color={C.red} size={38} />
    {s < T(52) && <><Slam x={960} y={420} t={T(51) + 0.2} text="NASDAQ-100  −6.36%" size={130} rot={-3} />
      <Label x={960} y={560} t={W(51, "worst")} center text="worst day since March 2020" size={56} /></>}
    {s >= T(52) && s < t3 && <><div style={{ position: "absolute", left: 960, top: 300, transform: "translateX(-50%)", fontFamily: S.bold, fontWeight: 900, fontSize: 150, color: C.red, WebkitTextStroke: "10px #000", paintOrder: "stroke fill", textShadow: `0 0 40px ${C.red}`, whiteSpace: "nowrap" }}>
      −$<Money from={0} to={2.5} t={T(52)} d={1} pre="" dec={1} /> TRILLION</div>
      <Label x={960} y={500} t={T(52) + 0.6} center text="in one session (Nasdaq-100)" size={50} />
      <Tag x={620} y={640} text="WHOLE S&P 500 ≈ $3 TRILLION" sub="REUTERS" t={W(52, "count")} cps={24} color={C.gold} size={40} /></>}
    {s >= t3 && <ClockMoney />}
  </AbsoluteFill>;
};
const ClockMoney: React.FC = () => { const { s } = useSec(); const t = T(53);
  return <AbsoluteFill>
    <svg width={1920} height={1080} style={{ position: "absolute" }}>
      <g transform="translate(620,560)"><circle r={250} fill="#f4f0e6" stroke={INK} strokeWidth={12} /><circle r={250} fill="none" stroke={C.red} strokeWidth={6} opacity={0.5} />
        {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-5} y={-235} width={10} height={i % 3 ? 22 : 40} fill={INK} transform={`rotate(${i * 30})`} />)}
        <rect x={-7} y={-200} width={14} height={210} rx={7} fill={INK} transform={`rotate(${s * 360})`} /><rect x={-9} y={-130} width={18} height={140} rx={9} fill={INK} transform={`rotate(${s * 30})`} /><circle r={18} fill={C.red} stroke={INK} strokeWidth={6} />
        {Array.from({ length: 10 }, (_, i) => { const u = ((s - t) * 0.9 + i / 10) % 1; const a = i * 0.63 + 0.3; return <g key={i} transform={`translate(${Math.cos(a) * (250 + u * 500)},${Math.sin(a) * (250 + u * 320) - u * 80}) rotate(${u * 300})`} opacity={(1 - u) * prog(s, t, 0.3)}>
          <rect x={-40} y={-20} width={80} height={40} rx={6} fill="#8ad36a" stroke={INK} strokeWidth={4} /><text x={0} y={10} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={24} fill="#1d4a12">$</text></g>; })}
      </g>
    </svg>
    <div style={{ position: "absolute", left: 1000, top: 380, fontFamily: S.bold, fontWeight: 900, fontSize: 110, color: "#fff", WebkitTextStroke: "8px #000", paintOrder: "stroke fill", lineHeight: 1 }}>$100M+</div>
    <Label x={1010} y={510} t={t + 0.4} text="every second the market was open" size={44} />
    <Label x={1010} y={580} t={t + 1.2} text="$2.5T ÷ 23,400 s ≈ $107M" size={34} color="#9fb3d9" />
  </AbsoluteFill>; };

// ---------- Shot: ending on the floor (paras 107-112) ----------
export const Ending: React.FC = () => {
  const { s } = useSec(); const t0 = T(107);
  const cam: K[] = [{ t: t0 - 0.3, x: 1150, y: 720, z: 2.0 }, { t: t0 + 2.4, x: 1150, y: 720, z: 2.05 }, { t: T(108) - 0.1, x: 960, y: 520, z: 1.0 }];
  const jenga = s >= T(108); const receipt = s >= T(110); const sub = s >= T(111);
  return <AbsoluteFill style={{ background: "#05060b" }}>
    {!jenga && <Cam keys={cam}><Floor part={3} red={1} cupFall={[t0 - 5, t0 - 4, t0 + 0.9]} poseKeys={[{ t: 0, p: "slump" }]} exprKeys={[{ t: 0, e: "sad" }]} /></Cam>}
    {!jenga && <svg width={1920} height={1080} style={{ position: "absolute" }}><Shock x={1100} y={900} t={t0 + 0.9} r={300} color="#b9773e" /></svg>}
    {!jenga && <Tag x={70} y={80} text="NOV 5" sub="$2.5 TRILLION IN ONE DAY" t={t0 + 0.2} cps={20} color={C.red} size={40} />}
    {jenga && !sub && <Jenga receipt={receipt} />}
    {sub && <Subscribe />}
  </AbsoluteFill>;
};
const Jenga: React.FC<{ receipt: boolean }> = ({ receipt }) => {
  const { s } = useSec(); const t = T(108); const labels = ["BORROWED MONEY", "WEAK PHONES", "ELECTION", "HUGE BILL"];
  const pull = prog(s, W(108, "pull"), 0.6, Easing.in(Easing.cubic)); const wob = s > W(108, "pull") + 0.5 ? Math.sin(s * 9) * 3 * Math.max(0, 1 - (s - W(108, "pull") - 0.5) / 4) : 0;
  return <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #1d1838 0%, #08070f 70%)" }}>
    <svg width={1920} height={1080} style={{ position: "absolute" }}>
      <ellipse cx={960} cy={960} rx={500} ry={50} fill="rgba(0,0,0,0.5)" />
      <g transform={`rotate(${wob} 960 950)`}>{Array.from({ length: 10 }, (_, i) => { const y = 950 - (i + 1) * 62; const ap = prog(s, t + i * 0.12, 0.3, Easing.out(Easing.back(1.4)));
        const isPull = i === 2; const dx = isPull ? pull * 900 : 0;
        return <g key={i} transform={`translate(${960 + dx},${y + (1 - ap) * -300})`} opacity={ap}><rect x={-300} y={0} width={600} height={58} rx={8} fill={["#c98a4b", "#b97a3e", "#d89a5c"][i % 3]} stroke={INK} strokeWidth={6} />
          <rect x={-292} y={4} width={584} height={12} rx={4} fill="rgba(255,255,255,0.18)" />
          {i % 2 === 1 && i < 9 && <text x={0} y={42} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={38} fill={INK}>{labels[(i - 1) / 2]}</text>}</g>; })}</g>
    </svg>
    <Tag x={70} y={80} text="NOT ONE VILLAIN" sub="A STACK" t={t + 0.3} cps={20} color={C.gold} size={40} />
    {s > T(109) && !receipt && <Label x={960} y={140} t={T(109)} center text="the AI boom isn't over…" size={54} />}
    {receipt && <Receipt t={T(110)} />}
  </AbsoluteFill>;
};
const Receipt: React.FC<{ t: number }> = ({ t }) => { const { s } = useSec(); const u = prog(s, t, 0.7, Easing.out(Easing.cubic));
  return <AbsoluteFill style={{ background: `rgba(0,0,0,${0.55 * u})` }}>
    <div style={{ position: "absolute", left: 660, top: -900 + u * 980, width: 600, height: 860, background: "#f7f3ea", border: "6px solid #17110d", boxShadow: "0 30px 60px rgba(0,0,0,0.6)", fontFamily: S.bold, color: INK, padding: 40, boxSizing: "border-box" }}>
      <div style={{ textAlign: "center", fontWeight: 900, fontSize: 40 }}>AI BOOM, INC.</div><div style={{ textAlign: "center", fontFamily: S.hand, fontSize: 26 }}>receipt #2026</div>
      {[["CHIPS", "$$$$"], ["DATA CENTERS", "$$$$"], ["POWER", "$$$"], ["DEBT INTEREST", "$$"]].map(([a, b]) => <div key={a} style={{ display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: 32, marginTop: 30, borderBottom: "3px dashed #999", paddingBottom: 8 }}><span>{a}</span><span>{b}</span></div>)}
      <div style={{ marginTop: 50, fontWeight: 900, fontSize: 40, display: "flex", justifyContent: "space-between" }}><span>TOTAL</span><span>≈ $800B / yr</span></div>
      <div style={{ marginTop: 60, textAlign: "center", fontWeight: 900, fontSize: 92, color: C.red, transform: `rotate(-8deg) scale(${interpolate(s, [t + 0.8, t + 0.95, t + 1.1], [0, 1.2, 1], clamp)})` }}>WHO PAYS?</div>
    </div></AbsoluteFill>; };
const Subscribe: React.FC = () => { const { s, f, fr, fps } = useSec(); const t = T(111); const p = spring({ frame: f - fr(t), fps, config: { damping: 10, stiffness: 150 } }); const click = s > t + 1.6;
  return <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, #1d1838 0%, #06050b 70%)" }}>
    <svg width={1920} height={1080} style={{ position: "absolute" }}><Particles w={1920} h={1080} n={60} color="rgba(155,107,255,0.45)" seed="sub" rise={30} /></svg>
    <div style={{ position: "absolute", left: 960, top: 470, transform: `translate(-50%,-50%) scale(${p * (click ? 0.94 : 1)})`, padding: "36px 90px", borderRadius: 24, background: click ? "#2a2a33" : "#ff2d2d", border: "8px solid #17110d", fontFamily: S.bold, fontWeight: 900, fontSize: 80, color: "#fff", boxShadow: "0 16px 0 #17110d" }}>{click ? "SUBSCRIBED ✓" : "SUBSCRIBE"}</div>
    <Label x={960} y={600} t={t + 0.5} center text="this story is far from finished" size={50} />
    <div style={{ position: "absolute", left: 0, bottom: 60, width: 1920, textAlign: "center", fontFamily: S.hand, fontWeight: 700, fontSize: 34, color: "#9fb3d9", opacity: prog(s, T(112), 0.4) }}>For information only · not financial advice · sources in the description</div>
  </AbsoluteFill>; };

// ---------- Title card (paras 4-5) ----------
export const TitleCard: React.FC = () => {
  const { s } = useSec(); const t = T(4); const tt = W(4, "was"); const rw = T(5);
  return <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 55%, #140b0b 0%, #050304 70%)" }}>
    <svg width={1920} height={1080} style={{ position: "absolute" }}><Particles w={1920} h={1080} n={60} color="rgba(255,90,70,0.45)" seed="tc" rise={50} /></svg>
    {s < tt && <HandText x={960} y={460} text="So what really happened?" t={t} wps={4} size={86} align="center" />}
    {s >= tt && s < rw && <><div style={{ position: "absolute", left: 960, top: 380, transform: `translate(-50%,-50%) scale(${interpolate(s, [tt, tt + 0.15, tt + 0.3], [0.4, 1.1, 1], clamp)})`, textAlign: "center", fontFamily: S.bold, fontWeight: 900, lineHeight: 0.95 }}>
      <div style={{ fontSize: 120, color: "#fff", WebkitTextStroke: "8px #000", paintOrder: "stroke fill" }}>THE DAY AI LOST</div>
      <div style={{ fontSize: 210, color: C.red, WebkitTextStroke: "12px #000", paintOrder: "stroke fill", textShadow: `0 0 50px ${C.red}` }}>$2.5 TRILLION</div></div>
      <Label x={960} y={640} t={W(4, "bubble")} center text="bubble popping… or expensive panic?" size={54} color={C.gold} /></>}
    {s >= rw && <><div style={{ position: "absolute", left: 960, top: 420, transform: "translate(-50%,-50%)", fontFamily: S.bold, fontWeight: 900, fontSize: 160, color: "#fff", opacity: 0.85 + 0.15 * Math.sin(s * 20) }}>◀◀ REWIND</div>
      <Calendar x={960} y={720} t={rw + 0.1} t2={rw + 0.9} month="NOV" day="5" w={180} /><Calendar x={960} y={720} t={rw + 1.0} t2={rw + 1.8} month="OCT" day="1" w={180} color={C.violet} /><Calendar x={960} y={720} t={rw + 1.9} month="2023" day="AI" w={180} color={C.green} /></>}
    <Flash t={tt} d={0.3} color="255,120,100" max={0.5} />
  </AbsoluteFill>;
};

// ================= AI CLUB (paras 6-11, 24 crack, 64 dance floor) =================
export const Club: React.FC<{ mode: "party" | "crack" | "fall" }> = ({ mode }) => {
  const { s } = useSec(); const t0 = mode === "party" ? T(6) : mode === "crack" ? T(24) : T(64);
  const receipt = mode === "party" ? prog(s, W(11, "bill") - 0.3, 1.0) : 0; const worried = mode !== "party" ? 0 : s > T(11) ? 1 : 0;
  const fallT = mode === "fall" ? W(64, "trips") : 1e9;
  const cam: K[] = mode === "party" ? [{ t: T(6) - 0.3, x: 960, y: 560, z: 1.0 }, { t: T(8) - 0.2, x: 960, y: 520, z: 1.06 }, { t: T(8) + 0.4, x: 1500, y: 470, z: 1.55 }, { t: T(10) - 0.2, x: 1490, y: 470, z: 1.6 }, { t: T(10) + 0.4, x: 960, y: 540, z: 1.0 }, { t: T(11) + 0.4, x: 960, y: 600, z: 1.08 }]
    : mode === "crack" ? [{ t: t0 - 0.3, x: 960, y: 700, z: 1.25 }, { t: T2(24), x: 960, y: 760, z: 1.45 }] : [{ t: t0 - 0.3, x: 960, y: 560, z: 1.05 }, { t: T2(64), x: 960, y: 620, z: 1.2 }];
  const crack = mode === "crack" ? prog(s, t0 + 0.3, 0.8) : mode === "fall" ? 1 : 0;
  return <AbsoluteFill style={{ background: "#08041a" }}>
    <Cam keys={cam} shake={mode === "fall" ? [{ t: fallT + 0.4, amp: 12 }] : []}>
      <div style={{ position: "absolute", left: -400, top: -300, width: 2720, height: 1680, background: "radial-gradient(ellipse at 50% 25%, #3a1d7a 0%, #150a35 50%, #05020f 100%)" }} />
      <Depth d={1.6}>{Array.from({ length: 6 }, (_, i) => <div key={i} style={{ position: "absolute", left: 100 + i * 330, top: -200, width: 60, height: 1200, background: `linear-gradient(${["#9b6bff", "#47d7ff", "#ff4fa3"][i % 3]}55, rgba(0,0,0,0))`, transform: `rotate(${Math.sin(s * 0.8 + i) * 18}deg)`, transformOrigin: "50% 0", filter: "blur(10px)" }} />)}</Depth>
      {/* neon sign + chart screen */}
      <Depth d={1.25}>
        <div style={{ position: "absolute", left: 160, top: 120, fontFamily: S.bold, fontWeight: 900, fontSize: 200, color: "#fff", textShadow: `0 0 20px ${C.violet}, 0 0 60px ${C.violet}`, opacity: 0.9 + 0.1 * Math.sin(s * 13) }}>AI</div>
        <div style={{ position: "absolute", left: 160, top: 330, fontFamily: S.hand, fontWeight: 700, fontSize: 44, color: C.cyan, textShadow: `0 0 16px ${C.cyan}` }}>the hottest trade on Earth</div>
        <div style={{ position: "absolute", left: 1080, top: 90, width: 760, height: 430, borderRadius: 18, background: "#060912", border: "10px solid #1b2130", boxShadow: `0 0 50px ${C.green}33` }}>
          <svg width={740} height={410} style={{ position: "absolute", left: 0, top: 0 }}>{mode === "party" ? <LineDraw pts={[[30, 380], [110, 350], [170, 360], [250, 300], [330, 310], [410, 240], [490, 220], [560, 150], [640, 110], [710, 40]]} t={T(6) + 0.2} d={2.4} color={C.green} fillTo={400} />
            : <LineDraw pts={[[30, 380], [250, 300], [490, 220], [640, 110], [710, 60]]} t={-10} d={0.1} color={C.green} fillTo={400} />}</svg>
          <div style={{ position: "absolute", left: 24, top: 14, fontFamily: S.bold, fontWeight: 900, fontSize: 30, color: "#dfe6f5" }}>AI STOCKS · 2023 → 2026</div>
        </div>
      </Depth>
      {/* trophy chip on a pedestal */}
      {mode === "party" && <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        {s > T(8) - 0.1 && <g transform={`translate(1500,${700 - prog(s, T(8), 0.5, Easing.out(Easing.back(1.5))) * 140})`}><path d="M-120,250 L120,250 L90,120 L-90,120Z" fill="#2a2440" stroke={INK} strokeWidth={7} /><Chip w={170} color={C.green} label="NVDA" /></g>}
      </svg>}
      {mode === "party" && s > T(8) && s < T(10) && <div style={{ position: "absolute", left: 1355, top: 210, width: 290, height: 700, background: `linear-gradient(rgba(118,255,58,0.35), rgba(118,255,58,0))`, clipPath: "polygon(40% 0, 60% 0, 100% 100%, 0 100%)", mixBlendMode: "screen" }} />}
      {/* dancers */}
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        {[0, 1, 2, 3, 4].map((i) => <Dancer key={i} i={i} x={180 + i * 260 - (i > 2 ? 0 : 0)} worried={worried} fallT={fallT} />)}
        {/* floor + crack */}
        <path d="M-300,900 L2220,900 L2220,1400 L-300,1400Z" fill="#120a2a" stroke={INK} strokeWidth={6} />
        {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-300 + i * 220} y={900} width={210} height={140} fill={["#9b6bff", "#47d7ff", "#ff4fa3"][(i + Math.floor(s * 2)) % 3]} opacity={0.18} />)}
        {crack > 0 && <path d="M520,1060 L610,990 L580,960 L700,930 L680,905 L760,900" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - crack} stroke="#fff" strokeWidth={7} fill="none" strokeLinejoin="round" style={{ filter: "drop-shadow(0 0 8px #ff3b30)" }} />}
      </svg>
      {/* receipt rolling in */}
      {receipt > 0 && <div style={{ position: "absolute", left: 1220, top: 880 - 10, width: 220, height: 40 + receipt * 160, background: "repeating-linear-gradient(#f7f3ea 0 30px, #e9e3d4 30px 34px)", border: "5px solid #17110d", transform: `perspective(500px) rotateX(55deg)`, transformOrigin: "50% 0" }} />}
      {receipt > 0 && <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}><g transform={`translate(${1700 - receipt * 360},840)`}><circle r={46} fill="#2f3b57" stroke={INK} strokeWidth={6} /><rect x={-70} y={40} width={140} height={60} rx={20} fill="#f4f0e6" stroke={INK} strokeWidth={6} /><text x={0} y={-60} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={34} fill="#fff">the bill…</text></g></svg>}
    </Cam>
    {mode === "party" && <>
      <Tag x={70} y={80} text="2023 – 2026" sub="THE AI PARTY" t={T(6) + 0.1} cps={18} color={C.violet} size={40} />
      <Label x={110} y={880} t={W(7, "jumped")} t2={T(8)} text={'say "AI" → stock jumps'} size={46} />
      {s > T(9) && s < T(10) && <><Slam x={960} y={240} t={W(9, "five") - 0.05} text="$5 TRILLION" color={C.green} size={140} rot={-4} />
        <Label x={960} y={340} t={W(9, "first")} center text="first company ever (Oct 2025)" size={46} /></>}
      <Calendar x={420} y={560} t={T(10)} t2={T(11) - 0.2} month="OCT" day="6" color={C.violet} />
      {s > T(10) && s < T(11) && <Tag x={620} y={470} text="NASDAQ RECORD HIGH" t={T(10) + 0.3} cps={22} color={C.green} size={44} />}
      {s > T(10) && s < T(11) && <svg width={1920} height={1080} style={{ position: "absolute" }}>{Array.from({ length: 50 }, (_, i) => { const u = (s - T(10)) * (0.5 + rnd(`c${i}`) * 0.6); return <rect key={i} x={rnd(`x${i}`) * 1920} y={-40 + u * 900} width={14} height={8} fill={["#ffc23d", "#76ff3a", "#47d7ff", "#ff4fa3"][i % 4]} transform={`rotate(${u * 600 + i * 40} ${rnd(`x${i}`) * 1920} ${-40 + u * 900})`} />; })}</svg>}
    </>}
    {mode === "crack" && <><Tag x={70} y={80} text="THE FIRST CRACK" t={t0 + 0.2} cps={20} color={C.red} size={40} /><Label x={960} y={960} t={W(24, "nobody")} center text="(almost nobody looked down)" size={46} /></>}
    {mode === "fall" && <Tag x={70} y={80} text="ONE TRIP…" sub="EVERYONE FALLS" t={t0 + 0.2} cps={20} color={C.red} size={40} />}
  </AbsoluteFill>;
};
const Dancer: React.FC<{ i: number; x: number; worried: number; fallT: number }> = ({ i, x, worried, fallT }) => {
  const { s } = useSec(); const beat = Math.floor(s * 2.1 + i * 0.5) % 2; const fall = prog(s, fallT + i * 0.12, 0.45, Easing.in(Easing.quad));
  const { pose, impact } = usePose2([{ t: -1, p: "dance1" }, { t: 0, p: beat ? "dance1" : "dance2" }]);
  const p2 = { ...pose, ...(beat ? P2.dance1 : P2.dance2), ...(worried ? P2.shrug : {}), ...(fall > 0.5 ? P2.recoil : {}) };
  const ex = { e: (fall > 0.2 ? "shock" : worried ? "worried" : beat ? "laugh" : "happy") as any, at: -9 };
  const bob = Math.abs(Math.sin(s * Math.PI * 2.1 + i)) * -18 * (1 - worried) * (1 - fall);
  return <g transform={`translate(${x + fall * 120},${560 + bob + fall * 200}) rotate(${fall * 70}) scale(0.78)`}><Character id={`dn${i}`} x={0} y={0} R={88} L={DANCER(i)} pose={p2} impact={impact} expr={ex} /></g>;
};

// ================= THE BILL (paras 12-19) + ORACLE (20-23) =================
export const Bill: React.FC = () => {
  const { s } = useSec();
  const cam: K[] = [{ t: T(12) - 0.3, x: 960, y: 560, z: 1.0 }, { t: T(14) - 0.2, x: 960, y: 540, z: 1.04 }, { t: T(15), x: 960, y: 540, z: 1.0 }, { t: T(17), x: 960, y: 540, z: 1.06 }];
  const dc = s < T(15); const meta = s >= T(15) && s < T(17); const borrow = s >= T(17);
  return <AbsoluteFill style={{ background: "#04030c" }}>
    <Cam keys={cam}>
      <StageBg hue="#16244a" floor="rgba(71,215,255,0.22)" />
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        {dc && <g transform={`translate(960,${860 + (1 - prog(s, T(12), 0.6, Easing.out(Easing.back(1.4)))) * 600})`}><DataCenter w={900} /></g>}
        {dc && <><HandArrow a={[420, 300]} c={[480, 420]} b={[600, 560]} t={W(12, "chips")} /><HandArrow a={[1500, 280]} c={[1440, 380]} b={[1300, 460]} t={W(12, "cooling")} /><HandArrow a={[1650, 600]} c={[1560, 640]} b={[1420, 700]} t={W(12, "power")} /></>}
        {meta && <MetaTower />}
        {borrow && <BorrowRow />}
      </svg>
      {dc && <><Label x={280} y={240} t={W(12, "chips")} text="CHIPS" size={52} color={C.green} /><Label x={1460} y={210} t={W(12, "cooling")} text="COOLING" size={52} color={C.cyan} /><Label x={1600} y={540} t={W(12, "power")} text="POWER" size={52} color={C.gold} /></>}
      {dc && s > T(13) && s < T(14) && <Slam x={960} y={230} t={T(13) + 0.2} text="$ $ $" color={C.gold} size={150} rot={-3} />}
      {dc && s >= T(14) && <><div style={{ position: "absolute", left: 960, top: 170, transform: "translateX(-50%)", fontFamily: S.bold, fontWeight: 900, fontSize: 130, color: C.gold, WebkitTextStroke: "8px #000", paintOrder: "stroke fill", textShadow: `0 0 30px ${C.gold}`, whiteSpace: "nowrap" }}>
        <Money from={0} to={720} t={W(14, "seven")} d={0.8} unit="B" />{s > W(14, "eight") ? <> – <Money from={720} to={815} t={W(14, "eight")} d={0.6} unit="B" /></> : null}</div>
        <Tag x={70} y={80} text="2026 AI SPENDING" sub="ESTIMATES · BIGGEST TECH COS" t={T(14)} cps={22} color={C.gold} size={40} />
        <Label x={960} y={330} t={W(14, "one year")} center text="…in ONE year" size={52} /></>}
    </Cam>
    {meta && <><Tag x={70} y={80} text="META" sub="2026 PLAN: $135B – $145B" t={T(15) + 0.1} cps={22} color="#3d7bff" size={44} /><Label x={1240} y={300} t={W(15, "double")} text="more than 2× last year" size={48} /></>}
    {meta && s >= T(16) && <><Slam x={1340} y={720} t={W(16, "minus")} text="−$2.1B" size={130} rot={-5} /><Label x={1150} y={810} t={W(16, "minus") + 0.3} text="free cash flow, last quarter" size={40} /></>}
    {borrow && s < T(18) && <HandText x={960} y={160} text="Where does the rest come from?" t={T(17)} wps={4} size={64} align="center" />}
    {borrow && s >= T(18) && s < T(19) && <Slam x={960} y={200} t={T(18)} text="BORROWING" size={150} color={C.gold} rot={-4} />}
    {borrow && s >= T(19) && <><Tag x={70} y={80} text="NEW DEBT IN 2026" sub="≈ 3× THE YEAR BEFORE" t={T(19)} cps={22} color={C.gold} size={40} />
      <div style={{ position: "absolute", left: 960, top: 170, transform: "translateX(-50%)", fontFamily: S.bold, fontWeight: 900, fontSize: 130, color: C.red, WebkitTextStroke: "8px #000", paintOrder: "stroke fill" }}>≈ <Money from={0} to={326} t={W(19, "three hundred")} d={0.8} unit="B" /></div></>}
  </AbsoluteFill>;
};
const MetaTower: React.FC = () => { const { s } = useSec(); const n = Math.floor(prog(s, T(15) + 0.2, 1.6) * 14); const wallet = s >= T(16); const flip = prog(s, W(16, "negative") - 0.3, 0.5);
  return <g>
    <ellipse cx={600} cy={900} rx={300} ry={36} fill="rgba(0,0,0,0.5)" />
    {Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(${600 + ((i % 4) - 1.5) * 120},${850 - Math.floor(i / 4) * 120})`}><MoneyBag r={58} color={i % 2 ? "#6fb4ff" : "#4f8ff0"} /></g>)}
    <g transform="translate(600,330)"><Badge name="META" color="#3d7bff" w={260} h={84} /></g>
    {wallet && <g transform={`translate(1340,560) scale(${1 - flip * 0.15},${1})`}><rect x={-170} y={-110} width={340} height={220} rx={26} fill={flip > 0.5 ? "#5a1a1a" : "#6b4423"} stroke={INK} strokeWidth={8} />
      <rect x={-170} y={-110} width={340} height={70} rx={26} fill={flip > 0.5 ? "#7a2020" : "#8a5a30"} stroke={INK} strokeWidth={8} />
      {flip > 0.5 && <><path d="M-60,-20 Q0,40 60,-20" fill="none" stroke="#ffb0aa" strokeWidth={8} /><circle cx={-90} cy={-60} r={8} fill="#ffb0aa" /><path d="M120,-150 q20,30 0,60" stroke="#9fb3d9" strokeWidth={5} fill="none" /></>}</g>}
  </g>; };
const BorrowRow: React.FC = () => { const { s } = useSec(); const names: [string, string][] = [["MICROSOFT", "#2b7fd8"], ["ALPHABET", "#e8453c"], ["AMAZON", "#ff9f40"], ["META", "#3d7bff"], ["ORACLE", "#c7261d"]];
  const showRow = s >= T(19); const teller = s >= T(18) && s < T(19);
  return <g>
    {teller && <g transform={`translate(960,${700 + (1 - prog(s, T(18), 0.4, Easing.out(Easing.back(1.5)))) * 400})`}><rect x={-260} y={-60} width={520} height={260} rx={16} fill="#2a3040" stroke={INK} strokeWidth={8} /><rect x={-170} y={-260} width={340} height={230} rx={8} fill="#f7f3ea" stroke={INK} strokeWidth={6} transform="rotate(-4)" />
      <text x={0} y={-200} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={42} fill={INK} transform="rotate(-4)">LOAN</text>{[0, 1, 2].map((j) => <rect key={j} x={-120} y={-160 + j * 40} width={240 - j * 40} height={12} rx={6} fill="#c9ccd6" transform="rotate(-4)" />)}</g>}
    {showRow && names.map(([n, c], i) => { const ap = prog(s, T(19) + 0.2 + i * 0.22, 0.4, Easing.out(Easing.back(1.6))); const x = 260 + i * 350;
      return <g key={n} transform={`translate(${x},${640 + (1 - ap) * 300})`} opacity={ap}><Badge name={n} color={c} w={300} h={80} />
        <g transform="translate(0,150) rotate(-5)"><rect x={-110} y={-60} width={220} height={120} rx={8} fill="#f7f3ea" stroke={INK} strokeWidth={6} /><text x={0} y={18} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={56} fill={C.red}>IOU</text></g></g>; })}
  </g>; };

export const OracleScene: React.FC = () => {
  const { s } = useSec(); const t0 = T(20); const wob = Math.sin(s * 3.2) * 4;
  const cam: K[] = [{ t: t0 - 0.3, x: 760, y: 540, z: 1.05 }, { t: T(22) - 0.2, x: 760, y: 520, z: 1.12 }, { t: T(22) + 0.4, x: 1300, y: 520, z: 1.25 }, { t: T(23) - 0.2, x: 1300, y: 520, z: 1.28 }, { t: T(23) + 0.4, x: 960, y: 540, z: 1.0 }];
  const ang = interpolate(s, [T(22) + 0.2, T(22) + 1.2], [-80, 38], { ...clamp, easing: Easing.out(Easing.back(1.4)) });
  return <AbsoluteFill style={{ background: "#0a0306" }}>
    <Cam keys={cam}>
      <StageBg hue="#4a1018" floor="rgba(255,59,48,0.2)" />
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        <g transform={`translate(700,880) rotate(${wob} 0 0)`}>
          {[-60, 60].map((x) => <g key={x}><line x1={x} y1={0} x2={x * 0.6} y2={-330} stroke="#8a8f9c" strokeWidth={10} />{[0, 1, 2, 3, 4].map((j) => <line key={j} x1={-60} y1={-40 - j * 66} x2={60} y2={-40 - j * 66} stroke="#8a8f9c" strokeWidth={7} />)}</g>)}
          <g transform="translate(0,-330)"><rect x={-190} y={-420} width={380} height={420} rx={10} fill="#c7261d" stroke={INK} strokeWidth={8} />
            {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-150 + (i % 3) * 110} y={-380 + Math.floor(i / 3) * 90} width={80} height={56} rx={6} fill="#ffd9a0" opacity={0.8} />)}
            <g transform="translate(0,-460)"><Badge name="ORACLE" color="#7a0e0a" w={300} h={74} /></g></g>
        </g>
        {/* rating gauge */}
        {s >= T(22) && <g transform="translate(1300,640)" opacity={prog(s, T(22), 0.3)}><path d="M-300,0 A300,300 0 0 1 300,0" fill="none" stroke="#2a2d36" strokeWidth={70} />
          {[["#2fbf4a", -180, -126], ["#a8d93a", -126, -90], ["#ffc23d", -90, -54], ["#ff7a2f", -54, -36], ["#ff3b30", -36, 0]].map(([c, a1, a2]) => { const r = 300; const p = (a: number) => [Math.cos((a as number) * Math.PI / 180) * r, Math.sin((a as number) * Math.PI / 180) * r];
            const [x1, y1] = p(a1 as number), [x2, y2] = p(a2 as number); return <path key={c as string} d={`M${x1},${y1} A${r},${r} 0 0 1 ${x2},${y2}`} fill="none" stroke={c as string} strokeWidth={60} />; })}
          {[["AAA", -165], ["A", -108], ["BBB", -72], ["JUNK", -18]].map(([l, a]) => <text key={l as string} x={Math.cos((a as number) * Math.PI / 180) * 390} y={Math.sin((a as number) * Math.PI / 180) * 390 + 12} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={34} fill="#dfe6f5">{l}</text>)}
          <g transform={`rotate(${ang})`}><path d="M-12,0 L0,-260 L12,0Z" fill="#fff" stroke={INK} strokeWidth={5} /></g><circle r={26} fill="#fff" stroke={INK} strokeWidth={6} /></g>}
        {s >= T(23) && <g transform="translate(1150,380)"><rect x={-20} y={-40} width={560} height={300} rx={14} fill="#07090f" stroke="#1b2130" strokeWidth={8} /><LineDraw pts={[[10, 90], [120, 70], [240, 100], [330, 80], [380, 210], [500, 230]]} t={T(23) + 0.1} d={1.0} color={C.red} fillTo={250} /></g>}
      </svg>
      <Calendar x={1320} y={330} t={W(21, "november")} t2={T(22) - 0.1} month="NOV" day="2" />
      {s > W(21, "twenty") && s < T(22) && <><Tag x={1120} y={540} text="$20B RAISE" sub="½ NEW SHARES · ½ NEW DEBT" t={W(21, "twenty")} cps={22} color={C.gold} size={46} /></>}
      {s > T(22) + 1.1 && s < T(23) && <Label x={1130} y={760} t={T(22) + 1.1} text="BBB-: one step above junk" size={46} color={C.gold} />}
      {s > T(23) && <Slam x={1620} y={720} t={W(23, "nine")} text="−9%" size={140} />}
    </Cam>
    <Tag x={70} y={80} text="ORACLE" sub="THE EXTREME CASE" t={t0 + 0.1} cps={20} color={C.red} size={44} />
  </AbsoluteFill>;
};
export { FreezeLook, Flash, Sparkle };
