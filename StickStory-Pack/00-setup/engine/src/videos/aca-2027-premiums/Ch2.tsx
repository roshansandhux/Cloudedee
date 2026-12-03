// Chapter 2 - "The cliff is back" (Dec 31 2025 -> 2026)
import React from "react";
import { AbsoluteFill, Easing, interpolate, random } from "remotion";
import { clamp, Cam, eio, Flash, FreezeLook, K, prog, S, Shot, useSec } from "../../styles/stickstory/core";
import { usePose2, useExpr2 } from "../../styles/stickstory/rig2";
import { HandText, Particles, Shock, Sparkle, Tag } from "../../styles/stickstory/fx";
import { Box3D, Standee } from "../../styles/stickstory/fx2";
import { Bakery, Card, chap, ChData, DarkStage, Floor3D, mk, MK, Person, PCOL, SKINS, Slam, Source, Stamp } from "./Kit";
import { HelpChart, hx } from "./Charts";
import D from "./ch/ch2.json";
const { T, L, END, Wd } = chap(D as ChData);
export const CH2_DUR = Math.ceil((END + 0.9) * 10) / 10;

// A: New Year's Eve 2025 - the clock strikes midnight, the help balloon pops
const SA: React.FC = () => {
  const { s, f } = useSec(); const mid = L(2) + 0.35; const secs = Math.min(60, Math.floor(interpolate(s, [0, mid], [52, 60], clamp)));
  const pop = s > T("gone") ? prog(s, T("gone"), 0.35) : 0; const hand = (secs / 60) * 360;
  return <DarkStage c1="#2a1c3a" c2="#05030a" dust="rgba(255,194,61,0.25)" seed="c2a">
    {s > mid && <svg width={1920} height={1080} style={{ position: "absolute" }}>{[0, 1, 2, 3, 4, 5].map((k) => { const t0 = mid + k * 0.35; const p = prog(s, t0, 1.4); if (p <= 0 || p >= 1) return null; const cx = 260 + random(`fw${k}`) * 1400, cy = 160 + random(`fy${k}`) * 300; const col = ["#ffc23d", "#ff7ab0", "#47d7ff", "#76ff3a"][k % 4];
      return <g key={k} opacity={1 - p}>{Array.from({ length: 18 }, (_, i) => { const a = (i / 18) * 6.283; return <line key={i} x1={cx + Math.cos(a) * 30 * p} y1={cy + Math.sin(a) * 30 * p + p * p * 40} x2={cx + Math.cos(a) * 170 * p} y2={cy + Math.sin(a) * 170 * p + p * p * 60} stroke={col} strokeWidth={5} strokeLinecap="round" />; })}</g>; })}</svg>}
    {/* clock */}
    <svg width={1920} height={1080} style={{ position: "absolute" }}>
      <g transform="translate(700,560)">
        <circle r={300} fill="#fffaf0" stroke={S.ink} strokeWidth={14} style={{ filter: "drop-shadow(0 30px 40px rgba(0,0,0,0.6))" }} />
        {Array.from({ length: 12 }, (_, i) => <line key={i} x1={0} y1={-262} x2={0} y2={-230} stroke={S.ink} strokeWidth={10} transform={`rotate(${i * 30})`} />)}
        <text y={-160} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={56} fill={S.ink}>12</text>
        <line x1={0} y1={20} x2={0} y2={-200} stroke={S.ink} strokeWidth={18} strokeLinecap="round" transform={`rotate(${s > mid ? 0 : -0.5})`} />
        <line x1={0} y1={20} x2={0} y2={-150} stroke={S.ink} strokeWidth={24} strokeLinecap="round" />
        <line x1={0} y1={40} x2={0} y2={-240} stroke={S.accent.red} strokeWidth={7} strokeLinecap="round" transform={`rotate(${hand})`} />
        <circle r={20} fill={S.accent.red} stroke={S.ink} strokeWidth={6} />
      </g>
      {/* help balloon */}
      <g transform={`translate(1360,${470 + Math.sin(s * 2) * 14})`}>
        {pop === 0 ? <g><path d="M0,150 Q20,250 -10,380" stroke="#ddd" strokeWidth={4} fill="none" /><ellipse rx={150} ry={170} fill="#2fc26b" stroke={S.ink} strokeWidth={10} /><ellipse cx={-50} cy={-70} rx={36} ry={56} fill="#fff" opacity={0.35} />
          <text y={20} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={54} fill="#fff">EXTRA</text><text y={80} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={54} fill="#fff">HELP</text></g>
          : Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * 6.283; return <path key={i} d="M-30,-14 L30,-8 L22,16 L-26,10Z" fill="#2fc26b" stroke={S.ink} strokeWidth={5} transform={`translate(${Math.cos(a) * 260 * pop},${Math.sin(a) * 200 * pop + pop * pop * 300}) rotate(${i * 50 + pop * 300})`} opacity={1 - pop} />; })}
      </g>
      <Shock x={1360} y={470} t={T("gone")} r={380} color={S.accent.green} />
    </svg>
    <div style={{ position: "absolute", left: 400, top: 900, width: 600, textAlign: "center", fontFamily: S.bold, fontWeight: 900, fontSize: 54, color: "#fff" }}>{s < mid ? `11:59:${String(secs).padStart(2, "0")} PM` : "12:00 AM"}</div>
    <Tag x={70} y={70} text="DEC 31, 2025" sub="CONGRESS DID NOT EXTEND THE EXTRA HELP" t={0.3} cps={24} color={S.accent.gold} size={42} />
    <Flash t={mid} d={0.3} color="255,240,200" max={0.35} />
  </DarkStage>;
};
// A2: the old cliff comes right back
const SA2: React.FC = () => {
  const { s } = useSec(); const back = prog(s, L(3), 1.0, Easing.in(Easing.cubic));
  return <DarkStage c1="#2a1530" seed="c2a2">
    <HelpChart draw={1} arp={1 - back} edgeGlow={back} />
    {s > L(3) + 0.9 && <Stamp x={hx(400) + 260} y={420} t={L(3) + 0.9} text="CLIFF IS BACK" color={S.accent.red} rot={-8} size={60} />}
    <svg width={1920} height={1080} style={{ position: "absolute" }}><Shock x={hx(400)} y={600} t={L(3) + 1.0} r={500} color={S.accent.red} /></svg>
    <Tag x={70} y={70} text="2026 RULES" sub="HELP ENDS AT 400% OF THE POVERTY LINE - AGAIN" t={L(3)} cps={24} color={S.accent.red} size={40} />
    <Flash t={L(3) + 1.0} d={0.25} color="255,80,70" max={0.22} />
  </DarkStage>;
};

// B: where is the edge? single / couple / family of 4
const HH = [{ who: "SINGLE", n: 1, amt: "$62,600", line: 5 }, { who: "COUPLE", n: 2, amt: "$84,600", line: 6 }, { who: "FAMILY OF 4", n: 4, amt: "$128,600", line: 7 }];
const SB: React.FC = () => {
  const { s } = useSec(); const q = prog(s, L(4), 0.5);
  return <DarkStage c1="#2b1f3f" seed="c2b">
    <div style={{ opacity: 1 - prog(s, L(5) - 0.2, 0.3) }}><HandText x={960} y={440} text="Where is the edge?" t={L(4)} wps={4.5} size={96} align="center" color={S.accent.gold} /></div>
    {HH.map((h, i) => { const t = i === 0 ? T("single") - 0.9 : L(h.line) - 0.1; const hot = i === 1 && s > L(8) - 0.5;
      return <Card key={i} x={150 + i * 560} y={250} w={500} h={600} t={t} from="up" bg={hot ? "linear-gradient(180deg,#fff7e0,#ffe2a6)" : undefined}>
        <div style={{ height: 16, background: [S.accent.cyan, S.accent.gold, S.accent.violet][i] }} />
        <svg width={490} height={230} style={{ display: "block" }}>{Array.from({ length: h.n }, (_, k) => { const x = 245 + (k - (h.n - 1) / 2) * 92; const hh = h.n === 4 && k >= 2 ? 120 : 170;
          return <g key={k} transform={`translate(${x},215)`}><Person h={hh} c={PCOL[(k + i * 2) % PCOL.length]} skin={SKINS[(k + i) % SKINS.length]} /></g>; })}</svg>
        <div style={{ textAlign: "center", fontSize: 40, fontWeight: 900, letterSpacing: 3, color: "#5a5a62", marginTop: 10 }}>{h.who}</div>
        <div style={{ textAlign: "center", fontSize: 26, fontWeight: 800, color: "#8a8a92", marginTop: 26 }}>CLIFF AT ABOUT</div>
        <div style={{ textAlign: "center", fontSize: 84, fontWeight: 900, color: S.accent.red, lineHeight: 1.1 }}>{h.amt}</div>
        <div style={{ textAlign: "center", fontSize: 24, fontWeight: 800, color: "#8a8a92" }}>income per year</div></Card>; })}
    {q > 0 && <Tag x={70} y={70} text="THE 2026 SUBSIDY CLIFF" sub="400% OF THE FEDERAL POVERTY LINE" t={L(5)} cps={24} color={S.accent.red} size={40} />}
    <Source text="400% of the 2025 HHS poverty guidelines (used for 2026 coverage), 48 states + DC · Alaska & Hawaii are higher" t={L(5)} />
  </DarkStage>;
};

// C: Linda & Tom are $400 over the line
const RulerX = (v: number) => 260 + (v - 83000) / 3000 * 1400;
const SC: React.FC = () => {
  const { s } = useSec();
  const lp = usePose2([{ t: 0, p: "counterRest" }, { t: L(9), p: "lookRight" }, { t: L(10) + 0.4, p: "facepalm", stiff: 160 }, { t: T("lose") - 0.1, p: "headGrab", stiff: 260 }]);
  const tp = usePose2([{ t: 0, p: "counterRest" }, { t: L(9) + 0.3, p: "shrug", stiff: 160 }, { t: L(10) + 0.6, p: "lookLeft" }, { t: T("lose"), p: "recoil", stiff: 260 }, { t: T("lose") + 0.8, p: "slump" }]);
  const le = useExpr2([{ t: 0, e: "neutral" }, { t: L(9), e: "happy" }, { t: L(10) + 0.4, e: "worried" }, { t: T("lose") - 0.1, e: "shock" }]);
  const te = useExpr2([{ t: 0, e: "neutral" }, { t: L(9) + 0.3, e: "smirk" }, { t: L(10) + 0.6, e: "worried" }, { t: T("lose"), e: "shock" }, { t: T("lose") + 0.8, e: "sad" }]);
  const cam: K[] = [{ t: 30.4, x: 968, y: 560, z: 1.12 }, { t: L(9), x: 968, y: 540, z: 1.18 }, { t: L(11), x: 968, y: 520, z: 1.25 }, { t: T("lose"), x: 968, y: 500, z: 1.4 }, { t: 44.4, x: 968, y: 500, z: 1.46 }];
  const rul = prog(s, L(9) - 0.2, 0.5, Easing.out(Easing.back(1.3))); const them = interpolate(s, [L(9) + 0.3, L(9) + 2.0], [83200, 85000], { ...clamp, easing: eio });
  const gap = prog(s, L(10) + 0.5, 0.5);
  return <AbsoluteFill style={{ background: "#2a1a10" }}>
    <Cam keys={cam} shake={[{ t: T("lose"), amp: 9 }]}><Bakery id="c2c" lp={lp} tp={tp} le={le} te={te} sweat={s > T("lose")} /></Cam>
    {rul > 0 && <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 300, transform: `translateY(${(1 - rul) * -300}px)` }}>
      <div style={{ position: "absolute", left: 180, top: 20, width: 1560, height: 225, borderRadius: 18, background: "rgba(14,12,20,0.88)", boxShadow: "0 20px 40px rgba(0,0,0,0.5)" }} />
      <svg width={1920} height={300} style={{ position: "absolute" }}>
        <line x1={RulerX(83000)} x2={RulerX(86000)} y1={170} y2={170} stroke="#fff" strokeWidth={5} />
        {[83000, 84000, 85000, 86000].map((v) => <g key={v}><line x1={RulerX(v)} x2={RulerX(v)} y1={158} y2={182} stroke="#fff" strokeWidth={4} /><text x={RulerX(v)} y={218} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={26} fill="#cfd8ff">${v.toLocaleString("en-US")}</text></g>)}
        <rect x={RulerX(83000)} y={150} width={RulerX(84600) - RulerX(83000)} height={40} fill="rgba(47,194,107,0.35)" />
        <rect x={RulerX(84600)} y={150} width={RulerX(86000) - RulerX(84600)} height={40} fill="rgba(255,59,48,0.25)" />
        <line x1={RulerX(84600)} x2={RulerX(84600)} y1={70} y2={190} stroke={S.accent.red} strokeWidth={7} style={{ filter: `drop-shadow(0 0 10px ${S.accent.red})` }} />
        <text x={RulerX(84600) - 14} y={120} textAnchor="end" fontFamily={S.bold} fontWeight={900} fontSize={28} fill={S.accent.red}>CLIFF $84,600</text>
        <g transform={`translate(${RulerX(them)},130)`}><path d="M0,40 L-22,0 L22,0Z" fill={S.accent.gold} stroke={S.ink} strokeWidth={4} /><text y={-14} textAnchor="start" x={-20} fontFamily={S.bold} fontWeight={900} fontSize={28} fill={S.accent.gold}>LINDA & TOM</text></g>
        {gap > 0 && <g opacity={gap}><path d={`M${RulerX(84600)},140 L${RulerX(85000)},140`} stroke="#fff" strokeWidth={5} /><text x={(RulerX(84600) + RulerX(85000)) / 2 + 150} y={66} textAnchor="middle" fontFamily={S.hand} fontWeight={700} fontSize={40} fill="#fff">+$400 over</text></g>}
      </svg></div>}
    {s > L(11) && <Slam x={1500} y={720} t={T("help", 2) - 0.1} text="−$0 HELP" size={90} color={S.accent.red} sub="all of it, gone" />}
    <Tag x={70} y={880} text="LINDA & TOM: ≈ $85,000" sub="ABOUT $400 OVER THE 2026 CLIFF (ILLUSTRATIVE)" t={L(9)} cps={24} color={S.accent.gold} size={40} />
    <FreezeLook t={T("lose")} t2={T("lose") + 0.8} />
  </AbsoluteFill>;
};

// D: prices rise with age (ACA federal default age curve)
const AGES: [number, number][] = [[21, 1.0], [30, 1.135], [40, 1.278], [50, 1.786], [60, 2.714], [64, 3.0]];
const SD: React.FC = () => {
  const { s } = useSec();
  const keys: MK[] = [{ t: 44.0, x: 0, y: -60, z: 0.78, tilt: 62, rz: -2 }, { t: L(14), x: 0, y: -40, z: 0.82, tilt: 58, rz: -4 }, { t: L(15), x: 330, y: -20, z: 1.0, tilt: 52, rz: -8 }, { t: 60.2, x: 380, y: -20, z: 1.06, tilt: 50, rz: -9 }];
  const x = mk(keys, s, "x"), y = mk(keys, s, "y"), z = mk(keys, s, "z"), tilt = mk(keys, s, "tilt"), rz = mk(keys, s, "rz");
  return <DarkStage c1="#2a2448" seed="c2d">
    <AbsoluteFill style={{ perspective: 1400, perspectiveOrigin: "50% 30%" }}>
      <Floor3D x={x} y={y} z={z} tilt={tilt} rz={rz} grid="rgba(155,107,255,0.2)" base="#16122e">
        {AGES.map(([age, m], i) => { const bx = -800 + i * 300; const h = m * 170 * prog(s, L(13) + 0.3 + i * 0.25, 0.6, Easing.out(Easing.back(1.3))); const hot = age >= 60 && s > L(15) - 0.2;
          return <div key={age} style={{ transformStyle: "preserve-3d" }}>
            <div style={{ position: "absolute", left: bx - 120, top: 110, width: 240, textAlign: "center", fontFamily: S.bold, fontWeight: 900, fontSize: 44, color: hot ? S.accent.gold : "#cfd8ff" }}>AGE {age}</div>
            <Standee x={bx} y={0}>{h > 2 && <Box3D w={170} dpt={150} h={h} front={hot ? "linear-gradient(to top,#8a1d16,#ff3b30 75%,#ff9a8f)" : "linear-gradient(to top,#3a2a8a,#9b6bff 75%,#d4c2ff)"} side={hot ? "#7a1610" : "#2a1d6a"} top={hot ? "#ffb3aa" : "#e2d6ff"} />}
              {h > 2 && <div style={{ position: "absolute", left: -100, top: -h - 80, width: 200, textAlign: "center", fontFamily: S.bold, fontWeight: 900, fontSize: 50, color: "#fff", textShadow: "0 3px 8px #000" }}>{m.toFixed(1)}×</div>}</Standee>
          </div>; })}
      </Floor3D>
    </AbsoluteFill>
    <Slam x={560} y={150} t={T("three") - 0.05} text="UP TO 3×" size={110} color={S.accent.red} sub="for the same plan" out={L(15) + 0.3} />
    <Tag x={70} y={70} text="PRICE GOES UP WITH AGE" sub="SAME PLAN · FULL PRICE · RELATIVE TO AGE 21" t={L(13)} cps={24} color={S.accent.violet} size={40} />
    <Source text="Federal default ACA age rating curve (age 21 = 1.0, age 64 = 3.0) · CMS" t={L(13) + 0.5} />
  </DarkStage>;
};

// E: KFF example: ~$22,600 more in 2026 (projection)
const Bill: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => <g transform={`translate(${x},${y}) rotate(${r})`}><rect x={-80} y={-36} width={160} height={72} rx={6} fill="#7fd38a" stroke="#1f5a2a" strokeWidth={4} /><circle r={20} fill="#a8e6b0" stroke="#1f5a2a" strokeWidth={3} /><text y={9} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={26} fill="#1f5a2a">$</text></g>;
const SE: React.FC = () => {
  const { s } = useSec(); const t0 = Wd(16, 21) - 0.2; const n = Math.round(interpolate(s, [t0, L(16) + 12], [0, 46], clamp));
  const v = interpolate(s, [t0, Wd(16, 26) + 0.3], [0, 22600], { ...clamp, easing: Easing.out(Easing.cubic) });
  return <DarkStage c1="#1d3a2a" c2="#03100a" dust="rgba(118,255,58,0.2)" seed="c2e">
    <svg width={1920} height={1080} style={{ position: "absolute" }}>
      <ellipse cx={1340} cy={900} rx={420} ry={60} fill="rgba(0,0,0,0.5)" />
      {Array.from({ length: n }, (_, i) => { const row = Math.floor(i / 8), c = i % 8; return <Bill key={i} x={1140 + (c - 3.5) * 50 + (row % 2) * 20 + random(`b${i}`) * 20} y={860 - row * 40 - random(`bb${i}`) * 10} r={(random(`br${i}`) - 0.5) * 30} />; })}
    </svg>
    <Card x={140} y={220} w={820} h={560} t={L(16) + 0.1} rot={-1.5}>
      <div style={{ padding: "40px 50px" }}>
        <div style={{ fontSize: 28, fontWeight: 900, letterSpacing: 3, color: "#2c6e49" }}>KFF EXAMPLE · 2026</div>
        <div style={{ fontSize: 40, fontWeight: 900, marginTop: 16, lineHeight: 1.2 }}>Couple, both 60<br />Income ≈ $85,000</div>
        <div style={{ fontSize: 28, fontWeight: 800, color: "#8a8a92", marginTop: 30 }}>EXTRA COST PER YEAR</div>
        <div style={{ fontSize: 120, fontWeight: 900, color: S.accent.red, lineHeight: 1.05 }}>+{"$" + Math.round(v).toLocaleString("en-US")}</div>
      </div>
    </Card>
    {s > L(17) && <Stamp x={700} y={760} t={L(17) + 0.1} text="PROJECTION" color="#d3261b" rot={-10} size={60} />}
    {s > L(18) && <HandText x={1340} y={170} text="that's how steep the cliff is" t={L(18) + 0.3} wps={4} size={56} color={S.accent.gold} align="center" w={900} />}
    <Tag x={70} y={70} text="WHAT THE CLIFF COSTS" t={L(16)} cps={24} color={S.accent.red} size={40} />
    <Source text="Projection, not a bill for every couple · Sources: KFF, Bipartisan Policy Center" t={L(16) + 0.5} />
  </DarkStage>;
};

// F: under the cliff too: +114% ($888 -> $1,904 per year)
const SF: React.FC = () => {
  const { s } = useSec();
  const keys: MK[] = [{ t: 78.8, x: 0, y: -80, z: 0.85, tilt: 60, rz: 6 }, { t: L(22), x: 0, y: -60, z: 0.95, tilt: 56, rz: 3 }, { t: L(23) + 0.2, x: 160, y: -40, z: 1.08, tilt: 50, rz: -4 }, { t: 101.3, x: 170, y: -40, z: 1.1, tilt: 49, rz: -5 }];
  const x = mk(keys, s, "x"), y = mk(keys, s, "y"), z = mk(keys, s, "z"), tilt = mk(keys, s, "tilt"), rz = mk(keys, s, "rz");
  const b1 = 888 / 1904 * 520 * prog(s, T("eight") - 0.1, 0.6, Easing.out(Easing.back(1.3))), b2 = 520 * prog(s, T("nine") - 0.2, 0.9, Easing.out(Easing.back(1.2)));
  return <DarkStage c1="#3a2418" c2="#0a0503" dust="rgba(255,154,61,0.25)" seed="c2f">
    <HandText x={960} y={160} text="People under the cliff felt it too." t={L(19)} wps={4} size={70} align="center" color="#fff" />
    {s < L(21) && <div style={{ position: "absolute", left: 360, top: 440, width: 1200, textAlign: "center", fontFamily: S.bold, fontWeight: 900, fontSize: 56, color: "#ffd8b0", opacity: prog(s, L(20) + 0.2, 0.4) }}>without the boost → a <span style={{ color: S.accent.red }}>bigger share</span> of income</div>}
    {s > L(21) - 0.3 && <AbsoluteFill style={{ perspective: 1400, perspectiveOrigin: "50% 30%", opacity: prog(s, L(21) - 0.3, 0.4) }}>
      <Floor3D x={x} y={y} z={z} tilt={tilt} rz={rz} grid="rgba(255,154,61,0.18)" base="#24140a" oy={760}>
        {[[-260, b1, "$888", "2025", "#2fc26b", "#14603a"], [260, b2, "$1,904", "2026", "#ff3b30", "#8a1d16"]].map(([bx, h, lab, yr, c, d], i) =>
          <div key={i} style={{ transformStyle: "preserve-3d" }}>
            <div style={{ position: "absolute", left: (bx as number) - 120, top: 110, width: 240, textAlign: "center", fontFamily: S.bold, fontWeight: 900, fontSize: 50, color: "#ffd8b0" }}>{yr}</div>
            <Standee x={bx as number} y={0}>{(h as number) > 2 && <Box3D w={220} dpt={180} h={h as number} front={`linear-gradient(to top, ${d}, ${c} 70%, #fff8)`} side={d as string} top={c as string} />}
              {(h as number) > 2 && <div style={{ position: "absolute", left: -160, top: -(h as number) - 90, width: 320, textAlign: "center", fontFamily: S.bold, fontWeight: 900, fontSize: 64, color: "#fff", textShadow: "0 3px 8px #000" }}>{lab}</div>}</Standee></div>)}
      </Floor3D></AbsoluteFill>}
    <Slam x={1500} y={300} t={T("fourteen") - 0.1} text="+114%" size={130} color={S.accent.red} sub="avg. yearly premium, subsidized buyers" out={L(22) - 0.2} />
    {s > L(23) && <Stamp x={960} y={960} t={L(23)} text="MORE THAN DOUBLE" color={S.accent.red} rot={-8} size={56} />}
    {s > L(21) && <Tag x={70} y={70} text="KFF PROJECTION · 2026" sub="AVERAGE NET PREMIUM PER YEAR" t={L(21)} cps={24} color={S.accent.gold} size={40} />}
    <Source text="Projection for subsidized enrollees, 2025 vs 2026 · Source: KFF" t={L(21)} />
  </DarkStage>;
};

// G: so what did people do? they walked away
const SG: React.FC = () => {
  const { s, f } = useSec(); const go = L(26) - 0.3;
  const ppl = Array.from({ length: 26 }, (_, i) => ({ x: 120 + (i % 13) * 135 + (Math.floor(i / 13) ? 60 : 0), y: Math.floor(i / 13) ? 900 : 820, d: random(`w${i}`), c: PCOL[i % PCOL.length], sk: SKINS[i % SKINS.length] }));
  return <DarkStage c1="#1f2238" seed="c2g">
    <div style={{ position: "absolute", left: 560, top: 140, width: 800, height: 380, borderRadius: 26, background: "linear-gradient(#e9eef5,#c9d3e2)", border: `8px solid ${S.ink}`, boxShadow: "0 30px 60px rgba(0,0,0,0.6)", fontFamily: S.bold, textAlign: "center" }}>
      <div style={{ fontSize: 34, fontWeight: 900, color: "#2c6fb3", letterSpacing: 4, marginTop: 50 }}>HEALTH INSURANCE</div>
      <div style={{ fontSize: 88, fontWeight: 900, color: "#17213a" }}>MARKETPLACE</div>
      <div style={{ fontSize: 40, fontWeight: 900, color: S.accent.red }}>2026 PRICES</div></div>
    <svg width={1920} height={1080} style={{ position: "absolute" }}>
      <rect x={0} y={940} width={1920} height={140} fill="#0c0e1a" />
      {ppl.map((p, i) => { const leave = Math.max(0, s - go - p.d * 0.8); const x = p.x + leave * leave * 260 + leave * 160; const walk = leave > 0 ? f * 0.45 : 0;
        return <g key={i} transform={`translate(${x},${p.y}) scale(${leave > 0 ? -1 : 1},1)`}><Person h={130} c={p.c} skin={p.sk} walk={walk + i} /></g>; })}
    </svg>
    <div style={{ position: "absolute", left: 0, top: 560, width: 1920, textAlign: "center", opacity: 1 - prog(s, L(26), 0.3) }}><HandText x={960} y={0} text="So what did people do?" t={L(24)} wps={4.5} size={72} align="center" /></div>
    {s > L(26) && <HandText x={960} y={600} text="They walked away." t={L(26)} wps={4} size={86} align="center" color={S.accent.red} />}
  </DarkStage>;
};

export const Ch2: React.FC = () => <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="c2a" a={0} b={8.0} outTr="cut"><SA /></Shot>
  <Shot id="c2a2" a={8.0} b={10.3} inTr="cut" outTr="whip"><SA2 /></Shot>
  <Shot id="c2b" a={10.3} b={30.5} inTr="whip" outTr="whip"><SB /></Shot>
  <Shot id="c2c" a={30.5} b={44.1} inTr="whip" outTr="zoom"><SC /></Shot>
  <Shot id="c2d" a={44.1} b={59.8} inTr="zoom" outTr="whip"><SD /></Shot>
  <Shot id="c2e" a={59.8} b={78.85} inTr="whip" outTr="whip"><SE /></Shot>
  <Shot id="c2f" a={78.85} b={101.0} inTr="whip" outTr="cut"><SF /></Shot>
  <Shot id="c2g" a={101.0} b={CH2_DUR + 1} inTr="cut"><SG /></Shot>
</AbsoluteFill>;
