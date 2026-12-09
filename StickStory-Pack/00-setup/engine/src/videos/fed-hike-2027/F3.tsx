// Ch8 three paths, Ch9 game plan, Ch10 recap + not financial advice + subscribe
import React from "react";
import { AbsoluteFill } from "remotion";
import { prog, S, Shot, useSec } from "../../styles/stickstory/core";
import { usePose2, useExpr2 } from "../../styles/stickstory/rig2";
import { HandText } from "../../styles/stickstory/fx";
import { BLUE, Card, chap, ChData, DarkStage, Driver, dur, GOLD, GREEN, LivingRoom, RED, Slam, Source, Stamp, svgFull } from "./FKit";
import D7 from "./ch/f08.json"; import D8 from "./ch/f09.json"; import D9 from "./ch/f10.json";

// ================= CH7: three paths =================
const C7 = chap(D7 as ChData); export const F08_DUR = dur(C7);
const PATHS = [{ li: 1, y: 230, c: GREEN, h: "1 · INFLATION COOLS, FED PAUSES", o: "BORROWING SLOWLY GETS CHEAPER", a: "↘" },
  { li: 2, y: 500, c: RED, h: "2 · INFLATION STAYS STICKY", o: "MORE HIKES · HIGHER FOR LONGER", a: "↗" },
  { li: 3, y: 770, c: BLUE, h: "3 · THE ECONOMY CRACKS", o: "FED REVERSES · FASTER CUTS", a: "↘" }];
const S7: React.FC = () => { const { s } = useSec(); const { L } = C7;
  return <DarkStage c1="#1a2436" seed="f8">
    <HandText x={960} y={40} text="What comes in 2027?" t={0.1} wps={5} size={66} align="center" glow={GOLD} />
    {s > L(0) + 2 && s < L(1) + 0.3 && <Stamp x={960} y={930} t={L(0) + 2} text="2 MORE HIKES PRICED · A FORECAST" size={44} color={GOLD} rot={-3} />}
    <svg width={1920} height={1080} style={svgFull}><circle cx={170} cy={560} r={30} fill="#fff" stroke={S.ink} strokeWidth={6} />
      {PATHS.map((c, i) => { const p = prog(s, L(c.li), 0.7); if (p <= 0) return null; const ex = 170 + 350 * p, ey = 560 + (c.y + 80 - 560) * p;
        return <path key={i} d={`M170,560 Q330,${c.y + 80} ${ex},${ey}`} stroke={c.c} strokeWidth={14} fill="none" strokeLinecap="round" />; })}</svg>
    {PATHS.map((c, i) => <React.Fragment key={i}>
      <Card x={540} y={c.y} w={720} h={160} t={L(c.li)} from="left" bg="rgba(10,12,22,0.92)"><div style={{ padding: "0 28px", borderLeft: `12px solid ${c.c}`, height: "100%", boxSizing: "border-box", display: "flex", alignItems: "center", fontSize: 40, fontWeight: 900, color: "#fff", lineHeight: 1.1 }}>{c.h}</div></Card>
      <Card x={1300} y={c.y} w={500} h={160} t={L(c.li) + 1.4} from="right" bg={c.c}><div style={{ display: "flex", alignItems: "center", height: "100%", padding: "0 22px", color: c.c === GOLD ? "#2b2333" : "#fff", fontWeight: 900 }}>
        <span style={{ fontSize: 90, marginRight: 16 }}>{c.a}</span><span style={{ fontSize: 36, lineHeight: 1.05 }}>{c.o}</span></div></Card></React.Fragment>)}
    {s > L(4) && <AbsoluteFill style={{ background: `rgba(0,0,0,${0.55 * prog(s, L(4), 0.3)})` }} />}
    {s > L(4) && <Slam x={960} y={420} t={L(4)} text="BE READY FOR ALL THREE" size={90} color={GOLD} w={1700} />}
    <Source text="Futures pricing ≈ 2 more hikes in 2027 (forecast) · illustrative scenarios, not predictions" t={L(0)} />
  </DarkStage>; };
export const F08: React.FC = () => <AbsoluteFill style={{ background: "#000" }}><Shot id="f8" a={0} b={F08_DUR + 1}><S7 /></Shot></AbsoluteFill>;

// ================= CH8: what you can do =================
const C8 = chap(D8 as ChData); export const F09_DUR = dur(C8);
const STEPS = [{ li: 1, h: "ATTACK CARD DEBT FIRST", sub: "paying off 20%+ debt = like a guaranteed 20% return", c: RED },
  { li: 2, h: "MOVE IDLE CASH", sub: "high-yield account: check the rate and that it's insured", c: GREEN },
  { li: 3, h: "BUDGET FOR TODAY'S RATE", sub: "a future refinance is a bonus, not a plan", c: BLUE },
  { li: 4, h: "DON'T TRADE ON FED DAYS", sub: "headlines are loud. your plan should be quiet.", c: GOLD }];
const S8A: React.FC = () => { const { s } = useSec();
  return <DarkStage c1="#1a2436" seed="f9a">
    <HandText x={960} y={30} text="Your game plan" t={0.1} wps={5} size={64} align="center" glow={GOLD} />
    {STEPS.map((st, i) => { const t = C8.L(st.li); if (s < t) return null; const p = prog(s, t, 0.4);
      return <div key={i} style={{ position: "absolute", left: 160, top: 150 + i * 225, width: 1600, height: 200, opacity: p, transform: `translateX(${(1 - p) * -80}px)`, display: "flex", alignItems: "center", background: "rgba(10,12,22,0.9)", border: `4px solid ${st.c}`, borderRadius: 24, fontFamily: S.bold }}>
        <div style={{ width: 200, textAlign: "center", fontSize: 130, fontWeight: 900, color: st.c }}>{i + 1}</div>
        <div><div style={{ fontSize: 58, fontWeight: 900, color: "#fff" }}>{st.h}</div><div style={{ fontSize: 34, fontWeight: 800, color: "rgba(255,255,255,0.7)", marginTop: 10 }}>{st.sub}</div></div></div>; })}
  </DarkStage>; };
export const F09: React.FC = () => { const { L } = C8; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="f9a" a={0} b={F09_DUR + 1}><S8A /></Shot></AbsoluteFill>; };

// ================= CH9: recap, not financial advice, subscribe =================
const C9 = chap(D9 as ChData); export const F10_DUR = dur(C9);
const RECAP = [{ li: 1, a: "THE HIKE", b: "rates up again to fight sticky inflation", c: RED },
  { li: 2, a: "YOUR MONEY", b: "cards cost more · mortgages follow bonds · savers win", c: GREEN },
  { li: 3, a: "2027", b: "two more hikes possible (a forecast)", c: GOLD },
  { li: 3, a: "WATCH", b: "inflation data and the Fed", c: BLUE }];
const S9A: React.FC = () => { const { s } = useSec(); const { L } = C9;
  return <DarkStage c1="#1a2436" seed="f10a">
    <Slam x={960} y={50} t={0.1} text="RECAP" size={110} color={GOLD} w={900} />
    {RECAP.map((r, i) => { const t = L(r.li) + (i === 3 ? 2.2 : 0); if (s < t) return null; const p = prog(s, t, 0.35);
      return <div key={i} style={{ position: "absolute", left: 160, top: 250 + i * 190, width: 1600, height: 160, opacity: p, transform: `translateY(${(1 - p) * 30}px)`, display: "flex", alignItems: "center", background: "rgba(10,12,22,0.9)", borderLeft: `16px solid ${r.c}`, borderRadius: 18, fontFamily: S.bold, padding: "0 36px", boxSizing: "border-box" }}>
        <div style={{ width: 420, fontSize: 48, fontWeight: 900, color: r.c }}>{r.a}</div><div style={{ fontSize: 40, fontWeight: 800, color: "#fff" }}>{r.b}</div></div>; })}
  </DarkStage>; };
const S9B: React.FC = () => { const { L } = C9;
  return <DarkStage c1="#22263a" seed="f10b">
    <Card x={360} y={200} w={1200} h={560} t={L(4)}><div style={{ padding: 50, textAlign: "center" }}>
      <div style={{ fontSize: 40, fontWeight: 900, color: "#8a8a92" }}>FOR EDUCATION ONLY</div>
      <div style={{ fontSize: 92, fontWeight: 900, color: "#b8342b", marginTop: 20, lineHeight: 1.05 }}>NOT FINANCIAL ADVICE</div>
      <div style={{ fontSize: 30, fontWeight: 800, color: "#444", marginTop: 34, lineHeight: 1.4 }}>Sources: Federal Reserve (FOMC, G.19), FDIC, Freddie Mac, CNBC, market data.<br />Figures as of early December 2026. Do your own research.</div></div></Card>
  </DarkStage>; };
const S9C: React.FC = () => { const { s } = useSec(); const { L } = C9;
  const mp = usePose2([{ t: 0, p: "sofa" }, { t: L(5) + 0.2, p: "wave" }]); const me = useExpr2([{ t: 0, e: "happy" }]);
  return <><LivingRoom id="f10c" day mp={mp} me={me} tv={<g><rect width={640} height={360} fill="#0b1426" /><text x={320} y={165} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={58} fill={GOLD}>NEXT FED MOVE</text><text x={320} y={245} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={40} fill="#fff">I WILL TRACK IT</text></g>} />
    {s > L(5) + 0.8 && <div style={{ position: "absolute", left: 660, top: 860, transform: `scale(${prog(s, L(5) + 0.8, 0.35)})`, background: "#e62117", color: "#fff", fontFamily: S.bold, fontWeight: 900, fontSize: 64, padding: "18px 56px", borderRadius: 16, boxShadow: "0 16px 40px rgba(0,0,0,0.5)" }}>SUBSCRIBE</div>}</>; };
export const F10: React.FC = () => { const { L } = C9; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="f10a" a={0} b={L(4) - 0.15} outTr="zoom"><S9A /></Shot>
  <Shot id="f10b" a={L(4) - 0.15} b={L(5) - 0.15} inTr="zoom" outTr="whip"><S9B /></Shot>
  <Shot id="f10c" a={L(5) - 0.15} b={F10_DUR + 1} inTr="whip"><S9C /></Shot></AbsoluteFill>; };
