// Ch7 three paths, Ch8 what you can do, Ch9 recap + not financial advice + subscribe
import React from "react";
import { AbsoluteFill } from "remotion";
import { prog, S, Shot, useSec } from "../../styles/stickstory/core";
import { usePose2, useExpr2 } from "../../styles/stickstory/rig2";
import { HandText } from "../../styles/stickstory/fx";
import { BLUE, Card, chap, ChData, DarkStage, Driver, dur, GOLD, GREEN, LivingRoom, RED, Slam, Source, Stamp, svgFull } from "./BdKit";
import D7 from "./ch/b07.json"; import D8 from "./ch/b08.json"; import D9 from "./ch/b09.json";

// ================= CH7: three paths =================
const C7 = chap(D7 as ChData); export const B07_DUR = dur(C7);
const PATHS = [{ li: 1, y: 230, c: GREEN, h: "1 · ECONOMY SLOWS, INFLATION COOLS", o: "YIELDS FALL · MORTGAGES CHEAPER", a: "↘" },
  { li: 2, y: 500, c: GOLD, h: "2 · INFLATION STAYS STICKY", o: "YIELDS ≈ 5% · SLOW SQUEEZE", a: "→" },
  { li: 3, y: 770, c: RED, h: "3 · INVESTORS LOSE PATIENCE WITH DEBT", o: "YIELDS JUMP · BUMPY MARKETS", a: "↗" }];
const S7: React.FC = () => { const { s } = useSec(); const { L } = C7;
  return <DarkStage c1="#1a2436" seed="b7">
    <HandText x={960} y={40} text="Three possible paths" t={0.1} wps={5} size={66} align="center" glow={GOLD} />
    {s > L(0) + 2 && s < L(1) + 1 && <Stamp x={960} y={180} t={L(0) + 2} text="NOT PREDICTIONS" size={44} color={GOLD} rot={-3} />}
    <svg width={1920} height={1080} style={svgFull}><circle cx={170} cy={560} r={30} fill="#fff" stroke={S.ink} strokeWidth={6} />
      {PATHS.map((c, i) => { const p = prog(s, L(c.li), 0.7); if (p <= 0) return null; const ex = 170 + 350 * p, ey = 560 + (c.y + 80 - 560) * p;
        return <path key={i} d={`M170,560 Q330,${c.y + 80} ${ex},${ey}`} stroke={c.c} strokeWidth={14} fill="none" strokeLinecap="round" />; })}</svg>
    {PATHS.map((c, i) => <React.Fragment key={i}>
      <Card x={540} y={c.y} w={720} h={160} t={L(c.li)} from="left" bg="rgba(10,12,22,0.92)"><div style={{ padding: "0 28px", borderLeft: `12px solid ${c.c}`, height: "100%", boxSizing: "border-box", display: "flex", alignItems: "center", fontSize: 40, fontWeight: 900, color: "#fff", lineHeight: 1.1 }}>{c.h}</div></Card>
      <Card x={1300} y={c.y} w={500} h={160} t={L(c.li) + 1.4} from="right" bg={c.c}><div style={{ display: "flex", alignItems: "center", height: "100%", padding: "0 22px", color: c.c === GOLD ? "#2b2333" : "#fff", fontWeight: 900 }}>
        <span style={{ fontSize: 90, marginRight: 16 }}>{c.a}</span><span style={{ fontSize: 36, lineHeight: 1.05 }}>{c.o}</span></div></Card></React.Fragment>)}
    {s > L(4) && <AbsoluteFill style={{ background: `rgba(0,0,0,${0.55 * prog(s, L(4), 0.3)})` }} />}
    {s > L(4) && <Slam x={960} y={420} t={L(4)} text="NOBODY KNOWS WHICH PATH" size={90} color={GOLD} w={1700} />}
    <Source text="Illustrative scenarios, not forecasts" t={L(1)} />
  </DarkStage>; };
export const B07: React.FC = () => <AbsoluteFill style={{ background: "#000" }}><Shot id="b7" a={0} b={B07_DUR + 1}><S7 /></Shot></AbsoluteFill>;

// ================= CH8: what you can do =================
const C8 = chap(D8 as ChData); export const B08_DUR = dur(C8);
const STEPS = [{ li: 1, h: "TACKLE VARIABLE-RATE DEBT FIRST", sub: "credit cards are the most expensive money you owe", c: RED },
  { li: 2, h: "COMPARE FIXED VS VARIABLE", sub: "don't wait for a perfect rate that may never come", c: BLUE },
  { li: 3, h: "SAVERS: SHOP AROUND", sub: "some savings accounts and T-bills now pay real interest", c: GREEN }];
const S8A: React.FC = () => { const { s } = useSec();
  return <DarkStage c1="#1a2436" seed="b8a">
    <HandText x={960} y={30} text="So what can you do?" t={0.1} wps={5} size={64} align="center" glow={GOLD} />
    {STEPS.map((st, i) => { const t = C8.L(st.li); if (s < t) return null; const p = prog(s, t, 0.4);
      return <div key={i} style={{ position: "absolute", left: 160, top: 170 + i * 280, width: 1600, height: 230, opacity: p, transform: `translateX(${(1 - p) * -80}px)`, display: "flex", alignItems: "center", background: "rgba(10,12,22,0.9)", border: `4px solid ${st.c}`, borderRadius: 24, fontFamily: S.bold }}>
        <div style={{ width: 200, textAlign: "center", fontSize: 130, fontWeight: 900, color: st.c }}>{i + 1}</div>
        <div><div style={{ fontSize: 58, fontWeight: 900, color: "#fff" }}>{st.h}</div><div style={{ fontSize: 34, fontWeight: 800, color: "rgba(255,255,255,0.7)", marginTop: 10 }}>{st.sub}</div></div></div>; })}
  </DarkStage>; };
const S8B: React.FC = () => { const { L, T } = C8;
  return <DarkStage c1="#22263a" seed="b8b">
    <Slam x={960} y={90} t={L(4)} text="YOUR WATCH LIST" size={100} color={GOLD} w={1400} />
    <Driver x={120} y={400} t={T("ten-year")} title="10-YEAR YIELD" sub="the 5% line" c={RED} icon="%" />
    <Driver x={690} y={420} t={T("Fed")} title="THE FED" sub="decision on Dec 9" c={BLUE} icon="!" />
    <Driver x={1260} y={420} t={T("inflation")} title="INFLATION REPORT" sub="cooling or sticky?" c={GOLD} icon="↑" />
  </DarkStage>; };
export const B08: React.FC = () => { const { L } = C8; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="b8a" a={0} b={L(4) - 0.15} outTr="whip"><S8A /></Shot>
  <Shot id="b8b" a={L(4) - 0.15} b={B08_DUR + 1} inTr="whip"><S8B /></Shot></AbsoluteFill>; };

// ================= CH9: recap, not financial advice, subscribe =================
const C9 = chap(D9 as ChData); export const B09_DUR = dur(C9);
const RECAP = [{ li: 1, a: "GLOBAL", b: "borrowing costs are high around the world", c: GOLD },
  { li: 2, a: "WHY", b: "inflation · rate hikes · government debt", c: RED },
  { li: 3, a: "THE CURVE", b: "warned of recession before, and was wrong", c: BLUE },
  { li: 4, a: "THE MESSAGE", b: "not doom: money isn't cheap anymore", c: GREEN }];
const S9A: React.FC = () => { const { s } = useSec(); const { L } = C9;
  return <DarkStage c1="#1a2436" seed="b9a">
    <Slam x={960} y={50} t={0.1} text="RECAP" size={110} color={GOLD} w={900} />
    {RECAP.map((r, i) => { const t = L(r.li); if (s < t) return null; const p = prog(s, t, 0.35);
      return <div key={i} style={{ position: "absolute", left: 160, top: 250 + i * 190, width: 1600, height: 160, opacity: p, transform: `translateY(${(1 - p) * 30}px)`, display: "flex", alignItems: "center", background: "rgba(10,12,22,0.9)", borderLeft: `16px solid ${r.c}`, borderRadius: 18, fontFamily: S.bold, padding: "0 36px", boxSizing: "border-box" }}>
        <div style={{ width: 420, fontSize: 48, fontWeight: 900, color: r.c }}>{r.a}</div><div style={{ fontSize: 40, fontWeight: 800, color: "#fff" }}>{r.b}</div></div>; })}
  </DarkStage>; };
const S9B: React.FC = () => { const { L } = C9;
  return <DarkStage c1="#22263a" seed="b9b">
    <Card x={360} y={200} w={1200} h={560} t={L(5)}><div style={{ padding: 50, textAlign: "center" }}>
      <div style={{ fontSize: 40, fontWeight: 900, color: "#8a8a92" }}>FOR EDUCATION ONLY</div>
      <div style={{ fontSize: 92, fontWeight: 900, color: "#b8342b", marginTop: 20, lineHeight: 1.05 }}>NOT FINANCIAL ADVICE</div>
      <div style={{ fontSize: 30, fontWeight: 800, color: "#444", marginTop: 34, lineHeight: 1.4 }}>Sources: CNBC, Freddie Mac, CBO, U.S. Treasury, NY Fed, FRED, Reuters.<br />Figures as of early December 2026. Do your own research.</div></div></Card>
  </DarkStage>; };
const S9C: React.FC = () => { const { s } = useSec(); const { L } = C9;
  const mp = usePose2([{ t: 0, p: "sofa" }, { t: L(6) + 0.2, p: "wave" }]); const me = useExpr2([{ t: 0, e: "happy" }]);
  return <><LivingRoom id="b9c" day mp={mp} me={me} tv={<g><rect width={640} height={360} fill="#0b1426" /><text x={320} y={165} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={58} fill={GOLD}>DEC 9</text><text x={320} y={245} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={40} fill="#fff">FED UPDATE SOON</text></g>} />
    {s > L(6) + 0.8 && <div style={{ position: "absolute", left: 660, top: 860, transform: `scale(${prog(s, L(6) + 0.8, 0.35)})`, background: "#e62117", color: "#fff", fontFamily: S.bold, fontWeight: 900, fontSize: 64, padding: "18px 56px", borderRadius: 16, boxShadow: "0 16px 40px rgba(0,0,0,0.5)" }}>SUBSCRIBE</div>}</>; };
export const B09: React.FC = () => { const { L } = C9; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="b9a" a={0} b={L(5) - 0.15} outTr="zoom"><S9A /></Shot>
  <Shot id="b9b" a={L(5) - 0.15} b={L(6) - 0.15} inTr="zoom" outTr="whip"><S9B /></Shot>
  <Shot id="b9c" a={L(6) - 0.15} b={B09_DUR + 1} inTr="whip"><S9C /></Shot></AbsoluteFill>; };
