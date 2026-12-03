// Ch7 how it gets paid, Ch8 Hilton story, Ch9 exit door
import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { Cam, clamp, eio, K, prog, S, Shot, useSec } from "../../styles/stickstory/core";
import { Character, usePose2, useExpr2 } from "../../styles/stickstory/rig2";
import { HandText, Sparkle, Tag } from "../../styles/stickstory/fx";
import { Bubble, Card, chap, ChData, Coin, DarkStage, FlyCoin, ip, Jar, Kitchen, LEO, Money, Person, PCOL, SKINS, Slam, Source, Stamp, svgFull } from "./BKit";
import D7 from "./ch/b07.json"; import D8 from "./ch/b08.json"; import D9 from "./ch/b09.json";
const dur = (C: { END: number }, pad = 0.9) => Math.ceil((C.END + pad) * 10) / 10;
const big = (txt: React.ReactNode, size = 60, color = "#fff") => <div style={{ fontFamily: S.bold, fontWeight: 900, fontSize: size, color, textShadow: "0 6px 16px rgba(0,0,0,0.5)" }}>{txt}</div>;

// ================= CH7: how Blackstone gets paid =================
const C7 = chap(D7 as ChData); export const B07_DUR = dur(C7);
const Sunny: React.FC<{ children?: React.ReactNode }> = ({ children }) => <AbsoluteFill style={{ background: "linear-gradient(#7cc6ff, #d9f0ff 60%, #9fd88a 60%, #6fb85a)" }}>
  <svg width={1920} height={1080} style={svgFull}><circle cx={1700} cy={150} r={80} fill="#ffe07a" /><ellipse cx={400} cy={160} rx={140} ry={44} fill="#fff" opacity={0.9} /><ellipse cx={1150} cy={110} rx={110} ry={36} fill="#fff" opacity={0.8} />
    {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${120 + i * 520},648)`}><rect x={-90} y={-170} width={180} height={170} fill={["#f2c9a8", "#c9d8f2", "#f2e3a8", "#d6c9f2"][i]} stroke={S.ink} strokeWidth={5} /><path d="M-110,-170 L0,-250 L110,-170Z" fill="#c8664a" stroke={S.ink} strokeWidth={5} /></g>)}</svg>{children}</AbsoluteFill>;
const S7A: React.FC = () => {
  const { s, f } = useSec(); const { L, T } = C7;
  const lp = usePose2([{ t: 0, p: "wave" }, { t: L(2), p: "thumbsUp" }, { t: L(3), p: "shrug" }, { t: L(4), p: "counterRest" }]);
  const le = useExpr2([{ t: 0, e: "happy" }, { t: L(2), e: "smirk" }, { t: L(4), e: "laugh" }]);
  const years = s > L(2) ? Math.min(5, 1 + Math.floor((s - L(2)) / 1.4)) : 0;
  return <Sunny>
    <svg width={1920} height={1080} style={svgFull}>
      <Character id="b7leo" x={960} y={500} R={80} L={LEO} pose={lp.pose} impact={lp.impact} expr={le} clipY={700} rim="#fff6d0" />
      <rect x={640} y={690} width={640} height={260} fill="#f7e27a" stroke={S.ink} strokeWidth={7} /><rect x={620} y={670} width={680} height={40} rx={8} fill="#e0b53a" stroke={S.ink} strokeWidth={6} />
      <rect x={700} y={300} width={16} height={380} fill="#8a6342" /><rect x={1204} y={300} width={16} height={380} fill="#8a6342" /><path d="M680,300 L1240,300 L1200,240 L720,240Z" fill="#ff8a7a" stroke={S.ink} strokeWidth={6} />
      <text x={960} y={820} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={52} fill="#2b2333">LEO'S LEMONADE</text>
      <g transform="translate(1180,670)"><Jar w={130} fill={ip(s, [L(1), L(2)], [0.1, 0.7])} label="STREET $" seed="b7a" /></g>
      {s > L(1) && s < L(2) + 0.5 && [100, 400, 1500, 1800, 260, 1650].map((x, i) => <FlyCoin key={i} x0={x} y0={560} x1={1180} y1={540} t={L(1) + 0.3 + i * 0.5} d={0.9} r={22} />)}
      {years > 0 && Array.from({ length: years }, (_, i) => <g key={i} transform={`translate(${400 + i * 40},${620 - i * 14})`}><Coin r={26} label="FEE" c="#c8f5d4" /></g>)}
    </svg>
    {s > L(2) && <Card x={80} y={110} w={560} h={250} t={L(2)} rot={-2}><div style={{ padding: "22px 30px" }}><div style={{ fontSize: 28, fontWeight: 900, color: "#8a8a92" }}>MONEY #1 · EVERY YEAR</div>{big(<span style={{ color: "#1f7a3a" }}>≈ 1.5% fee</span>, 70)}
      <div style={{ fontSize: 30, fontWeight: 800 }}>Year {years} · {s > L(3) ? "sold or not ✔" : "for holding the jar"}</div></div></Card>}
  </Sunny>;
};
const S7B: React.FC = () => {
  const { s } = useSec(); const { L } = C7;
  return <DarkStage c1="#1c3a2c" seed="b7b">
    <div style={{ position: "absolute", left: 0, top: 200, width: 1920, textAlign: "center" }}>{big("$1,000,000,000,000 × 1.5% =", 64)}</div>
    {s > L(4) + 1.5 && <div style={{ position: "absolute", left: 0, top: 330, width: 1920, textAlign: "center" }}>{big(<Money from={0} to={15000000000} t={L(4) + 1.5} t2={L(4) + 3.5} />, 130, S.accent.green)}</div>}
    {s > L(4) + 3.5 && <div style={{ position: "absolute", left: 0, top: 500, width: 1920, textAlign: "center" }}>{big("a year · that's a LOT of lemonade", 50, "#cfe2ff")}</div>}
    <Source text="Simple illustration of a 1.5% fee on $1 trillion. Real fees vary by fund and apply to fee-earning assets." t={L(4)} />
  </DarkStage>;
};
const S7C: React.FC = () => {
  const { s } = useSec(); const { L, T } = C7; const cut = prog(s, L(5) + 1.5, 0.8, Easing.out(Easing.back(1.4)));
  return <DarkStage c1="#3a2a18" seed="b7c">
    <div style={{ position: "absolute", left: 70, top: 56 }}>{big(<>MONEY #2 · a slice of the <span style={{ color: S.accent.gold }}>profit</span></>, 52)}</div>
    <svg width={1920} height={1080} style={svgFull}><g transform="translate(760,600)">
      <circle r={260} fill="#ffd75e" stroke={S.ink} strokeWidth={8} />
      <g transform={`translate(${cut * 380},${-cut * 80})`}><path d="M0,0 L260,0 A260,260 0 0,0 210,-153 Z" fill="#ff9a3d" stroke={S.ink} strokeWidth={8} /></g>
      <text y={20} x={-60} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={54} fill="#6b4410">PROFIT</text></g></svg>
    {s > L(6) && <Slam x={1350} y={330} t={T("carry")} text={'"CARRY"'} size={100} color="#ff9a3d" w={700} />}
    {s > L(7) && <AbsoluteFill style={{ background: `rgba(10,8,6,${0.82 * prog(s, L(7), 0.3)})` }} />}
    {s > L(7) && <><Card x={300} y={380} w={560} h={300} t={L(7) + 0.6} from="left"><div style={{ padding: 36, textAlign: "center" }}>{big(<span style={{ color: "#1f7a3a" }}>STEADY FEE</span>, 60)}<div style={{ fontSize: 34, fontWeight: 800 }}>every year</div></div></Card>
      <div style={{ position: "absolute", left: 880, top: 470, width: 160, textAlign: "center" }}>{big("+", 110)}</div>
      <Card x={1060} y={380} w={560} h={300} t={T("bonus")} from="right"><div style={{ padding: 36, textAlign: "center" }}>{big(<span style={{ color: "#d36a1b" }}>BONUS</span>, 60)}<div style={{ fontSize: 34, fontWeight: 800 }}>when things go well</div></div></Card></>}
  </DarkStage>;
};
const S7D: React.FC = () => {
  const { s } = useSec(); const { L, T } = C7; const a = prog(s, T("fees") - 0.2, 0.8, eio), b = prog(s, T("profit", 3) - 0.2, 0.8, eio);
  return <DarkStage c1="#1a2a40" seed="b7d">
    <div style={{ position: "absolute", left: 0, top: 70, width: 1920, textAlign: "center" }}>{big("Last quarter (July–Sept 2026)", 54)}</div>
    <svg width={1920} height={1080} style={svgFull}><line x1={300} x2={1620} y1={600} y2={600} stroke="#cfd8ff" strokeWidth={4} />
      <rect x={560} y={600 - 300 * a} width={260} height={300 * a} fill="#2fc26b" stroke={S.ink} strokeWidth={5} /><text x={690} y={580 - 300 * a} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={64} fill="#76ff3a" opacity={a}>+6%</text>
      <text x={690} y={680} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={34} fill="#fff">STEADY FEES</text><text x={690} y={720} textAnchor="middle" fontFamily={S.bold} fontWeight={800} fontSize={24} fill="#cfd8ff">fee-related earnings</text>
      <rect x={1100} y={600} width={260} height={180 * b} fill="#ff3b30" stroke={S.ink} strokeWidth={5} /><text x={1230} y={570} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={64} fill="#ff6a5e" opacity={b}>−9%</text>
      <text x={1230} y={830} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={34} fill="#fff" opacity={b}>TOTAL PROFIT</text><text x={1230} y={870} textAnchor="middle" fontFamily={S.bold} fontWeight={800} fontSize={24} fill="#cfd8ff" opacity={b}>distributable earnings</text></svg>
    {s > T("fewer") && <Tag x={80} y={880} text="FEWER BIG DEALS" t={T("fewer")} cps={24} color={S.accent.gold} size={40} />}
    <Source text="Blackstone Q3 2026: fee-related earnings +6%, distributable earnings −9% to $1.72B · Source: Quartz / Blackstone results" t={L(8)} />
  </DarkStage>;
};
export const B07: React.FC = () => { const { L } = C7; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="b7a" a={0} b={L(4) - 0.15} outTr="whip"><S7A /></Shot>
  <Shot id="b7b" a={L(4) - 0.15} b={L(5) - 0.15} inTr="whip" outTr="whip"><S7B /></Shot>
  <Shot id="b7c" a={L(5) - 0.15} b={L(8) - 0.15} inTr="whip" outTr="zoom"><S7C /></Shot>
  <Shot id="b7d" a={L(8) - 0.15} b={B07_DUR + 1} inTr="zoom"><S7D /></Shot></AbsoluteFill>; };

// ================= CH8: the Hilton story =================
const C8 = chap(D8 as ChData); export const B08_DUR = dur(C8);
const Hotel: React.FC<{ dim?: number }> = ({ dim = 0 }) => <g>
  <rect x={-220} y={-560} width={440} height={560} fill="#d8d2c4" stroke={S.ink} strokeWidth={7} />
  {Array.from({ length: 30 }, (_, i) => <rect key={i} x={-190 + (i % 5) * 80} y={-530 + Math.floor(i / 5) * 80} width={50} height={50} fill={(i * 7) % 5 < 4 - dim * 4 ? "#ffd479" : "#3a4058"} stroke={S.ink} strokeWidth={3} />)}
  <rect x={-60} y={-90} width={120} height={90} fill="#6b4a2f" stroke={S.ink} strokeWidth={5} />
  <rect x={-170} y={-610} width={340} height={70} rx={10} fill="#1f3f7a" stroke={S.ink} strokeWidth={6} /><text y={-560} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={48} fill="#fff">HOTEL</text></g>;
const CH8X = (y: number) => 240 + (y - 2007) * 120; const CHV = (v: number) => 800 - v * 3.3;
const Val: [number, number][] = [[2007, 100], [2008, 62], [2009, 30], [2010, 34], [2011, 48], [2012, 62], [2013, 90], [2014, 110], [2015, 125], [2016, 132], [2017, 150], [2018, 160]];
const S8A: React.FC = () => {
  const { s } = useSec(); const { L, T } = C8; const dim = prog(s, L(3), 1.2);
  return <DarkStage c1="#2a2a44" seed="b8a">
    <svg width={1920} height={1080} style={svgFull}><g transform="translate(560,960)"><Hotel dim={dim} /></g>
      {s > L(3) && [0, 1, 2].map((i) => <g key={i} transform={`translate(${1300 + i * 160},${880}) rotate(-8)`} opacity={prog(s, L(3) + i * 0.2, 0.3)}><path d="M-60,0 L60,0 L80,-20 L-40,-20Z" fill="#9aa4b5" stroke={S.ink} strokeWidth={4} /><text y={-40} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={30} fill="#ff6a5e">GROUNDED</text></g>)}</svg>
    <Card x={1060} y={150} w={720} h={300} t={L(1) + 0.2} rot={2}><div style={{ padding: "28px 36px" }}><div style={{ fontSize: 30, fontWeight: 900, color: "#8a8a92" }}>2007 · BLACKSTONE BUYS</div>{big(<span style={{ color: "#1f3f7a" }}>Hilton hotels</span>, 70)}
      <div style={{ fontSize: 40, fontWeight: 900 }}>deal ≈ <span style={{ color: "#c8402f" }}>$26 billion</span></div></div></Card>
    {s > L(2) && <Slam x={1420} y={520} t={L(2)} text="2008 CRASH" size={84} color={S.accent.red} w={700} />}
  </DarkStage>;
};
const ValChart: React.FC<{ upTo: number }> = ({ upTo }) => { const pts = Val.filter(([y]) => y <= upTo + 0.001);
  const last = Val.find(([y]) => y > upTo); const extra: [number, number][] = last && pts.length ? [[upTo, pts[pts.length - 1][1] + (last[1] - pts[pts.length - 1][1]) * (upTo - pts[pts.length - 1][0])]] : [];
  const all = [...pts, ...extra];
  return <g><line x1={200} x2={1700} y1={800} y2={800} stroke="#cfd8ff" strokeWidth={4} />{[2007, 2009, 2011, 2013, 2015, 2018].map((y) => <text key={y} x={CH8X(y)} y={850} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={28} fill="#cfd8ff">{y}</text>)}
    <polyline points={all.map(([y, v]) => `${CH8X(y)},${CHV(v)}`).join(" ")} fill="none" stroke={S.accent.gold} strokeWidth={10} strokeLinejoin="round" />
    {all.length > 0 && <circle cx={CH8X(all[all.length - 1][0])} cy={CHV(all[all.length - 1][1])} r={16} fill="#fff" stroke={S.ink} strokeWidth={5} />}</g>; };
const S8B: React.FC = () => {
  const { s } = useSec(); const { L, T } = C8;
  const up = s < L(6) ? ip(s, [L(4) - 0.5, L(4) + 1.5], [2007, 2009]) : ip(s, [L(6), L(8) + 2], [2009, 2018]);
  return <DarkStage c1="#1a1e34" seed="b8b">
    <div style={{ position: "absolute", left: 70, top: 56 }}>{big("Value of the investment (illustrative shape)", 44, "#cfd8ff")}</div>
    <svg width={1920} height={1080} style={svgFull}><ValChart upTo={up} /></svg>
    {s > L(4) + 1 && s < L(6) && <Slam x={760} y={470} t={L(4) + 1} text="≈ −70%" size={110} color={S.accent.red} w={600} />}
    {s > L(5) && s < L(6) && <Card x={1050} y={200} w={640} h={200} t={L(5)} rot={3} bg="#f4f0e6"><div style={{ padding: 26, fontFamily: "Georgia, serif", fontSize: 46, fontWeight: 900, textAlign: "center" }}>"A DISASTER?"</div></Card>}
    {s > L(6) && s < T("eighteen") && <HandText x={960} y={150} text="Blackstone waited." t={L(6)} wps={3} size={60} align="center" color={S.accent.gold} />}
    {s > T("thirteen") && <Tag x={CH8X(2013) - 40} y={CHV(90) - 150} text="2013: BACK ON THE STOCK MARKET" t={T("thirteen")} cps={30} color={S.accent.green} size={32} />}
    {s > T("eighteen") && <Card x={1160} y={560} w={680} h={230} t={T("eighteen")} rot={-2}><div style={{ padding: "24px 32px" }}><div style={{ fontSize: 28, fontWeight: 900, color: "#8a8a92" }}>2018 · LAST SHARES SOLD · PROFIT</div>
      {big(<span style={{ color: "#1f7a3a" }}><Money from={0} to={14000000000} t={T("eighteen") + 0.5} t2={T("eighteen") + 2.8} /></span>, 60)}<div style={{ fontSize: 28, fontWeight: 800 }}>often called the biggest private-equity win ever</div></div></Card>}
    <Source text="Hilton: ~$26B deal (2007), written down ~70% in the crisis, IPO 2013, exit 2018 with ~$14B profit · Sources: Bloomberg, Oxford research" t={L(4)} />
  </DarkStage>;
};
const S8C: React.FC = () => {
  const { s } = useSec(); const { L } = C8;
  const lp = usePose2([{ t: 0, p: "ask" }, { t: L(10), p: "handsTable" }]); const np = usePose2([{ t: 0, p: "counterRest" }, { t: L(10), p: "fingerUp", stiff: 200 }]);
  const le = useExpr2([{ t: 0, e: "focused" }, { t: L(10) + 1, e: "happy" }]); const ne = useExpr2([{ t: 0, e: "smirk" }, { t: L(10), e: "focused" }]);
  return <AbsoluteFill><Cam keys={[{ t: 40, x: 960, y: 540, z: 1.1 }, { t: B08_DUR, x: 960, y: 540, z: 1.18 }]}><Kitchen id="b8c" lp={lp} np={np} le={le} ne={ne} table={<g transform="translate(960,770)"><Jar w={220} fill={0.7} label="BLACKSTONE" seed="b8c" /></g>} /></Cam>
    <Bubble x={660} y={170} t={L(9)} out={L(10) - 0.1} text="So the trick is… waiting?" w={520} />
    <Bubble x={1300} y={110} t={L(10)} text="Waiting — and enough money to survive the bad years." w={620} size={38} /></AbsoluteFill>;
};
export const B08: React.FC = () => { const { L } = C8; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="b8a" a={0} b={L(4) - 0.4} outTr="whip"><S8A /></Shot>
  <Shot id="b8b" a={L(4) - 0.4} b={L(9) - 0.15} inTr="whip" outTr="whip"><S8B /></Shot>
  <Shot id="b8c" a={L(9) - 0.15} b={B08_DUR + 1} inTr="whip"><S8C /></Shot></AbsoluteFill>; };

// ================= CH9: the exit door =================
const C9 = chap(D9 as ChData); export const B09_DUR = dur(C9);
const S9A: React.FC = () => {
  const { s } = useSec(); const { L } = C9;
  return <DarkStage c1="#232038" seed="b9a">
    <Slam x={960} y={60} t={L(0) + 0.8} text="PRIVATE" size={110} color={S.accent.gold} />
    <Card x={200} y={300} w={640} h={560} t={L(1)} from="left"><div style={{ padding: 40, textAlign: "center" }}><div style={{ fontSize: 30, fontWeight: 900, color: "#8a8a92" }}>STOCK MARKET</div>
      <div style={{ margin: "30px auto", width: 240, height: 140, borderRadius: 20, background: "#2fc26b", border: `5px solid ${S.ink}`, color: "#fff", fontSize: 60, fontWeight: 900, lineHeight: "140px" }}>SELL</div>{big(<span style={{ color: "#1f7a3a" }}>✔ in seconds</span>, 56)}</div></Card>
    <Card x={1080} y={300} w={640} h={560} t={L(2)} from="right"><div style={{ padding: 40, textAlign: "center" }}><div style={{ fontSize: 30, fontWeight: 900, color: "#8a8a92" }}>HALF AN APARTMENT BUILDING</div>
      <svg width={300} height={200}><rect x={60} y={20} width={90} height={170} fill="#e88a6e" stroke={S.ink} strokeWidth={5} /><rect x={160} y={40} width={90} height={150} fill="#e88a6e" stroke={S.ink} strokeWidth={5} strokeDasharray="12 8" opacity={0.5} /></svg>
      {big(<span style={{ color: "#c8402f" }}>⏳ not in seconds</span>, 52)}</div></Card>
  </DarkStage>;
};
const S9B: React.FC = () => {
  const { s, f } = useSec(); const { L, T } = C9;
  const surge = s > L(5) ? 1 : 0; const n = surge ? 22 : 9; const months = s > L(7) ? Math.min(12, Math.floor((s - L(7)) * 3.4) + 1) : 0; const ok = s > L(8);
  return <DarkStage c1="#2a1c38" seed="b9b">
    <svg width={1920} height={1080} style={svgFull}>
      <rect x={1460} y={260} width={120} height={600} fill="#1a1426" stroke="#cfd8ff" strokeWidth={6} /><rect x={1490} y={420} width={60} height={440} fill={ok ? "#2fc26b" : "#ffd479"} opacity={0.85} />
      <rect x={1420} y={190} width={240} height={70} rx={10} fill="#c8402f" stroke={S.ink} strokeWidth={5} /><text x={1540} y={238} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={40} fill="#fff">EXIT</text>
      {Array.from({ length: n }, (_, i) => { const x = 1380 - i * 56 - (i % 2) * 20 + (ok ? (s - L(8)) * 260 : Math.sin(f * 0.2 + i) * 3); const y = 860 + (i % 3) * 18;
        return x < 1500 && <g key={i} transform={`translate(${x},${y})`}><Person h={170 + (i % 4) * 12} c={PCOL[i % PCOL.length]} skin={SKINS[i % SKINS.length]} walk={ok ? s * 10 + i : 0} /></g>; })}
    </svg>
    {s > L(3) && <Card x={120} y={110} w={660} h={210} t={L(3) + 2} rot={-2}><div style={{ padding: "24px 32px" }}><div style={{ fontSize: 28, fontWeight: 900, color: "#8a8a92" }}>THE RULE</div>{big(<span style={{ color: "#2b2333" }}>only a little can leave at a time</span>, 44)}</div></Card>}
    {s > L(4) && <Card x={860} y={110} w={540} h={210} t={L(4)} rot={2}><div style={{ padding: "24px 32px" }}><div style={{ fontSize: 28, fontWeight: 900, color: "#8a8a92" }}>BREIT (REAL ESTATE FUND)</div>{big(<span style={{ color: "#c8402f" }}>2% / month</span>, 52)}<div style={{ fontSize: 34, fontWeight: 900 }}>5% / quarter</div></div></Card>}
    {s > L(5) && !ok && <Tag x={120} y={380} text="LATE 2022: TOO MANY WANT OUT" t={L(5)} cps={28} color={S.accent.red} size={38} />}
    {months > 0 && !ok && <div style={{ position: "absolute", left: 120, top: 470, fontFamily: S.bold, fontWeight: 900, fontSize: 64, color: "#fff" }}>Limited: <span style={{ color: S.accent.gold }}>{months} month{months > 1 ? "s" : ""}</span> in a row</div>}
    {ok && <Stamp x={700} y={520} t={L(8)} text="MAY 2024: EVERYONE PAID" color={S.accent.green} rot={-5} size={58} />}
    <Source text="BREIT limited withdrawals Dec 2022–2023 (12 months in a row); paid all requests from May 2024 · Sources: Bloomberg, InvestmentNews" t={L(4)} />
  </DarkStage>;
};
const S9C: React.FC = () => {
  const { s } = useSec(); const { L, T } = C9; const drop = prog(s, T("fast") - 0.2, 1.2, eio);
  return <DarkStage c1="#3a1c1c" seed="b9c">
    <HandText x={960} y={80} text="Why the limit?" t={L(9)} wps={3} size={70} align="center" color={S.accent.gold} />
    <svg width={1920} height={1080} style={svgFull}><g transform="translate(700,880)"><rect x={-160} y={-420} width={320} height={420} fill="#e88a6e" stroke={S.ink} strokeWidth={7} />{Array.from({ length: 15 }, (_, i) => <rect key={i} x={-130 + (i % 3) * 100} y={-390 + Math.floor(i / 3) * 76} width={60} height={50} fill="#fff7d6" stroke={S.ink} strokeWidth={3} />)}</g>
      <g transform={`translate(1000,${420 + drop * 120}) rotate(${-8 + drop * 18})`}><path d="M0,0 L50,-44 L330,-44 L330,44 L50,44Z" fill={drop > 0.5 ? "#ffd8d4" : "#fff"} stroke={S.ink} strokeWidth={6} /><circle cx={34} cy={0} r={10} fill={S.ink} />
        <text x={190} y={18} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={50} fill="#2b2333">{drop > 0.5 ? "$$ ↓" : "$$$$"}</text></g></svg>
    {s > T("fast") && <Stamp x={1350} y={720} t={T("fast") + 0.6} text="FIRE SALE" color={S.accent.red} rot={-8} size={70} />}
    {s > T("stayed") && <Tag x={1100} y={850} text="HURTS THE PEOPLE WHO STAYED" t={T("stayed")} cps={28} color={S.accent.gold} size={36} />}
  </DarkStage>;
};
const S9D: React.FC = () => {
  const { s } = useSec(); const { L } = C9; const r = prog(s, L(12) + 0.5, 1.2, eio);
  return <DarkStage c1="#1a2a40" seed="b9d">
    <div style={{ position: "absolute", left: 70, top: 56 }}>{big(<>2026 · its <span style={{ color: "#ff8a7a" }}>private lending</span> fund (BCRED)</>, 50)}</div>
    <svg width={1920} height={1080} style={svgFull}><line x1={400} x2={1520} y1={860} y2={860} stroke="#cfd8ff" strokeWidth={4} />
      <rect x={760} y={860 - 600 * r} width={400} height={600 * r} fill="#ff6a5e" stroke={S.ink} strokeWidth={6} />
      <text x={960} y={840 - 600 * r} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={70} fill="#fff" opacity={r}>≈ 10% asked</text>
      {s > L(13) && <g opacity={prog(s, L(13), 0.3)}><line x1={600} x2={1320} y1={560} y2={560} stroke={S.accent.gold} strokeWidth={8} strokeDasharray="22 14" /><text x={1340} y={572} fontFamily={S.bold} fontWeight={900} fontSize={44} fill={S.accent.gold}>LIMIT 5%</text></g>}
      <text x={960} y={910} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={30} fill="#cfd8ff">withdrawal requests in one quarter (Q2 2026)</text></svg>
    {s > L(14) && <Stamp x={480} y={380} t={L(14)} text="SAID IT WOULD PAY ALL" color={S.accent.green} rot={-6} size={50} />}
    <Source text="BCRED (~$82B): requests 7.9% Q1 and ~10% Q2 2026 vs 5% quarterly cap; Blackstone said it would meet them · Sources: CNBC, Motley Fool" t={L(12)} />
  </DarkStage>;
};
const S9E: React.FC = () => {
  const { s } = useSec(); const { L } = C9;
  const lp = usePose2([{ t: 0, p: "shrug" }, { t: L(16), p: "handsTable" }]); const np = usePose2([{ t: 0, p: "counterRest" }, { t: L(16), p: "thumbsUp", stiff: 200 }, { t: L(18), p: "explain" }]);
  const le = useExpr2([{ t: 0, e: "worried" }, { t: L(16), e: "focused" }]); const ne = useExpr2([{ t: 0, e: "neutral" }, { t: L(16), e: "happy" }]);
  return <AbsoluteFill><Cam keys={[{ t: 62, x: 820, y: 520, z: 1.3 }, { t: L(16), x: 960, y: 540, z: 1.05 }]}><Kitchen id="b9e" lp={lp} np={np} le={le} ne={ne} /></Cam>
    <Bubble x={720} y={140} t={L(15)} out={L(16) - 0.1} text="So it's not broken… but you can't always leave when you want." w={640} size={38} />
    {s > L(18) && <AbsoluteFill style={{ background: `rgba(8,8,18,${0.78 * prog(s, L(18), 0.3)})` }} />}
    {s > L(18) && <><Slam x={960} y={300} t={L(18)} text="HIGHER POSSIBLE RETURNS" size={76} color={S.accent.green} w={1400} /><Slam x={960} y={480} t={L(18) + 1.4} text="NARROW EXIT DOOR" size={76} color={S.accent.red} w={1400} /></>}
  </AbsoluteFill>;
};
export const B09: React.FC = () => { const { L } = C9; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="b9a" a={0} b={L(3) - 0.15} outTr="whip"><S9A /></Shot>
  <Shot id="b9b" a={L(3) - 0.15} b={L(9) - 0.15} inTr="whip" outTr="whip"><S9B /></Shot>
  <Shot id="b9c" a={L(9) - 0.15} b={L(11) - 0.15} inTr="whip" outTr="whip"><S9C /></Shot>
  <Shot id="b9d" a={L(11) - 0.15} b={L(15) - 0.15} inTr="whip" outTr="whip"><S9D /></Shot>
  <Shot id="b9e" a={L(15) - 0.15} b={B09_DUR + 1} inTr="whip"><S9E /></Shot></AbsoluteFill>; };
