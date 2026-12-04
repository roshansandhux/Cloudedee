// Cold open, Ch1 the rise, Ch2 the fall, Ch3 the village
import React from "react";
import { AbsoluteFill, Easing } from "remotion";
import { Cam, prog, S, Shot, useSec } from "../../styles/stickstory/core";
import { usePose2, useExpr2 } from "../../styles/stickstory/rig2";
import { HandText, Tag } from "../../styles/stickstory/fx";
import { Actor, BANKER, BankBox, Bars, big, BLUE, Card, chap, ChData, Coin, DarkStage, Driver, dur, GOLD, GoldBox, GREEN, House, ip, LineChart, LivingRoom, Person, Pill, Pt, RED, Slam, Source, Stamp, svgFull, Table, Thermo } from "./GKit";
import D0 from "./ch/g00.json"; import D1 from "./ch/g01.json"; import D2 from "./ch/g02.json"; import D3 from "./ch/g03.json";

// ================= COLD OPEN =================
const C0 = chap(D0 as ChData); export const G00_DUR = dur(C0);
const S0A: React.FC = () => { const { s } = useSec(); const { L } = C0;
  const pts = [{ l: "Jan 2026", v: 5595, hi: true }, { l: "", v: 4900 }, { l: "", v: 4300 }, { l: "", v: 3880 }, { l: "Dec 4", v: 3650, hi: true }];
  return <DarkStage c1="#3a2a10" seed="g0a">
    <svg width={1920} height={1080} style={svgFull}>
      <g transform={`translate(380,${820 + prog(s, L(2), 1) * 40})`}><Bars n={Math.round(ip(s, [L(1), L(2) + 1], [6, 4]))} k={1.4} /></g>
      <LineChart x={820} y={200} w={900} h={520} pts={pts} vmin={3200} vmax={5800} t={L(0) + 0.5} t2={L(1) + 1.5} fmt={(v) => `$${Math.round(v).toLocaleString("en-US")}`} yl="GOLD, $ PER OUNCE · simplified" />
    </svg>
    {s > L(0) + 1.5 && <Slam x={500} y={120} t={L(0) + 1.5} text="$5,595" size={110} color={GOLD} w={700} sub="record, January" out={L(1) - 0.2} />}
    {s > L(1) && <Slam x={500} y={120} t={L(1)} text="$3,650" size={110} color={RED} w={700} sub="this week" out={L(2) - 0.2} />}
    {s > L(2) && <Slam x={500} y={120} t={L(2)} text="−⅓" size={180} color={RED} w={700} />}
    <Source text="Gold price: Trading Economics, Yahoo Finance (record ≈ $5,595 intraday, late Jan 2026) · path simplified" t={0.5} />
  </DarkStage>; };
const Paper: React.FC<{ x: number; y: number; t: number; head: string; rot: number }> = ({ x, y, t, head, rot }) => <Card x={x} y={y} w={760} h={460} t={t} rot={rot} from="up">
  <div style={{ textAlign: "center", fontFamily: "Georgia, serif", fontWeight: 900, fontSize: 36, padding: "12px 0", borderBottom: "5px double #2b2333" }}>THE DAILY MARKET</div>
  <div style={{ textAlign: "center", fontWeight: 900, fontSize: 76, padding: "40px 30px", lineHeight: 1.05 }}>{head}</div></Card>;
const S0B: React.FC = () => { const { s } = useSec(); const { L } = C0;
  return <DarkStage c1="#2a2a2a" seed="g0b">
    <Paper x={120} y={180} t={L(3)} head="IT'S THE FED'S FAULT!" rot={-4} />
    <Paper x={1020} y={240} t={L(3) + 1.2} head="BANKS DUMPING GOLD!" rot={3} />
    {s > L(4) && <Stamp x={500} y={720} t={L(4) + 0.2} text="PARTLY TRUE" size={64} color={GREEN} rot={-8} />}
    {s > L(4) && <Stamp x={1400} y={780} t={L(4) + 1.0} text="MOSTLY NOT" size={64} rot={6} />}
  </DarkStage>; };
const GoldTv: React.FC = () => <g><rect width={640} height={360} fill="#0b1426" /><text x={320} y={130} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={60} fill={GOLD}>GOLD</text><text x={320} y={235} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={84} fill={RED}>▼ 2.2%</text><text x={320} y={300} textAnchor="middle" fontFamily={S.bold} fontWeight={800} fontSize={30} fill="#9fb0d0">DEC 4 · ≈ $3,650 / oz</text></g>;
const S0C: React.FC = () => { const { s } = useSec(); const { L, T } = C0;
  const mp = usePose2([{ t: 0, p: "sofa" }, { t: L(5) + 0.5, p: "thinkChin" }]); const me = useExpr2([{ t: 0, e: "worried" }, { t: L(5) + 0.5, e: "focused" }]);
  const items = [{ w: "up", l: "WHY IT WENT UP", c: "#2c9e55" }, { w: "down", l: "WHY IT FELL", c: "#c8402f" }, { w: "central", l: "CENTRAL BANKS", c: "#d98a2b" }, { w: "Fed's", l: "THE FED'S NEXT MOVE", c: BLUE }];
  return <><Cam keys={[{ t: L(5), x: 960, y: 540, z: 1.05 }, { t: L(5) + 8, x: 960, y: 540, z: 1.0 }]}><LivingRoom id="g0c" mp={mp} me={me} tv={<GoldTv />} /></Cam>
    {items.map((it, i) => <Card key={i} x={90 + i * 450} y={820} w={420} h={130} t={T(it.w)} bg={it.c} from="up"><div style={{ color: "#fff", fontSize: 32, fontWeight: 900, textAlign: "center", lineHeight: "120px", whiteSpace: "nowrap" }}>{it.l}</div></Card>)}
    <Source text="TV shows gold's Dec 4 move (≈ −2.2%) · Maya is an illustrative investor" t={L(5)} /></>; };
export const G00: React.FC = () => { const { L } = C0; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="g0a" a={0} b={L(3) - 0.15} outTr="whip"><S0A /></Shot>
  <Shot id="g0b" a={L(3) - 0.15} b={L(5) - 0.15} inTr="whip" outTr="zoom"><S0B /></Shot>
  <Shot id="g0c" a={L(5) - 0.15} b={G00_DUR + 1} inTr="zoom"><S0C /></Shot></AbsoluteFill>; };

// ================= CH1: the rise =================
const C1 = chap(D1 as ChData); export const G01_DUR = dur(C1);
const S1A: React.FC = () => { const { s } = useSec(); const { L } = C1;
  const D = [{ t: L(2), ti: "WEAK DOLLAR", su: "gold looked cheaper abroad", c: GREEN, ic: "$↓" }, { t: L(3), ti: "RATE-CUT HOPES", su: "markets expected Fed cuts", c: BLUE, ic: "%↓" },
    { t: L(4), ti: "CENTRAL BANKS", su: "buying at a record pace", c: GOLD, ic: "CB" }, { t: L(5), ti: "FUND INFLOWS", su: "gold funds pulled in money", c: "#9b6bff", ic: "+" },
    { t: L(6), ti: "FED & IRAN WORRIES", su: "independence fears, tension", c: RED, ic: "!" }, { t: L(7), ti: "MOMENTUM TRADERS", su: "fast money piled in", c: "#ff9a3d", ic: "↗" }];
  return <DarkStage c1="#2a2410" seed="g1a">
    <HandText x={960} y={60} text="How did gold get so high?" t={0.2} wps={6} size={72} align="center" glow={GOLD} />
    {s < L(2) && <svg width={1920} height={1080} style={svgFull}><g transform={`translate(960,${780})`}><Bars n={Math.round(ip(s, [0.3, L(1) + 1], [1, 6]))} k={1.6} /></g></svg>}
    {D.map((d, i) => <Driver key={i} x={150 + (i % 3) * 560} y={260 + Math.floor(i / 3) * 260} t={d.t} title={d.ti} sub={d.su} c={d.c} icon={d.ic} />)}
    <Source text="Sources: Yahoo Finance/Reuters (Jan 28 2026), MetalCharts, The Economy · drivers as reported" t={L(1)} />
  </DarkStage>; };
const S1B: React.FC = () => { const { s, f } = useSec(); const { L } = C1;
  const pts = [{ l: "2024", v: 2100 }, { l: "2025", v: 3000 }, { l: "late 2025", v: 4200 }, { l: "late Jan 2026", v: 5595, hi: true }];
  return <DarkStage c1="#3a2a10" seed="g1b">
    <svg width={1920} height={1080} style={svgFull}><LineChart x={200} y={200} w={1000} h={560} pts={pts} vmin={1800} vmax={5900} t={L(8) - 0.3} t2={L(8) + 2} color={GREEN} fmt={(v) => `$${Math.round(v).toLocaleString("en-US")}`} yl="GOLD · rough path, simplified" />
      {s > L(9) && [...Array(9)].map((_, i) => <g key={i} transform={`translate(${1900 - ((s - L(9)) * 260 + i * 70) % 900},980)`}><Person h={150} c={["#47d7ff", "#ff7ab0", "#76ff3a", "#ffc23d", "#9b6bff"][i % 5]} walk={f / 3 + i} /></g>)}</svg>
    {s > L(8) + 2 && <Slam x={1530} y={220} t={L(8) + 2} text="$5,595" size={110} color={GOLD} w={700} sub="intraday record" />}
    {s > L(9) + 1.5 && <Stamp x={1520} y={600} t={L(9) + 1.5} text="DANGER ZONE" size={66} rot={-6} />}
    <Source text="Earlier points approximate, for shape only · record per Yahoo Finance/market reports (some quote $5,589–$5,595)" t={L(8)} />
  </DarkStage>; };
export const G01: React.FC = () => { const { L } = C1; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="g1a" a={0} b={L(8) - 0.15} outTr="whip"><S1A /></Shot>
  <Shot id="g1b" a={L(8) - 0.15} b={G01_DUR + 1} inTr="whip"><S1B /></Shot></AbsoluteFill>; };

// ================= CH2: the fall =================
const C2 = chap(D2 as ChData); export const G02_DUR = dur(C2);
const S2A: React.FC = () => { const { s } = useSec(); const { L } = C2;
  const dx = ip(s, [L(3), L(3) + 1.5], [0, 1]);
  return <DarkStage c1="#3a1a1a" seed="g2a">
    <Slam x={960} y={70} t={0.1} text="THE STORY FLIPPED" size={90} color={RED} w={1400} />
    <Pt x={120} y={280} w={540} h={250} t={L(1)} head="U.S. INFLATION" text={<span style={{ color: RED, fontSize: 90 }}>≈ 3.8%</span>} size={90} />
    <Card x={700} y={280} w={540} h={250} t={L(2)} from="up"><div style={{ padding: 26, textAlign: "center" }}><div style={{ fontSize: 24, fontWeight: 900, color: "#8a8a92" }}>THE FED'S TALK</div>
      <div style={{ fontSize: 54, fontWeight: 900, marginTop: 14 }}><span style={{ textDecoration: "line-through", color: "#999" }}>CUTS</span> → <span style={{ color: RED }}>HIKES</span></div></div></Card>
    {s > L(3) && <svg width={1920} height={1080} style={svgFull}><g transform="translate(1540,820)"><rect x={-60} y={-480} width={120} height={480} rx={20} fill="#1c2238" stroke="#fff" strokeWidth={4} /><rect x={-46} y={-466 * (0.35 + 0.6 * dx)} width={92} height={466 * (0.35 + 0.6 * dx) - 14} rx={14} fill={GREEN} />
      <text y={60} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={40} fill="#fff">U.S. DOLLAR</text><text y={-500} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={30} fill={GREEN} opacity={dx}>strongest in ~19 months</text></g></svg>}
    <Source text="Sources: Forbes (inflation ≈ 3.8% in Oct), CNBC (hawkish Fed, dollar near 19-month high)" t={L(1)} />
  </DarkStage>; };
const S2B: React.FC = () => { const { s } = useSec(); const { L } = C2;
  const pts = [{ l: "Oct 30", v: 3875, hi: true }, { l: "", v: 3790 }, { l: "Nov 18", v: 3700 }, { l: "Nov 30", v: 3628, hi: true }, { l: "Dec 4", v: 3650 }];
  return <DarkStage c1="#2a1a1a" seed="g2b">
    <svg width={1920} height={1080} style={svgFull}><LineChart x={200} y={220} w={960} h={520} pts={pts} vmin={3500} vmax={3950} t={L(4)} t2={L(5) + 1} fmt={(v) => `$${Math.round(v).toLocaleString("en-US")}`} yl="GOLD · Oct 30 → Dec 4 · simplified" /></svg>
    {s > L(4) + 1 && <Slam x={1530} y={200} t={L(4) + 1} text="≈ −6%" size={110} color={RED} w={600} sub="in November" />}
    {s > L(6) && <svg width={1920} height={1080} style={svgFull}><g transform={`translate(1530,560) scale(${prog(s, L(6), 0.3)})`}><Pill text="SILVER ↓   METALS ↓" c="#e6e6ee" size={40} /></g></svg>}
    <Card x={1290} y={680} w={500} h={200} t={L(7)} from="right"><div style={{ padding: 24 }}><div style={{ fontSize: 22, fontWeight: 900, color: "#8a8a92" }}>SOME ANALYSTS SAY</div><div style={{ fontSize: 34, fontWeight: 900, marginTop: 8 }}>gold was sold to cover losses in tech stocks</div></div></Card>
    <Source text="Sources: FinScans (Nov −6.4%), Trading Economics, market reports · analyst views vary" t={L(4)} />
  </DarkStage>; };
const S2C: React.FC = () => { const { s } = useSec(); const { L } = C2;
  return <DarkStage c1="#1a2440" seed="g2c">
    <svg width={1920} height={1080} style={svgFull}>{[[400, 900], [760, 860], [1160, 880], [1520, 900]].map(([x, y], i) => <g key={i} transform={`translate(${x},${y}) scale(${prog(s, L(8) + i * 0.15, 0.4, Easing.out(Easing.back(1.8)))})`}><House w={260} roof={["#b8442f", "#2c6fb3", "#3f8a4a", "#8a4fb0"][i]} /></g>)}</svg>
    <HandText x={960} y={240} text="The biggest reason? A tiny village explains it." t={L(8)} wps={5} size={70} align="center" glow={GOLD} />
  </DarkStage>; };
export const G02: React.FC = () => { const { L } = C2; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="g2a" a={0} b={L(4) - 0.15} outTr="whip"><S2A /></Shot>
  <Shot id="g2b" a={L(4) - 0.15} b={L(8) - 0.15} inTr="whip" outTr="zoom"><S2B /></Shot>
  <Shot id="g2c" a={L(8) - 0.15} b={G02_DUR + 1} inTr="zoom"><S2C /></Shot></AbsoluteFill>; };

// ================= CH3: the village =================
const C3 = chap(D3 as ChData); export const G03_DUR = dur(C3);
const S3A: React.FC = () => { const { s, f } = useSec(); const { L, T } = C3; const stay = s > L(3);
  return <DarkStage c1="#1e2a48" seed="g3a">
    <svg width={1920} height={1080} style={svgFull}><Table />
      <g transform={`translate(640,830) scale(${prog(s, 0.2, 0.4, Easing.out(Easing.back(1.8)))})`}><GoldBox w={380} glow={s > L(1) ? 1 : 0} level={stay ? 2 : 1} /></g>
      <g transform={`translate(1280,830) scale(${prog(s, 0.6, 0.4, Easing.out(Easing.back(1.8)))})`}><BankBox w={330} glow={s > L(2) && s < L(3) ? 1 : 0} /></g>
      {s > T("nothing") && <g transform={`translate(640,380) scale(${prog(s, T("nothing"), 0.3, Easing.out(Easing.back(2)))})`}><Pill text="PAYS 0%" size={50} /></g>}
      {s > L(2) + 0.6 && <g transform={`translate(1280,380) scale(${prog(s, L(2) + 0.6, 0.3, Easing.out(Easing.back(2)))})`}><Pill text={s > L(3) ? "PAYS ≈ 0%" : "PAYS INTEREST"} c={s > L(3) ? "#cfd6e0" : "#d6ffe0"} size={46} /></g>}
      {stay && [0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${190 + i * 75},820)`}><Person h={170} c={["#47d7ff", "#ff7ab0", "#76ff3a", "#9b6bff"][i]} walk={Math.sin(f / 10 + i) * 0.2} /></g>)}
    </svg>
    {s > L(4) && <Tag x={1150} y={150} text="NOT MISSING OUT ON MUCH" t={L(4)} cps={30} color={GOLD} size={44} />}
  </DarkStage>; };
const S3B: React.FC = () => { const { s } = useSec(); const { L, T } = C3;
  return <DarkStage c1="#3a1f1f" seed="g3b">
    <svg width={1920} height={1080} style={svgFull}><g transform="translate(400,900)"><Thermo v={ip(s, [L(5), L(5) + 1.6], [0.3, 0.95])} label="PRICES" /></g>
      <Actor id="g3bk" x={1000} y={560} R={130} L={BANKER} keys={[{ t: 0, p: "counterRest" }, { t: L(5) + 0.4, p: "headGrab", stiff: 200 }, { t: T("raises") + 0.2, p: "fingerUp" }]} ex={[{ t: 0, e: "worried" }, { t: L(5) + 0.4, e: "shock" }, { t: T("raises") + 0.2, e: "focused" }]} clipY={860} />
      <rect x={640} y={860} width={760} height={40} fill="#5a3720" stroke={S.ink} strokeWidth={6} /><rect x={660} y={900} width={720} height={200} fill="#3e2616" />
      {s > T("raises") && <g transform={`translate(1500,330) scale(${prog(s, T("raises"), 0.3, Easing.out(Easing.back(2)))})`}><Pill text="BANK BOX PAYS MORE ↑" c="#d6ffe0" size={44} /></g>}
    </svg>
  </DarkStage>; };
const S3C: React.FC = () => { const { s } = useSec(); const { L, T } = C3; const fl = s > L(8) ? Math.min(1, (s - L(8)) / 3) : 0;
  return <DarkStage c1="#1e2a48" seed="g3c">
    <svg width={1920} height={1080} style={svgFull}><Table />
      <g transform="translate(640,830)"><GoldBox w={380} level={2 - fl * 1.6} /></g><g transform="translate(1280,830)"><BankBox w={330} glow={1} /></g>
      {s > T("still") && <g transform={`translate(640,380)`}><Pill text="0%" size={80} /></g>}
      {s > T("more") && <g transform={`translate(1280,380)`}><Pill text="MORE %" c="#d6ffe0" size={70} /></g>}
      {s > L(8) && s < L(9) + 1.5 && [...Array(10)].map((_, i) => { const ph = ((s - L(8)) * 0.9 + i / 10) % 1; return <g key={i} transform={`translate(${640 + ph * 640},${640 - Math.sin(ph * Math.PI) * 280})`}><Coin r={32} /></g>; })}
    </svg>
    {s > L(9) && <Slam x={960} y={120} t={L(9)} text="SELLERS > BUYERS → GOLD ↓" size={70} color={RED} w={1500} />}
  </DarkStage>; };
const S3D: React.FC = () => { const { s } = useSec(); const { L } = C3;
  return <DarkStage c1="#1a2436" seed="g3d">
    <svg width={1920} height={1080} style={svgFull}><g transform="translate(520,820)"><Actor id="g3bk2" x={0} y={-300} R={110} L={BANKER} keys={[{ t: 0, p: "fingerUp" }]} ex={[{ t: 0, e: "focused" }]} clipY={0} /></g>
      <g transform="translate(1380,820)"><BankBox w={300} glow={1} /></g></svg>
    <Pt x={180} y={110} w={700} h={200} t={L(10)} head="IN REAL LIFE" text={<>The banker = <span style={{ color: BLUE }}>the Fed</span></>} size={56} />
    <Pt x={1000} y={110} w={800} h={240} t={L(11)} head="AND THE BANK BOX =" text={<>savings accounts · <span style={{ color: BLUE }}>Treasury bills</span> · bonds</>} size={46} />
  </DarkStage>; };
export const G03: React.FC = () => { const { L } = C3; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="g3a" a={0} b={L(5) - 0.15} outTr="whip"><S3A /></Shot>
  <Shot id="g3b" a={L(5) - 0.15} b={L(6) - 0.15} inTr="whip" outTr="whip"><S3B /></Shot>
  <Shot id="g3c" a={L(6) - 0.15} b={L(10) - 0.15} inTr="whip" outTr="zoom"><S3C /></Shot>
  <Shot id="g3d" a={L(10) - 0.15} b={G03_DUR + 1} inTr="zoom"><S3D /></Shot></AbsoluteFill>; };
