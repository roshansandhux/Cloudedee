// Ch0 hook, Ch1 what the Fed did, Ch2 why hike, Ch3 how it reaches you
import React from "react";
import { AbsoluteFill } from "remotion";
import { Cam, prog, S, Shot, useSec } from "../../styles/stickstory/core";
import { HandText, Tag } from "../../styles/stickstory/fx";
import { BLUE, Card, Car, ChainStep, chap, ChData, CreditCard, DarkStage, Driver, dur, FedBuilding, GOLD, GREEN, House, ip, Jar, RateBoard, RED, Slam, Source, Stamp, svgFull, Thermo, Thermostat } from "./FKit";
import D0 from "./ch/f00.json"; import D1 from "./ch/f01.json"; import D2 from "./ch/f02.json"; import D3 from "./ch/f03.json";

// ================= CH0: hook =================
const C0 = chap(D0 as ChData); export const F00_DUR = dur(C0);
const H0A: React.FC = () => { const { s } = useSec(); const { L } = C0; const flip = prog(s, L(1) + 0.2, 0.5);
  return <DarkStage c1={flip > 0.5 ? "#3a1218" : "#14261c"} seed="f0a">
    <Card x={460} y={170} w={1000} h={420} t={0.05} rot={-2}><div style={{ padding: "30px 40px", textAlign: "center" }}>
      <div style={{ fontSize: 30, fontWeight: 900, color: "#8a8a92", letterSpacing: 4 }}>THE PLAN FOR 2026</div>
      <div style={{ fontSize: 120, fontWeight: 900, color: GREEN, lineHeight: 1.15, marginTop: 10 }}>RATE CUTS ↓</div>
      <div style={{ fontSize: 34, fontWeight: 800, color: "#555" }}>what many expected</div></div></Card>
    {s > L(1) + 0.2 && <Stamp x={960} y={700} t={L(1) + 0.2} text="RAISED. AGAIN." size={110} color={RED} rot={-6} />}
  </DarkStage>; };
const H0B: React.FC = () => { const { s } = useSec(); const { L } = C0;
  const step = (x: number, t: number, lab: string, ghost?: boolean) => s > t && <div key={lab} style={{ position: "absolute", left: x, top: 300, width: 380, textAlign: "center", fontFamily: S.bold, opacity: prog(s, t, 0.3) * (ghost ? 0.55 : 1), transform: `translateY(${(1 - prog(s, t, 0.4)) * 60}px)` }}>
    <div style={{ fontSize: 220, fontWeight: 900, color: ghost ? "rgba(255,255,255,0.0)" : RED, WebkitTextStroke: ghost ? `6px ${RED}` : undefined, lineHeight: 1 }}>↑</div>
    <div style={{ fontSize: 52, fontWeight: 900, color: "#fff" }}>{lab}</div></div>;
  return <DarkStage c1="#2a1418" seed="f0b">
    {step(170, L(2) - 0.1, "SEPTEMBER")}{step(570, L(2) + 0.9, "DECEMBER")}
    {step(1000, L(3) + 0.4, "2027 ?", true)}{step(1380, L(3) + 1.0, "2027 ?", true)}
    {s > L(3) + 1.5 && <Tag x={1000} y={680} text="MARKETS EXPECT 2 MORE" sub="futures pricing · a forecast" t={L(3) + 1.5} cps={36} color={GOLD} size={46} />}
    <Source text="Sources: Fed hike Sept 16, 2026 (to 3.75–4.00%); futures pricing per CoinDesk/Unusual Whales (Dec 8)" t={L(2)} />
  </DarkStage>; };
const H0C: React.FC = () => { const { s } = useSec(); const { L, T } = C0; const good = s > T("better");
  const items = [{ w: "credit", x: 300, c: RED, el: <CreditCard w={300} /> }, { w: "car", x: 740, c: RED, el: <g transform="translate(0,90)"><Car k={0.75} /></g> }, { w: "mortgage", x: 1180, c: RED, el: <g transform="translate(0,110)"><House w={220} /></g> }, { w: "savings", x: 1620, c: GREEN, el: <g transform="translate(0,120)"><Jar w={170} fill={0.7} seed="f0j" /></g> }];
  return <DarkStage c1="#1a2236" seed="f0c">
    <svg width={1920} height={1080} style={svgFull}>{items.map((it) => { const t = T(it.w); const p = prog(s, t, 0.35); if (p <= 0) return null;
      const lit = s > L(5) && (it.c === RED || good);
      return <g key={it.w} transform={`translate(${it.x},480) scale(${p})`}><circle r={190} fill={lit ? (it.c === RED ? "rgba(255,77,77,0.22)" : "rgba(63,207,106,0.28)") : "rgba(255,255,255,0.05)"} />{it.el}
        {lit && <text y={-230} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={120} fill={it.c}>{it.c === RED ? "↑" : "+"}</text>}</g>; })}</svg>
    {s > L(5) && s < L(6) && <Slam x={960} y={820} t={L(5)} text={good ? "3 WORSE · 1 BETTER" : "3 WORSE"} size={80} color="#fff" w={1200} />}
    {s > L(6) && <Slam x={960} y={820} t={L(6)} text="WHAT HAPPENED + WHAT TO DO" size={72} color={GOLD} w={1500} />}
  </DarkStage>; };
export const F00: React.FC = () => { const { L } = C0; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="f0a" a={0} b={L(2) - 0.15} outTr="whip"><H0A /></Shot>
  <Shot id="f0b" a={L(2) - 0.15} b={L(4) - 0.15} inTr="whip" outTr="whip"><H0B /></Shot>
  <Shot id="f0c" a={L(4) - 0.15} b={F00_DUR + 1} inTr="whip"><H0C /></Shot></AbsoluteFill>; };

// ================= CH1: what the Fed did =================
const C1 = chap(D1 as ChData); export const F01_DUR = dur(C1);
const S1A: React.FC = () => { const { s } = useSec(); const { L } = C1;
  return <DarkStage c1="#1a2436" seed="f1a">
    <Cam keys={[{ t: 0, x: 960, y: 540, z: 1.0 }, { t: L(2), x: 960, y: 540, z: 1.05 }]}>
      <svg width={1920} height={1080} style={svgFull}><g transform="translate(1340,620)"><FedBuilding k={0.85} /></g></svg>
      <Card x={110} y={110} w={360} h={330} t={0.1} rot={-3}><div style={{ height: 80, background: "#c8402f", color: "#fff", fontSize: 40, fontWeight: 900, textAlign: "center", lineHeight: "80px" }}>DECEMBER</div><div style={{ fontSize: 180, fontWeight: 900, textAlign: "center", lineHeight: "240px" }}>9</div></Card>
    </Cam>
    <RateBoard x={110} y={690} t={L(0) + 1.5} t2={L(1)} from="3.75–4.00%" to="4.00–4.25%" />
    {s > L(0) + 2 && s < L(1) + 1.0 && <Tag x={1100} y={720} text="+0.25 POINTS" sub="a quarter of a percent" t={L(0) + 2} cps={30} color={RED} size={54} />}
    {s > L(1) + 1.0 && <Tag x={1100} y={720} text="VOTE: 12–0, UNANIMOUS" sub="Fed median: two more hikes in 2027 (a forecast)" t={L(1) + 1.0} cps={30} color={GOLD} size={46} />}
    <Source text="Federal Reserve FOMC statement, Dec 9, 2026 · vote 12–0 · projections per Fed SEP (StockAnalysis, Yahoo Finance)" t={L(0)} />
  </DarkStage>; };
const S1B: React.FC = () => { const { s } = useSec(); const { L } = C1;
  const bar = (x: number, h: number, t: number, lab: string, v: string, c: string) => { const p = prog(s, t, 0.6); return <g key={lab} transform={`translate(${x},820)`}><rect x={0} y={-h * p} width={240} height={h * p} rx={12} fill={c} stroke={S.ink} strokeWidth={6} />
    <text x={120} y={-h * p - 22} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={46} fill="#fff" opacity={p}>{v}</text><text x={120} y={56} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={34} fill="#fff">{lab}</text></g>; };
  return <DarkStage c1="#22263a" seed="f1b">
    <svg width={1920} height={1080} style={svgFull}>{bar(140, 300, L(2), "UNTIL SEP", "3.50–3.75%", "#5a6a8a")}{bar(440, 380, L(2) + 1.2, "SEP 16", "3.75–4.00%", "#d98a2b")}{bar(740, 460, L(2) + 2.4, "DEC 9", "4.00–4.25%", RED)}</svg>
    {s > L(2) && <Tag x={140} y={150} text="FIRST HIKES SINCE 2023" t={L(2)} cps={30} color={GOLD} size={50} />}
    {s > L(3) && <div style={{ position: "absolute", left: 1170, top: 240, width: 620, textAlign: "center", fontFamily: S.bold, opacity: prog(s, L(3), 0.3) }}>
      <div style={{ fontSize: 200, fontWeight: 900, color: GOLD, lineHeight: 1 }}>~98%</div><div style={{ fontSize: 38, fontWeight: 900, color: "#fff" }}>odds of this hike, priced in beforehand</div></div>}
    {s > L(4) && <Slam x={1480} y={640} t={L(4)} text="THE REAL STORY: 2027" size={70} color={RED} w={760} />}
    <Source text="Sources: FOMC statements (Sep 16 & Dec 9, 2026); Polymarket odds via Unusual Whales (Dec 8)" t={L(2)} />
  </DarkStage>; };
export const F01: React.FC = () => { const { L } = C1; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="f1a" a={0} b={L(2) - 0.15} outTr="whip"><S1A /></Shot>
  <Shot id="f1b" a={L(2) - 0.15} b={F01_DUR + 1} inTr="whip"><S1B /></Shot></AbsoluteFill>; };

// ================= CH2: why hike? =================
const C2 = chap(D2 as ChData); export const F02_DUR = dur(C2);
const S2A: React.FC = () => { const { s } = useSec(); const { L } = C2; const v = ip(s, [L(2), L(2) + 1.5], [0.2, 0.62]);
  return <DarkStage c1="#2a1a1a" seed="f2a">
    <HandText x={960} y={50} text="Weren't rates supposed to fall?" t={0.1} wps={6} size={66} align="center" glow={GOLD} />
    {s > 0.5 && s < L(2) && <Card x={560} y={300} w={800} h={300} t={0.5} rot={2}><div style={{ padding: 36, textAlign: "center" }}><div style={{ fontSize: 28, fontWeight: 900, color: "#8a8a92" }}>START OF 2026</div><div style={{ fontSize: 80, fontWeight: 900, color: GREEN, marginTop: 10 }}>"CUTS ARE COMING"</div></div></Card>}
    {s > L(2) && <svg width={1920} height={1080} style={svgFull}><g transform="translate(330,880)"><Thermo v={v} h={560} label="INFLATION" />
      <line x1={-80} x2={110} y1={-560 * 0.3} y2={-560 * 0.3} stroke={GREEN} strokeWidth={8} strokeDasharray="16 10" /><text x={120} y={-560 * 0.3 + 14} fontFamily={S.bold} fontWeight={900} fontSize={36} fill={GREEN}>FED TARGET 2%</text></g></svg>}
    <Driver x={760} y={250} t={C2.T("Energy")} title="ENERGY PRICES ↑" sub="war-driven oil and gas" c={RED} icon="!" />
    <Driver x={760} y={490} t={C2.T("services")} title="SERVICES ↑" sub="price rises beyond energy" c={GOLD} icon="↑" />
    <Driver x={760} y={730} t={C2.T("job")} title="JOBS STILL STRONG" sub="no rescue needed" c={BLUE} icon="+" />
    <Source text="Sources: FOMC statements & projections (2026), BEA PCE reports · inflation above 2% target all year" t={L(2)} />
  </DarkStage>; };
const S2B: React.FC = () => { const { s } = useSec(); const { L } = C2; const v = ip(s, [L(6) + 1.5, L(6) + 4], [0.85, 0.55]);
  return <DarkStage c1="#1a2436" seed="f2b">
    <Slam x={960} y={60} t={L(5)} text="THE FED'S BIG TOOL: COSTLIER BORROWING" size={62} color={GOLD} w={1700} />
    <svg width={1920} height={1080} style={svgFull}><g transform="translate(700,600)" opacity={prog(s, L(5) + 0.6, 0.4)}><Thermostat v={v} /></g>
      {s > L(6) + 1.5 && [...Array(10)].map((_, i) => { const ph = ((s * 0.8 + i / 10) % 1); return <path key={i} d={`M${1080 + ph * 500},${360 + i * 40} q30,-12 60,0 q30,12 60,0`} stroke="#9fd3ff" strokeWidth={8} fill="none" opacity={1 - ph} />; })}</svg>
    {s > L(6) + 1.5 && <Tag x={1180} y={760} text="RATE HIKE = COLD AIR" sub="cool spending, cool prices" t={L(6) + 1.5} cps={30} color="#9fd3ff" size={50} />}
  </DarkStage>; };
export const F02: React.FC = () => { const { L } = C2; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="f2a" a={0} b={L(5) - 0.15} outTr="zoom"><S2A /></Shot>
  <Shot id="f2b" a={L(5) - 0.15} b={F02_DUR + 1} inTr="zoom"><S2B /></Shot></AbsoluteFill>; };

// ================= CH3: how it reaches you =================
const C3 = chap(D3 as ChData); export const F03_DUR = dur(C3);
const S3: React.FC = () => { const { s } = useSec(); const { L } = C3;
  return <DarkStage c1="#1a2436" seed="f3">
    {s < L(1) && <HandText x={960} y={360} text="So how does this reach YOU?" t={0.2} wps={6} size={90} align="center" glow={GOLD} />}
    <svg width={1920} height={1080} style={svgFull}>
      {s > L(1) && <g transform="translate(250,420)" opacity={prog(s, L(1), 0.4)}><FedBuilding k={0.42} /></g>}
      {s > L(1) + 1 && <path d="M450,300 L590,300" stroke={GOLD} strokeWidth={10} markerEnd="" opacity={prog(s, L(1) + 1, 0.3)} />}
      {s > L(2) && <path d="M1150,300 L1270,300" stroke={RED} strokeWidth={10} opacity={prog(s, L(2), 0.3)} />}
      {s > L(3) && <path d="M250,440 Q250,700 590,700" stroke={BLUE} strokeWidth={10} fill="none" strokeDasharray="18 12" opacity={prog(s, L(3), 0.3)} />}</svg>
    <ChainStep x={600} y={200} t={L(1) + 0.6} n={1} title="PRIME RATE" sub="banks follow the Fed, usually same day" c={GOLD} w={540} />
    <ChainStep x={1280} y={200} t={L(2)} n={2} title="FAST MOVERS" sub="credit cards · home equity lines · variable loans" c={RED} w={560} />
    <ChainStep x={600} y={600} t={L(3)} n={3} title="LONG LOANS" sub="30-yr mortgages follow the 10-year Treasury yield" c={BLUE} w={540} />
    {s > L(4) && <div style={{ position: "absolute", left: 1290, top: 590, textAlign: "center", width: 540, fontFamily: S.bold, opacity: prog(s, L(4), 0.3) }}><div style={{ fontSize: 150, fontWeight: 900, color: BLUE, lineHeight: 1 }}>≈ 5%</div><div style={{ fontSize: 34, fontWeight: 900, color: "#fff" }}>10-year Treasury yield</div></div>}
    {s > L(5) && <Tag x={1290} y={420} text="WITHIN WEEKS" t={L(5)} cps={30} color={RED} size={44} />}
    {s > L(5) + 2 && <Tag x={600} y={900} text="MORTGAGES: DEPENDS ON THE BOND MARKET" t={L(5) + 2} cps={40} color={BLUE} size={44} />}
    <Source text="10-yr yield ≈ 5.03% (CNBC, Dec 8, 2026) · prime rate typically = fed funds upper bound + 3" t={L(4)} />
  </DarkStage>; };
export const F03: React.FC = () => <AbsoluteFill style={{ background: "#000" }}><Shot id="f3" a={0} b={F03_DUR + 1}><S3 /></Shot></AbsoluteFill>;
