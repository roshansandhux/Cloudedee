// Chapter 1 - "How the help worked" (2010 -> 2025)
import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { clamp, Cam, eio, Flash, K, prog, S, Shot, useSec } from "../../styles/stickstory/core";
import { usePose2, useExpr2 } from "../../styles/stickstory/rig2";
import { HandText, Shock, Sparkle, Tag } from "../../styles/stickstory/fx";
import { Standee } from "../../styles/stickstory/fx2";
import { Bakery, Card, chap, ChData, DarkStage, Floor3D, mk, MK, Person, PCOL, Slam, Source, Stamp } from "./Kit";
import { crowd, HelpChart, hx } from "./Charts";
import D from "./ch/ch1.json";
const { T, L, END } = chap(D as ChData);
export const CH1_DUR = Math.ceil((END + 0.9) * 10) / 10;

// ---------- timeline floor (shared by S1 and S7) ----------
const YX = (yr: number) => (yr - 2010) * 330;
const YearPost: React.FC<{ yr: number; t: number; hot?: boolean; label?: string }> = ({ yr, t, hot, label }) => {
  const { s } = useSec(); const p = prog(s, t, 0.5, Easing.out(Easing.back(1.6)));
  return <Standee x={YX(yr)} y={0}>{p > 0 && <div style={{ position: "absolute", left: -110, top: -260 * p, width: 220, height: 260, transformOrigin: "50% 100%", transform: `scale(${p})` }}>
    <div style={{ position: "absolute", left: 104, top: 120, width: 12, height: 140, background: hot ? S.accent.gold : "#7fa8ff", boxShadow: `0 0 18px ${hot ? S.accent.gold : "#7fa8ff"}` }} />
    <div style={{ position: "absolute", left: 0, top: 0, width: 220, height: 120, borderRadius: 14, background: hot ? "linear-gradient(#fff3c4,#ffc23d)" : "linear-gradient(#ffffff,#dfe8ff)", border: `6px solid ${S.ink}`, boxSizing: "border-box", textAlign: "center", fontFamily: S.bold, fontWeight: 900, fontSize: 64, lineHeight: "106px", color: "#1b2340" }}>{yr}</div>
    {label && <div style={{ position: "absolute", left: -90, top: -66, width: 400, textAlign: "center", fontFamily: S.hand, fontWeight: 700, fontSize: 40, color: "#fff", textShadow: "0 3px 10px #000" }}>{label}</div>}
  </div>}</Standee>;
};
const TimelineFloor: React.FC<{ keys: MK[]; children?: React.ReactNode }> = ({ keys, children }) => {
  const { s } = useSec(); const x = mk(keys, s, "x"), y = mk(keys, s, "y"), z = mk(keys, s, "z"), tilt = mk(keys, s, "tilt"), rz = mk(keys, s, "rz");
  return <AbsoluteFill style={{ perspective: 1400, perspectiveOrigin: "50% 30%" }}>
    <Floor3D x={x} y={y} z={z} tilt={tilt} rz={rz} grid="rgba(120,170,255,0.16)" base="#101a3c">
      <div style={{ position: "absolute", left: YX(2008), top: -8, width: YX(2028) - YX(2008), height: 16, background: "linear-gradient(90deg, rgba(127,168,255,0), #7fa8ff 10%, #7fa8ff 90%, rgba(127,168,255,0))", boxShadow: "0 0 30px #7fa8ff", borderRadius: 8 }} />
      {children}
    </Floor3D>
  </AbsoluteFill>;
};

// S1: rewind to 2010
const S1: React.FC = () => {
  const { s, f } = useSec(); const rw = s < L(1) - 0.1;
  const keys: MK[] = [{ t: 0, x: YX(2026), y: 0, z: 0.8, tilt: 58, rz: -4 }, { t: 0.6, x: YX(2025.5), y: 0, z: 0.8, tilt: 58, rz: -4 }, { t: L(1) - 0.1, x: YX(2010), y: 0, z: 0.85, tilt: 56, rz: 3 }, { t: L(2), x: YX(2010) + 120, y: 20, z: 1.0, tilt: 50, rz: 4 }, { t: 8.3, x: YX(2010) + 260, y: 20, z: 1.05, tilt: 48, rz: 4 }];
  return <DarkStage c1="#1a2650" seed="c1s1">
    <TimelineFloor keys={keys}>
      {[2010, 2014, 2018, 2021, 2022, 2025, 2026].map((yr) => <YearPost key={yr} yr={yr} t={-1} hot={yr === 2010} />)}
      <Standee x={YX(2010) + 420} y={-60}>{s > L(1) + 0.4 && <div style={{ position: "absolute", left: -170, top: -440 * prog(s, L(1) + 0.4, 0.5), width: 340, height: 420, transform: `scale(${prog(s, L(1) + 0.4, 0.5, Easing.out(Easing.back(1.5)))}) rotate(4deg)`, transformOrigin: "50% 100%", background: "linear-gradient(#fffef6,#efe7d2)", border: `6px solid ${S.ink}`, borderRadius: 10, boxSizing: "border-box", padding: 24, fontFamily: S.bold, color: "#2b2b30" }}>
        <div style={{ fontSize: 22, fontWeight: 900, letterSpacing: 2, color: "#8a7a5a" }}>PUBLIC LAW · 2010</div>
        <div style={{ fontSize: 40, fontWeight: 900, lineHeight: 1.05, marginTop: 12 }}>Affordable Care Act</div>
        {[0, 1, 2, 3, 4, 5].map((i) => <div key={i} style={{ height: 10, width: `${90 - (i % 3) * 14}%`, background: "#d8cfb8", borderRadius: 5, marginTop: 16 }} />)}
        <div style={{ position: "absolute", left: 30, bottom: 26, fontFamily: S.hand, fontSize: 40, color: "#1a3a8a", transform: "rotate(-6deg)" }}>~signed~</div>
      </div>}</Standee>
    </TimelineFloor>
    {rw && <AbsoluteFill style={{ background: "repeating-linear-gradient(0deg, rgba(255,255,255,0.05) 0 2px, transparent 2px 6px)" }}>
      <div style={{ position: "absolute", left: 80, top: 60, fontFamily: S.bold, fontWeight: 900, fontSize: 56, color: "#fff", opacity: Math.floor(f / 8) % 2 ? 1 : 0.4, textShadow: "0 0 12px #fff" }}>◀◀ REWIND</div>
      <div style={{ position: "absolute", left: 0, top: (f * 37) % 1080, width: 1920, height: 30, background: "rgba(255,255,255,0.12)" }} /></AbsoluteFill>}
    {s > L(2) && <HandText x={160} y={170} text="a.k.a. “Obamacare”" t={L(2) + 0.5} wps={4} size={72} color={S.accent.gold} />}
    <Tag x={70} y={880} text="2010: THE AFFORDABLE CARE ACT" t={L(1) + 0.2} cps={26} color={S.accent.cyan} size={40} />
  </DarkStage>;
};

// S2: 2014 marketplace website + who shops there
const SHOPPERS = [{ l: "Small business owners", c: "#ffc23d", icon: "🏪" }, { l: "Freelancers", c: "#47d7ff", icon: "💻" }, { l: "Farmers", c: "#76ff3a", icon: "🌾" }, { l: "Early retirees", c: "#ff7ab0", icon: "⛳" }];
const ShopIcon: React.FC<{ k: number }> = ({ k }) => <svg width={150} height={110} style={{ overflow: "visible" }}>
  {k === 0 && <g><rect x={20} y={40} width={110} height={66} fill="#fff" stroke={S.ink} strokeWidth={5} /><path d="M12,42 L30,10 L120,10 L138,42Z" fill="#e05a47" stroke={S.ink} strokeWidth={5} /><rect x={60} y={66} width={30} height={40} fill="#8a5a3a" stroke={S.ink} strokeWidth={4} /></g>}
  {k === 1 && <g><rect x={28} y={14} width={94} height={64} rx={6} fill="#2a2d34" stroke={S.ink} strokeWidth={5} /><rect x={36} y={22} width={78} height={48} fill="#47d7ff" /><rect x={10} y={78} width={130} height={14} rx={4} fill="#cfd4dc" stroke={S.ink} strokeWidth={4} /></g>}
  {k === 2 && <g>{[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${25 + i * 25},100)`}><path d="M0,0 L0,-70" stroke="#c99a2e" strokeWidth={5} />{[0, 1, 2, 3].map((j) => <ellipse key={j} cx={(j % 2 ? 6 : -6)} cy={-60 + j * 10} rx={6} ry={10} fill="#ffc23d" stroke={S.ink} strokeWidth={2} />)}</g>)}</g>}
  {k === 3 && <g><circle cx={75} cy={30} r={22} fill="#ffd166" stroke={S.ink} strokeWidth={4} /><path d="M20,100 Q75,60 130,100Z" fill="#5bd16a" stroke={S.ink} strokeWidth={5} /><path d="M100,92 L100,40 L124,50 L100,58" stroke={S.ink} strokeWidth={4} fill="#e05a47" /></g>}
</svg>;
const S2: React.FC = () => {
  const { s } = useSec(); const site = prog(s, L(3) + 0.1, 0.6, Easing.out(Easing.back(1.2))); const up = prog(s, L(5) - 0.2, 0.6, eio);
  const typed = "health insurance".slice(0, Math.max(0, Math.floor((s - L(4) - 0.3) * 14)));
  return <DarkStage c1="#1d3a5c" c2="#060b16" seed="c1s2">
    <div style={{ position: "absolute", left: 960 - 760, top: 150 - up * 40, width: 1520, height: 860, transform: `scale(${site * (1 - up * 0.42)})`, transformOrigin: "50% 0%", borderRadius: 24, background: "#e9eef5", border: `8px solid ${S.ink}`, boxShadow: "0 40px 80px rgba(0,0,0,0.6)", overflow: "hidden", fontFamily: S.bold }}>
      <div style={{ height: 70, background: "#d4dbe6", borderBottom: `4px solid ${S.ink}`, display: "flex", alignItems: "center", gap: 14, padding: "0 24px" }}>
        {["#ff5f57", "#febc2e", "#28c840"].map((c) => <div key={c} style={{ width: 22, height: 22, borderRadius: 11, background: c, border: "2px solid #0003" }} />)}
        <div style={{ marginLeft: 30, flex: 1, height: 40, borderRadius: 20, background: "#fff", fontSize: 22, fontWeight: 800, color: "#6a7080", lineHeight: "40px", paddingLeft: 24 }}>marketplace · health plans for 2014</div></div>
      <div style={{ padding: "50px 80px", display: "flex", gap: 60 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 30, fontWeight: 900, color: "#2c6fb3", letterSpacing: 3 }}>THE MARKETPLACE IS OPEN</div>
          <div style={{ fontSize: 76, fontWeight: 900, color: "#17213a", lineHeight: 1.05, marginTop: 14 }}>Buy your own<br />health insurance</div>
          <div style={{ marginTop: 40, height: 84, width: 760, borderRadius: 42, background: "#fff", border: "5px solid #2c6fb3", fontSize: 36, fontWeight: 800, color: "#2b2b30", lineHeight: "74px", paddingLeft: 36 }}>{typed}<span style={{ opacity: Math.floor(s * 3) % 2 }}>|</span></div>
          <div style={{ marginTop: 30, fontSize: 30, fontWeight: 800, color: "#6a7080" }}>No job-based coverage? Compare plans here.</div>
        </div>
        <svg width={360} height={360}><circle cx={180} cy={180} r={160} fill="#d6e6ff" /><path d="M180,60 L290,100 L280,210 Q260,290 180,320 Q100,290 80,210 L70,100Z" fill="#2c6fb3" stroke={S.ink} strokeWidth={8} /><path d="M160,130 h40 v40 h40 v40 h-40 v40 h-40 v-40 h-40 v-40 h40Z" fill="#fff" /></svg>
      </div>
    </div>
    {SHOPPERS.map((sh, i) => { const t = L(6 + i) - 0.15; return <Card key={i} x={110 + i * 430} y={690} w={400} h={300} t={t} from="up">
      <div style={{ height: 14, background: sh.c }} /><div style={{ display: "flex", justifyContent: "center", marginTop: 18 }}><ShopIcon k={i} /></div>
      <div style={{ textAlign: "center", fontSize: 32, fontWeight: 900, marginTop: 14, padding: "0 10px" }}>{sh.l}</div></Card>; })}
    <Tag x={70} y={70} text="2014: MARKETPLACES OPEN" t={L(3) + 0.1} cps={24} color={S.accent.cyan} size={40} />
  </DarkStage>;
};

// S3: people like Linda & Tom -> there's help
const S3: React.FC = () => {
  const { s } = useSec();
  const lp = usePose2([{ t: 0, p: "counterRest" }, { t: L(10) + 0.3, p: "wave", stiff: 200 }, { t: L(11), p: "counterRest" }, { t: L(12) - 0.1, p: "point", stiff: 180 }]);
  const tp = usePose2([{ t: 0, p: "counterRest" }, { t: L(10) + 0.5, p: "thumbsUp", stiff: 200 }, { t: L(11) + 0.4, p: "lookLeft" }, { t: L(12), p: "lookRight" }]);
  const le = useExpr2([{ t: 0, e: "happy" }, { t: L(10) + 0.3, e: "laugh" }, { t: L(11), e: "focused" }, { t: L(12), e: "happy" }]);
  const te = useExpr2([{ t: 0, e: "happy" }, { t: L(11) + 0.4, e: "smirk" }, { t: L(12), e: "happy" }]);
  const cam: K[] = [{ t: 22.8, x: 968, y: 500, z: 1.25 }, { t: L(11), x: 968, y: 490, z: 1.32 }, { t: L(12) + 0.3, x: 1120, y: 470, z: 1.5 }, { t: 30.2, x: 1130, y: 470, z: 1.55 }];
  const coin = prog(s, L(12) - 0.1, 0.7, Easing.out(Easing.back(1.5)));
  return <AbsoluteFill style={{ background: "#2a1a10" }}>
    <Cam keys={cam}><Bakery id="c1" lp={lp} tp={tp} le={le} te={te} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        {coin > 0 && <g transform={`translate(1460,${420 - coin * 40}) scale(${coin})`} style={{ filter: `drop-shadow(0 0 ${20 + 10 * Math.sin(s * 5)}px ${S.accent.green})` }}>
          <rect x={-120} y={-80} width={240} height={150} rx={18} fill="#e8fff0" stroke={S.ink} strokeWidth={7} /><rect x={-120} y={-80} width={240} height={40} rx={10} fill="#2fc26b" stroke={S.ink} strokeWidth={7} />
          <text x={0} y={40} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={58} fill="#1f7a3a">$ HELP</text></g>}
        <Sparkle x={1580} y={330} t={L(12) + 0.3} size={30} color={S.accent.green} />
      </svg>
    </Cam>
    <Tag x={70} y={880} text="PREMIUM TAX CREDIT" sub="FEDERAL HELP THAT LOWERS YOUR MONTHLY PREMIUM" t={L(12)} cps={24} color={S.accent.green} size={42} />
  </AbsoluteFill>;
};

// S4: how it works: benchmark silver plan -> you pay a share of income, we pay the rest
const S4: React.FC = () => {
  const { s } = useSec(); const bar = prog(s, L(16) + 0.2, 0.8, eio); const rest = prog(s, L(17), 0.8, eio);
  const BX = 860, BY = 300, BW = 300, BH = 560; const share = 0.38;
  return <DarkStage c1="#24324d" seed="c1s4">
    <Card x={150} y={230} w={560} h={600} t={L(14) + 0.1} rot={-2}>
      <div style={{ height: 120, background: "linear-gradient(135deg,#e9edf2,#a9b3c1)", borderBottom: `5px solid ${S.ink}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 44, fontWeight: 900, color: "#2b3442", letterSpacing: 4 }}>SILVER</div>
      <div style={{ padding: 34 }}>
        <div style={{ fontSize: 26, fontWeight: 900, color: "#8a8a92", letterSpacing: 2 }}>BENCHMARK PLAN</div>
        <div style={{ fontSize: 38, fontWeight: 900, marginTop: 8 }}>2nd-cheapest silver plan in your area</div>
        <div style={{ fontFamily: S.hand, fontSize: 40, color: "#2c6fb3", marginTop: 22, opacity: prog(s, L(15), 0.3) }}>“middle of the road”</div>
        {[0, 1, 2].map((i) => <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 18, fontSize: 26, fontWeight: 800, color: "#5a5a62" }}><span style={{ color: "#2c9e55", fontSize: 32 }}>✔</span>{["Doctor visits", "Hospital care", "Prescriptions"][i]}</div>)}
      </div>
    </Card>
    {s > L(14) + 0.6 && <svg width={1920} height={1080} style={{ position: "absolute", opacity: prog(s, L(14) + 0.6, 0.4) }}>
      <rect x={BX} y={BY} width={BW} height={BH} rx={12} fill="rgba(200,210,230,0.18)" />
      <rect x={BX - 8} y={BY - 8} width={BW + 16} height={BH + 16} rx={20} fill="none" stroke="#fff" strokeWidth={6} opacity={0.6} />
      <rect x={BX} y={BY + BH - BH * share * bar} width={BW} height={BH * share * bar} rx={12} fill="#47a0ff" stroke={S.ink} strokeWidth={5} />
      {rest > 0 && <rect x={BX} y={BY + BH * (1 - share) * (1 - rest)} width={BW} height={BH * (1 - share) * rest} rx={12} fill="#2fc26b" stroke={S.ink} strokeWidth={5} style={{ filter: "drop-shadow(0 0 16px #2fc26b)" }} />}
      <text x={BX + BW / 2} y={BY - 30} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={30} fill="#fff">PLAN PRICE</text>
    </svg>}
    {s > L(16) + 0.4 && <div style={{ position: "absolute", left: BX + BW + 50, top: BY + BH - BH * share / 2 - 60, fontFamily: S.bold, opacity: prog(s, L(16) + 0.4, 0.3) }}>
      <div style={{ fontSize: 54, fontWeight: 900, color: "#7cc0ff" }}>YOU PAY</div><div style={{ fontFamily: S.hand, fontSize: 40, color: "#fff" }}>a fair share of your income</div></div>}
    {s > L(17) + 0.2 && <div style={{ position: "absolute", left: BX + BW + 50, top: BY + BH * (1 - share) / 2 - 60, fontFamily: S.bold, opacity: prog(s, L(17) + 0.2, 0.3) }}>
      <div style={{ fontSize: 54, fontWeight: 900, color: S.accent.green }}>TAX CREDIT PAYS</div><div style={{ fontFamily: S.hand, fontSize: 40, color: "#fff" }}>the rest</div></div>}
    {s > L(18) && <Stamp x={1500} y={190} t={L(18)} text="SIMPLE." color={S.accent.gold} rot={-8} size={64} />}
    <Tag x={70} y={70} text="HOW THE HELP WORKS" t={L(13)} cps={24} color={S.accent.green} size={40} />
  </DarkStage>;
};

// S5: original rules: help stops at 400% -> the cliff
const S5: React.FC = () => {
  const { s } = useSec(); const draw = prog(s, L(19), 2.2, eio);
  const dp = interpolate(s, [L(21), L(21) + 0.8, L(22) + 0.2, T("above") + 0.2], [250, 330, 330, 404], { ...clamp, easing: eio });
  const drop = s > T("nothing") - 0.1 ? Math.min(1, prog(s, T("nothing") - 0.1, 0.45, Easing.in(Easing.quad))) : 0;
  return <DarkStage c1="#1f2a4a" seed="c1s5">
    <HelpChart draw={draw} arp={0} dot={s > L(21) ? { p: dp, drop } : null} edgeGlow={prog(s, L(20) + 0.6, 0.4)} />
    <svg width={1920} height={1080} style={{ position: "absolute" }}><Shock x={hx(404)} y={860} t={L(23)} r={420} color={S.accent.red} /></svg>
    {s > L(20) + 0.6 && <div style={{ position: "absolute", left: hx(400) - 200, top: 220, width: 400, textAlign: "center", fontFamily: S.bold, fontWeight: 900, fontSize: 40, color: S.accent.gold, opacity: prog(s, L(20) + 0.6, 0.3) }}>400% LINE</div>}
    <Slam x={1500} y={420} t={L(23)} text="$0" size={160} sub="help" out={L(24) + 0.2} />
    {s > L(24) + 0.3 && <div style={{ position: "absolute", left: hx(400) + 20, top: 520, fontFamily: S.hand, fontWeight: 700, fontSize: 64, color: S.accent.red, textShadow: "0 0 18px rgba(255,59,48,0.6)", opacity: prog(s, L(24) + 0.3, 0.3), transform: "rotate(-4deg)" }}>← the subsidy cliff</div>}
    <Tag x={70} y={70} text="ORIGINAL RULES (2014 – 2020)" sub="HELP ENDS AT 400% OF THE POVERTY LINE" t={L(19)} cps={26} color={S.accent.gold} size={40} />
    <Source text="Illustrative shape · Source: ACA premium tax credit rules (KFF)" t={L(19) + 1} />
    <Flash t={L(23)} d={0.25} color="255,80,70" max={0.22} />
  </DarkStage>;
};

// S6: 2021 American Rescue Plan: no cliff, 8.5% cap, $0 plans
const S6: React.FC = () => {
  const { s } = useSec(); const arp = prog(s, L(27), 1.2, eio); const cap = prog(s, L(28) + 0.4, 0.5, Easing.out(Easing.back(1.4)));
  const lift = prog(s, L(26), 0.8, eio);
  return <DarkStage c1="#1b3a3a" c2="#03100c" dust="rgba(118,255,58,0.25)" seed="c1s6">
    <AbsoluteFill style={{ transform: `scale(${0.92 + 0.08 * (1 - prog(s, L(28), 1))}) translateY(${40 - lift * 40}px)` }}>
      <HelpChart draw={1} arp={Math.max(arp, lift * 0.25)} edgeGlow={1 - arp} />
    </AbsoluteFill>
    {s > L(27) + 0.6 && <Stamp x={hx(400) + 10} y={420} t={L(27) + 0.6} text="CLIFF REMOVED" color={S.accent.green} rot={-10} size={54} />}
    {cap > 0 && <div style={{ position: "absolute", left: 1210, top: 140, width: 600, padding: "18px 26px", borderRadius: 16, background: "rgba(10,30,20,0.85)", border: `4px solid ${S.accent.green}`, transform: `scale(${cap})`, transformOrigin: "100% 0", fontFamily: S.bold, color: "#fff" }}>
      <div style={{ fontSize: 26, fontWeight: 900, color: S.accent.green, letterSpacing: 2 }}>NEW MAX YOU PAY</div>
      <div style={{ fontSize: 76, fontWeight: 900, lineHeight: 1.05 }}>8.5% <span style={{ fontSize: 34 }}>of income</span></div>
      <div style={{ fontFamily: S.hand, fontSize: 34, color: "#cfe", opacity: prog(s, L(29), 0.3) }}>…no matter how much you earn</div></div>}
    {s > L(30) && <div style={{ position: "absolute", left: hx(100) + 20, top: 250, padding: "10px 22px", borderRadius: 40, background: S.accent.gold, border: `5px solid ${S.ink}`, fontFamily: S.bold, fontWeight: 900, fontSize: 40, color: "#2a1a05", transform: `scale(${prog(s, L(30) + 0.2, 0.4, Easing.out(Easing.back(2)))})` }}>$0 / month plans</div>}
    <svg width={1920} height={1080} style={{ position: "absolute" }}><Sparkle x={hx(100) + 340} y={250} t={T("zero") + 0.2} size={36} color={S.accent.gold} /></svg>
    <Tag x={70} y={70} text="2021: AMERICAN RESCUE PLAN" sub="BIGGER HELP · NO CLIFF (2021 – 2025)" t={L(25) + 0.3} cps={26} color={S.accent.green} size={40} />
    <Source text="Illustrative shape · Sources: American Rescue Plan Act 2021, KFF" t={L(25) + 1} />
  </DarkStage>;
};

// S7: 2022 extension -> record enrollment -> expiration date
const S7: React.FC = () => {
  const { s, f } = useSec(); const ext = prog(s, L(31) + 1.4, 1.4, eio); const cr = crowd(160, "c1cr", 1500, 260);
  const keys: MK[] = [{ t: 81.0, x: YX(2021), y: 0, z: 0.8, tilt: 56, rz: -3 }, { t: L(31) + 2.5, x: YX(2023.2), y: 0, z: 0.78, tilt: 54, rz: -2 }, { t: L(32), x: YX(2023.3), y: -260, z: 0.62, tilt: 40, rz: 0 }, { t: L(35) - 0.3, x: YX(2023.5), y: -260, z: 0.66, tilt: 42 }, { t: L(36), x: YX(2026), y: 0, z: 1.15, tilt: 52, rz: 4 }, { t: 103, x: YX(2026) + 40, y: 0, z: 1.25, tilt: 50, rz: 5 }];
  const n = Math.round(interpolate(s, [L(32), L(34) + 2.2], [0, 160], { ...clamp, easing: Easing.out(Easing.quad) }));
  const exp = prog(s, L(36), 0.5, Easing.out(Easing.back(1.6)));
  return <DarkStage c1="#1a2650" seed="c1s7">
    <TimelineFloor keys={keys}>
      {[2021, 2022, 2023, 2024, 2025].map((yr) => <YearPost key={yr} yr={yr} t={-1} hot={yr === 2021 || yr === 2022} />)}
      <div style={{ position: "absolute", left: YX(2021), top: 40, width: (YX(2023) - YX(2021)) + (YX(2026) - YX(2023)) * ext, height: 70, borderRadius: 14, background: "linear-gradient(90deg,#1f8a4c,#2fc26b)", border: `5px solid ${S.ink}`, boxShadow: "0 0 30px rgba(47,194,107,0.6)", fontFamily: S.bold, fontWeight: 900, fontSize: 40, color: "#fff", lineHeight: "60px", paddingLeft: 30, boxSizing: "border-box", whiteSpace: "nowrap", overflow: "hidden" }}>EXTRA HELP · 2021 → END OF 2025</div>
      <Standee x={YX(2023.3) - 750} y={-300}><svg opacity={1 - prog(s, L(35), 0.6)} width={1500} height={300} style={{ position: "absolute", left: 0, top: -300, overflow: "visible" }}>{cr.slice(0, n).sort((a, b) => a.y - b.y).map((p, i) => <g key={i} transform={`translate(${p.x},${p.y + 20})`}><Person h={70 * p.hh} c={p.c} skin={p.sk} walk={f * 0.2 + p.d * 6} /></g>)}</svg></Standee>
      <Standee x={YX(2026)} y={-20}>{exp > 0 && <div style={{ position: "absolute", left: -230, top: -300, width: 460, height: 260, transform: `scale(${exp}) rotate(${Math.sin(f * 0.25) * 3}deg)`, transformOrigin: "50% 100%" }}>
        <svg width={460} height={260} style={{ position: "absolute", overflow: "visible" }}><path d="M14,14 L360,14 L446,130 L360,246 L14,246Z" fill="#fff6ea" stroke={S.ink} strokeWidth={10} strokeLinejoin="round" /><circle cx={360} cy={130} r={18} fill="#1a1a1a" /></svg>
        <div style={{ position: "absolute", left: 30, top: 34, width: 320, textAlign: "center", fontFamily: S.bold }}><div style={{ fontSize: 30, fontWeight: 900, color: "#888", letterSpacing: 2 }}>EXPIRES</div><div style={{ fontSize: 68, fontWeight: 900, color: S.accent.red, lineHeight: 1.1 }}>DEC 31</div><div style={{ fontSize: 40, fontWeight: 900, color: "#2b2b30" }}>2025</div></div></div>}</Standee>
    </TimelineFloor>
    {s > L(34) && s < L(35) + 0.2 && <Slam x={960} y={110} t={L(34) + 0.4} text={<span>~{interpolate(s, [L(34) + 0.4, T("million") + 0.4], [0, 22], { ...clamp, easing: Easing.out(Easing.cubic) }).toFixed(0)} MILLION</span>} size={120} color={S.accent.green} sub="people with marketplace coverage (2025, record)" out={L(35)} />}
    <Tag x={70} y={70} text="2022: EXTENDED THROUGH 2025" t={L(31) + 0.3} cps={26} color={S.accent.green} size={40} />
    {s > L(34) && <Source text="2025 effectuated enrollment ≈ 21.8–22 million · Sources: KFF, CMS" t={L(34)} />}
  </DarkStage>;
};

export const Ch1: React.FC = () => <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="c1a" a={0} b={8.0} outTr="whip"><S1 /></Shot>
  <Shot id="c1b" a={8.0} b={23.0} inTr="whip" outTr="whip"><S2 /></Shot>
  <Shot id="c1c" a={23.0} b={29.8} inTr="whip" outTr="zoom"><S3 /></Shot>
  <Shot id="c1d" a={29.8} b={42.6} inTr="zoom" outTr="whip"><S4 /></Shot>
  <Shot id="c1e" a={42.6} b={58.85} inTr="whip" outTr="cut"><S5 /></Shot>
  <Shot id="c1f" a={58.85} b={81.3} inTr="cut" outTr="whip"><S6 /></Shot>
  <Shot id="c1g" a={81.3} b={CH1_DUR + 1} inTr="whip"><S7 /></Shot>
</AbsoluteFill>;
