// Ch0 hook, Ch1 what is a bond, Ch2 what's happening now, Ch3 the yield curve
import React from "react";
import { AbsoluteFill } from "remotion";
import { Cam, prog, S, Shot, useSec } from "../../styles/stickstory/core";
import { HandText, Tag } from "../../styles/stickstory/fx";
import { Beacon, BLUE, Card, chap, ChData, Country, DarkStage, Driver, dur, ease, GOLD, GREEN, Iou, ip, LineChart, RED, Seesaw, Slam, Source, Stamp, svgFull, TwoBars, YieldCurve } from "./BdKit";
import D0 from "./ch/b00.json"; import D1 from "./ch/b01.json"; import D2 from "./ch/b02.json"; import D3 from "./ch/b03.json";

// ================= CH0: hook (fast cuts, no intro) =================
const C0 = chap(D0 as ChData); export const B00_DUR = dur(C0);
const H0A: React.FC = () => { const { s } = useSec(); const n = Math.round(ip(s, [0, 2.2], [0, 1000]));
  return <DarkStage c1="#3a1a1a" seed="b0a">
    <div style={{ position: "absolute", left: 0, top: 330, width: 1920, textAlign: "center", fontFamily: S.bold, fontWeight: 900, fontSize: 170, color: "#fff", textShadow: `0 0 40px ${RED}` }}>${n.toLocaleString("en-US")} BILLION{n >= 1000 ? "+" : ""}</div>
    {s > C0.T("Just") && <Slam x={960} y={600} t={C0.T("Just")} text="EVERY YEAR. JUST IN INTEREST." size={76} color={RED} w={1600} />}
  </DarkStage>; };
const H0B: React.FC = () => { const { s } = useSec(); const { L } = C0;
  return <DarkStage c1="#1a2236" seed="b0b">
    <svg width={1920} height={1080} style={svgFull}><g transform="translate(330,860)"><TwoBars a={1.05} b={0.965} la="INTEREST" lb="MILITARY" va="> $1T" vb="≈ $0.97T" p={ease(s, L(1), L(1) + 1.2, 0, 1)} /></g></svg>
    {s > L(2) && <Slam x={1490} y={330} t={L(2)} text="AND RISING ↑" size={90} color={GOLD} w={640} />}
    <Source text="U.S. fiscal 2026: net interest ≈ $1.05T vs national defense ≈ $0.97T (Treasury year-end data as reported; CBO puts interest above $1T)" t={L(1)} />
  </DarkStage>; };
const H0C: React.FC = () => { const { L } = C0;
  return <DarkStage c1="#22263a" seed="b0c">
    <Country x={180} y={300} t={L(3) - 0.1} c="us" name="U.S." big="≈ 5%" sub="10-year yield" col={GOLD} w={460} />
    <Country x={730} y={300} t={L(3) + 0.8} c="jp" name="JAPAN" big="RECORD" sub="30-year yield, all-time high" w={460} />
    <Country x={1280} y={300} t={L(4)} c="uk" name="BRITAIN" big="HIGHEST" sub="30-year: highest this century" w={460} />
    <Source text="Sources: CNBC (U.S. 10-yr ≈ 5.08%, Dec 2), Japan 30-yr record (Oct 2026 intraday ≈ 4.2%), UK 30-yr gilt ≈ 5.8% peak (2026 reports)" t={L(3)} />
  </DarkStage>; };
const H0D: React.FC = () => { const { s } = useSec(); const { L } = C0; const on = s > L(6);
  return <DarkStage c1={on ? "#2a0e12" : "#141a2c"} seed="b0d">
    <svg width={1920} height={1080} style={svgFull}>
      <g transform="translate(960,1000)"><rect x={-520} y={-420} width={1040} height={420} fill="#e9e4d8" stroke={S.ink} strokeWidth={7} />
        <path d="M-560,-420 L0,-560 L560,-420Z" fill="#d8d2c2" stroke={S.ink} strokeWidth={7} />
        {[...Array(7)].map((_, i) => <rect key={i} x={-460 + i * 140} y={-390} width={60} height={390} fill="#cfc8b6" stroke={S.ink} strokeWidth={4} />)}
        <text y={-455} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={54} fill="#2b2333">BOND MARKET</text>
        <g transform="translate(0,-560)"><Beacon on={on} k={0.9} /></g></g></svg>
    {s < L(6) && <Tag x={120} y={100} text="THE WORLD'S BIGGEST, MOST CAREFUL MONEY" t={L(5) + 0.3} cps={40} color={GOLD} size={46} />}
    {s > L(6) && s < L(7) && <Slam x={960} y={90} t={L(6)} text="WARNING LIGHT: ON" size={90} color={RED} w={1300} />}
    {s > L(7) && <Slam x={960} y={90} t={L(7)} text="WARNING ABOUT WHAT?" size={90} color="#fff" w={1400} />}
    {s > L(8) && <Stamp x={1400} y={320} t={L(8)} text="NOT WHAT YOU THINK" size={48} color={GOLD} rot={8} />}
  </DarkStage>; };
export const B00: React.FC = () => { const { L } = C0; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="b0a" a={0} b={L(1) - 0.15} outTr="whip"><H0A /></Shot>
  <Shot id="b0b" a={L(1) - 0.15} b={L(3) - 0.15} inTr="whip" outTr="whip"><H0B /></Shot>
  <Shot id="b0c" a={L(3) - 0.15} b={L(5) - 0.15} inTr="whip" outTr="zoom"><H0C /></Shot>
  <Shot id="b0d" a={L(5) - 0.15} b={B00_DUR + 1} inTr="zoom"><Cam keys={[{ t: L(5), x: 960, y: 540, z: 1 }, { t: L(8) + 2, x: 960, y: 540, z: 1.08 }]}><H0D /></Cam></Shot></AbsoluteFill>; };

// ================= CH1: what is a bond =================
const C1 = chap(D1 as ChData); export const B01_DUR = dur(C1);
const S1A: React.FC = () => { const { s } = useSec(); const { L } = C1;
  return <DarkStage c1="#1a2a40" seed="b1a">
    <HandText x={960} y={60} text="What is a bond?" t={0.1} wps={5} size={76} align="center" glow={GOLD} />
    <Iou x={650} y={300} t={L(0) + 1.4} />
    {s > L(2) && <Tag x={1290} y={720} text="INTEREST = THE YIELD" t={L(2)} cps={30} color={GREEN} size={50} />}
  </DarkStage>; };
const S1B: React.FC = () => { const { s } = useSec(); const { L } = C1;
  const tilt = ip(s, [L(4), L(4) + 1, L(5), L(5) + 0.6], [0, 10, 10, 16]);
  return <DarkStage c1="#22263a" seed="b1b">
    <svg width={1920} height={1080} style={svgFull}><g transform="translate(960,900)"><Seesaw tilt={tilt} /></g></svg>
    {s < L(4) && <Slam x={960} y={100} t={L(3)} text="BOUGHT & SOLD EVERY SECOND" size={70} color="#fff" w={1500} />}
    {s > L(4) && <Slam x={480} y={100} t={L(4)} text="PRICE ↓" size={100} color={RED} w={700} />}
    {s > L(5) && <Slam x={1440} y={100} t={L(5)} text="YIELD ↑" size={100} color={GOLD} w={700} />}
    {s > L(6) && <Tag x={560} y={280} text="RISING YIELDS = LENDERS WANT MORE" t={L(6)} cps={40} color={GOLD} size={50} />}
  </DarkStage>; };
const S1C: React.FC = () => { const { s } = useSec(); const { L, T } = C1;
  return <DarkStage c1="#1a2436" seed="b1c">
    <svg width={1920} height={1080} style={svgFull}>{s > L(8) && [[300, 330], [1620, 330], [300, 760], [1620, 760]].map(([x, y], i) => <line key={i} x1={960} y1={540} x2={x} y2={y} stroke="rgba(255,194,61,0.5)" strokeWidth={6} strokeDasharray="14 12" opacity={prog(s, L(8), 0.4)} />)}</svg>
    <div style={{ position: "absolute", left: 610, top: 440, width: 700, opacity: prog(s, L(7), 0.4), transform: `scale(${0.8 + 0.2 * prog(s, L(7), 0.4)})`, background: GOLD, border: `6px solid ${S.ink}`, borderRadius: 24, padding: "24px 20px", textAlign: "center", fontFamily: S.bold, boxShadow: "0 0 60px rgba(255,194,61,0.5)" }}>
      <div style={{ fontSize: 30, fontWeight: 900, color: "#5a4200" }}>THE MOST IMPORTANT PRICE IN THE WORLD</div><div style={{ fontSize: 64, fontWeight: 900, color: "#2b2333" }}>10-YEAR U.S. YIELD</div></div>
    <Driver x={40} y={220} t={T("mortgages")} title="MORTGAGES" sub="home loans follow it" c={RED} icon="▲" />
    <Driver x={1340} y={220} t={T("car")} title="CAR LOANS" sub="and credit" c={BLUE} icon="%" />
    <Driver x={40} y={680} t={T("business")} title="BUSINESS LOANS" sub="cost of growing" c={GREEN} icon="↗" />
    <Driver x={1340} y={680} t={T("stock")} title="STOCK PRICES" sub="what future profits are worth" c={GOLD} icon="$" />
  </DarkStage>; };
export const B01: React.FC = () => { const { L } = C1; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="b1a" a={0} b={L(3) - 0.15} outTr="whip"><S1A /></Shot>
  <Shot id="b1b" a={L(3) - 0.15} b={L(7) - 0.15} inTr="whip" outTr="zoom"><S1B /></Shot>
  <Shot id="b1c" a={L(7) - 0.15} b={B01_DUR + 1} inTr="zoom"><S1C /></Shot></AbsoluteFill>; };

// ================= CH2: what's happening now =================
const C2 = chap(D2 as ChData); export const B02_DUR = dur(C2);
const S2A: React.FC = () => { const { s } = useSec(); const { L } = C2;
  const pts = [{ l: "Jan", v: 4.29 }, { l: "Mar", v: 4.37 }, { l: "Oct", v: 5.35, hi: true }, { l: "Dec", v: 5.02, hi: true }];
  return <DarkStage c1="#1a2236" seed="b2a">
    <svg width={1920} height={1080} style={svgFull}><LineChart x={200} y={220} w={1000} h={540} pts={pts} vmin={4.0} vmax={5.5} t={L(0) + 0.3} t2={L(1) + 1.5} color={RED} fmt={(v) => `${v.toFixed(2)}%`} yl="U.S. 10-YEAR TREASURY YIELD · 2026, simplified" /></svg>
    {s > L(1) + 1 && <Slam x={1530} y={220} t={L(1) + 1} text="≈ 5%" size={150} color={GOLD} w={600} sub="early December" />}
    {s > L(2) && <Tag x={1290} y={520} text="OCT HIGH: 5.35%" sub="highest of 2026" t={L(2)} cps={30} color={RED} size={46} />}
    {s > L(3) && <Tag x={1290} y={700} text="30-YEAR ≈ 5.4%" t={L(3)} cps={30} color={RED} size={46} />}
    <Source text="Sources: CNBC (Dec 2), Benzinga (2026 high 5.351%, Oct), market reports · Jan/Mar points approximate" t={L(0)} />
  </DarkStage>; };
const S2B: React.FC = () => { const { s } = useSec(); const { L } = C2;
  return <DarkStage c1="#22263a" seed="b2b">
    {s < L(8) && <HandText x={960} y={50} text="Not just an American story" t={L(4)} wps={6} size={66} align="center" glow={GOLD} />}
    <Country x={70} y={300} t={L(4) + 0.5} c="us" name="U.S." big="≈ 5.4%" sub="30-year · near 2007 highs" col={GOLD} />
    <Country x={530} y={300} t={L(5)} c="jp" name="JAPAN" big="> 4%" sub="30-year · first time ever (May), record in Oct" />
    <Country x={990} y={300} t={L(6)} c="uk" name="BRITAIN" big="≈ 5.8%" sub="30-year gilt peak · highest this century" />
    <Country x={1450} y={300} t={L(7)} c="de" name="GERMANY" big="≈ 3.2%" sub="10-year · levels last seen in 2011" />
    {s > L(8) && <Slam x={960} y={60} t={L(8)} text="A GLOBAL SIGNAL" size={100} color={RED} w={1300} />}
    <Source text="Sources: CNBC bond tables, Reuters/market reports on JGB, gilt and Bund yields (2026) · levels approximate" t={L(5)} />
  </DarkStage>; };
export const B02: React.FC = () => { const { L } = C2; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="b2a" a={0} b={L(4) - 0.15} outTr="whip"><S2A /></Shot>
  <Shot id="b2b" a={L(4) - 0.15} b={B02_DUR + 1} inTr="whip"><S2B /></Shot></AbsoluteFill>; };

// ================= CH3: the yield curve =================
const C3 = chap(D3 as ChData); export const B03_DUR = dur(C3);
const S3A: React.FC = () => { const { s } = useSec(); const { L } = C3;
  const shape = ip(s, [L(1), L(1) + 1, L(2), L(2) + 1.2], [0, 1, 1, -1]);
  return <DarkStage c1="#1a2436" seed="b3a">
    <HandText x={960} y={40} text="The yield curve" t={0.1} wps={5} size={70} align="center" glow={GOLD} />
    <svg width={1920} height={1080} style={svgFull}><YieldCurve x={260} y={240} w={1000} h={520} shape={shape} col={shape < 0 ? RED : GREEN} label={shape > 0.5 ? "NORMAL" : shape < -0.5 ? "INVERTED" : ""} /></svg>
    {s > L(1) + 0.5 && s < L(2) && <Tag x={1360} y={300} text="LEND LONGER" sub="= get paid more" t={L(1) + 0.5} cps={30} color={GREEN} size={46} />}
    {s > L(2) + 0.5 && <Tag x={1360} y={300} text="FLIPPED" sub="short-term pays more" t={L(2) + 0.5} cps={30} color={RED} size={46} />}
    {s > L(3) && <Card x={1360} y={500} w={460} h={240} t={L(3)}><div style={{ padding: 26 }}><div style={{ fontSize: 24, fontWeight: 900, color: "#8a8a92" }}>HISTORY</div><div style={{ fontSize: 40, fontWeight: 900, color: "#b8342b", lineHeight: 1.1, marginTop: 8 }}>came before most U.S. recessions since the 1970s</div></div></Card>}
  </DarkStage>; };
const S3B: React.FC = () => { const { s } = useSec(); const { L } = C3; const p = ease(s, L(4) + 0.3, L(4) + 3, 0, 1);
  return <DarkStage c1="#22263a" seed="b3b">
    <div style={{ position: "absolute", left: 200, top: 360, width: 1520, height: 26, background: "rgba(255,255,255,0.15)", borderRadius: 13 }} />
    <div style={{ position: "absolute", left: 200 + 1520 * 0.05, top: 352, width: 1520 * 0.55 * p, height: 42, background: RED, borderRadius: 21, boxShadow: `0 0 30px ${RED}` }} />
    {["2021", "2022", "2023", "2024", "2025", "2026"].map((y, i) => <div key={y} style={{ position: "absolute", left: 200 + i * 304 - 50, top: 420, width: 100, textAlign: "center", fontFamily: S.bold, fontWeight: 900, fontSize: 36, color: "#fff" }}>{y}</div>)}
    {s > L(4) + 2 && <Slam x={960} y={150} t={L(4) + 2} text="UPSIDE DOWN FOR 2+ YEARS" size={80} color={RED} w={1500} sub="the longest inversion on record" />}
    {s > L(5) && <Tag x={420} y={600} text="EVERYONE EXPECTED A RECESSION" t={L(5)} cps={40} color="#fff" size={50} />}
    {s > L(5) + 1.6 && <Stamp x={1340} y={760} t={L(5) + 1.6} text="IT DIDN'T COME" size={70} color={GOLD} rot={-6} />}
    <Source text="Sources: FRED 10y−2y spread (inverted mid-2022 to late 2024), market histories" t={L(4)} />
  </DarkStage>; };
const S3C: React.FC = () => { const { s } = useSec(); const { L } = C3; const shape = ip(s, [L(6), L(6) + 1.2], [-1, 0.25]);
  return <DarkStage c1="#1a2436" seed="b3c">
    <svg width={1920} height={1080} style={svgFull}><YieldCurve x={180} y={220} w={860} h={480} shape={shape} col={GOLD} label="TODAY: BARELY UPWARD" /></svg>
    {s > L(6) + 1 && <Tag x={180} y={830} text="10-YR MINUS 2-YR ≈ +0.2 POINTS" sub="late November" t={L(6) + 1} cps={34} color={GOLD} size={44} />}
    <Card x={1150} y={220} w={620} h={260} t={L(7)} bg="linear-gradient(180deg,#ffe0dc,#f5c3bc)"><div style={{ padding: 26 }}><div style={{ fontSize: 24, fontWeight: 900, color: "#8a3a2a" }}>SOME ANALYSTS</div><div style={{ fontSize: 40, fontWeight: 900, color: "#b8342b", marginTop: 8, lineHeight: 1.1 }}>trouble often came after the curve flipped back</div></div></Card>
    <Card x={1150} y={540} w={620} h={220} t={L(8)} bg="linear-gradient(180deg,#e0ffe6,#bfe9c8)"><div style={{ padding: 26 }}><div style={{ fontSize: 24, fontWeight: 900, color: "#2c6a3a" }}>OTHERS</div><div style={{ fontSize: 44, fontWeight: 900, color: "#1f7a3a", marginTop: 8 }}>this time, the signal failed</div></div></Card>
    <Source text="Spread per market data trackers (≈ +0.24 pts, Nov 25, 2026) · check FRED T10Y2Y · views are analysts' opinions" t={L(6)} />
  </DarkStage>; };
export const B03: React.FC = () => { const { L } = C3; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="b3a" a={0} b={L(4) - 0.15} outTr="whip"><S3A /></Shot>
  <Shot id="b3b" a={L(4) - 0.15} b={L(6) - 0.15} inTr="whip" outTr="zoom"><S3B /></Shot>
  <Shot id="b3c" a={L(6) - 0.15} b={B03_DUR + 1} inTr="zoom"><S3C /></Shot></AbsoluteFill>; };
