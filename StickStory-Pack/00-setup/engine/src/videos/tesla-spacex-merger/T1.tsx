// Ch0 hook, Ch1 what happened, Ch2 why price killed it, Ch3 why Tesla fell more, Ch4 the fortune
import React from "react";
import { AbsoluteFill } from "remotion";
import { Cam, prog, S, Shot, useSec } from "../../styles/stickstory/core";
import { HandText, Tag } from "../../styles/stickstory/fx";
import { ease } from "../fed-hike-2027/FKit";
import { BigNum, BLUE, Balloon, CalTile, Card, chap, ChData, DarkStage, Donut, Driver, dur, Factory, Filing, GOLD, GREEN, RED, Rocket, Sil, Slam, Source, Stamp, svgFull, Ticker, TwoBars } from "./TKit";
import D0 from "./ch/t00.json"; import D1 from "./ch/t01.json"; import D2 from "./ch/t02.json"; import D3 from "./ch/t03.json"; import D4 from "./ch/t04.json";

const GREY = "#3a4258";
/** two-pan balance (svg) with custom labels */
const Balance: React.FC<{ tilt: number; l: string; r: string; lc?: string; rc?: string }> = ({ tilt, l, r, lc = RED, rc = BLUE }) => <g>
  <path d="M-90,0 L90,0 L0,-160Z" fill="#c9a24e" stroke={S.ink} strokeWidth={6} />
  <g transform={`translate(0,-160) rotate(${tilt})`}><rect x={-620} y={-14} width={1240} height={28} rx={12} fill="#8a6a42" stroke={S.ink} strokeWidth={6} />
    {[[-460, l, lc], [460, r, rc]].map(([x, t, c]) => <g key={String(x)} transform={`translate(${x},-14) rotate(${-tilt})`}><rect x={-170} y={-150} width={340} height={150} rx={20} fill={String(c)} stroke={S.ink} strokeWidth={6} />
      {String(t).split("|").map((w, i) => <text key={i} y={-90 + i * 50} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={38} fill="#fff">{w}</text>)}</g>)}</g></g>;

// ================= CH0: hook =================
const C0 = chap(D0 as ChData); export const T00_DUR = dur(C0);
const H0A: React.FC = () => { const { s } = useSec(); const { L } = C0;
  const pts = [8.2, 8.4, 8.3, 8.6, 8.5, 8.7, 8.6, 7.6, 7.5];
  return <DarkStage c1="#3a1218" seed="t0a"><Cam keys={[{ t: 0, x: 960, y: 540, z: 1.12 }, { t: L(2), x: 960, y: 540, z: 1 }]} shake={[{ t: 0.4, amp: 22, dur: 0.6 }]}>
    {s < L(2) - 0.6 && <BigNum x={160} y={250} t={0.1} v="−$170 BILLION" sub="one stock · one day" size={190} w={1600} />}
    {s > L(1) && s < L(2) - 0.6 && <Stamp x={960} y={820} t={L(1)} text="ITS BIGGEST 1-DAY DROP EVER" size={72} color={GOLD} rot={-4} />}</Cam>
    <Source text="Market value lost Dec 7, 2026: ≈ $168–170B (Yahoo Finance, Motley Fool) · record per Yahoo Finance calculations" t={0.3} />
    {s > L(2) - 0.6 && <Ticker x={650} y={330} t={L(2) - 0.6} sym="TSLA" name="TESLA, INC." price="$368" chg="10.4%" pts={pts} />}
  </DarkStage>; };
const H0B: React.FC = () => { const { s } = useSec(); const { L } = C0; const snap = prog(s, L(3) + 1.6, 0.4);
  return <DarkStage c1="#1a2436" seed="t0b"><Cam keys={[{ t: L(3) - 0.2, x: 960, y: 560, z: 0.95 }, { t: L(4), x: 960, y: 520, z: 1.05 }]}>
    <svg width={1920} height={1080} style={svgFull}>
      <g transform="translate(470,900)"><Factory k={1} /></g><g transform="translate(1450,900)"><Rocket k={1} /></g>
      <path d={`M790,560 L${960 - snap * 40},${560 + snap * 60}`} stroke={GOLD} strokeWidth={18} strokeLinecap="round" strokeDasharray="30 18" />
      <path d={`M1130,560 L${960 + snap * 40},${560 + snap * 60}`} stroke={GOLD} strokeWidth={18} strokeLinecap="round" strokeDasharray="30 18" />
      {snap < 0.5 && <text x={960} y={520} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={56} fill={GOLD}>MERGER?</text>}</svg>
    <Filing x={680} y={160} t={L(3) + 0.3} who="TESLA, INC." date="DECEMBER 7, 2026" line="Discussions regarding a potential combination have ended." rot={-2} />
    {s > L(3) + 1.6 && <Stamp x={960} y={560} t={L(3) + 1.6} text="MERGER: OFF" size={120} color={RED} rot={-10} />}</Cam>
    <Source text="Tesla Form 8-K and SpaceX filing, Dec 7, 2026 (paraphrased) · CNBC, Bloomberg, Washington Post" t={L(3)} />
  </DarkStage>; };
const H0C: React.FC = () => { const { s } = useSec(); const { L } = C0;
  return <DarkStage c1="#14203a" seed="t0c">
    <svg width={1920} height={1080} style={svgFull}>
      <g opacity={1 - prog(s, L(5), 0.4) * 0.75}><g transform="translate(330,900)"><Factory k={0.6} /></g><g transform="translate(1590,900)"><Rocket k={0.7} /></g>
        </g><g transform="translate(960,960)" opacity={1 - prog(s, L(5), 0.4)}><Sil h={520} rim={GOLD} /></g>
      {s > L(5) && <g transform="translate(960,520)"><Donut r={250} p={ease(s, L(5), L(5) + 1.2, 0, 1)} hi={0} parts={[{ v: 4, c: RED }, { v: 9, c: BLUE }, { v: 8, c: "#4d5a80" }, { v: 12, c: "#2f3a5c" }, { v: 10, c: "#55628a" }, { v: 14, c: "#36415f" }]} label="INDEX FUND" /></g>}</svg>
    {s < L(5) && <Tag x={700} y={150} text="RICHEST PERSON ON EARTH" sub="shown as a silhouette" t={L(4) + 0.3} cps={30} color={GOLD} size={50} />}
    {s > L(5) + 1 && <Tag x={1300} y={300} text="A SLICE OF THIS" sub="if you own a broad index fund" t={L(5) + 1} cps={30} color={RED} size={46} />}
    {s > L(6) && <HandText x={960} y={880} text="What happened · Why · What to do" t={L(6)} wps={6} size={70} align="center" glow={GOLD} />}
  </DarkStage>; };
export const T00: React.FC = () => { const { L } = C0; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="t0a" a={0} b={L(3) - 0.15} outTr="whip"><H0A /></Shot>
  <Shot id="t0b" a={L(3) - 0.15} b={L(4) + 1.2} inTr="whip" outTr="zoom"><H0B /></Shot>
  <Shot id="t0c" a={L(4) + 1.2} b={T00_DUR + 1} inTr="zoom"><H0C /></Shot></AbsoluteFill>; };

// ================= CH1: what happened =================
const C1 = chap(D1 as ChData); export const T01_DUR = dur(C1);
const S1A: React.FC = () => { const { s } = useSec(); const { L } = C1; const line = ease(s, 0.2, L(3) + 0.5, 0, 1);
  return <DarkStage c1="#1a2436" seed="t1a">
    <HandText x={960} y={40} text="The timeline" t={0.05} wps={5} size={64} align="center" glow={GOLD} />
    <Cam keys={[{ t: 0, x: 700, y: 540, z: 1.1 }, { t: L(3), x: 1100, y: 540, z: 1 }]}>
    <svg width={1920} height={1080} style={svgFull}><line x1={200} x2={200 + 1520 * line} y1={640} y2={640} stroke="#ffffff55" strokeWidth={10} strokeLinecap="round" /></svg>
    <CalTile x={180} y={250} t={L(1)} mon="NOVEMBER" day="12" c={BLUE} rot={-4} note="REPORTS" />
    {s > L(1) + 0.4 && <Tag x={180} y={720} text="GOAL: A DEAL BY CHRISTMAS" sub="according to reports" t={L(1) + 0.4} cps={30} color={BLUE} size={44} />}
    <BigNum x={560} y={230} t={L(2)} v="$1T+ EACH" sub="both companies" c={GOLD} w={700} size={110} />
    {s > L(2) + 1.8 && <Tag x={680} y={430} text="LARGEST MERGER EVER" sub="if it had happened" t={L(2) + 1.8} cps={30} color={GOLD} size={44} />}
    <CalTile x={1390} y={250} t={L(3)} mon="DECEMBER" day="7" c={RED} rot={3} note="FILINGS" />
    {s > L(4) && <Stamp x={1520} y={800} t={L(4)} text="NO DEAL ON PRICE" size={60} color={RED} rot={-6} />}</Cam>
    <Source text="CNBC & Bloomberg (Nov–Dec 2026); Washington Post, NBC News (Dec 7) · values ≈, change daily" t={L(1)} />
  </DarkStage>; };
const S1B: React.FC = () => { const { L } = C1;
  return <DarkStage c1="#2a1220" seed="t1b">
    <HandText x={960} y={60} text="Monday, December 7" t={0.05} wps={6} size={64} align="center" glow={RED} />
    <Ticker x={220} y={260} t={0.2} sym="TSLA" name="TESLA" price="$368.08" chg="10.4%" pts={[7, 7.3, 7.2, 7.5, 7.4, 6.6]} w={680} />
    <Ticker x={1020} y={260} t={1.6} sym="SPCX" name="SPACEX" price="≈ $128" chg="2.9%" pts={[7, 7.1, 7.0, 7.2, 7.1, 6.9]} w={680} />
    <Source text="Tesla −10.36%, close $368.08 (CNBC, Motley Fool) · SpaceX −2.89% (≈$128, from the Dec 4 close of $132.01)" t={0.3} />
  </DarkStage>; };
export const T01: React.FC = () => { const { L } = C1; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="t1a" a={0} b={L(5) - 0.15} outTr="whip"><S1A /></Shot>
  <Shot id="t1b" a={L(5) - 0.15} b={T01_DUR + 1} inTr="whip"><S1B /></Shot></AbsoluteFill>; };

// ================= CH2: why price killed it =================
const C2 = chap(D2 as ChData); export const T02_DUR = dur(C2);
const S2A: React.FC = () => { const { s } = useSec(); const { L } = C2;
  return <DarkStage c1="#1c1a36" seed="t2a">
    <HandText x={960} y={50} text="Same boss. Different owners." t={L(1)} wps={5} size={70} align="center" glow={GOLD} />
    <svg width={1920} height={1080} style={svgFull}>
      <g transform="translate(960,900)" opacity={1 - prog(s, L(2), 0.4) * 0.8}><Sil h={480} rim={GOLD} /></g>
      {s > L(2) && <><g transform="translate(480,560)"><Donut r={210} p={ease(s, L(2), L(2) + 1, 0, 1)} hi={0} parts={[{ v: 2, c: GOLD }, { v: 8, c: RED }]} label="TESLA" /></g>
        <g transform="translate(1440,560)"><Donut r={210} p={ease(s, L(2) + 0.4, L(2) + 1.4, 0, 1)} hi={0} parts={[{ v: 4, c: GOLD }, { v: 6, c: BLUE }]} label="SPACEX" /></g></>}</svg>
    {s > L(2) + 1 && <><Tag x={660} y={880} text="MUSK" sub="a different-size slice in each (illustrative)" t={L(2) + 1} cps={30} color={GOLD} size={42} />
      <Tag x={140} y={170} text="MILLIONS OF OTHER INVESTORS" sub="own the rest" t={L(2) + 2.2} cps={30} color="#fff" size={40} /></>}
  </DarkStage>; };
const S2B: React.FC = () => { const { s } = useSec(); const { L } = C2;
  const tilt = s < L(4) ? 0 : s < L(4) + 2.2 ? ease(s, L(4), L(4) + 0.6, 0, -12) : ease(s, L(4) + 2.2, L(4) + 2.8, -12, 12);
  return <DarkStage c1="#1a2436" seed="t2b">
    <div style={{ position: "absolute", left: 0, top: 70, width: 1920, textAlign: "center", fontFamily: S.bold, fontWeight: 900, fontSize: 84, color: "#fff", opacity: prog(s, 0.1, 0.4) }}>1 TESLA SHARE = <span style={{ color: GOLD }}>? SPACEX SHARES</span></div>
    <div style={{ position: "absolute", left: 0, top: 185, width: 1920, textAlign: "center", fontFamily: S.bold, fontWeight: 800, fontSize: 36, color: "rgba(255,255,255,0.7)", opacity: prog(s, 1, 0.4) }}>the swap rate decides who wins</div>
    <svg width={1920} height={1080} style={svgFull}><g transform="translate(960,980)" opacity={1 - prog(s, L(6), 0.4)}><Balance tilt={tilt} l="TESLA|HOLDERS" r="SPACEX|HOLDERS" /></g></svg>
    {s > L(4) && s < L(5) && <Tag x={140} y={330} text={s < L(4) + 2.2 ? "TOO HIGH → TESLA OVERPAYS" : "TOO LOW → SPACEX LOSES OUT"} t={L(4)} cps={40} color={s < L(4) + 2.2 ? RED : BLUE} size={46} />}
    <Driver x={160} y={300} t={L(5)} title="TESLA SPECIAL COMMITTEE" sub="protects Tesla shareholders" c={RED} icon="1" />
    <Driver x={1120} y={300} t={L(5) + 0.6} title="SPACEX SPECIAL COMMITTEE" sub="protects SpaceX shareholders" c={BLUE} icon="2" />
    {s > L(6) && <Stamp x={960} y={720} t={L(6)} text="NO NUMBER BOTH SIDES ACCEPT" size={64} color={GOLD} rot={-4} />}
    <Source text="Both companies formed special committees; dissolved Dec 7, 2026 (Tesla 8-K) · ownership slices illustrative" t={L(5)} />
  </DarkStage>; };
export const T02: React.FC = () => { const { L } = C2; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="t2a" a={0} b={L(3) - 0.15} outTr="zoom"><S2A /></Shot>
  <Shot id="t2b" a={L(3) - 0.15} b={T02_DUR + 1} inTr="zoom"><S2B /></Shot></AbsoluteFill>; };

// ================= CH3: why Tesla fell more =================
const C3 = chap(D3 as ChData); export const T03_DUR = dur(C3);
const S3A: React.FC = () => { const { s } = useSec(); const { L } = C3; const tp = L(2) + 2.4; const h = 430 - prog(s, tp, 0.6) * 60;
  return <DarkStage c1="#24182e" seed="t3a">
    <HandText x={960} y={50} text="Why did Tesla fall so much more?" t={0.1} wps={6} size={62} align="center" glow={GOLD} />
    <svg width={1920} height={1080} style={svgFull}>
      <g transform="translate(560,940)"><rect x={-130} y={-h} width={260} height={h} rx={16} fill={RED} stroke={S.ink} strokeWidth={6} />
        <text y={60} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={40} fill="#fff">TSLA PRICE</text>
        {s > L(1) && <Balloon x={0} y={-h} t={L(1)} tp={tp} />}</g>
      <g transform="translate(1360,940)"><rect x={-130} y={-430} width={260} height={430 - prog(s, tp, 0.6) * 12} rx={16} fill={BLUE} stroke={S.ink} strokeWidth={6} />
        <text y={60} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={40} fill="#fff">SPCX PRICE</text></g></svg>
    {s > L(2) && s < tp && <Tag x={820} y={330} text="DEAL PREMIUM" sub="extra price paid for an expected deal" t={L(2)} cps={30} color={GOLD} size={46} />}
    {s > tp + 0.4 && <Stamp x={960} y={380} t={tp + 0.4} text="GONE OVERNIGHT" size={56} color={RED} rot={-6} />}
    <Source text="'Deal premium' = analysts' view, not a measured number · simplified bars, not to scale" t={L(1)} />
  </DarkStage>; };
const S3B: React.FC = () => { const { s } = useSec(); const { L } = C3;
  return <DarkStage c1="#1a2436" seed="t3b">
    <Card x={260} y={170} w={1400} h={380} t={0.1} rot={-1}><div style={{ padding: "34px 50px", fontFamily: S.bold }}>
      <div style={{ fontSize: 30, fontWeight: 900, color: "#8a8a92", letterSpacing: 4 }}>ANALYST CALL · BAIRD</div>
      <div style={{ fontSize: 76, fontWeight: 900, color: "#2b2333", marginTop: 10 }}>OUTPERFORM → <span style={{ color: RED }}>NEUTRAL</span></div>
      <div style={{ fontSize: 60, fontWeight: 900, color: "#2b2333", marginTop: 14 }}>Target: $475 → <span style={{ color: RED }}>$375</span> <span style={{ fontSize: 44, color: RED }}>(−21%)</span></div></div></Card>
    <BigNum x={510} y={640} t={L(4)} v="$368.08" sub="Tesla's close on December 7" c="#fff" size={140} />
    <Source text="Baird downgrade & target cut (Yahoo Finance, Motley Fool, Dec 7, 2026) · close: Motley Fool" t={0.2} />
  </DarkStage>; };
export const T03: React.FC = () => { const { L } = C3; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="t3a" a={0} b={L(3) - 0.15} outTr="whip"><S3A /></Shot>
  <Shot id="t3b" a={L(3) - 0.15} b={T03_DUR + 1} inTr="whip"><S3B /></Shot></AbsoluteFill>; };

// ================= CH4: the fortune =================
const C4 = chap(D4 as ChData); export const T04_DUR = dur(C4);
const S4A: React.FC = () => { const { s } = useSec(); const { L } = C4; const lift = ease(s, L(1) + 0.5, L(2) - 0.2, 0, 1500);
  return <DarkStage c1="#101a30" seed="t4a">
    <svg width={1920} height={1080} style={svgFull}><g transform={`translate(1350,${980 - lift})`}><Rocket k={1.05} lit={s > L(1) + 0.3} label="SPCX" /></g>
      <rect x={1150} y={970} width={400} height={30} fill={GREY} /></svg>
    {s < L(2) && <HandText x={960} y={60} text="Now, about that fortune." t={0.1} wps={6} size={66} align="center" glow={GOLD} />}
    <CalTile x={180} y={170} t={L(1)} mon="JUNE 12" day="IPO" c={GREEN} rot={-3} />
    <BigNum x={60} y={540} t={L(1) + 1.2} v="≈ $86B" sub="raised · largest IPO on record" c={GREEN} w={900} size={150} />
    {s > L(2) && <Slam x={960} y={60} t={L(2)} text={"\"THE FIRST TRILLIONAIRE\""} size={78} color={GOLD} w={1700} />}
    <Source text="SpaceX IPO priced $135, Nasdaq debut June 12, 2026; $86.2B incl. option (SpaceX, CNBC, Forbes)" t={L(1)} />
  </DarkStage>; };
const S4B: React.FC = () => { const { s } = useSec(); const { L } = C4;
  return <DarkStage c1="#1a2436" seed="t4b">
    {s < L(5) && <><HandText x={960} y={50} text="Net worth (Bloomberg Billionaires Index)" t={0.1} wps={6} size={56} align="center" glow={GOLD} />
      <svg width={1920} height={1080} style={svgFull}><g transform="translate(610,900)"><TwoBars a={1330} b={818} la="2026 PEAK" lb="DEC 7" va="$1.3T+" vb="≈ $818B" p={ease(s, 0.3, 1.6, 0, 1)} ca={GOLD} cb={RED} hmax={500} /></g></svg>
      {s > L(4) && <Stamp x={1520} y={440} t={L(4)} text="STILL #1" size={70} color={GREEN} rot={-8} />}
      {s > L(4) + 1.6 && <Tag x={1240} y={640} text="DOWN HUNDREDS OF BILLIONS" sub="from the peak" t={L(4) + 1.6} cps={30} color={RED} size={42} />}</>}
    {s > L(5) && <><svg width={1920} height={1080} style={svgFull}>
      <g transform="translate(700,880)">{[...Array(9)].map((_, i) => <rect key={i} x={-220} y={-60 - i * 64} width={440} height={56} rx={10} fill={GOLD} stroke={S.ink} strokeWidth={5} opacity={prog(s, L(5) + i * 0.07, 0.2)} />)}
        <text y={70} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={48} fill="#fff">STOCK</text></g>
      <g transform="translate(1260,880)"><rect x={-70} y={-40} width={140} height={40} rx={8} fill={GREEN} stroke={S.ink} strokeWidth={5} opacity={prog(s, L(5) + 1.2, 0.3)} />
        <text y={70} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={48} fill="#fff" opacity={prog(s, L(5) + 1.2, 0.3)}>CASH</text></g></svg>
      <HandText x={960} y={60} text="Almost all of it is stock." t={L(5) + 0.2} wps={6} size={66} align="center" glow={GOLD} />
      {s > L(6) && <Tag x={1100} y={330} text="SHARES FALL → FORTUNE FALLS" t={L(6)} cps={34} color={RED} size={48} />}</>}
    <Source text="Bloomberg: $818B (Dec 7, 2026); Forbes: $856.7B (Dec 8) · peak 'over $1.33T' (Benzinga) · stock vs cash shares illustrative" t={0.3} />
  </DarkStage>; };
export const T04: React.FC = () => { const { L } = C4; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="t4a" a={0} b={L(3) - 0.15} outTr="zoom"><S4A /></Shot>
  <Shot id="t4b" a={L(3) - 0.15} b={T04_DUR + 1} inTr="zoom"><S4B /></Shot></AbsoluteFill>; };
