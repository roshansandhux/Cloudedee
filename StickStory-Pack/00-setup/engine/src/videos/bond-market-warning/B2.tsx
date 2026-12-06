// Ch4 three suspects, Ch5 what it means for you, Ch6 bleak or not?
import React from "react";
import { AbsoluteFill } from "remotion";
import { Cam, prog, S, Shot, useSec } from "../../styles/stickstory/core";
import { usePose2, useExpr2 } from "../../styles/stickstory/rig2";
import { HandText, Tag } from "../../styles/stickstory/fx";
import { BLUE, Card, chap, ChData, DarkStage, Driver, dur, GOLD, GREEN, LivingRoom, Pt, RED, Slam, Source, Stamp, svgFull, Thermo } from "./BdKit";
import D4 from "./ch/b04.json"; import D5 from "./ch/b05.json"; import D6 from "./ch/b06.json";

// ================= CH4: three suspects =================
const C4 = chap(D4 as ChData); export const B04_DUR = dur(C4);
/** "wanted" poster (HTML) */
const Poster: React.FC<{ x: number; t: number; n: number; name: string; fact: string; c: string; dim: boolean; icon: React.ReactNode }> = ({ x, t, n, name, fact, c, dim, icon }) => { const { s } = useSec(); if (s < t) return null;
  const p = prog(s, t, 0.4);
  return <div style={{ position: "absolute", left: x, top: 200, width: 500, height: 600, opacity: p * (dim ? 0.45 : 1), transform: `translateY(${(1 - p) * -60}px) rotate(${n === 2 ? 1.5 : -1.5}deg) scale(${dim ? 0.94 : 1})`, background: "linear-gradient(180deg,#f6ecd2,#e6d3a6)", border: `6px solid ${S.ink}`, borderRadius: 10, boxShadow: "0 30px 60px rgba(0,0,0,0.5)", fontFamily: S.bold, textAlign: "center", padding: "20px 24px", boxSizing: "border-box" }}>
    <div style={{ fontSize: 30, fontWeight: 900, color: "#8a3a2a", letterSpacing: 6 }}>SUSPECT #{n}</div>
    <svg width={300} height={250} style={{ marginTop: 10 }}>{icon}</svg>
    <div style={{ fontSize: 58, fontWeight: 900, color: c, lineHeight: 1 }}>{name}</div>
    <div style={{ fontSize: 30, fontWeight: 800, color: "#2b2333", marginTop: 14, lineHeight: 1.2 }}>{fact}</div></div>; };
const S4A: React.FC = () => { const { s } = useSec(); const { L } = C4; const cur = s > L(5) ? 2 : s > L(3) ? 1 : 0;
  return <DarkStage c1="#22263a" seed="b4a">
    <HandText x={960} y={50} text="Why are long-term yields so high?" t={0.1} wps={6} size={66} align="center" glow={GOLD} />
    <Poster x={150} t={L(1)} n={1} name="INFLATION" fact="≈ 3.8% a year in the U.S." c={RED} dim={cur !== 0}
      icon={<g transform="translate(150,215)"><Thermo v={0.75} h={170} /></g>} />
    <Poster x={710} t={L(3)} n={2} name="THE FED" fact="hike expected Dec 9 (forecast)" c={BLUE} dim={cur !== 1}
      icon={<g transform="translate(150,230)" fill="#e9e4d8" stroke={S.ink} strokeWidth={5}><rect x={-110} y={-20} width={220} height={20} /><path d="M-120,-150 L0,-210 L120,-150Z" />{[...Array(5)].map((_, i) => <rect key={i} x={-95 + i * 42} y={-140} width={22} height={120} fill="#d8d2c2" />)}</g>} />
    <Poster x={1270} t={L(5)} n={3} name="DEBT" fact="deficit ≈ $1.9 trillion a year" c="#d98a2b" dim={cur !== 2}
      icon={<g transform="translate(150,235)">{[...Array(7)].map((_, i) => <rect key={i} x={-90 + (i % 2) * 8} y={-30 - i * 30} width={180} height={26} rx={4} fill="#fffaf0" stroke={S.ink} strokeWidth={4} />)}<text y={-240} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={30} fill="#2b2333">I.O.U.s</text></g>} />
    {s > L(2) && s < L(3) && <Tag x={150} y={850} text="MONEY LOSES VALUE → LENDERS WANT MORE" t={L(2)} cps={40} color={RED} size={44} />}
    {s > L(4) && s < L(5) && <Tag x={710} y={850} text="SHORT RATES PULL LONG RATES UP" t={L(4)} cps={40} color={BLUE} size={44} />}
    {s > L(6) && <Tag x={560} y={850} text="MORE BONDS TO SELL → BUYERS WANT A BIGGER REWARD" t={L(6)} cps={44} color={GOLD} size={42} />}
    <Source text="Sources: Forbes/BLS (inflation ≈ 3.8%), Forbes/Kalshi (Dec 9 hike odds), CBO (2026 deficit ≈ $1.9T)" t={L(1)} />
  </DarkStage>; };
const S4B: React.FC = () => { const { s } = useSec(); const { L } = C4;
  return <DarkStage c1="#1a2436" seed="b4b">
    <Pt x={140} y={160} w={820} h={340} t={L(7)} head="TERM PREMIUM" text={<>the extra reward for <span style={{ color: "#c8402f" }}>lending for longer</span></>} size={58} foot="NY Fed estimate: highest in about a decade (mid-2026)" />
    <svg width={1920} height={1080} style={svgFull}><g transform="translate(1440,450)">
      <path d="M-260,0 A260,260 0 0,1 260,0" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth={50} />
      <path d="M-260,0 A260,260 0 0,1 260,0" fill="none" stroke={RED} strokeWidth={50} strokeDasharray={`${817 * Math.min(0.82, prog(s, L(7) + 0.5, 1.5) * 0.82)} 1000`} />
      <g transform={`rotate(${-90 + 180 * Math.min(0.82, prog(s, L(7) + 0.5, 1.5) * 0.82)})`}><line x1={0} y1={0} x2={0} y2={-220} stroke="#fff" strokeWidth={12} strokeLinecap="round" /></g><circle r={26} fill="#fff" stroke={S.ink} strokeWidth={5} />
      <text y={80} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={40} fill="#fff">RISK REWARD</text></g></svg>
    {s > L(8) && <Card x={140} y={640} w={1640} h={240} t={L(8)} bg="linear-gradient(180deg,#eef4ff,#d4e2fb)"><div style={{ padding: "28px 36px" }}><div style={{ fontSize: 26, fontWeight: 900, color: "#3a4a6a" }}>BUT SOME ANALYSTS SAY</div><div style={{ fontSize: 54, fontWeight: 900, color: "#1d4f85", marginTop: 10 }}>the bigger driver is expected rate hikes, not debt panic</div></div></Card>}
    <Source text="Sources: NY Fed ACM term premium (≈ 0.84%, Jul 2026, highest since at least 2015) · counter-view from NY Fed ACM decomposition analysis" t={L(7)} />
  </DarkStage>; };
export const B04: React.FC = () => { const { L } = C4; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="b4a" a={0} b={L(7) - 0.15} outTr="whip"><S4A /></Shot>
  <Shot id="b4b" a={L(7) - 0.15} b={B04_DUR + 1} inTr="whip"><S4B /></Shot></AbsoluteFill>; };

// ================= CH5: what it means for you =================
const C5 = chap(D5 as ChData); export const B05_DUR = dur(C5);
const MortTv: React.FC<{ step: number }> = ({ step }) => <g><rect width={640} height={360} fill="#0b1426" />
  <text x={320} y={90} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={36} fill="#9fb0d0">30-YEAR MORTGAGE RATE</text>
  <text x={320} y={210} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={120} fill={step >= 1 ? RED : "#334"}>≈ 7.2%</text>
  {step >= 2 && <text x={320} y={310} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={46} fill={GOLD}>$300K loan ≈ $2,000/mo</text>}</g>;
const S5A: React.FC = () => { const { s } = useSec(); const { L } = C5;
  const mp = usePose2([{ t: 0, p: "sofa" }, { t: L(1), p: "thinkChin" }, { t: L(3) + 0.5, p: "handsHead", stiff: 200 }]);
  const me = useExpr2([{ t: 0, e: "happy" }, { t: L(2), e: "worried" }, { t: L(3) + 0.5, e: "shock" }]);
  return <><Cam keys={[{ t: 0, x: 960, y: 540, z: 1.0 }, { t: L(2), x: 900, y: 500, z: 1.08 }]}><LivingRoom id="b5a" day mp={mp} me={me} tv={<MortTv step={s > L(3) ? 2 : s > L(2) ? 1 : 0} />} /></Cam>
    {s > L(1) && s < L(4) && <Tag x={1180} y={90} text="MAYA · FIRST HOME" sub="illustrative example" t={L(1)} cps={30} color={GOLD} size={44} />}
    {s > L(4) && <Card x={920} y={80} w={420} h={140} t={L(4)} bg={RED} from="up"><div style={{ color: "#fff", fontSize: 44, fontWeight: 900, textAlign: "center", lineHeight: "130px" }}>CAR LOANS ↑</div></Card>}
    {s > L(4) && <Card x={1400} y={80} w={440} h={140} t={L(4) + 0.5} bg={RED} from="up"><div style={{ color: "#fff", fontSize: 44, fontWeight: 900, textAlign: "center", lineHeight: "130px" }}>CREDIT CARDS ↑</div></Card>}
    <Source text="Freddie Mac PMMS: 30-yr fixed ≈ 7.21% (Dec 3, 2026) · payment = principal + interest only, rounded" t={L(2)} /></>; };
const S5B: React.FC = () => { const { L } = C5;
  return <DarkStage c1="#22263a" seed="b5b">
    <Driver x={110} y={280} t={L(5)} title="GOVERNMENTS" sub="more tax money goes to interest" c={RED} icon="!" />
    <Driver x={690} y={280} t={L(6)} title="STOCKS" sub="safe bonds ≈ 5% = tough competition" c={GOLD} icon="↘" />
    <Driver x={1270} y={280} t={L(7)} title="SAVERS" sub="finally getting paid" c={GREEN} icon="+" />
    <Slam x={960} y={560} t={L(7) + 0.8} text="THE BRIGHT SIDE: SAVINGS PAY AGAIN" size={64} color={GREEN} w={1600} />
  </DarkStage>; };
export const B05: React.FC = () => { const { L } = C5; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="b5a" a={0} b={L(5) - 0.15} outTr="whip"><S5A /></Shot>
  <Shot id="b5b" a={L(5) - 0.15} b={B05_DUR + 1} inTr="whip"><S5B /></Shot></AbsoluteFill>; };

// ================= CH6: bleak or not? =================
const C6 = chap(D6 as ChData); export const B06_DUR = dur(C6);
const Step: React.FC<{ x: number; y: number; t: number; text: string; c: string }> = ({ x, y, t, text, c }) => { const { s } = useSec(); if (s < t) return null; const p = prog(s, t, 0.3);
  return <div style={{ position: "absolute", left: x, top: y, width: 760, opacity: p, transform: `translateX(${(1 - p) * -40}px)`, background: "rgba(10,12,22,0.85)", borderLeft: `12px solid ${c}`, borderRadius: 12, padding: "16px 24px", fontFamily: S.bold, fontWeight: 900, fontSize: 40, color: "#fff", boxSizing: "border-box" }}>{text}</div>; };
const S6A: React.FC = () => { const { s } = useSec(); const { L, T } = C6;
  return <AbsoluteFill>
    <div style={{ position: "absolute", left: 0, top: 0, width: 960, height: 1080, background: "linear-gradient(180deg,#1b1f2e,#2a1620)" }} />
    <div style={{ position: "absolute", left: 960, top: 0, width: 960, height: 1080, background: s > L(3) ? "linear-gradient(180deg,#2a4d6e,#1d3348)" : "#11131c" }} />
    <svg width={1920} height={1080} style={svgFull}>{[...Array(14)].map((_, i) => { const x = (i * 71 + (s * 400)) % 960; return <line key={i} x1={x} y1={((i * 137 + s * 900) % 1080)} x2={x - 20} y2={((i * 137 + s * 900) % 1080) + 60} stroke="rgba(160,180,255,0.35)" strokeWidth={3} />; })}
      {s > L(3) && <g transform="translate(1440,860)" opacity={prog(s, L(3), 0.5)}><circle r={70} fill="#ffd35a" />{[...Array(10)].map((_, i) => <line key={i} x1={0} y1={-95} x2={0} y2={-125} stroke="#ffd35a" strokeWidth={8} transform={`rotate(${i * 36 + s * 20})`} />)}</g>}
      <line x1={960} y1={0} x2={960} y2={1080} stroke="#fff" strokeWidth={6} /></svg>
    <HandText x={480} y={60} text="The gloomy reading" t={L(1)} wps={5} size={60} align="center" glow={RED} />
    <Step x={100} y={220} t={T("Borrowing")} text="Borrowing stays expensive" c={RED} />
    <Step x={100} y={340} t={T("Debts")} text="Debts get harder to carry" c={RED} />
    <Step x={100} y={460} t={T("Spending")} text="Spending slows" c={RED} />
    <Step x={100} y={580} t={T("growth")} text="Growth stalls" c={RED} />
    {s > L(3) && <HandText x={1440} y={60} text="The calmer reading" t={L(3)} wps={5} size={60} align="center" glow={GREEN} />}
    <Step x={1060} y={340} t={L(4)} text="Economy still running hot" c={GREEN} />
    <Step x={1060} y={460} t={L(4) + 2} text="Strong enough the Fed must cool it" c={GREEN} />
    {s > L(5) && <Card x={560} y={720} w={800} h={200} t={L(5)}><div style={{ padding: 24, textAlign: "center" }}><div style={{ fontSize: 26, fontWeight: 900, color: "#8a8a92" }}>NOT A CRYSTAL BALL</div><div style={{ fontSize: 42, fontWeight: 900, color: "#b8342b", marginTop: 8 }}>warned of recession for 2 years. Wrong.</div></div></Card>}
  </AbsoluteFill>; };
const S6B: React.FC = () => { const { L } = C6;
  return <DarkStage c1="#22263a" seed="b6b">
    <Slam x={960} y={300} t={L(6)} text="NOT PREDICTING DOOM." size={100} color="#fff" w={1600} />
    <Slam x={960} y={520} t={L(6) + 1.6} text="PRICING RISK." size={130} color={GOLD} w={1400} />
  </DarkStage>; };
export const B06: React.FC = () => { const { L } = C6; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="b6z" a={0} b={L(1) - 0.15} outTr="zoom"><DarkStage c1="#22263a" seed="b6z"><Slam x={960} y={380} t={0.1} text="IS IT PREDICTING A BLEAK FUTURE?" size={84} color={GOLD} w={1700} /></DarkStage></Shot>
  <Shot id="b6a" a={L(1) - 0.15} b={L(6) - 0.15} inTr="zoom" outTr="whip"><S6A /></Shot>
  <Shot id="b6b" a={L(6) - 0.15} b={B06_DUR + 1} inTr="whip"><S6B /></Shot></AbsoluteFill>; };
