// Ch8 three scenarios, Ch9 your plan (three friends), Ch10 what you can do, Ch11 recap + not financial advice + subscribe
import React from "react";
import { AbsoluteFill } from "remotion";
import { Cam, prog, S, Shot, useSec } from "../../styles/stickstory/core";
import { usePose2, useExpr2, Look2 } from "../../styles/stickstory/rig2";
import { HandText, Tag } from "../../styles/stickstory/fx";
import { Actor, BLUE, Card, chap, ChData, DarkStage, Driver, dur, F1, F2, GOLD, GREEN, LivingRoom, Pie, RED, Slam, Source, Stamp, svgFull, Table } from "./GKit";
import D8 from "./ch/g08.json"; import D9 from "./ch/g09.json"; import D10 from "./ch/g10.json"; import D11 from "./ch/g11.json";

/** a TV screen with big text (640x360 box) */
const TvText: React.FC<{ a: string; b?: string; c?: string }> = ({ a, b, c = GOLD }) => <g><rect width={640} height={360} fill="#0b1426" />
  <text x={320} y={b ? 165 : 200} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={58} fill={c}>{a}</text>
  {b && <text x={320} y={245} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={40} fill="#fff">{b}</text>}</g>;

// ================= CH8: three scenarios =================
const C8 = chap(D8 as ChData); export const G08_DUR = dur(C8);
const SC = [{ li: 1, oi: 2, y: 250, c: RED, h: "1 · FED KEEPS HIKING", sub: "dollar stays strong", o: "GOLD: SLIDE OR STUCK", arrow: "↘" },
  { li: 3, oi: 4, y: 520, c: GOLD, h: "2 · INFLATION COOLS", sub: "Fed pauses · real yields ease", o: "GOLD: FINDS A FLOOR?", arrow: "→" },
  { li: 5, oi: 6, y: 790, c: GREEN, h: "3 · A SHOCK", sub: "crisis · war · market crash", o: "GOLD: COULD JUMP FAST", arrow: "↗" }];
const S8: React.FC = () => { const { s } = useSec(); const { L } = C8;
  return <DarkStage c1="#1a2436" seed="g8">
    <HandText x={960} y={40} text="Three possibilities" t={0.1} wps={5} size={66} align="center" glow={GOLD} />
    {s > L(0) + 2 && s < L(1) + 1 && <Stamp x={960} y={150} t={L(0) + 2} text="NOT PREDICTIONS" size={44} color={GOLD} rot={-3} />}
    <svg width={1920} height={1080} style={svgFull}>
      <circle cx={170} cy={560} r={30} fill="#fff" stroke={S.ink} strokeWidth={6} />
      {SC.map((c, i) => { const p = prog(s, L(c.li), 0.7); if (p <= 0) return null; const ex = 170 + (520 - 170) * p, ey = 560 + (c.y + 80 - 560) * p;
        return <path key={i} d={`M170,560 Q330,${c.y + 80} ${ex},${ey}`} stroke={c.c} strokeWidth={14} fill="none" strokeLinecap="round" />; })}
    </svg>
    {SC.map((c, i) => <React.Fragment key={i}>
      <Card x={540} y={c.y} w={720} h={160} t={L(c.li)} from="left" bg="rgba(10,12,22,0.92)"><div style={{ padding: "22px 28px", borderLeft: `12px solid ${c.c}`, height: "100%", boxSizing: "border-box" }}>
        <div style={{ fontSize: 42, fontWeight: 900, color: "#fff" }}>{c.h}</div><div style={{ fontSize: 30, fontWeight: 800, color: "rgba(255,255,255,0.7)", marginTop: 8 }}>{c.sub}</div></div></Card>
      <Card x={1300} y={c.y} w={500} h={160} t={L(c.oi)} from="right" bg={c.c}><div style={{ display: "flex", alignItems: "center", height: "100%", padding: "0 22px", color: "#fff", fontWeight: 900 }}>
        <span style={{ fontSize: 90, marginRight: 16 }}>{c.arrow}</span><span style={{ fontSize: 38, lineHeight: 1.05 }}>{c.o}</span></div></Card>
    </React.Fragment>)}
    {s > L(7) && <AbsoluteFill style={{ background: `rgba(0,0,0,${0.55 * prog(s, L(7), 0.3)})` }} />}
    {s > L(7) && <Slam x={960} y={420} t={L(7)} text="NOBODY KNOWS WHICH PATH" size={90} color={GOLD} w={1700} />}
    <Source text="Illustrative scenarios, not forecasts" t={L(1)} />
  </DarkStage>; };
export const G08: React.FC = () => <AbsoluteFill style={{ background: "#000" }}><Shot id="g8" a={0} b={G08_DUR + 1}><S8 /></Shot></AbsoluteFill>;

// ================= CH9: your plan =================
const C9 = chap(D9 as ChData); export const G09_DUR = dur(C9);
const F3M: Look2 = { hair: "swoop", hairColor: "#1f1a2e", hairLight: "#4a4068", outfit: "jacket", hoodie: ["#2c6fb3", "#1d4f85", "#5a98d8"], shirt: "#f4efe6", skin: ["#d9a27a", "#b97c53", "#7f4d2e"], brow: "#1f1a2e" };
const FX = [420, 960, 1500];
const S9A: React.FC = () => { const { s } = useSec(); const { L } = C9;
  return <DarkStage c1="#2a2410" seed="g9a">
    <HandText x={960} y={300} text="Your plan." t={L(0) + 1.4} wps={4} size={150} align="center" glow={GOLD} />
  </DarkStage>; };
const S9B: React.FC = () => { const { s } = useSec(); const { L } = C9; const on = s > L(6) ? -1 : s > L(4) ? 2 : s > L(3) ? 1 : s > L(2) ? 0 : -1;
  const op = (i: number) => (on < 0 || on === i ? 1 : 0.35);
  return <DarkStage c1="#2a2238" seed="g9b">
    <svg width={1920} height={1080} style={svgFull}>
      <g opacity={op(0)}><Actor id="g9f1" x={FX[0]} y={540} R={100} L={F1} keys={[{ t: 0, p: "counterRest" }, { t: L(2) + 0.3, p: "headGrab", stiff: 200 }]} ex={[{ t: 0, e: "neutral" }, { t: L(2) + 0.3, e: "shock" }]} clipY={820} sweat={s > L(2)} /></g>
      <g opacity={op(1)}><Actor id="g9f2" x={FX[1]} y={540} R={100} L={F2} keys={[{ t: 0, p: "counterRest" }, { t: L(3) + 0.3, p: "slump" }]} ex={[{ t: 0, e: "neutral" }, { t: L(3) + 0.3, e: "sad" }]} clipY={820} sweat={s > L(3)} /></g>
      <g opacity={op(2)}><Actor id="g9f3" x={FX[2]} y={540} R={100} L={F3M} keys={[{ t: 0, p: "counterRest" }, { t: L(5), p: "shrug" }, { t: L(5) + 2, p: "fingerUp" }]} ex={[{ t: 0, e: "neutral" }, { t: L(5), e: "worried" }, { t: L(5) + 2, e: "smirk" }]} clipY={820} /></g>
      <Table y={820} />
      {s > L(4) + 0.5 && <g transform={`translate(${FX[2]},960) scale(${prog(s, L(4) + 0.5, 0.4)})`}><Pie r={80} share={0.12} /></g>}
    </svg>
    {s < L(2) && <Tag x={560} y={70} text="ALL BOUGHT GOLD NEAR THE TOP" t={L(1) + 0.6} cps={34} color={GOLD} size={46} />}
    {s > L(2) && <Tag x={FX[0] - 230} y={70} text="PANIC-SOLD" sub="at the bottom" t={L(2)} cps={30} color={RED} size={44} />}
    {s > L(3) && <Tag x={FX[1] - 200} y={70} text="ALL-IN" sub="can't sleep · can't sell" t={L(3)} cps={30} color={RED} size={44} />}
    {s > L(4) && <Tag x={FX[2] - 200} y={70} text="ONLY A SLICE" sub="felt it · didn't break" t={L(4)} cps={30} color={GREEN} size={44} />}
    {s > L(6) && <Slam x={960} y={230} t={L(6)} text="SAME GOLD. SAME CRASH." size={80} color="#fff" w={1500} out={L(7)} />}
    {s > L(7) && <Slam x={960} y={230} t={L(7)} text="THE PLAN WAS THE DIFFERENCE" size={80} color={GOLD} w={1700} />}
    <Source text="Illustrative example · characters are fictional" t={L(1)} />
  </DarkStage>; };
export const G09: React.FC = () => { const { L } = C9; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="g9a" a={0} b={L(1) - 0.15} outTr="zoom"><S9A /></Shot>
  <Shot id="g9b" a={L(1) - 0.15} b={G09_DUR + 1} inTr="zoom"><S9B /></Shot></AbsoluteFill>; };

// ================= CH10: what you can do =================
const C10 = chap(D10 as ChData); export const G10_DUR = dur(C10);
const S10A: React.FC = () => { const { L } = C10;
  const mp = usePose2([{ t: 0, p: "sofa" }, { t: 0.6, p: "thinkChin" }]); const me = useExpr2([{ t: 0, e: "focused" }]);
  return <Cam keys={[{ t: 0, x: 960, y: 540, z: 1.0 }, { t: L(1), x: 960, y: 540, z: 1.06 }]}><LivingRoom id="g10a" day mp={mp} me={me} tv={<TvText a="SO... WHAT" b="CAN YOU DO?" />} /></Cam>; };
const STEPS = [{ li: 1, h: "KNOW WHAT YOU OWN", sub: "gold coins + gold funds + mining stocks: add it all up", c: GOLD },
  { li: 2, h: "PICK YOUR SLICE", sub: "decide how big gold should be, before the market decides", c: GREEN },
  { li: 3, h: "DON'T TRADE ONE DAY OF HEADLINES", sub: "December 9 will be noisy", c: BLUE }];
const S10B: React.FC = () => { const { s } = useSec();
  return <DarkStage c1="#1a2436" seed="g10b">
    {STEPS.map((st, i) => { const t = C10.L(st.li); if (s < t) return null; const p = prog(s, t, 0.4);
      return <div key={i} style={{ position: "absolute", left: 160, top: 140 + i * 270, width: 1600, height: 220, opacity: p, transform: `translateX(${(1 - p) * -80}px)`, display: "flex", alignItems: "center", background: "rgba(10,12,22,0.9)", border: `4px solid ${st.c}`, borderRadius: 24, fontFamily: S.bold }}>
        <div style={{ width: 200, textAlign: "center", fontSize: 130, fontWeight: 900, color: st.c }}>{i + 1}</div>
        <div><div style={{ fontSize: 64, fontWeight: 900, color: "#fff" }}>{st.h}</div><div style={{ fontSize: 34, fontWeight: 800, color: "rgba(255,255,255,0.7)", marginTop: 10 }}>{st.sub}</div></div>
        <svg width={120} height={120} style={{ marginLeft: "auto", marginRight: 40 }}><circle cx={60} cy={60} r={50} fill={st.c} opacity={prog(s, t + 1.2, 0.3)} /><path d="M35,62 L54,80 L88,40" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" opacity={prog(s, t + 1.2, 0.3)} /></svg></div>; })}
  </DarkStage>; };
const S10C: React.FC = () => { const { L, T } = C10;
  return <DarkStage c1="#22263a" seed="g10c">
    <Slam x={960} y={90} t={L(4)} text="YOUR WATCH LIST" size={100} color={GOLD} w={1400} />
    <Driver x={330} y={330} t={T("Fed", 1)} title="THE FED DECISION" sub="Dec 9 · and what they say next" c={BLUE} icon="%" />
    <Driver x={1050} y={330} t={T("Inflation")} title="INFLATION DATA" sub="is it cooling or not?" c={RED} icon="↑" />
    <Driver x={330} y={600} t={T("dollar")} title="THE DOLLAR" sub="stronger dollar = harder for gold" c={GREEN} icon="$" />
    <Driver x={1050} y={600} t={T("central")} title="CENTRAL BANKS" sub="still buying? (World Gold Council)" c={GOLD} icon="↗" />
  </DarkStage>; };
export const G10: React.FC = () => { const { L } = C10; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="g10a" a={0} b={L(1) - 0.15} outTr="whip"><S10A /></Shot>
  <Shot id="g10b" a={L(1) - 0.15} b={L(4) - 0.15} inTr="whip" outTr="whip"><S10B /></Shot>
  <Shot id="g10c" a={L(4) - 0.15} b={G10_DUR + 1} inTr="whip"><S10C /></Shot></AbsoluteFill>; };

// ================= CH11: recap, not financial advice, subscribe =================
const C11 = chap(D11 as ChData); export const G11_DUR = dur(C11);
const RECAP = [{ li: 1, a: "WHY IT ROSE", b: "weak dollar · rate-cut hopes · record central bank buying", c: GREEN },
  { li: 2, a: "WHY IT FELL", b: "sticky inflation · stronger dollar · Fed turned to hikes", c: RED },
  { li: 3, a: "CENTRAL BANKS", b: "a few selling · most still buying", c: GOLD },
  { li: 4, a: "NEXT BIG MOMENT", b: "the Fed · December 9", c: BLUE }];
const S11A: React.FC = () => { const { s } = useSec(); const { L } = C11;
  return <DarkStage c1="#1a2436" seed="g11a">
    <Slam x={960} y={50} t={0.1} text="RECAP" size={110} color={GOLD} w={900} />
    {RECAP.map((r, i) => { const t = L(r.li); if (s < t) return null; const p = prog(s, t, 0.35);
      return <div key={i} style={{ position: "absolute", left: 160, top: 250 + i * 190, width: 1600, height: 160, opacity: p, transform: `translateY(${(1 - p) * 30}px)`, display: "flex", alignItems: "center", background: "rgba(10,12,22,0.9)", borderLeft: `16px solid ${r.c}`, borderRadius: 18, fontFamily: S.bold, padding: "0 36px", boxSizing: "border-box" }}>
        <div style={{ width: 560, fontSize: 48, fontWeight: 900, color: r.c }}>{r.a}</div><div style={{ fontSize: 38, fontWeight: 800, color: "#fff" }}>{r.b}</div></div>; })}
  </DarkStage>; };
const S11B: React.FC = () => { const { L } = C11;
  return <DarkStage c1="#22263a" seed="g11b">
    <Card x={360} y={200} w={1200} h={560} t={L(5)}><div style={{ padding: 50, textAlign: "center" }}>
      <div style={{ fontSize: 40, fontWeight: 900, color: "#8a8a92" }}>FOR EDUCATION ONLY</div>
      <div style={{ fontSize: 92, fontWeight: 900, color: "#b8342b", marginTop: 20, lineHeight: 1.05 }}>NOT FINANCIAL ADVICE</div>
      <div style={{ fontSize: 30, fontWeight: 800, color: "#444", marginTop: 34, lineHeight: 1.4 }}>Sources: World Gold Council, Reuters, CNBC, Forbes, GoldSilver, Natixis.<br />Figures as of early December 2026. Do your own research.</div></div></Card>
  </DarkStage>; };
const S11C: React.FC = () => { const { s } = useSec(); const { L } = C11;
  const mp = usePose2([{ t: 0, p: "sofa" }, { t: L(6) + 0.2, p: "wave" }]); const me = useExpr2([{ t: 0, e: "happy" }]);
  return <><LivingRoom id="g11c" day mp={mp} me={me} tv={<TvText a="DEC 9" b="FED UPDATE SOON" />} />
    {s > L(6) + 0.8 && <div style={{ position: "absolute", left: 660, top: 860, transform: `scale(${prog(s, L(6) + 0.8, 0.35)})`, background: "#e62117", color: "#fff", fontFamily: S.bold, fontWeight: 900, fontSize: 64, padding: "18px 56px", borderRadius: 16, boxShadow: "0 16px 40px rgba(0,0,0,0.5)" }}>SUBSCRIBE</div>}</>; };
export const G11: React.FC = () => { const { L } = C11; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="g11a" a={0} b={L(5) - 0.15} outTr="zoom"><S11A /></Shot>
  <Shot id="g11b" a={L(5) - 0.15} b={L(6) - 0.15} inTr="zoom" outTr="whip"><S11B /></Shot>
  <Shot id="g11c" a={L(6) - 0.15} b={G11_DUR + 1} inTr="whip"><S11C /></Shot></AbsoluteFill>; };
