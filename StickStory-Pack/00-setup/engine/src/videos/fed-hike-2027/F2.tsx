// Ch4 credit cards & car loans, Ch5 mortgages, Ch6 savers win, Ch7 investments
import React from "react";
import { AbsoluteFill } from "remotion";
import { Cam, prog, S, Shot, useSec } from "../../styles/stickstory/core";
import { usePose2, useExpr2 } from "../../styles/stickstory/rig2";
import { HandText, Tag } from "../../styles/stickstory/fx";
import { BLUE, Card, Car, chap, ChData, CreditCard, DarkStage, Driver, dur, ease, GOLD, GREEN, ip, Jar, LivingRoom, RED, Slam, Source, Stamp, svgFull, TwoBars } from "./FKit";
import D4 from "./ch/f04.json"; import D5 from "./ch/f05.json"; import D6 from "./ch/f06.json"; import D7 from "./ch/f07.json";

// ================= CH4: credit cards & car loans =================
const C4 = chap(D4 as ChData); export const F04_DUR = dur(C4);
const S4A: React.FC = () => { const { s } = useSec(); const { L } = C4; const k = s > L(3) ? 0.72 : 1;
  const blocks = [{ t: L(4) + 0.3, l: "SEP +0.25", g: false }, { t: L(4) + 1.0, l: "DEC +0.25", g: false }, { t: L(4) + 2.2, l: "2027 ?", g: true }, { t: L(4) + 2.7, l: "2027 ?", g: true }];
  return <DarkStage c1="#2a1418" seed="f4a">
    <svg width={1920} height={1080} style={svgFull}><g transform={`translate(${s > L(3) ? 520 : 960},${s > L(3) ? 380 : 500}) scale(${k}) rotate(${-6 + Math.sin(s) * 2})`}><CreditCard w={760} apr={s > L(1) ? "21%+ APR" : undefined} /></g>
      {s > L(4) && blocks.map((b, i) => s > b.t && <g key={i} transform={`translate(1240,${880 - i * 120})`} opacity={b.g ? 0.55 : 1}><rect x={0} y={-100} width={520} height={100} rx={14} fill={b.g ? "none" : RED} stroke={b.g ? RED : "#2b2333"} strokeWidth={6} strokeDasharray={b.g ? "16 10" : undefined} />
        <text x={260} y={-35} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={46} fill="#fff">{b.l}</text></g>)}</svg>
    {s > L(1) && s < L(3) && <Tag x={560} y={860} text="AVERAGE CARD RATE: OVER 21%" sub="Federal Reserve data" t={L(1)} cps={34} color={GOLD} size={48} />}
    {s > L(3) && <Card x={150} y={720} w={760} h={220} t={L(3)}><div style={{ padding: 28 }}><div style={{ fontSize: 26, fontWeight: 900, color: "#8a8a92" }}>ONE QUARTER-POINT HIKE</div><div style={{ fontSize: 50, fontWeight: 900, color: "#2b2333", marginTop: 8 }}>$5,000 balance ≈ <span style={{ color: "#b8342b" }}>+$1 / month</span></div></div></Card>}
    {s > L(4) && s < L(5) && <Tag x={1240} y={180} text="HIKES STACK" t={L(4)} cps={30} color={RED} size={50} />}
    {s > L(5) && <Slam x={1460} y={110} t={L(5)} text="THE REAL PROBLEM: 21% DEBT" size={56} color={GOLD} w={880} />}
    <Source text="Fed G.19: avg credit card APR 21.19% (Aug 2026) · $5,000 × 0.25% ÷ 12 ≈ $1.04" t={L(1)} />
  </DarkStage>; };
const S4B: React.FC = () => { const { s, f } = useSec(); const { L } = C4;
  return <DarkStage c1="#1a2236" seed="f4b">
    <svg width={1920} height={1080} style={svgFull}><rect x={0} y={800} width={1920} height={280} fill="#2a2d38" />{[...Array(8)].map((_, i) => <rect key={i} x={((i * 300 - f * 12) % 2400) - 200} y={930} width={160} height={14} fill="#e8e0c8" />)}
      <g transform="translate(760,860)"><Car k={1.6} c={BLUE} /></g></svg>
    <div style={{ position: "absolute", left: 1220, top: 260, width: 560, textAlign: "center", fontFamily: S.bold, opacity: prog(s, L(6) + 0.6, 0.3) }}>
      <div style={{ fontSize: 40, fontWeight: 900, color: "#fff" }}>NEW-CAR LOANS</div><div style={{ fontSize: 140, fontWeight: 900, color: RED, lineHeight: 1.1 }}>≈ 6–7%</div></div>
    <Source text="Average new-car APR ≈ 6.0–6.8% (LendEDU, MonitorBankRates, Dec 2026) · varies by credit score" t={L(6)} />
  </DarkStage>; };
export const F04: React.FC = () => { const { L } = C4; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="f4a" a={0} b={L(6) - 0.15} outTr="whip"><S4A /></Shot>
  <Shot id="f4b" a={L(6) - 0.15} b={F04_DUR + 1} inTr="whip"><S4B /></Shot></AbsoluteFill>; };

// ================= CH5: mortgages =================
const C5 = chap(D5 as ChData); export const F05_DUR = dur(C5);
const MTv: React.FC<{ step: number }> = ({ step }) => <g><rect width={640} height={360} fill="#0b1426" />
  <text x={320} y={90} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={36} fill="#9fb0d0">30-YEAR MORTGAGE</text>
  <text x={320} y={215} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={120} fill={step >= 1 ? RED : "#334"}>≈ 7.2%</text>
  {step >= 2 && <text x={320} y={305} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={40} fill={GOLD}>ALREADY PRICED IN?</text>}</g>;
const S5A: React.FC = () => { const { s } = useSec(); const { L } = C5;
  const mp = usePose2([{ t: 0, p: "sofa" }, { t: L(1) + 0.4, p: "thinkChin" }, { t: L(2) + 1, p: "palmsUp" }]);
  const me = useExpr2([{ t: 0, e: "neutral" }, { t: L(1) + 0.4, e: "worried" }, { t: L(2) + 1, e: "focused" }]);
  return <><Cam keys={[{ t: 0, x: 960, y: 540, z: 1.0 }, { t: L(2), x: 900, y: 520, z: 1.06 }]}><LivingRoom id="f5a" mp={mp} me={me} tv={<MTv step={s > L(2) ? 2 : s > L(1) ? 1 : 0} />} /></Cam>
    {s > L(2) + 1.5 && <Tag x={1180} y={90} text="THE TWIST" sub="markets expected this hike" t={L(2) + 1.5} cps={30} color={GOLD} size={50} />}
    <Source text="Freddie Mac PMMS: 30-yr fixed ≈ 7.21% (Dec 3, 2026) · Maya is an illustrative home buyer" t={L(1)} /></>; };
const S5B: React.FC = () => { const { s } = useSec(); const { L } = C5;
  const node = (x: number, t: number, title: string, c: string) => s > t && <div key={title} style={{ position: "absolute", left: x, top: 330, width: 440, height: 200, opacity: prog(s, t, 0.3), transform: `scale(${0.8 + 0.2 * prog(s, t, 0.3)})`, background: "rgba(10,12,22,0.92)", border: `5px solid ${c}`, borderRadius: 22, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", fontFamily: S.bold, fontWeight: 900, fontSize: 48, color: "#fff", lineHeight: 1.1 }}>{title}</div>;
  return <DarkStage c1="#1a2436" seed="f5b">
    {node(120, L(3), "FED'S SIGNAL FOR 2027", GOLD)}{node(740, L(4), "10-YEAR YIELD STAYS HIGH", BLUE)}{node(1360, L(4) + 1.6, "MORTGAGES STAY HIGH", RED)}
    <svg width={1920} height={1080} style={svgFull}>{s > L(4) && <path d="M570,430 L730,430" stroke="#fff" strokeWidth={8} />}{s > L(4) + 1.6 && <path d="M1190,430 L1350,430" stroke="#fff" strokeWidth={8} />}</svg>
    {s > L(5) && <Card x={200} y={640} w={700} h={260} t={L(5)} rot={-2}><div style={{ padding: 30, textAlign: "center" }}><div style={{ fontSize: 26, fontWeight: 900, color: "#8a8a92" }}>WAITING FOR</div><div style={{ fontSize: 110, fontWeight: 900, color: "#999", textDecoration: "line-through", textDecorationColor: "#b8342b" }}>3% RATES</div></div></Card>}
    {s > L(6) && <Card x={1000} y={640} w={760} h={260} t={L(6)}><div style={{ padding: 30 }}><div style={{ fontSize: 26, fontWeight: 900, color: "#8a8a92" }}>BETTER QUESTION</div><div style={{ fontSize: 46, fontWeight: 900, color: "#2b2333", marginTop: 8 }}>Can you afford the payment <span style={{ color: "#1f7a3a" }}>at today's rate?</span></div></div></Card>}
  </DarkStage>; };
export const F05: React.FC = () => { const { L } = C5; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="f5a" a={0} b={L(3) - 0.15} outTr="whip"><S5A /></Shot>
  <Shot id="f5b" a={L(3) - 0.15} b={F05_DUR + 1} inTr="whip"><S5B /></Shot></AbsoluteFill>; };

// ================= CH6: savers win =================
const C6 = chap(D6 as ChData); export const F06_DUR = dur(C6);
const S6: React.FC = () => { const { s } = useSec(); const { L } = C6;
  return <DarkStage c1="#14261c" seed="f6">
    {s < L(2) && <Slam x={960} y={380} t={L(1)} text="SAVERS: RATE HIKES PAY YOU" size={100} color={GREEN} w={1700} />}
    {s < L(2) && <HandText x={960} y={200} text="The part nobody talks about" t={0.1} wps={5} size={60} align="center" glow={GREEN} />}
    {s > L(2) && <><div style={{ position: "absolute", left: 120, top: 120, width: 620, textAlign: "center", fontFamily: S.bold, opacity: prog(s, L(2), 0.3) }}><div style={{ fontSize: 34, fontWeight: 900, color: "#9fb0d0" }}>NATIONAL AVERAGE SAVINGS</div><div style={{ fontSize: 150, fontWeight: 900, color: "#aab", lineHeight: 1.1 }}>≈ 0.4%</div></div>
      {s > L(3) && <div style={{ position: "absolute", left: 1180, top: 120, width: 620, textAlign: "center", fontFamily: S.bold, opacity: prog(s, L(3), 0.3) }}><div style={{ fontSize: 34, fontWeight: 900, color: "#9fffbf" }}>MANY ONLINE SAVINGS</div><div style={{ fontSize: 150, fontWeight: 900, color: GREEN, lineHeight: 1.1 }}>≈ 4%+</div></div>}</>}
    <svg width={1920} height={1080} style={svgFull}>{s > L(4) && <g transform="translate(560,960)"><TwoBars a={40} b={400} la="AT 0.4%" lb="AT 4%" va="≈ $40/yr" vb="≈ $400/yr" p={ease(s, L(4), L(4) + 1.4, 0, 1)} ca="#6a7088" cb={GREEN} hmax={460} /></g>}</svg>
    {s > L(4) && s < L(5) && <Tag x={1280} y={560} text="ON $10,000" t={L(4)} cps={30} color="#fff" size={50} />}
    {s > L(5) && <Stamp x={1520} y={600} t={L(5)} text="10× THE INTEREST" size={60} color={GREEN} rot={-6} />}
    {s > L(6) && <Tag x={1280} y={800} text="ALSO PAYING WELL" sub="Treasury bills · money market funds" t={L(6)} cps={30} color={GOLD} size={44} />}
    <Source text="FDIC national average savings rate ≈ 0.37%; top online savings ≈ 4%+ APY (Dec 2026, varies by bank) · rates can change" t={L(2)} />
  </DarkStage>; };
export const F06: React.FC = () => <AbsoluteFill style={{ background: "#000" }}><Shot id="f6" a={0} b={F06_DUR + 1}><S6 /></Shot></AbsoluteFill>;

// ================= CH7: investments =================
const C7 = chap(D7 as ChData); export const F07_DUR = dur(C7);
const S7: React.FC = () => { const { s } = useSec(); const { L } = C7;
  return <DarkStage c1="#22263a" seed="f7">
    <HandText x={960} y={50} text="What about investments?" t={0.1} wps={5} size={70} align="center" glow={GOLD} />
    <Driver x={110} y={260} t={L(1)} title="STOCKS" sub="growth stocks feel it most" c={RED} icon="↘" />
    <Driver x={690} y={260} t={L(2)} title="GOLD" sub="pays 0% vs bonds ≈ 5% · down ≈ ⅓ from record" c={GOLD} icon="↘" />
    <Driver x={1270} y={260} t={L(3)} title="CRYPTO" sub="struggles when money tightens" c={BLUE} icon="↘" />
    {s > L(4) && <Stamp x={960} y={620} t={L(4)} text="EXPECTED = ALREADY PRICED IN" size={60} color={GOLD} rot={-3} />}
    {s > L(5) && <Slam x={960} y={820} t={L(5)} text="WATCH THE 2027 SIGNAL" size={84} color={RED} w={1400} />}
    <Source text="General market relationships, not guarantees · gold ≈ $3,650 vs ≈ $5,595 record (Jan 2026)" t={L(1)} />
  </DarkStage>; };
export const F07: React.FC = () => <AbsoluteFill style={{ background: "#000" }}><Shot id="f7" a={0} b={F07_DUR + 1}><S7 /></Shot></AbsoluteFill>;
