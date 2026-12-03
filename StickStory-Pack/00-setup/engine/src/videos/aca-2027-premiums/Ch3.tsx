// Chapter 3 - "2.6 million fewer" (why people left: cost vs phantom enrollments)
import React from "react";
import { AbsoluteFill, Easing, interpolate, random } from "remotion";
import { clamp, Cam, eio, Flash, K, prog, S, Shot, useSec } from "../../styles/stickstory/core";
import { Character, Look2, usePose2, useExpr2 } from "../../styles/stickstory/rig2";
import { HandText, Shock, Sparkle, Tag } from "../../styles/stickstory/fx";
import { Card, chap, ChData, DarkStage, Person, PCOL, SKINS, Slam, Source, Stamp, Phone } from "./Kit";
import D from "./ch/ch3.json";
const { T, L, END, Wd } = chap(D as ChData);
export const CH3_DUR = Math.ceil((END + 0.9) * 10) / 10;

const RESEARCHER: Look2 = { hair: "bob", hairColor: "#2a2230", hairLight: "#5a4a66", glasses: "rect", outfit: "jacket", hoodie: ["#5b6cff", "#3a46b8", "#8a98ff"], skin: ["#d9a173", "#b9804f", "#7a4a2a"], lips: "#a8485a", earrings: "#e8e8f0", brow: "#2a2230" };
const OFFICIAL: Look2 = { hair: "side", hairColor: "#6a4a30", hairLight: "#9a7050", outfit: "suit", hoodie: ["#3b4250", "#252a33", "#5b6474"], shirt: "#f4f4f8", tie: "#c8402f", beard: true, brow: "#4a3020" };

// A: 23.1M picked a plan ... but picking is not paying
const SA: React.FC = () => {
  const { s, f } = useSec(); const n = Math.round(interpolate(s, [L(1) + 2, Wd(1, 9) + 0.5], [0, 23.1] as number[], { ...clamp, easing: Easing.out(Easing.cubic) }) * 10) / 10;
  const split = prog(s, L(3), 0.6, eio);
  return <DarkStage c1="#18324a" seed="c3a">
    <HandText x={960} y={110} text="Here's the strange part." t={L(0)} wps={4.5} size={64} align="center" color={S.accent.gold} />
    <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: `translateX(${-split * 460}px) scale(${1 - split * 0.15})`, transformOrigin: "50% 60%" }}>
      {s > L(1) + 1.8 && <Slam x={960} y={250} t={L(1) + 1.8} text={`${n.toFixed(1)} MILLION`} size={120} color={S.accent.cyan} sub="picked a plan for 2026" />}
      <svg width={1920} height={1080} style={{ position: "absolute" }}>{Array.from({ length: 40 }, (_, i) => { const on = prog(s, L(1) + 0.5 + random(`a${i}`) * 3, 0.3, Easing.out(Easing.back(2))); const x = 360 + (i % 20) * 62 + (Math.floor(i / 20) ? 31 : 0), y = 800 + Math.floor(i / 20) * 110;
        return on > 0 ? <g key={i} transform={`translate(${x},${y}) scale(${on})`}><Person h={95} c={PCOL[i % 7]} skin={SKINS[i % 5]} /><g transform="translate(0,-150)"><circle r={18} fill={S.accent.green} stroke={S.ink} strokeWidth={4} /><path d="M-8,0 L-2,7 L9,-7" stroke="#fff" strokeWidth={5} fill="none" /></g></g> : null; })}</svg>
    </div>
    {split > 0 && <div style={{ position: "absolute", left: 1150, top: 330, width: 640, opacity: split, fontFamily: S.bold, textAlign: "center" }}>
      <div style={{ fontSize: 120, fontWeight: 900, color: "#fff" }}>≠</div>
      <div style={{ margin: "10px auto", width: 420, height: 260, borderRadius: 26, background: "linear-gradient(135deg,#ffc23d,#e08a1e)", border: `7px solid ${S.ink}`, position: "relative", boxShadow: "0 20px 40px rgba(0,0,0,0.5)" }}>
        <div style={{ position: "absolute", left: 0, top: 50, width: "100%", height: 50, background: "#2a1a05" }} /><div style={{ position: "absolute", left: 36, top: 140, width: 70, height: 50, borderRadius: 8, background: "#ffe9a8", border: "4px solid #7a5a10" }} />
        <div style={{ position: "absolute", right: 30, bottom: 26, fontSize: 30, fontWeight: 900, color: "#2a1a05" }}>PAY 1ST BILL</div></div>
      <div style={{ fontFamily: S.hand, fontSize: 48, color: "#fff", marginTop: 16 }}>picking ≠ paying</div></div>}
    <Tag x={70} y={880} text="2026 OPEN ENROLLMENT" sub="PLAN SELECTIONS (CMS)" t={L(1) + 0.3} cps={24} color={S.accent.cyan} size={38} />
  </DarkStage>;
};

// B: paid coverage in February: 21.8M -> 19.2M (-12%, ~2.6M)
const SB: React.FC = () => {
  const { s } = useSec(); const b1 = prog(s, L(4) - 0.4, 0.7, Easing.out(Easing.back(1.2))); const b2 = prog(s, Wd(4, 4) - 0.2, 0.9, Easing.out(Easing.back(1.2)));
  const H = 520, base = 860; const h1 = H * b1, h2 = H * 19.2 / 21.8 * b2; const gap = prog(s, L(6), 0.5);
  return <DarkStage c1="#2b1f3f" seed="c3b">
    <svg width={1920} height={1080} style={{ position: "absolute" }}>
      <line x1={260} x2={1660} y1={base} y2={base} stroke="#fff" strokeWidth={5} />
      {[[560, h1, "#7fa8ff", "FEB 2025", "21.8M"], [1100, h2, S.accent.red, "FEB 2026", "19.2M"]].map(([x, h, c, lab, v], i) => <g key={i}>
        <rect x={(x as number) - 150} y={base - (h as number)} width={300} height={h as number} rx={14} fill={c as string} stroke={S.ink} strokeWidth={6} style={{ filter: `drop-shadow(0 0 20px ${c})` }} />
        <text x={x as number} y={base + 56} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={40} fill="#cfd8ff">{lab}</text>
        {(h as number) > 40 && <text x={x as number} y={base - (h as number) - 26} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={64} fill="#fff">{v}</text>}</g>)}
      {gap > 0 && <g opacity={gap}><line x1={1270} x2={1270} y1={base - H} y2={base - H * 19.2 / 21.8} stroke={S.accent.gold} strokeWidth={6} /><line x1={700} x2={1300} y1={base - H} y2={base - H} stroke={S.accent.gold} strokeWidth={4} strokeDasharray="14 10" /></g>}
    </svg>
    {s > L(5) && <Slam x={1560} y={300} t={T("twelve") - 0.05} text="−12%" size={120} color={S.accent.red} out={L(6) - 0.1} />}
    {s > L(6) && <Slam x={1560} y={250} t={L(6) + 0.3} text="−2.6M" size={120} color={S.accent.gold} sub="fewer people with paid coverage" />}
    <Tag x={70} y={70} text="PAID, ACTIVE COVERAGE" sub="EFFECTUATED ENROLLMENT IN FEBRUARY" t={L(4)} cps={24} color={S.accent.red} size={40} />
    <Source text="Effectuated marketplace enrollment, Feb 2025 vs Feb 2026 · Sources: KFF, CMS" t={L(4)} />
  </DarkStage>;
};

// C/D: the debate - two podiums
const Podium: React.FC<{ x: number; label: string; color: string; on: number }> = ({ x, label, color, on }) => <div style={{ position: "absolute", left: x - 230, top: 700, width: 460, height: 380 }}>
  <div style={{ position: "absolute", left: 30, top: 0, width: 400, height: 380, background: "linear-gradient(#3a3f4c,#1d2028)", border: `6px solid ${S.ink}`, borderRadius: "14px 14px 0 0", boxSizing: "border-box" }} />
  <div style={{ position: "absolute", left: 0, top: -20, width: 460, height: 60, background: "#545a68", border: `6px solid ${S.ink}`, borderRadius: 10, boxSizing: "border-box" }} />
  <div style={{ position: "absolute", left: 60, top: 90, width: 340, padding: "12px 0", textAlign: "center", borderRadius: 10, background: color, color: "#fff", fontFamily: S.bold, fontWeight: 900, fontSize: 34, letterSpacing: 2, boxShadow: `0 0 ${30 * on}px ${color}` }}>{label}</div></div>;
const SC: React.FC = () => {
  const { s } = useSec(); const left = s < L(12) - 0.2; const rgtOn = prog(s, L(12) - 0.2, 0.4); const lftOn = 1 - rgtOn * 0.7;
  const rp = usePose2([{ t: 0, p: "idle" }, { t: L(9), p: "present", stiff: 150 }, { t: L(10), p: "point", stiff: 200 }, { t: L(11), p: "shrug", stiff: 160 }, { t: L(12) - 0.2, p: "armsCross", stiff: 120 }]);
  const op = usePose2([{ t: 0, p: "idle" }, { t: L(9), p: "armsCross", stiff: 120 }, { t: L(12), p: "pointLeft", stiff: 180 }, { t: L(13), p: "shrug" }, { t: L(14), p: "fingerUp", stiff: 200 }]);
  const re = useExpr2([{ t: 0, e: "neutral" }, { t: L(9), e: "focused" }, { t: L(10), e: "worried" }, { t: L(12), e: "neutral" }]);
  const oe = useExpr2([{ t: 0, e: "neutral" }, { t: L(12), e: "focused" }, { t: L(13), e: "angry" }, { t: L(14), e: "smirk" }]);
  const cam: K[] = [{ t: 25.3, x: 960, y: 540, z: 1 }, { t: L(9) + 0.3, x: 700, y: 560, z: 1.22 }, { t: L(12) - 0.4, x: 720, y: 560, z: 1.24 }, { t: L(12) + 0.4, x: 1220, y: 560, z: 1.22 }, { t: L(13) + 0.5, x: 1230, y: 560, z: 1.26 }, { t: 64.2, x: 1240, y: 560, z: 1.3 }];
  const ghosts = Math.round(interpolate(s, [L(13) + 1.2, L(14)], [0, 14], clamp)); const del = prog(s, T("cancelled") - 0.1, 1.4);
  return <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 30%, #283048 0%, #080a12 75%)" }}>
    <Cam keys={cam}>
      {/* split back wall */}
      <div style={{ position: "absolute", left: -400, top: -300, width: 1360, height: 1700, background: `linear-gradient(90deg, rgba(91,108,255,${0.12 + 0.2 * lftOn}), rgba(91,108,255,0.05))` }} />
      <div style={{ position: "absolute", left: 960, top: -300, width: 1360, height: 1700, background: `linear-gradient(270deg, rgba(255,154,61,${0.12 + 0.2 * rgtOn}), rgba(255,154,61,0.05))` }} />
      <div style={{ position: "absolute", left: 954, top: -300, width: 12, height: 1700, background: "#fff", opacity: 0.4 }} />
      <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        <Character id="res" x={560} y={520} R={88} L={RESEARCHER} pose={rp.pose} impact={rp.impact} expr={re} clipY={720} rim="#9aa8ff" />
        <Character id="off" x={1360} y={520} R={92} L={OFFICIAL} pose={op.pose} impact={op.impact} expr={oe} clipY={720} rim="#ffc28a" />
      </svg>
      <Podium x={560} label="POLICY RESEARCHERS" color="#3a46b8" on={lftOn} />
      <Podium x={1360} label="AGENCY RUNNING HEALTHCARE.GOV" color="#b8601e" on={rgtOn} />
      {/* left thought: bill doubles */}
      {left && s > L(10) - 0.2 && <div style={{ position: "absolute", left: 120, top: 230, width: 420, padding: 24, borderRadius: 24, background: "#fff", border: `6px solid ${S.ink}`, fontFamily: S.bold, textAlign: "center", transform: `scale(${prog(s, L(10) - 0.2, 0.4, Easing.out(Easing.back(1.8)))})` }}>
        <div style={{ fontSize: 30, fontWeight: 900, color: "#5a5a62" }}>MONTHLY BILL</div>
        <div style={{ fontSize: 74, fontWeight: 900, color: s > L(11) ? S.accent.red : "#2b2b30" }}>{s > L(11) ? "×2" : "$$"}</div>
        {s > T("drop") - 0.1 && <div style={{ fontFamily: S.hand, fontSize: 40, color: S.accent.red }}>→ cancel</div>}</div>}
      {/* right thought: ghost enrollments */}
      {s > L(13) && <div style={{ position: "absolute", left: 1560, top: 150, width: 400, height: 420, borderRadius: 24, background: "rgba(255,255,255,0.95)", border: `6px solid ${S.ink}`, overflow: "hidden", transform: `scale(${prog(s, L(13), 0.4, Easing.out(Easing.back(1.6)))})`, transformOrigin: "30% 100%" }}>
        <div style={{ fontFamily: S.bold, fontWeight: 900, fontSize: 24, color: "#8a5a1e", padding: "14px 20px" }}>SIGNED UP WITHOUT KNOWING?</div>
        <svg width={400} height={380} style={{ position: "absolute", left: 0, top: 50 }}>{Array.from({ length: ghosts }, (_, i) => { const x = 48 + (i % 5) * 76, y = 60 + Math.floor(i / 5) * 110; const d = Math.min(1, Math.max(0, del * 1.4 - i * 0.03));
          return <g key={i} transform={`translate(${x},${y - d * 60})`} opacity={1 - d}><path d="M-26,30 L-26,-6 Q-26,-34 0,-34 Q26,-34 26,-6 L26,30 L16,22 L8,30 L0,22 L-8,30 L-16,22Z" fill="#eef2ff" stroke={S.ink} strokeWidth={4} /><circle cx={-9} cy={-8} r={5} fill={S.ink} /><circle cx={9} cy={-8} r={5} fill={S.ink} /></g>; })}</svg></div>}
    </Cam>
    {s < L(9) && <HandText x={960} y={60} text="So why did they leave?" t={L(7)} wps={4.5} size={64} align="center" color={S.accent.gold} />}
    {s > L(10) && s < L(12) - 0.2 && <Slam x={1450} y={110} t={L(10)} text="TOO EXPENSIVE" size={80} color="#9aa8ff" />}
    {s > T("phantom") - 0.1 && <Slam x={1350} y={860} t={T("phantom") - 0.1} text="~760,000" size={92} color={S.accent.gold} sub="“phantom” enrollments cancelled (Sept 2026)" />}
    <Tag x={70} y={70} text="THE EXPERTS DISAGREE" t={L(8)} cps={24} color={S.accent.violet} size={40} />
    <Source text={s < L(12) ? "View held by KFF, CBPP and others" : "Source: HHS/CMS statement, Sept 2026 · Characters are illustrative, not real people"} t={L(9)} />
  </AbsoluteFill>;
};

// E: probably both - the scale
const SE: React.FC = () => {
  const { s, f } = useSec(); const tilt = Math.sin(s * 1.6) * 6 * prog(s, L(19), 0.5) + interpolate(s, [L(17), L(17) + 0.6, L(18), L(18) + 0.6], [0, -10, -10, 4], { ...clamp, easing: eio });
  return <DarkStage c1="#2a2a3a" seed="c3e">
    <HandText x={960} y={110} text="The honest answer? Probably both." t={L(15)} wps={4} size={72} align="center" color={S.accent.gold} />
    <svg width={1920} height={1080} style={{ position: "absolute" }}>
      <path d="M900,940 L1020,940 L980,880 L940,880Z" fill="#c9a46a" stroke={S.ink} strokeWidth={6} /><rect x={950} y={420} width={20} height={470} fill="#c9a46a" stroke={S.ink} strokeWidth={5} />
      <g transform={`translate(960,430) rotate(${tilt})`}>
        <rect x={-460} y={-12} width={920} height={24} rx={12} fill="#e0bb7a" stroke={S.ink} strokeWidth={6} /><circle r={24} fill="#ffc23d" stroke={S.ink} strokeWidth={6} />
        {[-1, 1].map((sd) => <g key={sd} transform={`translate(${sd * 440},0) rotate(${-tilt})`}>
          <line x1={-140} y1={200} x2={0} y2={0} stroke="#ddd" strokeWidth={4} /><line x1={140} y1={200} x2={0} y2={0} stroke="#ddd" strokeWidth={4} />
          <path d="M-170,200 L170,200 Q150,260 0,260 Q-150,260 -170,200Z" fill="#c9a46a" stroke={S.ink} strokeWidth={6} />
          {(sd < 0 ? s > L(17) : s > L(18)) && <g transform={`translate(0,${190 - 30 * prog(s, sd < 0 ? L(17) : L(18), 0.4, Easing.out(Easing.back(2)))})`}>
            <rect x={-160} y={-150} width={320} height={150} rx={14} fill={sd < 0 ? "#ffe0dc" : "#eef2ff"} stroke={S.ink} strokeWidth={5} />
            <text y={-92} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={34} fill={sd < 0 ? "#b3261e" : "#3a46b8"}>{sd < 0 ? "COULDN'T" : "NEVER"}</text>
            <text y={-44} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={34} fill={sd < 0 ? "#b3261e" : "#3a46b8"}>{sd < 0 ? "AFFORD IT" : "REAL"}</text></g>}
        </g>)}
      </g>
    </svg>
    {s > L(19) && <div style={{ position: "absolute", left: 0, top: 970, width: 1920, textAlign: "center", fontFamily: S.hand, fontWeight: 700, fontSize: 52, color: "#fff", opacity: prog(s, L(19), 0.4) }}>How big is each part? <span style={{ color: S.accent.gold }}>Still argued about.</span></div>}
  </DarkStage>;
};

// F: the people who left change the price for everyone who stayed
const SF: React.FC = () => {
  const { s, f } = useSec(); const go = L(21) + 1.0; const up = prog(s, T("stayed") - 0.6, 0.8, Easing.out(Easing.back(1.5)));
  return <DarkStage c1="#1f2a3a" seed="c3f">
    <HandText x={960} y={110} text="But here's the thing." t={L(20)} wps={4.5} size={64} align="center" />
    <svg width={1920} height={1080} style={{ position: "absolute" }}>
      {Array.from({ length: 18 }, (_, i) => { const leaves = i % 3 === 0; const lv = leaves ? Math.max(0, s - go - (i / 18) * 0.6) : 0; const x = 520 + (i % 9) * 110 + lv * lv * 300 + lv * 200; const y = 820 + Math.floor(i / 9) * 120;
        return <g key={i} transform={`translate(${x},${y})`} opacity={1 - Math.min(1, lv * 0.6)}><Person h={120} c={leaves ? "#7fa8ff" : PCOL[(i + 3) % 7]} skin={SKINS[i % 5]} walk={lv > 0 ? f * 0.45 : 0} /></g>; })}
      <g transform={`translate(960,${560 - up * 70}) rotate(${-6 + Math.sin(s * 3) * 2 * up})`} opacity={prog(s, L(21) + 0.3, 0.3)}>
        <path d="M-200,-80 L140,-80 L210,0 L140,80 L-200,80Z" fill="#fff6ea" stroke={S.ink} strokeWidth={8} strokeLinejoin="round" /><circle cx={140} cy={0} r={14} fill="#1a1a1a" />
        <text x={-30} y={24} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={70} fill={up > 0.3 ? S.accent.red : "#2b2b30"}>{up > 0.3 ? "PRICE ↑" : "PRICE"}</text></g>
    </svg>
    {s > L(21) + 1.2 && <div style={{ position: "absolute", left: 1460, top: 830, fontFamily: S.hand, fontWeight: 700, fontSize: 40, color: "#7fa8ff", opacity: prog(s, L(21) + 1.2, 0.3) }}>people who left →</div>}
  </DarkStage>;
};

export const Ch3: React.FC = () => <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="c3a" a={0} b={13.0} outTr="whip"><SA /></Shot>
  <Shot id="c3b" a={13.0} b={25.35} inTr="whip" outTr="zoom"><SB /></Shot>
  <Shot id="c3c" a={25.35} b={63.8} inTr="zoom" outTr="whip"><SC /></Shot>
  <Shot id="c3e" a={63.8} b={76.35} inTr="whip" outTr="cut"><SE /></Shot>
  <Shot id="c3f" a={76.35} b={CH3_DUR + 1} inTr="cut"><SF /></Shot>
</AbsoluteFill>;
