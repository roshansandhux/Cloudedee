// Two 9:16 Shorts for "The Day AI Lost $2.5 Trillion". Voice: ElevenLabs "Jeffery S" (owner OK'd once; default = offline Kokoro).
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, spring, staticFile } from "remotion";
import { clamp, prog, S, useSec } from "../../styles/stickstory/core";
import { Character, P2, usePose2, useExpr2 } from "../../styles/stickstory/rig2";
import { Particles, Shock, Sparkle } from "../../styles/stickstory/fx";
import { RamStick2 } from "../../styles/stickstory/fx2";
import { ALEX, C, Chip, DataCenter, INK, MoneyBag, rnd, TRADER } from "./kit";
import { STATE, uxy } from "./UsaMap";
const TXC = uxy(-99.3, 31.3);
import S1P from "./s1_paras.json";
import S2P from "./s2_paras.json";
import "./scenesA"; // registers extra poses

type Para = { i: number; id: string; t: number; t2: number; text: string };
const P1 = S1P as Para[], P2L = S2P as Para[];
export const S1_DUR = P1[P1.length - 1].t2 + 1.4, S2_DUR = P2L[P2L.length - 1].t2 + 1.4;
const clean = (s: string) => s.replace(/\[[^\]]*\]\s*/g, "").replace(/"/g, "”");

// ---------- shared pieces ----------
const Bg: React.FC<{ a: string; b: string; seed: string; dots?: string }> = ({ a, b, seed, dots = "rgba(255,255,255,0.25)" }) =>
  <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 38%, ${a} 0%, ${b} 75%)` }}><svg width={1080} height={1920} style={{ position: "absolute" }}><Particles w={1080} h={1920} n={50} color={dots} seed={seed} rise={30} /></svg></AbsoluteFill>;
const Big: React.FC<{ y: number; t: number; text: React.ReactNode; color?: string; size?: number; rot?: number; t2?: number }> = ({ y, t, text, color = "#fff", size = 120, rot = -3, t2 = 1e9 }) => {
  const { s } = useSec(); if (s < t || s > t2) return null; const sc = interpolate(s, [t, t + 0.12, t + 0.26], [0.3, 1.12, 1], clamp);
  return <div style={{ position: "absolute", left: 0, width: 1080, top: y, textAlign: "center", transform: `rotate(${rot}deg) scale(${sc})`, fontFamily: S.bold, fontWeight: 900, fontSize: size, lineHeight: 1.02, color, WebkitTextStroke: `${size * 0.08}px #0a0608`, paintOrder: "stroke fill", textShadow: `0 ${size * 0.07}px 0 #0a0608, 0 0 ${size * 0.3}px ${color}66` }}>{text}</div>;
};
const Step: React.FC<{ n: string; label: string; t: number; color: string }> = ({ n, label, t, color }) => { const { s } = useSec(); const p = prog(s, t, 0.3, Easing.out(Easing.back(1.6)));
  return <div style={{ position: "absolute", left: 60, top: 230, transform: `scale(${p})`, transformOrigin: "0 50%", display: "flex", alignItems: "center", gap: 22 }}>
    <div style={{ width: 120, height: 120, borderRadius: 60, background: color, border: "8px solid #0a0608", fontFamily: S.bold, fontWeight: 900, fontSize: 70, color: "#0a0608", textAlign: "center", lineHeight: "104px" }}>{n}</div>
    <div style={{ fontFamily: S.bold, fontWeight: 900, fontSize: 72, color: "#fff", WebkitTextStroke: "6px #0a0608", paintOrder: "stroke fill" }}>{label}</div></div>; };
/** bold 3-4 word caption chunks, current word in yellow (works with sound off) */
const Captions: React.FC<{ paras: Para[] }> = ({ paras }) => {
  const { s } = useSec(); const p = paras.find((q) => s >= q.t - 0.05 && s <= q.t2 + 0.1); if (!p) return null;
  const words = clean(p.text).split(/\s+/).filter(Boolean); const lens = words.map((w) => w.length + 2); const tot = lens.reduce((a, b) => a + b, 0);
  let acc = 0; const starts = lens.map((l) => { const v = p.t + (p.t2 - p.t) * (acc / tot); acc += l; return v; });
  let cur = 0; for (let i = 0; i < words.length; i++) if (s >= starts[i]) cur = i;
  const chunk = Math.floor(cur / 4); const ws = words.slice(chunk * 4, chunk * 4 + 4); const ct = starts[chunk * 4];
  return <div style={{ position: "absolute", left: 50, right: 50, top: 1390, textAlign: "center", transform: `scale(${interpolate(s, [ct, ct + 0.1], [0.85, 1], clamp)})` }}>
    {ws.map((w, i) => <span key={i} style={{ display: "inline-block", margin: "0 12px", fontFamily: S.bold, fontWeight: 900, fontSize: 78, lineHeight: 1.15, color: chunk * 4 + i === cur ? C.gold : "#fff", WebkitTextStroke: "10px #000", paintOrder: "stroke fill", textShadow: "0 6px 0 #000" }}>{w.toUpperCase()}</span>)}
  </div>;
};
const Progress: React.FC<{ dur: number }> = ({ dur }) => { const { s } = useSec(); return <div style={{ position: "absolute", left: 0, top: 0, height: 12, width: 1080 * Math.min(1, s / dur), background: C.red }} />; };
const CtaEnd: React.FC<{ t: number }> = ({ t }) => { const { s, f, fr, fps } = useSec(); if (s < t) return null; const p = spring({ frame: f - fr(t), fps, config: { damping: 11, stiffness: 140 } }); const bob = Math.sin(s * 5) * 14;
  return <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #3a0b0e 0%, #0b0406 75%)" }}>
    <svg width={1080} height={1920} style={{ position: "absolute" }}><Particles w={1080} h={1920} n={60} color="rgba(255,80,60,0.45)" seed="cta" rise={60} /></svg>
    <div style={{ position: "absolute", left: 0, width: 1080, top: 190, textAlign: "center", fontFamily: S.bold, fontWeight: 900, fontSize: 84, color: "#fff", WebkitTextStroke: "7px #000", paintOrder: "stroke fill", transform: `scale(${p})` }}>WANT THE<br /><span style={{ color: C.gold }}>FULL STORY?</span></div>
    <div style={{ position: "absolute", left: 90, top: 470, width: 900, height: 506, borderRadius: 24, overflow: "hidden", border: "10px solid #fff", boxShadow: "0 30px 60px rgba(0,0,0,0.6)", transform: `scale(${p}) rotate(-2deg)` }}>
      <Img src={staticFile("ai-trillion-day/thumb1.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{ position: "absolute", left: 360, top: 170, width: 180, height: 130, borderRadius: 34, background: "#ff0033", border: "6px solid #fff" }}><div style={{ position: "absolute", left: 66, top: 30, width: 0, height: 0, borderLeft: "62px solid #fff", borderTop: "36px solid transparent", borderBottom: "36px solid transparent" }} /></div>
      <div style={{ position: "absolute", right: 14, bottom: 14, padding: "4px 12px", background: "rgba(0,0,0,0.85)", color: "#fff", fontFamily: S.bold, fontWeight: 800, fontSize: 30, borderRadius: 6 }}>11:28</div></div>
    <div style={{ position: "absolute", left: 0, width: 1080, top: 1040, textAlign: "center", fontFamily: S.bold, fontWeight: 900, fontSize: 76, color: "#fff", WebkitTextStroke: "7px #000", paintOrder: "stroke fill", opacity: prog(s, t + 0.6, 0.3) }}>FULL VIDEO ON<br /><span style={{ color: "#ff3355" }}>YOUTUBE ▶</span></div>
    <div style={{ position: "absolute", left: 0, width: 1080, top: 1260 + bob, textAlign: "center", fontFamily: S.hand, fontWeight: 700, fontSize: 60, color: C.gold, opacity: prog(s, t + 1.2, 0.3) }}>link in the description ⬇</div>
  </AbsoluteFill>; };

// ================= SHORT 1: 4 steps to lose $2.5 trillion =================
export const Short1: React.FC = () => {
  const { s, f, fr, fps } = useSec(); const T = (i: number) => P1[i].t; const at = (i: number) => s >= T(i) && (i === P1.length - 1 || s < T(i + 1));
  const { pose, impact } = usePose2([{ t: 0, p: "recoil", stiff: 260 }, { t: 0.6, p: "headGrab" }, { t: T(1), p: "shrug" }]); const expr = useExpr2([{ t: 0, e: "shock" }, { t: T(1), e: "smirk" }]);
  return <AbsoluteFill style={{ background: "#000" }}>
    {/* a01 + a02: trader, counter, NO list */}
    {s < T(2) && <><Bg a="#4a0d12" b="#0a0204" seed="s1a" dots="rgba(255,80,60,0.4)" />
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        {Array.from({ length: 14 }, (_, i) => { const u = (s * 0.6 + rnd(`m${i}`)) % 1; return <g key={i} transform={`translate(${100 + rnd(`mx${i}`) * 880},${1250 - u * 1300}) rotate(${u * 400})`} opacity={1 - u}><rect x={-50} y={-24} width={100} height={48} rx={6} fill="#8ad36a" stroke={INK} strokeWidth={4} /><text x={0} y={12} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={32} fill="#1d4a12">$</text></g>; })}
        <Character id="s1tr" x={540} y={980} R={170} L={TRADER} pose={pose} impact={impact} expr={expr} sweat />
      </svg>
      {s < T(1) && <><Big y={170} t={0.05} text={<>−$2.5</>} color={C.red} size={230} /><Big y={420} t={0.5} text="TRILLION" size={150} /><Big y={1210} t={P1[0].t + 2.2} text="IN ONE DAY" color={C.gold} size={100} rot={2} /></>}
      {s >= T(1) && ["NO HACK", "NO WAR", "CABLE: FINE ✓"].map((w, i) => { const t = T(1) + i * 1.1; const p = prog(s, t, 0.25, Easing.out(Easing.back(1.7))); const x = prog(s, t + 0.35, 0.2);
        return <div key={w} style={{ position: "absolute", left: 0, width: 1080, top: 150 + i * 160, textAlign: "center", transform: `scale(${p}) rotate(${i % 2 ? 3 : -3}deg)` }}>
          <span style={{ fontFamily: S.bold, fontWeight: 900, fontSize: 96, color: i === 2 ? C.green : "#fff", WebkitTextStroke: "8px #000", paintOrder: "stroke fill", textDecoration: i < 2 && x > 0.5 ? `line-through ${C.red} 14px` : "none" }}>{w}</span></div>; })}
    </>}
    {/* a03: four steps preview */}
    {at(2) && <><Bg a="#1d1838" b="#06050b" seed="s1b" />
      <Big y={200} t={T(2)} text={<>NOV 5, 2026</>} color={C.gold} size={110} />
      <svg width={1080} height={1920} style={{ position: "absolute" }}>{["THE BILL", "AN ELECTION", "PHONES", "BORROWED $"].map((l, i) => { const ap = prog(s, T(2) + 0.9 + i * 0.25, 0.3, Easing.out(Easing.back(1.5)));
        return <g key={l} transform={`translate(540,${1180 - i * 150 - (1 - ap) * 400})`} opacity={ap}><rect x={-330} y={0} width={660} height={130} rx={12} fill={["#c98a4b", "#b97a3e", "#d89a5c", "#c98a4b"][i]} stroke={INK} strokeWidth={8} /><text x={0} y={88} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={62} fill={INK}>{i + 1}. {l}</text></g>; })}</svg></>}
    {/* a04: the bill */}
    {at(3) && <><Bg a="#16244a" b="#04030c" seed="s1c" dots="rgba(71,215,255,0.35)" /><Step n="1" label="THE BILL" t={T(3)} color={C.gold} />
      <div style={{ position: "absolute", left: 240, top: 420, width: 600, height: 120 + prog(s, T(3) + 0.3, 1.2) * 660, overflow: "hidden", background: "repeating-linear-gradient(#f7f3ea 0 70px, #e6e0d0 70px 74px)", border: "8px solid #17110d", boxShadow: "0 30px 60px rgba(0,0,0,0.6)" }}>
        {["CHIPS", "DATA CENTERS", "POWER", "COOLING", "MORE CHIPS", "EVEN MORE CHIPS", "TOTAL"].map((l, i) => <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "18px 30px", fontFamily: S.bold, fontWeight: 900, fontSize: 40, color: i === 6 ? C.red : INK, height: 38 }}><span>{l}</span><span>{i === 6 ? "$720–815B" : "$$$"}</span></div>)}</div>
      {s > T(3) + 0.3 + (P1[3].t2 - P1[3].t) * 0.8 && <Big y={900} t={T(3) + (P1[3].t2 - P1[3].t) * 0.8} text="BORROWED" color={C.red} size={130} rot={-12} />}</>}
    {/* a05: election */}
    {at(4) && <><Bg a="#0b1f45" b="#030a1c" seed="s1d" dots="rgba(255,194,61,0.35)" /><Step n="2" label="AN ELECTION" t={T(4)} color={C.cyan} />
      <svg width={1080} height={1920} style={{ position: "absolute" }}><g transform={`translate(${540 - TXC[0]},${720 - TXC[1]})`} opacity={prog(s, T(4) + 0.3, 0.4)}><path d={STATE("Texas")} fill={C.gold} fillOpacity={0.35} stroke={C.gold} strokeWidth={10} style={{ filter: `drop-shadow(0 0 20px ${C.gold})` }} /></g>
        <text x={540} y={1010} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={80} fill="#fff" stroke="#000" strokeWidth={6} paintOrder="stroke">TEXAS</text>
        {s > T(4) + 3.2 && <g transform={`translate(540,${1300 + (1 - prog(s, T(4) + 3.2, 0.4, Easing.out(Easing.back(1.5)))) * 300})`}><g transform="scale(0.85)"><DataCenter w={520} /></g>
          <g transform="translate(0,60)"><rect x={-250} y={-40} width={500} height={80} rx={12} fill="#8a3a2a" stroke={INK} strokeWidth={6} /><text x={0} y={18} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={46} fill="#fff">NOT WELCOME</text></g></g>}</svg>
      <div style={{ position: "absolute", left: 0, width: 1080, top: 400, textAlign: "center", fontFamily: S.hand, fontWeight: 700, fontSize: 48, color: "#fff", opacity: prog(s, T(4) + 1.2, 0.3) }}>new governor promised: pause new data centers</div></>}
    {/* a06: phones */}
    {at(5) && <><Bg a="#16214a" b="#04030c" seed="s1e" /><Step n="3" label="PHONES" t={T(5)} color={C.violet} />
      <svg width={1080} height={1920} style={{ position: "absolute" }}>{(() => { const sh = prog(s, T(5) + 2.2, 0.6, Easing.out(Easing.back(1.4))); const h0 = 640, h1 = h0 * 0.74;
        return <g><rect x={200} y={1200 - h0} width={260} height={h0} rx={12} fill="#3d63ff" stroke={INK} strokeWidth={8} /><rect x={620} y={1200 - (h0 - (h0 - h1) * sh)} width={260} height={h0 - (h0 - h1) * sh} rx={12} fill={C.red} stroke={INK} strokeWidth={8} />
          <text x={330} y={1270} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={48} fill="#fff">BEFORE</text><text x={750} y={1270} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={48} fill="#fff">NOW</text>
          {s > T(5) + 3.6 && <g transform={`translate(750,${1200 - h1 - 170}) rotate(${Math.sin(s * 20) * 6})`}><rect x={-70} y={-120} width={140} height={240} rx={26} fill="#1b2233" stroke={INK} strokeWidth={8} /><rect x={-56} y={-100} width={112} height={180} rx={10} fill="#47d7ff" opacity={0.6} /><rect x={-80} y={-20} width={160} height={46} rx={20} fill="#f2c79a" stroke={INK} strokeWidth={5} transform="rotate(-30)" /></g>}</g>; })()}</svg>
      <Big y={300} t={T(5) + 2.2} text="−26%" color={C.red} size={180} /></>}
    {/* a07: borrowed money loop */}
    {at(6) && <><Bg a="#3a2a0a" b="#0a0602" seed="s1f" dots="rgba(255,194,61,0.4)" /><Step n="4" label="BORROWED $" t={T(6)} color={C.gold} />
      <svg width={1080} height={1920} style={{ position: "absolute" }}><g transform={`translate(540,860) rotate(${(s - T(6)) * (120 + (s - T(6)) * 120)})`}>
        {["PRICES ↓", "LENDER CALLS", "PEOPLE SELL"].map((l, i) => <g key={l} transform={`rotate(${i * 120})`}><path d="M0,-300 A300,300 0 0 1 260,-150" fill="none" stroke={C.gold} strokeWidth={26} strokeLinecap="round" /><path d="M240,-190 L262,-148 L215,-140" fill="none" stroke={C.gold} strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" />
          <g transform="translate(0,-380)"><rect x={-190} y={-44} width={380} height={88} rx={14} fill="#17110d" stroke={C.gold} strokeWidth={5} /><text x={0} y={18} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={42} fill="#fff">{l}</text></g></g>)}</g>
        {Array.from({ length: 5 }, (_, i) => s > T(6) + 1 + i * 0.6 ? <g key={i} transform={`translate(${160 + i * 190 + Math.sin(s * 50 + i) * 6},1290)`}><rect x={-40} y={-70} width={80} height={140} rx={14} fill="#1b2233" stroke={INK} strokeWidth={6} /><rect x={-32} y={-60} width={64} height={100} rx={6} fill={C.red} /></g> : null)}</svg></>}
    {/* a08: the damage */}
    {at(7) && <><Bg a="#3a0b0e" b="#0c0406" seed="s1g" dots="rgba(255,80,60,0.4)" />
      {[["NVIDIA", "−9.3%", 0.05], ["AMD", "≈ −17%", 0.3], ["NASDAQ-100", "−6.36%", 0.55]].map(([n, v, fr2], i) => { const t = T(7) + (P1[7].t2 - P1[7].t) * (fr2 as number); const p = prog(s, t, 0.3, Easing.out(Easing.back(1.6)));
        return <div key={n as string} style={{ position: "absolute", left: 70, right: 70, top: 260 + i * 300, height: 240, borderRadius: 24, background: "rgba(10,4,6,0.8)", border: `6px solid ${C.red}`, transform: `scale(${p})`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 50px", boxSizing: "border-box" }}>
          <span style={{ fontFamily: S.bold, fontWeight: 900, fontSize: 62, color: "#fff" }}>{n}</span><span style={{ fontFamily: S.bold, fontWeight: 900, fontSize: 104, color: C.red, textShadow: `0 0 20px ${C.red}` }}>{v}</span></div>; })}
      <div style={{ position: "absolute", left: 0, width: 1080, top: 1180, textAlign: "center", fontFamily: S.hand, fontWeight: 700, fontSize: 56, color: C.gold, opacity: prog(s, T(7) + (P1[7].t2 - P1[7].t) * 0.75, 0.3) }}>worst day since 2020</div></>}
    {/* a09: jenga */}
    {at(8) && <><Bg a="#1d1838" b="#06050b" seed="s1h" /><svg width={1080} height={1920} style={{ position: "absolute" }}>{["BORROWED $", "PHONES", "ELECTION", "THE BILL"].map((l, i) => { const fall = prog(s, T(8) + 0.8 + i * 0.08, 0.7, Easing.in(Easing.quad));
      return <g key={l} transform={`translate(${540 + fall * (i % 2 ? 300 : -300)},${1220 - i * 150 + fall * (400 - i * 60)}) rotate(${fall * (i % 2 ? 50 : -60)})`}><rect x={-330} y={0} width={660} height={130} rx={12} fill={["#c98a4b", "#b97a3e", "#d89a5c", "#c98a4b"][i]} stroke={INK} strokeWidth={8} /><text x={0} y={88} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={62} fill={INK}>{l}</text></g>; })}
      <Shock x={540} y={1300} t={T(8) + 1.2} r={600} color={C.gold} /></svg>
      <Big y={250} t={T(8)} text="NOT ONE VILLAIN" size={96} /><Big y={400} t={T(8) + 1.2} text="A JENGA TOWER" color={C.gold} size={96} rot={3} /></>}
    {/* a10: CTA */}
    <CtaEnd t={T(9) - 0.1} />
    {s < T(9) - 0.1 && <Captions paras={P1} />}
    <Progress dur={S1_DUR} />
    <Audio src={staticFile("ai-trillion-day/s1_mix.wav")} />
  </AbsoluteFill>;
};

// ================= SHORT 2: how $10,000 becomes $5,000 =================
export const Short2: React.FC = () => {
  const { s } = useSec(); const T = (i: number) => P2L[i].t; const at = (i: number) => s >= T(i) && (i === P2L.length - 1 || s < T(i + 1));
  const { pose, impact } = usePose2([{ t: 0, p: "recoil", stiff: 260 }, { t: T(1), p: "present" }, { t: T(1) + 2.5, p: "armsUp" }, { t: T(2), p: "point" }, { t: T(3), p: "armsUp", stiff: 240 }, { t: T(4), p: "idle" }, { t: T(4) + 2.4, p: "recoil", stiff: 260 },
    { t: T(5), p: "facepalm" }, { t: T(6), p: "phone", stiff: 220 }, { t: T(7), p: "headGrab" }, { t: T(8), p: "slump" }]);
  const expr = useExpr2([{ t: 0, e: "shock" }, { t: T(1), e: "smirk" }, { t: T(3), e: "laugh" }, { t: T(4), e: "worried" }, { t: T(4) + 2.4, e: "shock" }, { t: T(5), e: "sad" }, { t: T(6), e: "shock" }, { t: T(7), e: "worried" }, { t: T(8), e: "sad" }]);
  const phone = s >= T(6) && s < T(8);
  const bgs: [string, string][] = [["#3a2a0a", "#0a0602"], ["#0d3a2a", "#03100b"], ["#16244a", "#04030c"], ["#3a2a0a", "#0a0602"], ["#3a0b0e", "#0c0406"], ["#3a0b0e", "#0c0406"], ["#2a1238", "#08040c"], ["#3a0b0e", "#0c0406"], ["#1d1838", "#06050b"]];
  const cur = Math.max(0, P2L.findIndex((p, i) => s >= p.t && (i === P2L.length - 1 || s < P2L[i + 1].t)));
  const [ba, bb] = bgs[Math.min(cur, 8)];
  const stackH = s < T(2) ? 1 : 2; const grow = s >= T(3) && s < T(4) ? 1 + prog(s, T(3), 1.2) * 0.25 : 1; const crash = s >= T(4) ? 1 - prog(s, T(4) + 2.4, 0.6) * 0.25 : 1;
  return <AbsoluteFill style={{ background: "#000" }}>
    {s < T(9) - 0.1 && <><Bg a={ba} b={bb} seed={`s2${cur}`} dots={cur >= 4 ? "rgba(255,80,60,0.4)" : "rgba(255,194,61,0.35)"} />
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        {/* money tower (stocks) at right */}
        {s >= T(1) && s < T(8) && <g transform={`translate(800,1240) scale(1,${grow * crash})`}>
          {Array.from({ length: 4 * stackH }, (_, i) => { const ap = prog(s, (i < 4 ? T(1) : T(2)) + (i % 4) * 0.15, 0.3); const loan = i >= 4;
            return <g key={i} transform={`translate(0,${-i * 72 - 40})`} opacity={ap}><rect x={-120} y={-30} width={240} height={64} rx={10} fill={loan ? C.gold : "#2fbf4a"} stroke={INK} strokeWidth={6} /><text x={0} y={14} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill={INK}>{loan ? "LOAN" : "MINE"}</text></g>; })}</g>}
        {s >= T(3) && s < T(4) && <g transform="translate(300,1240)"><ellipse cx={0} cy={0} rx={190} ry={40} fill="#c9a55a" stroke={INK} strokeWidth={6} /><path d="M-110,-10 Q-120,-130 0,-140 Q130,-130 110,-10Z" fill="#b5651d" stroke={INK} strokeWidth={7} /><rect x={-150} y={-180} width={24} height={60} rx={10} fill="#f4f0e6" stroke={INK} strokeWidth={4} /></g>}
        {s >= T(3) && s < T(4) && [0, 1].map((i) => <g key={i} transform={`translate(${130 + i * 340},1020)`}><circle r={58} fill={["#f2b886", "#a86d45"][i]} stroke={INK} strokeWidth={6} /><path d="M-22,-6 L-8,-6 M8,-6 L22,-6" stroke={INK} strokeWidth={6} /><path d="M-18,24 L18,24" stroke={INK} strokeWidth={6} /><text x={0} y={-80} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={44} fill="#fff">{["zzz…", "😑"][i]}</text></g>)}
        <Character id="s2alex" x={phone || s >= T(8) ? 540 : 380} y={phone ? 980 : 1030} R={phone ? 170 : 140} L={ALEX} pose={pose} impact={impact} expr={expr} sweat={s >= T(4) + 2.4}
          prop={s >= T(6) && s < T(7) ? <g transform={`translate(${Math.sin(s * 60) * 4},-20) rotate(-20)`}><rect x={-26} y={-52} width={52} height={104} rx={12} fill="#1b2233" stroke={INK} strokeWidth={6} /><rect x={-19} y={-42} width={38} height={76} rx={4} fill={C.red} /></g> : undefined} />
        {s >= T(7) && s < T(8) && Array.from({ length: 8 }, (_, i) => { const p = [[160, 420], [920, 470], [140, 1180], [940, 1200], [300, 620], [780, 600], [100, 800], [980, 820]][i]; return s > T(7) + i * 0.35 ? <g key={i} transform={`translate(${p[0] + Math.sin(s * 50 + i) * 6},${p[1]})`}><rect x={-44} y={-76} width={88} height={152} rx={16} fill="#1b2233" stroke={INK} strokeWidth={6} /><rect x={-34} y={-64} width={68} height={110} rx={6} fill={C.red} /><text x={0} y={-96} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={38} fill="#fff">RING!</text></g> : null; })}
        {s >= T(0) && s < T(1) && <Sparkle x={540} y={500} t={T(0) + 1.5} size={80} color={C.red} />}
      </svg>
      {at(0) && <><Big y={170} t={0.05} text="$10,000" color={C.green} size={170} /><Big y={390} t={P2L[0].t + 1.4} text="→ $5,000" color={C.red} size={150} rot={2} /></>}
      {at(1) && <><Big y={200} t={T(1) + 0.3} text="MEET ALEX" size={110} /><Big y={340} t={T(1) + 1.5} text="$10,000 🍀" color={C.green} size={100} rot={2} /></>}
      {at(2) && <><Big y={200} t={T(2) + 0.5} text="+ $10,000 LOAN" color={C.gold} size={96} /><Big y={340} t={T(2) + 3.0} text="= $20,000 CHIPS" color={C.cyan} size={96} rot={2} /></>}
      {at(3) && <><Big y={200} t={T(3) + 0.6} text="2× GAINS!" color={C.green} size={140} /><Big y={380} t={T(3) + 4.0} text="AT THANKSGIVING" color={C.gold} size={80} rot={2} /></>}
      {at(4) && <><Big y={200} t={T(4) + 0.3} text="NOV 5" color={C.red} size={150} /><Big y={380} t={T(4) + 3.4} text="−25%" color={C.red} size={140} rot={3} /></>}
      {at(5) && <div style={{ position: "absolute", left: 90, right: 90, top: 170, padding: 36, background: "#f4f6f8", border: "10px solid #9aa3b5", borderRadius: 16, fontFamily: S.hand, fontWeight: 700, fontSize: 64, color: "#1d2a6a", lineHeight: 1.25 }}>
        <div style={{ opacity: prog(s, T(5), 0.2) }}>Stocks: $15,000</div><div style={{ opacity: prog(s, T(5) + 1.6, 0.2), color: "#a06400" }}>− Loan: $10,000</div><div style={{ opacity: prog(s, T(5) + 3.0, 0.2), color: C.red }}>= Mine: $5,000</div>
        {s > T(5) + 5.2 && <div style={{ fontFamily: S.bold, fontWeight: 900, fontSize: 78, color: C.red, transform: `rotate(-4deg) scale(${prog(s, T(5) + 5.2, 0.3, Easing.out(Easing.back(2)))})` }}>HALF. GONE.</div>}</div>}
      {at(6) && <><Big y={200} t={T(6) + 0.2} text="📞 LENDER" size={110} /><Big y={360} t={P2L[6].t2 - 1.4} text="MARGIN CALL" color={C.red} size={120} rot={-4} /></>}
      {at(7) && <Big y={200} t={T(7) + 0.2} text="SELL! SELL!" color={C.red} size={130} />}
      {at(8) && <><Big y={250} t={T(8) + 0.2} text="ONE BAD DAY" size={110} /><Big y={420} t={T(8) + 2.2} text="= $2.5 TRILLION" color={C.red} size={110} rot={3} /></>}
      <div style={{ position: "absolute", left: 0, width: 1080, top: 1840, textAlign: "center", fontFamily: S.hand, fontWeight: 700, fontSize: 30, color: "rgba(255,255,255,0.6)" }}>example for illustration · not financial advice</div>
    </>}
    <CtaEnd t={T(9) - 0.1} />
    {s < T(9) - 0.1 && <Captions paras={P2L} />}
    <Progress dur={S2_DUR} />
    <Audio src={staticFile("ai-trillion-day/s2_mix.wav")} />
  </AbsoluteFill>;
};
export { Chip, MoneyBag, RamStick2, P2 };
