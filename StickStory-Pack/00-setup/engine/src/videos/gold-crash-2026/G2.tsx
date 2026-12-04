// Ch4 real yields, Ch5 Dec 9 Fed, Ch6 are banks dumping gold, Ch7 why central banks sell
import React from "react";
import { AbsoluteFill, Easing } from "remotion";
import { prog, S, Shot, useSec } from "../../styles/stickstory/core";
import { HandText, Tag } from "../../styles/stickstory/fx";
import { big, BLUE, Card, chap, ChData, Coin, DarkStage, dur, GOLD, GoldBox, GREEN, House, ip, Jar, LineChart, Pill, Pt, RED, Sil, Slam, Source, Stamp, svgFull } from "./GKit";
import D4 from "./ch/g04.json"; import D5 from "./ch/g05.json"; import D6 from "./ch/g06.json"; import D7 from "./ch/g07.json";

// ================= CH4: real yield =================
const C4 = chap(D4 as ChData); export const G04_DUR = dur(C4);
const Eq: React.FC<{ x: number; y: number; t: number; a: string; op: string; b: string; r: string; ca?: string; cb?: string; cr?: string; size?: number }> = ({ x, y, t, a, op, b, r, ca = "#fff", cb = RED, cr = GOLD, size = 70 }) => { const { s } = useSec(); if (s < t) return null;
  const st = (i: number) => ({ display: "inline-block", opacity: prog(s, t + i * 0.35, 0.3), transform: `translateY(${(1 - prog(s, t + i * 0.35, 0.3)) * 20}px)`, margin: "0 18px" });
  return <div style={{ position: "absolute", left: x, top: y, width: 1920 - 2 * x, textAlign: "center", fontFamily: S.bold, fontWeight: 900, fontSize: size, color: "#fff", textShadow: "0 6px 16px #000" }}>
    <span style={{ ...st(0), color: ca }}>{a}</span><span style={st(1)}>{op}</span><span style={{ ...st(2), color: cb }}>{b}</span><span style={st(3)}>=</span><span style={{ ...st(4), color: cr }}>{r}</span></div>; };
const S4A: React.FC = () => { const { s } = useSec(); const { L } = C4;
  return <DarkStage c1="#1a2a40" seed="g4a">
    <Slam x={960} y={90} t={0.2} text="REAL YIELD" size={120} color={GOLD} w={1200} />
    <Eq x={100} y={380} t={L(1)} a="INTEREST" op="−" b="INFLATION" r="REAL YIELD" ca={GREEN} size={66} />
    <Eq x={100} y={600} t={L(2) + 0.6} a="5%" op="−" b="4%" r="≈ 1%" ca={GREEN} size={110} />
    <Source text="Simple example for illustration" t={L(2)} />
  </DarkStage>; };
const S4B: React.FC = () => { const { s } = useSec(); const { L } = C4;
  const tilt = ip(s, [L(3), L(3) + 0.8, L(4), L(4) + 0.8], [0, 12, 12, -12]);
  return <DarkStage c1="#2a2410" seed="g4b">
    <svg width={1920} height={1080} style={svgFull}><g transform="translate(960,860)">
      <path d="M-90,0 L90,0 L0,-140Z" fill="#c9a24e" stroke={S.ink} strokeWidth={6} />
      <g transform={`translate(0,-140) rotate(${tilt})`}><rect x={-640} y={-16} width={1280} height={32} rx={12} fill="#8a6a42" stroke={S.ink} strokeWidth={6} />
        <g transform="translate(-520,-16)"><GoldBox w={260} /></g>
        <g transform="translate(520,-16)"><rect x={-130} y={-200} width={260} height={200} rx={20} fill={BLUE} stroke={S.ink} strokeWidth={6} /><text y={-80} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={44} fill="#fff">REAL</text><text y={-30} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={44} fill="#fff">YIELD</text></g></g></g></svg>
    {s > L(3) && s < L(4) && <Slam x={960} y={110} t={L(3)} text="LOW REAL YIELDS → GOLD SHINES" size={64} color={GREEN} w={1600} />}
    {s > L(4) && <Slam x={960} y={110} t={L(4)} text="RISING REAL YIELDS → GOLD COMPETES" size={64} color={RED} w={1700} />}
  </DarkStage>; };
const S4C: React.FC = () => { const { s } = useSec(); const { L } = C4;
  return <DarkStage c1="#1a2a40" seed="g4c">
    <svg width={1920} height={1080} style={svgFull}><LineChart x={260} y={260} w={900} h={460} pts={[{ l: "Nov 9", v: 2.66, hi: true }, { l: "", v: 2.74 }, { l: "", v: 2.8 }, { l: "Nov 18", v: 2.88, hi: true }]} vmin={2.5} vmax={3.0} t={L(5)} t2={L(5) + 2} color={GREEN} fmt={(v) => `${v.toFixed(2)}%`} yl="U.S. 10-YEAR REAL YIELD" /></svg>
    {s > L(5) + 2 && <Slam x={1480} y={260} t={L(5) + 2} text="≈ 2.9%" size={120} color={GREEN} w={600} />}
    {s > L(6) && <Tag x={1240} y={560} text="BONDS LOOK BETTER" sub="gold pays 0%" t={L(6)} cps={30} color={GOLD} size={50} />}
    <Source text="Source: GoldSilver market outlook (10-yr real yield 2.66% Nov 9 → 2.88% Nov 18, 2026) · middle points approximate" t={L(5)} />
  </DarkStage>; };
export const G04: React.FC = () => { const { L } = C4; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="g4a" a={0} b={L(3) - 0.15} outTr="whip"><S4A /></Shot>
  <Shot id="g4b" a={L(3) - 0.15} b={L(5) - 0.15} inTr="whip" outTr="whip"><S4B /></Shot>
  <Shot id="g4c" a={L(5) - 0.15} b={G04_DUR + 1} inTr="whip"><S4C /></Shot></AbsoluteFill>; };

// ================= CH5: Dec 9 =================
const C5 = chap(D5 as ChData); export const G05_DUR = dur(C5);
const FedBldg: React.FC = () => <g fill="#e9e4d8" stroke={S.ink} strokeWidth={5}>
  <rect x={-360} y={-40} width={720} height={40} /><path d="M-380,-330 L0,-460 L380,-330Z" />
  <rect x={-360} y={-340} width={720} height={30} />{[...Array(8)].map((_, i) => <rect key={i} x={-330 + i * 90} y={-310} width={40} height={270} fill="#d8d2c2" />)}
  <text y={-362} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={44} fill="#2b2333" stroke="none">THE FED</text></g>;
const S5A: React.FC = () => { const { s } = useSec(); const { L } = C5; const p = prog(s, L(2) + 0.6, 1.2);
  return <DarkStage c1="#1a2a40" seed="g5a">
    <Card x={140} y={170} w={460} h={430} t={0.1} rot={-3}><div style={{ height: 90, background: "#c8402f", color: "#fff", fontSize: 44, fontWeight: 900, textAlign: "center", lineHeight: "90px" }}>DECEMBER</div><div style={{ fontSize: 230, fontWeight: 900, textAlign: "center", lineHeight: "330px" }}>9</div></Card>
    <svg width={1920} height={1080} style={svgFull}><g transform="translate(1260,640)" opacity={prog(s, L(1), 0.4)}><FedBldg /></g></svg>
    {s > L(2) && <div style={{ position: "absolute", left: 140, top: 680, width: 1640, background: "rgba(10,12,22,0.9)", border: `4px solid ${GOLD}`, borderRadius: 18, padding: "22px 30px", fontFamily: S.bold, color: "#fff", opacity: prog(s, L(2), 0.3) }}>
      <div style={{ fontSize: 26, fontWeight: 900, color: GOLD }}>FED RATE TARGET (EXPECTED)</div>
      <div style={{ display: "flex", alignItems: "center", marginTop: 12, fontSize: 60, fontWeight: 900 }}><span>3.75–4.00%</span><span style={{ margin: "0 30px", color: GOLD }}>→</span><span style={{ color: RED, opacity: p }}>4.00–4.25%</span></div></div>}
    <Source text="Sources: Forbes, Wisevoter, Kalshi/Polymarket (≈ 96% odds of a 0.25-point hike, early Dec) · forecast, not a result" t={L(2)} />
  </DarkStage>; };
const S5B: React.FC = () => { const { s } = useSec(); const { L } = C5;
  return <DarkStage c1="#22263a" seed="g5b">
    <Card x={120} y={200} w={520} h={420} t={L(3)}><div style={{ padding: 30, textAlign: "center" }}><div style={{ fontSize: 24, fontWeight: 900, color: "#8a8a92" }}>REUTERS POLL</div>{big(<span style={{ color: BLUE }}>93 / 93</span>, 120)}<div style={{ fontSize: 32, fontWeight: 800, marginTop: 10 }}>economists expect a hike</div></div></Card>
    <Card x={700} y={200} w={520} h={420} t={L(4)}><div style={{ padding: 30, textAlign: "center" }}><div style={{ fontSize: 24, fontWeight: 900, color: "#8a8a92" }}>ONE FED GOVERNOR</div>{big(<span style={{ color: RED }}>0.5?</span>, 120)}<div style={{ fontSize: 32, fontWeight: 800, marginTop: 10 }}>floated a bigger, half-point move</div></div></Card>
    <Card x={1280} y={200} w={520} h={420} t={L(5)}><div style={{ padding: 30, textAlign: "center" }}><div style={{ fontSize: 24, fontWeight: 900, color: "#8a8a92" }}>AFTER THAT</div>{big(<span style={{ color: GOLD }}>2027?</span>, 120)}<div style={{ fontSize: 32, fontWeight: 800, marginTop: 10 }}>many expect another hike early next year</div></div></Card>
    <Source text="Sources: Reuters poll (Nov 30–Dec 2, via reports), CNBC (Gov. Waller, Nov 18)" t={L(3)} />
  </DarkStage>; };
const S5C: React.FC = () => { const { s } = useSec(); const { L } = C5;
  return <DarkStage c1="#1a2436" seed="g5c">
    <Stamp x={960} y={150} t={L(6)} text="FORECAST — NOT DECIDED YET" size={60} color={GOLD} rot={-2} />
    <svg width={1920} height={1080} style={svgFull}>
      <circle cx={960} cy={420} r={26} fill="#fff" stroke={S.ink} strokeWidth={5} />
      {s > L(7) && <path d={`M960,420 Q700,500 ${960 - 520 * prog(s, L(7), 0.6)},${420 + 300 * prog(s, L(7), 0.6)}`} stroke={RED} strokeWidth={12} fill="none" />}
      {s > L(8) && <path d={`M960,420 Q1220,500 ${960 + 520 * prog(s, L(8), 0.6)},${420 + 300 * prog(s, L(8), 0.6)}`} stroke={GREEN} strokeWidth={12} fill="none" />}
    </svg>
    <Card x={160} y={760} w={620} h={220} t={L(7) + 0.4} bg="linear-gradient(180deg,#ffe0dc,#f5c3bc)"><div style={{ padding: 26 }}><div style={{ fontSize: 26, fontWeight: 900, color: "#8a3a2a" }}>HIKE + TOUGH TALK</div><div style={{ fontSize: 46, fontWeight: 900, color: "#b8342b", marginTop: 8 }}>gold stays under pressure?</div></div></Card>
    <Card x={1140} y={760} w={620} h={220} t={L(8) + 0.4} bg="linear-gradient(180deg,#e0ffe6,#bfe9c8)"><div style={{ padding: 26 }}><div style={{ fontSize: 26, fontWeight: 900, color: "#2c6a3a" }}>SOFTER THAN EXPECTED</div><div style={{ fontSize: 46, fontWeight: 900, color: "#1f7a3a", marginTop: 8 }}>gold could bounce?</div></div></Card>
  </DarkStage>; };
export const G05: React.FC = () => { const { L } = C5; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="g5a" a={0} b={L(3) - 0.15} outTr="whip"><S5A /></Shot>
  <Shot id="g5b" a={L(3) - 0.15} b={L(6) - 0.15} inTr="whip" outTr="whip"><S5B /></Shot>
  <Shot id="g5c" a={L(6) - 0.15} b={G05_DUR + 1} inTr="whip"><S5C /></Shot></AbsoluteFill>; };

// ================= CH6: are banks dumping gold? =================
const C6 = chap(D6 as ChData); export const G06_DUR = dur(C6);
const HX = [440, 960, 1480];
const Street: React.FC<{ hl?: number; act?: boolean }> = ({ hl = -1, act = true }) => { const { s } = useSec(); const { L } = C6;
  const f1 = act ? ip(s, [L(2) + 0.6, L(2) + 3], [0.8, 0.45]) : 0.45, f2 = act ? ip(s, [L(3) + 0.6, L(3) + 3], [0.8, 0.45]) : 0.45, f3 = act ? ip(s, [L(4) + 0.6, L(4) + 3], [0.55, 0.95]) : 0.95;
  return <svg width={1920} height={1080} style={svgFull}><rect x={0} y={640} width={1920} height={440} fill="#2c3a2a" />
    {HX.map((x, i) => <g key={i} opacity={hl < 0 || hl === i ? 1 : 0.35}><g transform={`translate(${x},640)`}><House w={240} n={i + 1} roof={["#b8442f", "#2c6fb3", "#3f8a4a"][i]} /></g><g transform={`translate(${x},960)`}><Jar w={180} fill={[f1, f2, f3][i]} seed={`g6j${i}`} /></g></g>)}
    {act && [[2, 0, -1], [3, 1, -1], [4, 2, 1]].map(([li, h, dir]) => s > L(li) + 0.6 && s < L(li) + 3 && [...Array(6)].map((_, k) => { const ph = ((s - L(li) - 0.6) * 0.9 + k / 6) % 1; const x = HX[h];
      return <g key={`${li}${k}`} transform={`translate(${dir < 0 ? x + 140 + ph * 160 : x - 300 + ph * 300},${dir < 0 ? 820 - ph * 300 : 520 + ph * 280})`} opacity={1 - Math.abs(ph - 0.5)}><Coin r={22} /></g>; }))}</svg>; };
const S6A: React.FC = () => { const { s } = useSec(); const { L, T } = C6; const hl = s > L(4) ? 2 : s > L(3) ? 1 : s > L(2) ? 0 : -1;
  return <DarkStage c1="#1a2440" seed="g6a">
    <Street hl={hl} />
    {s < L(1) && <Slam x={960} y={120} t={0.1} text="“BANKS ARE DUMPING GOLD”?" size={80} color={GOLD} w={1600} />}
    {s > T("war") && <Tag x={HX[0] - 180} y={120} text="WAR COSTS" sub="needs cash" t={T("war")} cps={30} color={RED} size={44} />}
    {s > T("losing") && <Tag x={HX[1] - 180} y={120} text="WEAK CURRENCY" sub="defends it" t={T("losing")} cps={30} color={GOLD} size={44} />}
    {s > T("calm") && <Tag x={HX[2] - 180} y={120} text="KEEPS BUYING" sub="calm" t={T("calm")} cps={30} color={GREEN} size={44} />}
  </DarkStage>; };
const S6B: React.FC = () => { const { s } = useSec(); const { L, T } = C6;
  const lab = (i: number, t: number, a: string, b: string, c: string) => s > t && <div key={i} style={{ position: "absolute", left: HX[i] - 230, top: 90, width: 460, opacity: prog(s, t, 0.3), transform: `translateY(${(1 - prog(s, t, 0.3)) * 30}px)`, background: "rgba(10,12,22,0.9)", border: `4px solid ${c}`, borderRadius: 16, padding: "14px 10px", textAlign: "center", fontFamily: S.bold }}>
    <div style={{ fontSize: 46, fontWeight: 900, color: "#fff" }}>{a}</div><div style={{ fontSize: 28, fontWeight: 800, color: c, marginTop: 4 }}>{b}</div></div>;
  return <DarkStage c1="#1a2440" seed="g6b">
    <Street act={false} />
    {lab(0, L(5), "RUSSIA", "biggest Q2 seller · ≈ −22 t", RED)}
    {lab(1, L(7), "TURKEY", "sold early 2026 · supports lira", GOLD)}
    {lab(2, L(8), "MOST CENTRAL BANKS", "≈ +345 t in H1 2026", GREEN)}
    <Source text="Sources: World Gold Council (Gold Demand Trends Q2 2026; central bank statistics), Visual Capitalist, CNBC" t={L(5)} />
  </DarkStage>; };
const S6C: React.FC = () => { const { s } = useSec(); const { L } = C6;
  return <DarkStage c1="#1a2a20" seed="g6c">
    <Pt x={140} y={160} w={780} h={300} t={L(10)} head="CENTRAL BANKS · FIRST HALF OF 2026" text={<>Net buying ≈ <span style={{ color: "#2c9e55" }}>345 t</span><br /><span style={{ fontSize: 34, color: "#8a5a2a" }}>slowest first half since 2022</span></>} size={56} />
    <Pt x={1000} y={160} w={780} h={300} t={L(11)} head="WORLD GOLD COUNCIL EXPECTS" text={<>central banks to stay <span style={{ color: "#2c9e55" }}>net buyers</span></>} size={56} from="right" />
    {s > L(12) && <Slam x={960} y={620} t={L(12)} text="A FEW ARE SELLING. MOST AREN'T." size={80} color={GOLD} w={1700} />}
    <Source text="Source: World Gold Council, Gold Demand Trends Q2 2026" t={L(10)} />
  </DarkStage>; };
export const G06: React.FC = () => { const { L } = C6; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="g6a" a={0} b={L(5) - 0.15} outTr="whip"><S6A /></Shot>
  <Shot id="g6b" a={L(5) - 0.15} b={L(10) - 0.15} inTr="whip" outTr="zoom"><S6B /></Shot>
  <Shot id="g6c" a={L(10) - 0.15} b={G06_DUR + 1} inTr="zoom"><S6C /></Shot></AbsoluteFill>; };

// ================= CH7: why central banks sell =================
const C7 = chap(D7 as ChData); export const G07_DUR = dur(C7);
const S7: React.FC = () => { const { s } = useSec(); const { L, T } = C7;
  const R = [{ t: T("war"), l: "PAY FOR A WAR OR ENERGY", c: RED }, { t: T("currency"), l: "DEFEND THE CURRENCY", c: GOLD }, { t: T("crisis"), l: "HANDLE A CRISIS AT HOME", c: BLUE }];
  return <DarkStage c1="#22263a" seed="g7">
    <HandText x={960} y={60} text="Why would a central bank sell gold?" t={0.1} wps={6} size={70} align="center" glow={GOLD} />
    {s > L(1) && <Slam x={960} y={190} t={L(1)} text="IT NEEDS CASH NOW" size={70} color="#fff" w={1400} />}
    {R.map((r, i) => <Card key={i} x={140 + i * 570} y={340} w={520} h={200} t={r.t} bg={r.c} from="up"><div style={{ color: r.c === GOLD ? "#2b2333" : "#fff", textAlign: "center", fontSize: 44, fontWeight: 900, padding: "50px 24px", lineHeight: 1.1 }}>{r.l}</div></Card>)}
    {s > L(5) && <Tag x={140} y={620} text="THIS YEAR: MOSTLY COUNTRY-SPECIFIC" sub="not a coordinated escape from gold (analysts)" t={L(5)} cps={34} color={GREEN} size={46} />}
    {s > L(7) && <div style={{ position: "absolute", left: 140, top: 820, width: 1640, textAlign: "center", fontFamily: S.bold, fontWeight: 900, fontSize: 60, color: "#fff", opacity: prog(s, L(7), 0.3) }}>
      <span style={{ color: BLUE }}>FED HIKES</span> + <span style={{ color: RED }}>BIG SELLERS</span> = <span style={{ color: GOLD }}>BIGGER DROP</span></div>}
    <Source text="Sources: Natixis (via CNBC), Ventura Securities, GoldSilver analysis" t={L(5)} />
  </DarkStage>; };
export const G07: React.FC = () => <AbsoluteFill style={{ background: "#000" }}><Shot id="g7" a={0} b={G07_DUR + 1}><S7 /></Shot></AbsoluteFill>;
