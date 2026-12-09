// Ch5 the lockup, Ch6 what it means for you, Ch7 game plan, Ch8 could it come back, Ch9 recap + NFA + subscribe
import React from "react";
import { AbsoluteFill } from "remotion";
import { Cam, prog, S, Shot, useSec } from "../../styles/stickstory/core";
import { usePose2, useExpr2 } from "../../styles/stickstory/rig2";
import { HandText, Tag } from "../../styles/stickstory/fx";
import { ease } from "../fed-hike-2027/FKit";
import { BigNum, BLUE, CalTile, Card, chap, ChData, DarkStage, Donut, dur, Factory, GOLD, GREEN, LivingRoom, Padlock, RED, Rocket, Sil, Slam, Source, Stamp, svgFull } from "./TKit";
import D5 from "./ch/t05.json"; import D6 from "./ch/t06.json"; import D7 from "./ch/t07.json"; import D8 from "./ch/t08.json"; import D9 from "./ch/t09.json";

// ================= CH5: the lockup =================
const C5 = chap(D5 as ChData); export const T05_DUR = dur(C5);
const S5A: React.FC = () => { const { s } = useSec(); const { L } = C5; const open = ease(s, L(1) + 0.8, L(1) + 1.6, 0, 1);
  return <DarkStage c1="#1e1c34" seed="t5a"><Cam keys={[{ t: 0, x: 960, y: 540, z: 1 }]}>
    <HandText x={960} y={50} text="The date most people missed" t={0.1} wps={6} size={62} align="center" glow={GOLD} />
    <CalTile x={190} y={260} t={L(1)} mon="DECEMBER" day="8" c={GOLD} rot={-4} note="AFTER THE CLOSE" />
    <svg width={1920} height={1080} style={svgFull}><g transform="translate(960,640)"><Padlock open={open} k={1.1} /></g>
      {open > 0.5 && [...Array(14)].map((_, i) => { const ph = ((s * 0.5 + i / 14) % 1); return <g key={i} transform={`translate(${1080 + ph * 700 + Math.sin(i * 7) * 40},${700 + ph * 120 + Math.cos(i * 5) * 60})`} opacity={(1 - ph) * prog(s, L(3), 0.4)}>
        <rect x={-48} y={-30} width={96} height={60} rx={8} fill="#f2f4f8" stroke={S.ink} strokeWidth={4} /><text y={10} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={22} fill="#2b2333">SPCX</text></g>; })}</svg>
    {s > L(2) && s < L(3) && <Tag x={1240} y={420} text="LOCKUP" sub="insiders & early investors can't sell" t={L(2)} cps={30} color={GOLD} size={50} />}
    {s > L(3) && <BigNum x={1080} y={170} t={L(3)} v="≈ 800M" sub="shares free to trade" c={GOLD} w={760} size={130} />}
    {s > L(3) + 2.4 && <Tag x={1180} y={430} text="≈ $105 BILLION" sub="at the Dec 4 close" t={L(3) + 2.4} cps={30} color={GREEN} size={52} />}
    {s > L(4) && <Stamp x={960} y={960} t={L(4)} text="FREE TO SELL ≠ WILL BE SOLD" size={56} color={BLUE} rot={-3} />}
    </Cam>
    <Source text="Up to 797.6M Class A shares, 180-day lockup ended Dec 8, 2026; ≈$105B at $132.01 (Motley Fool / Yahoo Finance)" t={L(1)} />
  </DarkStage>; };
const S5B: React.FC = () => { const { s } = useSec(); const { L } = C5;
  return <DarkStage c1="#14203a" seed="t5b">
    <svg width={1920} height={1080} style={svgFull}><g transform="translate(560,880)"><Sil h={520} rim={GOLD} /></g><g transform="translate(1180,700)"><Padlock open={0} k={1} c={RED} /></g></svg>
    <CalTile x={1450} y={300} t={0.3} mon="JUNE 2027" day="12" c={RED} rot={4} />
    <Tag x={140} y={130} text="MUSK'S OWN SHARES" sub="stay locked until June 2027" t={0.2} cps={30} color={RED} size={54} />
    <Source text="Musk's SpaceX shares locked until June 12, 2027 (per lockup schedules reported by Motley Fool)" t={0.3} />
  </DarkStage>; };
export const T05: React.FC = () => { const { L } = C5; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="t5a" a={0} b={L(5) - 0.15} outTr="whip"><S5A /></Shot>
  <Shot id="t5b" a={L(5) - 0.15} b={T05_DUR + 1} inTr="whip"><S5B /></Shot></AbsoluteFill>; };

// ================= CH6: what it means for you =================
const C6 = chap(D6 as ChData); export const T06_DUR = dur(C6);
const SLICES = [{ v: 2.5, c: RED }, { v: 7, c: "#4d5a80" }, { v: 6, c: "#36415f" }, { v: 5, c: "#55628a" }, { v: 9, c: "#2f3a5c" }, { v: 8, c: "#46527a" }, { v: 11, c: "#3a4566" }, { v: 12, c: "#2a3352" }];
const S6: React.FC = () => { const { s } = useSec(); const { L } = C6; const conc = s > L(3);
  return <DarkStage c1="#1a2436" seed="t6">
    {s < L(4) && <HandText x={960} y={50} text="What it means for you" t={0.1} wps={6} size={64} align="center" glow={GOLD} />}
    <svg width={1920} height={1080} style={svgFull}>
      {s > L(1) && <g transform={`translate(${conc ? 520 : 960},560)`}><Donut r={260} p={ease(s, L(1), L(1) + 1.2, 0, 1)} hi={0} parts={SLICES} label="S&P 500 FUND" /></g>}
      {conc && <g transform="translate(1400,560)"><Donut r={260} p={ease(s, L(3), L(3) + 1.2, 0, 1)} hi={0} parts={[{ v: 7, c: RED }, { v: 3, c: "#4d5a80" }]} label="ONE-STOCK BET" /></g>}</svg>
    {s > L(1) + 1.2 && !conc && <Tag x={1260} y={330} text="TESLA = ONE SLICE" sub="one of the larger ones (illustrative size)" t={L(1) + 1.2} cps={30} color={RED} size={44} />}
    {s > L(2) && !conc && <Tag x={1260} y={620} text="−10% IN ONE SLICE" sub="= a small ripple for the whole index" t={L(2)} cps={30} color={GREEN} size={44} />}
    {s > L(2) + 3 && !conc && <Stamp x={960} y={940} t={L(2) + 3} text="DIVERSIFICATION AT WORK" size={60} color={GREEN} rot={-3} />}
    {conc && s > L(3) + 1 && <Stamp x={1400} y={920} t={L(3) + 1} text="ONE HEADLINE = BIG HIT" size={56} color={RED} rot={-4} />}
    {s > L(4) && <Slam x={960} y={150} t={L(4)} text="JUST LIKE HIS FORTUNE" size={70} color={GOLD} w={1500} />}
    <Source text="Index weights change daily; slices illustrative · education only, not financial advice" t={L(1)} />
  </DarkStage>; };
export const T06: React.FC = () => <AbsoluteFill style={{ background: "#000" }}><Shot id="t6" a={0} b={T06_DUR + 1}><S6 /></Shot></AbsoluteFill>;

// ================= CH7: game plan (2×2 grid) =================
const C7 = chap(D7 as ChData); export const T07_DUR = dur(C7);
const PLAN = [{ li: 1, h: "DON'T BUY A RUMOR", sub: "merger talk can vanish with one filing", c: RED, x: 120, y: 200 },
  { li: 2, h: "CHECK CONCENTRATION", sub: "one stock = a big slice? ask why", c: GOLD, x: 990, y: 200 },
  { li: 3, h: "WATCH THE CALENDAR", sub: "lockups · earnings · filings", c: BLUE, x: 120, y: 620 },
  { li: 4, h: "THINK IN YEARS", sub: "a 10% day rarely decides your future", c: GREEN, x: 990, y: 620 }];
const S7: React.FC = () => { const { s } = useSec(); const { L } = C7;
  return <DarkStage c1="#18243a" seed="t7">
    <HandText x={960} y={50} text="The game plan" t={0.1} wps={5} size={64} align="center" glow={GOLD} />
    {PLAN.map((p, i) => { const t = L(p.li); if (s < t) return null; const q = prog(s, t, 0.4);
      return <div key={i} style={{ position: "absolute", left: p.x, top: p.y, width: 810, height: 360, opacity: q, transform: `scale(${0.9 + q * 0.1}) rotate(${(i % 2 ? 1 : -1) * (1 - q) * 4}deg)`, background: "rgba(10,12,22,0.92)", border: `5px solid ${p.c}`, borderRadius: 26, padding: "34px 40px", boxSizing: "border-box", fontFamily: S.bold }}>
        <div style={{ fontSize: 130, fontWeight: 900, color: p.c, lineHeight: 1 }}>{i + 1}</div>
        <div style={{ fontSize: 50, fontWeight: 900, color: "#fff", marginTop: 10, whiteSpace: "nowrap" }}>{p.h}</div>
        <div style={{ fontSize: 34, fontWeight: 800, color: "rgba(255,255,255,0.7)", marginTop: 10 }}>{p.sub}</div></div>; })}
  </DarkStage>; };
export const T07: React.FC = () => <AbsoluteFill style={{ background: "#000" }}><Shot id="t7" a={0} b={T07_DUR + 1}><S7 /></Shot></AbsoluteFill>;

// ================= CH8: could it come back? =================
const C8 = chap(D8 as ChData); export const T08_DUR = dur(C8);
const S8: React.FC = () => { const { s } = useSec(); const { L } = C8; const alone = prog(s, L(3), 0.8);
  return <DarkStage c1="#101828" seed="t8"><Cam keys={[{ t: 0, x: 960, y: 540, z: 1 }, { t: L(3), x: 960, y: 540, z: 1 }, { t: L(3) + 2, x: 560, y: 600, z: 1.25 }]}>
    <svg width={1920} height={1080} style={svgFull}>
      {alone > 0 && <ellipse cx={560} cy={900} rx={420} ry={60} fill={GOLD} opacity={0.18 * alone} />}
      <g transform="translate(560,900)"><Factory k={0.9} /></g><g transform="translate(1380,900)" opacity={1 - alone * 0.8}><Rocket k={0.85} /></g>
      {s < L(3) && <><path d="M850,600 Q970,470 1100,600" stroke="#ffffff66" strokeWidth={10} strokeDasharray="20 16" fill="none" /><text x={975} y={500} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={120} fill={GOLD}>?</text></>}</svg>
    {s > L(1) && s < L(2) && <Tag x={700} y={130} text="SOME ANALYSTS: 'NOT OVER YET'" sub="both are pushing hard into A.I." t={L(1)} cps={30} color={GOLD} size={46} />}
    {s > L(2) && s < L(3) && <Stamp x={960} y={200} t={L(2)} text="COMMITTEES DISSOLVED · TALKS OVER" size={60} color={RED} rot={-3} />}
    {s > L(3) + 0.8 && <Slam x={560} y={170} t={L(3) + 0.8} text="WHAT IS TESLA WORTH ON ITS OWN?" size={50} color="#fff" w={1100} />}</Cam>
    <Source text="Baird analyst: 'I don't think it's over yet' (reported Dec 7, 2026) · Tesla 8-K: committee dissolved" t={L(1)} />
  </DarkStage>; };
export const T08: React.FC = () => <AbsoluteFill style={{ background: "#000" }}><Shot id="t8" a={0} b={T08_DUR + 1}><S8 /></Shot></AbsoluteFill>;

// ================= CH9: recap + NFA + subscribe =================
const C9 = chap(D9 as ChData); export const T09_DUR = dur(C9);
const RECAP = [{ li: 1, a: "TALKS OFF", b: "no agreement on price", c: RED }, { li: 2, a: "−$170B", b: "Tesla's value, in one day", c: GOLD }, { li: 3, a: "LOCKUP", b: "SpaceX unlock done · Musk's shares locked to mid-2027", c: BLUE }];
const S9A: React.FC = () => { const { s } = useSec(); const { L } = C9;
  return <DarkStage c1="#1a2436" seed="t9a">
    <Slam x={960} y={60} t={0.1} text="RECAP" size={110} color={GOLD} w={900} />
    {RECAP.map((r, i) => { const t = L(r.li); if (s < t) return null; const p = prog(s, t, 0.35);
      return <div key={i} style={{ position: "absolute", left: 160, top: 280 + i * 220, width: 1600, height: 180, opacity: p, transform: `translateX(${(1 - p) * 60}px)`, display: "flex", alignItems: "center", background: "rgba(10,12,22,0.9)", borderRight: `16px solid ${r.c}`, borderRadius: 18, fontFamily: S.bold, padding: "0 40px", boxSizing: "border-box" }}>
        <div style={{ width: 420, fontSize: 64, fontWeight: 900, color: r.c }}>{r.a}</div><div style={{ fontSize: 42, fontWeight: 800, color: "#fff" }}>{r.b}</div></div>; })}
  </DarkStage>; };
const S9B: React.FC = () => <DarkStage c1="#1e1a2e" seed="t9b">
  <Card x={360} y={220} w={1200} h={560} t={0.05}><div style={{ padding: 50, textAlign: "center", fontFamily: S.bold }}>
    <div style={{ fontSize: 36, fontWeight: 900, color: "#8a8a92", letterSpacing: 4 }}>FOR EDUCATION ONLY</div>
    <div style={{ fontSize: 104, fontWeight: 900, color: RED, lineHeight: 1.05, marginTop: 14 }}>NOT FINANCIAL ADVICE</div>
    <div style={{ fontSize: 30, fontWeight: 800, color: "#444", marginTop: 26 }}>Sources: Tesla & SpaceX filings (Dec 7, 2026), CNBC, Bloomberg, Washington Post, Yahoo Finance, Motley Fool, Forbes.</div>
    <div style={{ fontSize: 30, fontWeight: 800, color: "#444", marginTop: 8 }}>Figures as of Dec 7–8, 2026. Prices change daily. Do your own research.</div></div></Card></DarkStage>;
const S9C: React.FC = () => { const { s } = useSec(); const { L } = C9;
  const mp = usePose2([{ t: 0, p: "sofa" }, { t: L(5) + 0.2, p: "wave" }]); const me = useExpr2([{ t: 0, e: "happy" }]);
  return <><LivingRoom id="t9c" mp={mp} me={me} tv={<g><rect width={640} height={360} fill="#0b1426" /><text x={320} y={150} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={54} fill={GOLD}>TSLA · SPCX</text><text x={320} y={235} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={40} fill="#fff">WHAT HAPPENS NEXT</text></g>} />
    {s > L(5) + 0.8 && <div style={{ position: "absolute", left: 660, top: 860, transform: `scale(${prog(s, L(5) + 0.8, 0.35)})`, background: "#e62117", color: "#fff", fontFamily: S.bold, fontWeight: 900, fontSize: 64, padding: "18px 56px", borderRadius: 16, boxShadow: "0 16px 40px rgba(0,0,0,0.5)" }}>SUBSCRIBE</div>}</>; };
export const T09: React.FC = () => { const { L } = C9; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="t9a" a={0} b={L(4) - 0.15} outTr="zoom"><S9A /></Shot>
  <Shot id="t9b" a={L(4) - 0.15} b={L(5) - 0.15} inTr="zoom" outTr="whip"><S9B /></Shot>
  <Shot id="t9c" a={L(5) - 0.15} b={T09_DUR + 1} inTr="whip"><S9C /></Shot></AbsoluteFill>; };
