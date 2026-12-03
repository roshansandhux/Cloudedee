// Chapter 7 - "How to get out of the trap" (six moves) + Chapter 8 - outro
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, staticFile } from "remotion";
import { clamp, Cam, eio, Flash, K, prog, S, Shot, useSec } from "../../styles/stickstory/core";
import { usePose2, useExpr2 } from "../../styles/stickstory/rig2";
import { HandText, Particles, Shock, Sparkle, Tag } from "../../styles/stickstory/fx";
import { Bakery, Card, chap, ChData, DarkStage, Laptop, Mug, Person, PCOL, SKINS, SLUG, Slam, Source, Stamp } from "./Kit";
import D7 from "./ch/ch7.json";
import D8 from "./ch/ch8.json";
const C = chap(D7 as ChData); const { T, L, Wd } = C;
export const CH7_DUR = Math.ceil((C.END + 0.9) * 10) / 10;

const MoveHead: React.FC<{ n: number; title: string; t: number; color: string }> = ({ n, title, t, color }) => {
  const { s } = useSec(); const p = prog(s, t, 0.45, Easing.out(Easing.back(1.5))); if (p <= 0) return null;
  return <div style={{ position: "absolute", left: 70, top: 56, display: "flex", alignItems: "center", gap: 22, transform: `translateX(${(1 - p) * -500}px)` }}>
    <div style={{ width: 110, height: 110, borderRadius: 55, background: color, border: `6px solid ${S.ink}`, fontFamily: S.bold, fontWeight: 900, fontSize: 64, lineHeight: "98px", textAlign: "center", color: "#14100a", boxShadow: `0 0 30px ${color}` }}>{n}</div>
    <div style={{ padding: "8px 26px", borderRadius: 12, background: "rgba(10,10,16,0.85)", fontFamily: S.bold, fontWeight: 900, fontSize: 52, color: "#fff", letterSpacing: 1 }}>{title}</div></div>;
};

// A: the way out
const SA: React.FC = () => {
  const { s } = useSec(); const open = prog(s, L(0) + 0.6, 0.8, eio);
  return <DarkStage c1="#1b2c22" c2="#030806" dust="rgba(118,255,58,0.25)" seed="c7a">
    <svg width={1920} height={1080} style={{ position: "absolute" }}>
      <defs><clipPath id="c7cage"><rect x={-320} y={-382} width={640} height={510} /></clipPath></defs>
      <g transform="translate(960,620)">
        <rect x={-300} y={-380} width={600} height={500} rx={10} fill="none" stroke="#9aa4b5" strokeWidth={10} />
        <g clipPath="url(#c7cage)">{Array.from({ length: 9 }, (_, i) => <rect key={i} x={-280 + i * 70} y={-380 - open * 520} width={14} height={500} fill="#9aa4b5" stroke={S.ink} strokeWidth={3} />)}</g>
        <ellipse cx={0} cy={120} rx={340} ry={40} fill="rgba(118,255,58,0.25)" style={{ filter: "blur(10px)" }} />
        <g transform={`translate(${open * 520},110)`}><Person h={260} c={S.accent.green} skin={SKINS[1]} walk={open > 0 && open < 1 ? s * 14 : 0} /></g>
      </g></svg>
    <HandText x={960} y={70} text="How do you get out of the trap?" t={L(0)} wps={4.5} size={66} align="center" color="#fff" />
    {s > L(1) && <Slam x={960} y={780} t={L(1)} text="6 MOVES" size={130} color={S.accent.green} />}
    {s > L(2) && <div style={{ position: "absolute", right: 40, top: 30, padding: "8px 16px", borderRadius: 8, background: "rgba(12,12,16,0.8)", fontFamily: S.bold, fontWeight: 800, fontSize: 22, color: "#fff", opacity: prog(s, L(2), 0.3) }}>General information · not financial or medical advice</div>}
  </DarkStage>;
};

// B1: Move 1 - know your number (MAGI)
const SB1: React.FC = () => {
  const { s } = useSec();
  return <DarkStage c1="#1a2a40" seed="c7b1">
    <MoveHead n={1} title="KNOW YOUR NUMBER" t={L(3)} color={S.accent.gold} />
    <Card x={260} y={250} w={1400} h={520} t={L(5) - 0.1} rot={-1}>
      <div style={{ padding: "44px 60px" }}><div style={{ fontSize: 30, fontWeight: 900, color: "#8a8a92", letterSpacing: 3 }}>YOUR TAX CREDIT IS BASED ON</div>
        <div style={{ fontSize: 64, fontWeight: 900, marginTop: 14 }}>expected income <span style={{ color: "#2c6fb3" }}>next year</span></div>
        {s > L(6) && <div style={{ marginTop: 40, display: "flex", gap: 20, alignItems: "center", opacity: prog(s, L(6), 0.4) }}>
          {["Modified", "Adjusted", "Gross", "Income"].map((w, i) => <div key={w} style={{ padding: "16px 26px", borderRadius: 14, background: ["#ffe9b0", "#d6e6ff", "#d8f5df", "#ffd8d4"][i], border: `4px solid ${S.ink}`, fontSize: 44, fontWeight: 900, transform: `scale(${prog(s, L(6) + i * 0.3, 0.3, Easing.out(Easing.back(2)))})` }}><span style={{ color: S.accent.red }}>{w[0]}</span>{w.slice(1)}</div>)}
          <div style={{ fontSize: 60, fontWeight: 900, marginLeft: 16 }}>= MAGI</div></div>}
      </div></Card>
    {s > L(7) && <HandText x={960} y={820} text="Near the cliff, a small change = a huge difference." t={L(7)} wps={4} size={56} align="center" color={S.accent.gold} />}
  </DarkStage>;
};

// B2: retirement / HSA contributions lower MAGI -> back under the line
const RX = (v: number) => 260 + (v - 78000) / 9000 * 1400;
const Jar: React.FC<{ x: number; label: string; fill: number; color: string }> = ({ x, label, fill, color }) => <g transform={`translate(${x},860)`}>
  <path d="M-110,-260 L110,-260 L120,0 L-120,0Z" fill="rgba(200,230,255,0.15)" stroke="#cfe2ff" strokeWidth={8} />
  <rect x={-112} y={-250 * fill} width={224} height={250 * fill} fill={color} opacity={0.85} />
  <rect x={-90} y={-300} width={180} height={44} rx={10} fill="#9aa4b5" stroke={S.ink} strokeWidth={5} />
  <text y={60} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={34} fill="#fff">{label}</text></g>;
const SB2: React.FC = () => {
  const { s } = useSec(); const t0 = L(9) + 2.0; const v = interpolate(s, [L(8) + 1, t0, t0 + 2.5], [85000, 85000, 81500], { ...clamp, easing: eio });
  const under = v < 84600; const jf = interpolate(s, [L(8) + 1.5, L(8) + 6, t0, t0 + 2.5], [0, 0.35, 0.35, 0.75], clamp);
  return <DarkStage c1="#1a2c30" seed="c7b2">
    <MoveHead n={1} title="KNOW YOUR NUMBER" t={-1} color={S.accent.gold} />
    <svg width={1920} height={1080} style={{ position: "absolute" }}>
      <rect x={180} y={230} width={1560} height={200} rx={18} fill="rgba(14,12,20,0.88)" />
      <line x1={RX(78000)} x2={RX(87000)} y1={360} y2={360} stroke="#fff" strokeWidth={5} />
      {[78000, 81000, 84000, 87000].map((x) => <g key={x}><line x1={RX(x)} x2={RX(x)} y1={348} y2={372} stroke="#fff" strokeWidth={4} /><text x={RX(x)} y={408} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={26} fill="#cfd8ff">${x.toLocaleString("en-US")}</text></g>)}
      <rect x={RX(78000)} y={340} width={RX(84600) - RX(78000)} height={40} fill="rgba(47,194,107,0.35)" /><rect x={RX(84600)} y={340} width={RX(87000) - RX(84600)} height={40} fill="rgba(255,59,48,0.25)" />
      <line x1={RX(84600)} x2={RX(84600)} y1={260} y2={380} stroke={S.accent.red} strokeWidth={7} /><text x={RX(84600) + 14} y={290} fontFamily={S.bold} fontWeight={900} fontSize={28} fill={S.accent.red}>CLIFF</text>
      <g transform={`translate(${RX(v)},320)`}><path d="M0,40 L-22,0 L22,0Z" fill={under ? S.accent.green : S.accent.gold} stroke={S.ink} strokeWidth={4} /><text y={-14} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={28} fill={under ? S.accent.green : S.accent.gold}>MAGI ${Math.round(v / 100) * 100 >= 1000 ? (Math.round(v / 100) * 100).toLocaleString("en-US") : ""}</text></g>
      <Jar x={620} label="TRADITIONAL RETIREMENT" fill={jf} color="#ffc23d" />
      <Jar x={1300} label="HEALTH SAVINGS ACCOUNT" fill={jf * 0.8} color="#47d7ff" />
      {s > L(8) + 1 && Array.from({ length: 6 }, (_, i) => { const ph = ((s * 0.9 + i / 6) % 1); const tx = i % 2 ? 1300 : 620; return <circle key={i} cx={960 + (tx - 960) * ph} cy={520 + ph * 120 - Math.sin(ph * Math.PI) * 120} r={16} fill="#ffc23d" stroke={S.ink} strokeWidth={3} opacity={s < t0 + 2.5 ? 1 - ph * 0.3 : 0} />; })}
    </svg>
    {s > L(8) && <div style={{ position: "absolute", left: 760, top: 470, width: 400, textAlign: "center", fontFamily: S.hand, fontWeight: 700, fontSize: 40, color: "#fff", opacity: prog(s, L(8), 0.3) }}>pre-tax savings</div>}
    {under && <Slam x={960} y={120} t={t0 + 1.8} text="BACK UNDER THE LINE" size={70} color={S.accent.green} out={L(11) - 0.2} />}
    {s > L(10) && <Stamp x={960} y={640} t={L(10) + 0.3} text="HELP IS BACK" color={S.accent.green} rot={-4} size={54} />}
    {s > L(11) && <Card x={1250} y={60} w={600} h={150} t={L(11)} rot={2} bg="linear-gradient(#fff,#eef)"><div style={{ padding: "24px 28px", fontSize: 32, fontWeight: 900 }}>Ask a tax professional<br /><span style={{ fontSize: 26, color: "#6a6a72" }}>how this works for you</span></div></Card>}
    <Source text="Illustrative · traditional IRA / SEP / HSA contributions can reduce MAGI; rules and limits apply" t={L(8)} />
  </DarkStage>;
};

// C: Move 2 - never auto-renew blindly
const SC: React.FC = () => {
  const { s } = useSec(); const off = prog(s, T("blindly") - 0.2, 0.3, eio);
  const plans = [{ n: "Your old plan", p: "$$$", c: "#9aa4b5" }, { n: "Plan B", p: "$$", c: "#47d7ff" }, { n: "Plan C", p: "$", c: "#76ff3a" }];
  return <DarkStage c1="#1e2440" seed="c7c">
    <MoveHead n={2} title="NEVER AUTO-RENEW BLINDLY" t={L(12)} color={S.accent.cyan} />
    <div style={{ position: "absolute", left: 660, top: 230, width: 600, height: 200, borderRadius: 24, background: "#eef2f8", border: `7px solid ${S.ink}`, fontFamily: S.bold, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 40px", boxSizing: "border-box" }}>
      <div style={{ fontSize: 44, fontWeight: 900 }}>Auto-renew</div>
      <div style={{ width: 170, height: 90, borderRadius: 45, background: off > 0.5 ? "#c9ced8" : "#2fc26b", border: `5px solid ${S.ink}`, position: "relative" }}><div style={{ position: "absolute", top: 5, left: 5 + (1 - off) * 80, width: 70, height: 70, borderRadius: 35, background: "#fff", border: `4px solid ${S.ink}` }} /></div></div>
    {s > L(14) && <div style={{ position: "absolute", left: 0, top: 470, width: 1920, textAlign: "center", fontFamily: S.hand, fontWeight: 700, fontSize: 50, color: "#fff", opacity: prog(s, L(14), 0.3) }}>Prices changed. {s > L(15) ? "Plans changed." : ""}</div>}
    {plans.map((p, i) => <Card key={i} x={300 + i * 460} y={580} w={400} h={300} t={L(16) + i * 0.3} from="up">
      <div style={{ height: 14, background: p.c }} /><div style={{ padding: 30, textAlign: "center" }}><div style={{ fontSize: 36, fontWeight: 900 }}>{p.n}</div><div style={{ fontSize: 90, fontWeight: 900, color: i === 0 ? S.accent.red : "#1f7a3a" }}>{p.p}</div></div></Card>)}
    {s > L(17) && <Stamp x={1560} y={560} t={L(17)} text="COMPARE EVERY YEAR" color={S.accent.cyan} rot={-8} size={46} />}
  </DarkStage>;
};

// D: Move 3 - check if your insurer is leaving
const SD: React.FC = () => {
  const { s, f } = useSec(); const fall = prog(s, T("leaving") , 0.8, Easing.in(Easing.quad)); const cur = interpolate(s, [L(20), L(20) + 1.6], [0, 1], { ...clamp, easing: eio });
  return <DarkStage c1="#2a2238" seed="c7d">
    <MoveHead n={3} title="IS YOUR INSURER LEAVING?" t={L(18)} color={S.accent.violet} />
    <svg width={1920} height={1080} style={{ position: "absolute" }}>
      <g transform="translate(560,600)"><rect x={-220} y={-200} width={440} height={420} fill="#e9e4da" stroke={S.ink} strokeWidth={8} />
        <g transform={`translate(0,${-260 + fall * 420}) rotate(${fall * 24})`}><rect x={-240} y={-50} width={480} height={100} rx={12} fill="#2c6fb3" stroke={S.ink} strokeWidth={8} /><text y={20} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={48} fill="#fff">YOUR INSURER</text></g>
        {fall > 0.6 && <text y={60} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={60} fill={S.accent.red} transform="rotate(-8)">LEAVING</text>}</g>
    </svg>
    {s > L(20) && <div style={{ position: "absolute", left: 1000, top: 300, width: 800, height: 520, borderRadius: 22, background: "#eef2f8", border: `7px solid ${S.ink}`, fontFamily: S.bold, padding: 40, boxSizing: "border-box", opacity: prog(s, L(20), 0.3) }}>
      <div style={{ fontSize: 40, fontWeight: 900 }}>Choose your 2027 plan</div>
      {["Plan A · Silver", "Plan B · Silver", "Plan C · Bronze"].map((p, i) => <div key={p} style={{ marginTop: 26, padding: "20px 26px", borderRadius: 14, border: `4px solid ${i === 1 && cur > 0.9 ? "#2fc26b" : "#b8c0cc"}`, background: i === 1 && cur > 0.9 ? "#e6ffee" : "#fff", fontSize: 34, fontWeight: 800 }}>{i === 1 && cur > 0.9 ? "✔ " : "○ "}{p}</div>)}
      <svg width={80} height={80} style={{ position: "absolute", left: interpolate(cur, [0, 1], [700, 300]), top: interpolate(cur, [0, 1], [480, 250]) }}><path d="M10,6 L10,60 L24,48 L34,72 L44,68 L34,44 L54,44Z" fill="#fff" stroke={S.ink} strokeWidth={5} /></svg></div>}
    {s > T("before") && <HandText x={1400} y={870} text="…before someone picks it for you." t={T("before")} wps={4} size={46} align="center" w={900} color={S.accent.gold} />}
  </DarkStage>;
};

// E: Move 4 - whole cost: bronze deductible, HSA
const SE: React.FC = () => {
  const { s } = useSec(); const ded = prog(s, Wd(24, 9) - 0.2, 1.4, eio); const hsa = prog(s, L(27), 0.6, Easing.out(Easing.back(1.4)));
  return <DarkStage c1="#2a2418" c2="#080604" dust="rgba(255,194,61,0.2)" seed="c7e">
    <MoveHead n={4} title="LOOK AT THE WHOLE COST" t={L(21)} color="#ff9a3d" />
    <Card x={150} y={250} w={620} h={600} t={L(23) - 0.1} rot={-2} bg="linear-gradient(#fff4e6,#f3d9b8)">
      <div style={{ height: 110, background: "linear-gradient(135deg,#e0a060,#a0602a)", borderBottom: `5px solid ${S.ink}`, color: "#fff", fontSize: 52, fontWeight: 900, textAlign: "center", lineHeight: "110px", letterSpacing: 4 }}>BRONZE</div>
      <div style={{ padding: "26px 40px" }}><div style={{ fontSize: 28, fontWeight: 900, color: "#8a6a4a" }}>MONTHLY PRICE</div><div style={{ fontSize: 70, fontWeight: 900, color: "#1f7a3a" }}>lower ✔</div>
        <div style={{ fontSize: 28, fontWeight: 900, color: "#8a6a4a", marginTop: 20 }}>AVG DEDUCTIBLE (2026)</div><div style={{ fontSize: 84, fontWeight: 900, color: S.accent.red, opacity: prog(s, Wd(24, 9) - 0.2, 0.3) }}>≈ $7,500</div></div></Card>
    {s > Wd(24, 9) - 0.3 && <div style={{ position: "absolute", left: 880, top: 320, width: 900, fontFamily: S.bold }}>
      <div style={{ fontSize: 32, fontWeight: 900, color: "#ffd8b0" }}>YOU PAY FIRST…</div>
      <div style={{ marginTop: 14, height: 80, borderRadius: 40, background: "#2a2018", border: `5px solid ${S.ink}`, overflow: "hidden" }}><div style={{ width: `${ded * 100}%`, height: "100%", background: "linear-gradient(90deg,#ff9a3d,#ff3b30)" }} /></div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, fontWeight: 900, color: "#ffd8b0", marginTop: 8 }}><span>$0</span><span>$7,500 → insurance kicks in</span></div></div>}
    {hsa > 0 && <svg width={1920} height={1080} style={{ position: "absolute" }}><g transform={`translate(1330,760) scale(${hsa})`}>
      <ellipse rx={190} ry={140} fill="#ff9ab8" stroke={S.ink} strokeWidth={9} /><circle cx={150} cy={-30} r={50} fill="#ff9ab8" stroke={S.ink} strokeWidth={8} /><ellipse cx={180} cy={-24} rx={18} ry={14} fill="#e0708f" /><rect x={-40} y={-150} width={80} height={14} rx={7} fill={S.ink} />
      <path d="M-120,120 L-120,170 M-50,130 L-50,175 M50,130 L50,175 M120,120 L120,170" stroke={S.ink} strokeWidth={22} strokeLinecap="round" />
      <text y={20} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={70} fill="#fff" stroke={S.ink} strokeWidth={3}>HSA</text></g></svg>}
    {s > L(28) && <Stamp x={1330} y={520} t={T("tax", 1) > L(28) ? T("tax", 1) : L(28) + 0.5} text="TAX-FREE FOR MEDICAL COSTS" color="#2c9e55" rot={-6} size={40} />}
    <Source text="Avg bronze deductible 2026 ≈ $7,476 (KFF) · bronze & catastrophic plans HSA-eligible from 2026 (IRS)" t={L(24)} />
  </DarkStage>;
};

// F: Move 5 - check your state ; G: Move 6 - beat the deadline
const SF: React.FC = () => {
  const { s } = useSec(); const sweep = interpolate(s, [L(30), L(32) + 1], [0, 1], clamp);
  return <DarkStage c1="#102040" seed="c7f">
    <MoveHead n={5} title="CHECK YOUR STATE" t={L(29)} color={S.accent.green} />
    <div style={{ position: "absolute", left: 160, top: 180, width: 1600, height: 900, overflow: "hidden", borderRadius: 24 }}>
      <Img src={staticFile(`${SLUG}/map.jpg`)} style={{ position: "absolute", left: -300, top: -260, width: 2400, height: 1350, opacity: 0.9 }} />
      <div style={{ position: "absolute", left: 1600 * sweep - 260, top: 100 + Math.sin(sweep * 9) * 120, width: 360, height: 360, borderRadius: 180, background: "radial-gradient(circle, rgba(118,255,58,0.35), rgba(118,255,58,0) 70%)" }} /></div>
    <svg width={1920} height={1080} style={{ position: "absolute" }}><g transform={`translate(${260 + 1600 * sweep},${430 + Math.sin(sweep * 9) * 120})`}><circle r={90} fill="rgba(200,240,255,0.2)" stroke="#fff" strokeWidth={14} /><path d="M64,64 L150,150" stroke="#fff" strokeWidth={26} strokeLinecap="round" /></g></svg>
    {s > L(31) && <Card x={560} y={760} w={800} h={160} t={L(31)} bg="linear-gradient(#eaffef,#c8f5d4)"><div style={{ padding: "26px 40px", fontSize: 40, fontWeight: 900, textAlign: "center" }}>Some states add their own help<br /><span style={{ fontSize: 28, color: "#2c6e49" }}>on top of the federal tax credit</span></div></Card>}
  </DarkStage>;
};
const SG: React.FC = () => {
  const { s } = useSec();
  return <DarkStage c1="#3a1818" c2="#0a0303" dust="rgba(255,59,48,0.25)" seed="c7g">
    <MoveHead n={6} title="BEAT THE DEADLINE" t={L(33)} color={S.accent.red} />
    {[{ m: "DEC", d: "15", sub: "for coverage on Jan 1", t: L(35) - 0.2, x: 420 }, { m: "JAN", d: "15", sub: "at the latest", t: L(36) - 0.2, x: 1080 }].map((c, i) => <Card key={i} x={c.x} y={260} w={420} h={560} t={c.t} rot={i ? 3 : -3}>
      <div style={{ height: 130, background: "#c8402f", color: "#fff", fontSize: 72, fontWeight: 900, textAlign: "center", lineHeight: "130px" }}>{c.m}</div>
      <div style={{ fontSize: 260, fontWeight: 900, textAlign: "center", lineHeight: "310px" }}>{c.d}</div>
      <div style={{ fontFamily: S.hand, fontSize: 40, textAlign: "center", color: "#5a5a62" }}>{c.sub}</div></Card>)}
  </DarkStage>;
};

// H: what happened to Linda & Tom
const SH: React.FC = () => {
  const { s, f } = useSec();
  const lp = usePose2([{ t: 0, p: "counterRest" }, { t: L(38) - 0.2, p: "typing", stiff: 140 }, { t: L(42) + 0.4, p: "cheer", stiff: 220 }]);
  const tp = usePose2([{ t: 0, p: "counterRest" }, { t: L(39) - 0.1, p: "mugUp", stiff: 160 }, { t: L(41), p: "lookLeft" }, { t: L(42) + 0.6, p: "thumbsUp", stiff: 220 }]);
  const le = useExpr2([{ t: 0, e: "neutral" }, { t: L(38), e: "focused" }, { t: L(41), e: "happy" }, { t: L(42) + 0.4, e: "laugh" }]);
  const te = useExpr2([{ t: 0, e: "neutral" }, { t: L(39), e: "smirk" }, { t: L(41), e: "happy" }, { t: L(42) + 0.6, e: "laugh" }]);
  const cam: K[] = [{ t: 113.8, x: 968, y: 520, z: 1.15 }, { t: L(38) + 0.3, x: 820, y: 560, z: 1.45 }, { t: L(39) + 0.2, x: 1150, y: 520, z: 1.45 }, { t: L(40) + 0.3, x: 968, y: 520, z: 1.2 }, { t: L(42), x: 968, y: 500, z: 1.28 }, { t: 136.4, x: 968, y: 500, z: 1.34 }];
  const rows = Math.min(6, Math.floor((s - L(38)) * 3));
  const bill = interpolate(s, [L(42) + 0.2, L(42) + 2.2], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return <AbsoluteFill style={{ background: "#2a1a10" }}>
    <Cam keys={cam}><Bakery id="c7h" mood="night" lp={lp} tp={tp} le={le} te={te} tProp={s > L(39) - 0.1 ? <g transform="translate(-4,-8)"><Mug w={54} /></g> : undefined}
      front={s > L(38) - 0.4 ? <Laptop x={560} y={740} w={330} flip /> : undefined} /></Cam>
    {s > L(38) && s < L(41) && <div style={{ position: "absolute", left: 50, top: 110, width: 560, height: 400, borderRadius: 16, background: "#fff", border: `6px solid ${S.ink}`, overflow: "hidden", fontFamily: S.bold, transform: `scale(${prog(s, L(38), 0.4, Easing.out(Easing.back(1.5)))})`, transformOrigin: "0 0" }}>
      <div style={{ height: 50, background: "#1f7a3a", color: "#fff", fontSize: 24, fontWeight: 900, lineHeight: "50px", paddingLeft: 20 }}>2027 HEALTH PLAN · spreadsheet</div>
      {Array.from({ length: 6 }, (_, r) => <div key={r} style={{ display: "flex", borderBottom: "2px solid #dde", height: 56, opacity: r < rows ? 1 : 0, fontSize: 24, fontWeight: 800, alignItems: "center" }}>
        {[["Income estimate", "Retirement saving", "HSA", "New MAGI", "Plan A", "Plan B"][r], ["$85,000", "−$X,XXX", "−$X,XXX", "< $84,600 ✔", "$$$", "$$ ✔"][r]].map((c, k) => <div key={k} style={{ flex: 1, paddingLeft: 16, color: k && r === 3 ? "#1f7a3a" : "#2b2b30", borderRight: k ? "none" : "2px solid #dde" }}>{c}</div>)}</div>)}</div>}
    {s > L(41) && <Tag x={70} y={760} text="NEW ESTIMATE: JUST UNDER THE CLIFF" t={L(41)} cps={26} color={S.accent.green} size={40} />}
    {bill > 0 && <Card x={1260} y={120} w={580} h={330} t={L(42) + 0.1} rot={2}><div style={{ padding: "30px 40px" }}><div style={{ fontSize: 26, fontWeight: 900, color: "#8a8a92", letterSpacing: 2 }}>MONTHLY BILL</div>
      <div style={{ fontSize: 60, fontWeight: 900, color: "#9a9aa2", textDecoration: "line-through" }}>$2,485</div><div style={{ fontSize: 84, fontWeight: 900, color: "#1f7a3a" }}>−$1,000+</div></div></Card>}
    {bill > 0.5 && <svg width={1920} height={1080} style={{ position: "absolute" }}><Sparkle x={1780} y={160} t={L(42) + 1} size={40} color={S.accent.green} /><Sparkle x={1290} y={420} t={L(42) + 1.3} size={30} color={S.accent.gold} /></svg>}
    <Tag x={70} y={880} text="ILLUSTRATIVE EXAMPLE" sub="YOUR NUMBERS WILL DIFFER · ASK A TAX PRO" t={L(37)} cps={26} color={S.accent.gold} size={36} />
  </AbsoluteFill>;
};

export const Ch7: React.FC = () => <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="c7a" a={0} b={10.1} outTr="whip"><SA /></Shot>
  <Shot id="c7b1" a={10.1} b={25.2} inTr="whip" outTr="cut"><SB1 /></Shot>
  <Shot id="c7b2" a={25.2} b={47.0} inTr="cut" outTr="whip"><SB2 /></Shot>
  <Shot id="c7c" a={47.0} b={58.6} inTr="whip" outTr="whip"><SC /></Shot>
  <Shot id="c7d" a={58.6} b={67.1} inTr="whip" outTr="whip"><SD /></Shot>
  <Shot id="c7e" a={67.1} b={95.8} inTr="whip" outTr="whip"><SE /></Shot>
  <Shot id="c7f" a={95.8} b={104.6} inTr="whip" outTr="whip"><SF /></Shot>
  <Shot id="c7g" a={104.6} b={113.9} inTr="whip" outTr="whip"><SG /></Shot>
  <Shot id="c7h" a={113.9} b={CH7_DUR + 1} inTr="whip"><SH /></Shot>
</AbsoluteFill>;

// =============== CHAPTER 8: outro ===============
const C8 = chap(D8 as ChData);
export const CH8_DUR = Math.ceil((C8.END + 3.5) * 10) / 10;
const SO: React.FC = () => {
  const { s, f } = useSec(); const { L } = C8;
  const facts = [{ t: L(1), txt: "Obamacare: still here", c: "#47d7ff" }, { t: L(2), txt: "Extra help: gone", c: S.accent.red }, { t: L(3), txt: "Sticker price: +13%", c: S.accent.red }, { t: L(4), txt: "Insurers: leaving", c: "#ff9a3d" }, { t: L(5), txt: "The cliff: back", c: S.accent.red }];
  const todo = [{ t: L(7), txt: "Check your number" }, { t: L(8), txt: "Compare your plans" }, { t: L(9), txt: "Don't miss DEC 15" }];
  const phase2 = s > L(6) - 0.3; const phase3 = s > L(10) - 0.3; const click = prog(s, L(12) + 0.6, 0.25);
  return <DarkStage c1="#1e1a2e" seed="c8">
    {!phase2 && <><HandText x={960} y={80} text="The bottom line" t={L(0)} wps={4} size={72} align="center" color={S.accent.gold} />
      {facts.map((x, i) => <Card key={i} x={460} y={230 + i * 140} w={1000} h={112} t={x.t} from={i % 2 ? "right" : "left"}><div style={{ display: "flex", alignItems: "center", height: "100%", gap: 26, paddingLeft: 36, fontSize: 48, fontWeight: 900 }}><div style={{ width: 26, height: 26, borderRadius: 13, background: x.c }} />{x.txt}</div></Card>)}</>}
    {phase2 && !phase3 && <><HandText x={960} y={110} text="Near the line? A few thousand dollars decides hundreds vs thousands a month." t={L(6)} wps={4.5} size={52} align="center" w={1500} />
      {s < L(7) - 0.1 && <>
        <Card x={260} y={420} w={560} h={330} t={L(6) + 2.6} from="left" out={L(7) - 0.4} bg="linear-gradient(#eaffef,#c8f5d4)"><div style={{ padding: 34, textAlign: "center" }}><div style={{ fontSize: 30, fontWeight: 900, color: "#2c6e49" }}>JUST UNDER THE LINE</div><div style={{ fontSize: 110, fontWeight: 900, color: "#1f7a3a" }}>$100s</div><div style={{ fontSize: 36, fontWeight: 900 }}>a month</div></div></Card>
        <Card x={1100} y={420} w={560} h={330} t={L(6) + 4.2} from="right" out={L(7) - 0.4} bg="linear-gradient(#fff0ee,#ffd2cc)"><div style={{ padding: 34, textAlign: "center" }}><div style={{ fontSize: 30, fontWeight: 900, color: "#8a2a20" }}>JUST OVER THE LINE</div><div style={{ fontSize: 110, fontWeight: 900, color: S.accent.red }}>$1,000s</div><div style={{ fontSize: 36, fontWeight: 900 }}>a month</div></div></Card>
        {s > L(6) + 5 && <div style={{ position: "absolute", left: 860, top: 540, width: 200, textAlign: "center", fontFamily: S.bold, fontWeight: 900, fontSize: 64, color: "#fff", opacity: prog(s, L(6) + 5, 0.3) * (1 - prog(s, L(7) - 0.4, 0.3)) }}>VS</div>}</>}
      {todo.map((x, i) => <Card key={i} x={560} y={400 + i * 170} w={800} h={130} t={x.t} from="up"><div style={{ display: "flex", alignItems: "center", height: "100%", gap: 30, paddingLeft: 40, fontSize: 54, fontWeight: 900 }}><span style={{ color: "#2c9e55", fontSize: 64 }}>✔</span>{x.txt}</div></Card>)}</>}
    {phase3 && <>
      <HandText x={960} y={200} text="Share it with someone who buys their own insurance." t={L(10)} wps={4.5} size={56} align="center" w={1500} />
      {s > L(11) && <HandText x={960} y={300} text="It might save them thousands." t={L(11)} wps={4} size={56} align="center" color={S.accent.gold} />}
      {s > L(12) - 0.2 && <div style={{ position: "absolute", left: 960 - 330, top: 520, width: 660, height: 150, borderRadius: 30, background: click > 0.5 ? "#4a4a52" : "#e62117", border: `7px solid ${S.ink}`, fontFamily: S.bold, fontWeight: 900, fontSize: 66, color: "#fff", textAlign: "center", lineHeight: "136px", transform: `scale(${prog(s, L(12) - 0.2, 0.4, Easing.out(Easing.back(1.8))) * (1 - 0.06 * Math.sin(click * Math.PI))})`, boxShadow: "0 20px 40px rgba(0,0,0,0.5)" }}>{click > 0.5 ? "SUBSCRIBED ✔" : "SUBSCRIBE"}</div>}
      {s > L(12) && <svg width={1920} height={1080} style={{ position: "absolute" }}><g transform={`translate(${interpolate(click, [0, 1], [1500, 1020])},${interpolate(click, [0, 1], [900, 630])})`}><path d="M0,0 L0,60 L14,48 L24,72 L34,68 L24,44 L44,44Z" fill="#fff" stroke={S.ink} strokeWidth={5} /></g>
        <g transform={`translate(1370,600) rotate(${click > 0.5 ? Math.sin(f * 0.9) * 18 * (1 - prog(s, L(12) + 1.5, 1)) : 0})`} opacity={prog(s, L(12) + 0.9, 0.3)}><path d="M-40,30 Q-40,-40 0,-44 Q40,-40 40,30 L50,40 L-50,40Z" fill={S.accent.gold} stroke={S.ink} strokeWidth={6} /><circle cy={52} r={12} fill={S.accent.gold} stroke={S.ink} strokeWidth={5} /></g></svg>}
      {s > C8.END + 0.3 && <div style={{ position: "absolute", left: 0, top: 790, width: 1920, textAlign: "center", fontFamily: S.hand, fontWeight: 700, fontSize: 44, color: "rgba(255,255,255,0.8)", opacity: prog(s, C8.END + 0.3, 0.5) }}>We'll keep following the money.</div>}
    </>}
    <AbsoluteFill style={{ background: "#000", opacity: prog(s, CH8_DUR - 1.0, 0.9) }} />
  </DarkStage>;
};
export const Ch8: React.FC = () => <AbsoluteFill style={{ background: "#000" }}><Shot id="c8" a={0} b={CH8_DUR + 1}><SO /></Shot></AbsoluteFill>;
