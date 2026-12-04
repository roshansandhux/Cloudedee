// Cold open, Ch1 how we got here, Ch2 the hearing
import React from "react";
import { AbsoluteFill, Easing } from "remotion";
import { Cam, prog, S, Shot, useSec } from "../../styles/stickstory/core";
import { usePose2, useExpr2 } from "../../styles/stickstory/rig2";
import { GpuChip, HandText, Sparkle, Tag } from "../../styles/stickstory/fx";
import { big, Card, chap, ChData, Claim, DarkStage, GOLD, HearingRoom, ip, LineChart, LivingRoom, NV, PhoneChart, RED, Sil, Slam, Source, Stamp, svgFull, TvHearing, TvTicker, WitnessCU } from "./NKit";
import D0 from "./ch/n00.json"; import D1 from "./ch/n01.json"; import D2 from "./ch/n02.json";
export const dur = (C: { END: number }, pad = 0.9) => Math.ceil((C.END + pad) * 10) / 10;

// ================= COLD OPEN =================
const C0 = chap(D0 as ChData); export const N00_DUR = dur(C0);
const S0A: React.FC = () => { const { s } = useSec(); const { L, T } = C0;
  return <><Cam keys={[{ t: 0, x: 960, y: 560, z: 1.0 }, { t: L(1), x: 960, y: 640, z: 1.25 }]}><HearingRoom id="n0a" /></Cam><>
    <Tag x={90} y={90} text="DECEMBER 3, 2026 · U.S. SENATE" t={0.4} cps={30} color={GOLD} size={44} />
    {s > T("chip") && <div style={{ position: "absolute", left: 1300, top: 250, opacity: prog(s, T("chip"), 0.3) }}><svg width={300} height={300} style={svgFull}><g transform={`translate(150,150) scale(${0.6 * prog(s, T("chip"), 0.4, Easing.out(Easing.back(2)))})`}><GpuChip w={300} label="AI" /></g></svg></div>}
    {s > T("CEO") && <Tag x={700} y={700} text="NVIDIA CEO" sub="the witness (shown as a silhouette)" t={T("CEO")} cps={24} color={NV} size={46} />}
    <Source text="Senate Banking Committee hearing, Dec 3 2026 · Sources: CBS News, CNBC, NPR · all people shown as silhouettes" t={0.5} />
  </></>; };
const S0B: React.FC = () => { const { s } = useSec(); const { L } = C0;
  return <DarkStage c1="#2a1d3a" seed="n0b">
    <svg width={1920} height={1080} style={svgFull}>
      <g transform="translate(560,560)" opacity={prog(s, L(1), 0.3)}>
        <circle r={220} fill="#fffef6" stroke={S.ink} strokeWidth={14} /><circle r={200} fill="none" stroke="#ddd" strokeWidth={4} />
        <path d={`M0,0 L0,-200 A200,200 0 ${ip(s, [L(1), L(2)], [0, 0.75]) > 0.5 ? 1 : 0},1 ${200 * Math.sin(ip(s, [L(1), L(2)], [0, 0.75]) * Math.PI * 2)},${-200 * Math.cos(ip(s, [L(1), L(2)], [0, 0.75]) * Math.PI * 2)}Z`} fill="rgba(255,59,48,0.35)" />
        <line x1={0} y1={0} x2={0} y2={-150} stroke={S.ink} strokeWidth={12} strokeLinecap="round" transform={`rotate(${ip(s, [L(1), L(2)], [0, 270])})`} />
        <line x1={0} y1={0} x2={0} y2={-110} stroke={S.ink} strokeWidth={16} strokeLinecap="round" transform={`rotate(${ip(s, [L(1), L(2)], [0, 90])})`} /><circle r={14} fill={S.ink} />
      </g>
      {s > L(2) - 0.2 && <g transform="translate(1380,980)" opacity={prog(s, L(2) - 0.2, 0.3)}><Sil h={520} c="#0b0d13" rim="#ffd79a" arm={0} />
        <g transform={`translate(110,-300) rotate(${-30 + 30 * prog(s, L(2) - 0.2, 0.4)})`}><path d="M0,0 L40,-160" stroke="#0b0d13" strokeWidth={46} strokeLinecap="round" /><ellipse cx={46} cy={-188} rx={30} ry={40} fill="#0b0d13" stroke="#ffd79a" strokeOpacity={0.5} strokeWidth={4} /></g></g>}
    </svg>
    <Slam x={560} y={820} t={L(1)} text="3 HOURS" size={110} color={GOLD} w={800} />
    {s > L(2) && <Stamp x={1380} y={250} t={L(2)} text="UNDER OATH" size={84} />}
  </DarkStage>; };
const S0C: React.FC = () => { const { s } = useSec(); const { L } = C0;
  return <><Cam keys={[{ t: L(3), x: 960, y: 540, z: 1.0 }, { t: L(5), x: 960, y: 500, z: 1.15 }]}><WitnessCU id="n0c" heat={ip(s, [L(4), L(4) + 0.5], [0, 1])} /></Cam>
    {s < L(4) && <Tag x={90} y={90} text="FIRST TIME IN PUBLIC" sub="admissions under oath" t={L(3) + 0.2} cps={26} color={GOLD} size={46} />}
    {s > L(4) && <Slam x={960} y={150} t={L(4)} text="“MISLEADING INVESTORS”" size={80} color={RED} w={1500} />}
    {s > L(4) && <Claim x={1020} y={560} t={L(4) + 0.6} text="A SENATOR'S ACCUSATION · NOT PROVEN" />}
  </>; };
const S0D: React.FC = () => { const { s } = useSec(); const { L } = C0;
  const pts = [{ l: "open", v: 0 }, { l: "", v: -1.6 }, { l: "low", v: -3.7, hi: true }, { l: "", v: -2.2 }, { l: "", v: -1.4 }, { l: "close", v: -1.0, hi: true }];
  return <DarkStage c1="#1a2440" seed="n0d">
    <svg width={1920} height={1080} style={svgFull}><LineChart x={260} y={260} w={1400} h={520} pts={pts} vmin={-4} vmax={0.5} t={L(5)} t2={L(5) + 2.2} fmt={(v) => `${v.toFixed(1)}%`} yl="NVDA on hearing day · simplified path" /></svg>
    {s > L(5) + 1.0 && <Slam x={1450} y={330} t={L(5) + 1.0} text="low ≈ −3.7%" size={64} color={RED} w={600} />}
    {s > L(5) + 2.0 && <Slam x={1450} y={430} t={L(5) + 2.0} text="close ≈ −1%" size={64} color={GOLD} w={600} />}
    <Source text="Intraday low ≈ −3.7%, close ≈ −1% (Fox News, Investing.com via reports) · line is simplified, not exact ticks" t={L(5)} />
  </DarkStage>; };
const S0E: React.FC = () => { const { s } = useSec(); const { L, T } = C0;
  const mp = usePose2([{ t: 0, p: "sofa" }, { t: L(6) + 0.3, p: "tvPoint" }, { t: L(7) + 0.2, p: "thinkChin" }]); const me = useExpr2([{ t: 0, e: "focused" }, { t: L(6) + 0.4, e: "worried" }, { t: L(7) + 0.3, e: "focused" }]);
  const items = [{ w: "happened", l: "WHAT HAPPENED", c: "#2c6fb3" }, { w: "said", l: "WHAT WAS SAID", c: "#c8402f" }, { w: "mean", l: "WHAT IT MEANS FOR YOU", c: "#2c9e55" }];
  return <Cam keys={[{ t: L(6), x: 960, y: 540, z: 1.0 }, { t: L(7), x: 1000, y: 520, z: 1.08 }]}><LivingRoom id="n0e" mp={mp} me={me} tv={s > L(6) + 0.6 ? <TvTicker pct={-1.0} /> : <TvHearing />} />
    {s > T("index") && <Tag x={1000} y={120} text="INDEX FUNDS HOLD IT TOO" t={T("index")} cps={30} color={GOLD} size={40} />}
    {items.map((it, i) => <Card key={i} x={130 + i * 580} y={720} w={540} h={130} t={T(it.w)} bg={it.c} from="up"><div style={{ color: "#fff", fontSize: 42, fontWeight: 900, textAlign: "center", lineHeight: "120px" }}>{it.l}</div></Card>)}
    <Source text="Maya is an illustrative investor, not a real person" t={L(6)} />
  </Cam>; };
export const N00: React.FC = () => { const { L } = C0; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="n0a" a={0} b={L(1) - 0.15} outTr="whip"><S0A /></Shot>
  <Shot id="n0b" a={L(1) - 0.15} b={L(3) - 0.15} inTr="whip" outTr="zoom"><S0B /></Shot>
  <Shot id="n0c" a={L(3) - 0.15} b={L(5) - 0.15} inTr="zoom" outTr="whip"><S0C /></Shot>
  <Shot id="n0d" a={L(5) - 0.15} b={L(6) - 0.2} inTr="whip" outTr="whip"><S0D /></Shot>
  <Shot id="n0e" a={L(6) - 0.2} b={N00_DUR + 1} inTr="whip"><S0E /></Shot></AbsoluteFill>; };

// ================= CH1: how we got here =================
const C1 = chap(D1 as ChData); export const N01_DUR = dur(C1);
const S1A: React.FC = () => { const { s } = useSec(); const { L, T } = C1;
  // map-ish: USA -> Singapore -> China (abstract, no borders)
  const P = { us: [330, 560], sg: [1180, 760], cn: [1520, 420] };
  return <DarkStage c1="#14304a" seed="n1a">
    <svg width={1920} height={1080} style={svgFull}>
      {Object.entries(P).map(([k, [x, y]], i) => { const t = [L(0), L(1), L(2)][i]; return s > t && <g key={k} transform={`translate(${x},${y}) scale(${prog(s, t, 0.4, Easing.out(Easing.back(1.8)))})`}>
        <circle r={110} fill={["#2c6fb3", "#d98a2b", "#b8342b"][i]} stroke={S.ink} strokeWidth={8} opacity={0.9} /><circle r={130} fill="none" stroke="#fff" strokeOpacity={0.25} strokeWidth={4} strokeDasharray="10 12" />
        <text y={14} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={k === "sg" ? 34 : 44} fill="#fff">{["U.S.", "SINGAPORE", "CHINA"][i]}</text></g>; })}
      {s > L(1) + 0.6 && <path d={`M${P.us[0] + 110},${P.us[1] + 40} Q760,${860} ${P.sg[0] - 110},${P.sg[1]}`} stroke="#fff" strokeWidth={6} fill="none" strokeDasharray="1400" strokeDashoffset={1400 * (1 - prog(s, L(1) + 0.6, 0.8))} opacity={0.6} />}
      {s > L(2) && <path d={`M${P.sg[0] + 80},${P.sg[1] - 80} Q1460,640 ${P.cn[0] - 40},${P.cn[1] + 100}`} stroke={RED} strokeWidth={8} fill="none" strokeDasharray="20 14" opacity={prog(s, L(2), 0.5)} />}
      {s > L(2) && <text x={1440} y={640} fontFamily={S.hand} fontWeight={700} fontSize={70} fill={RED} opacity={prog(s, L(2) + 0.3, 0.4)}>?</text>}
      {s > L(2) && <g transform={`translate(${P.cn[0] + 80},${P.cn[1] - 110}) scale(${prog(s, L(2) + 0.3, 0.3)})`}><rect x={-30} y={-10} width={60} height={50} rx={8} fill={GOLD} stroke={S.ink} strokeWidth={5} /><path d="M-18,-10 L-18,-30 Q0,-52 18,-30 L18,-10" stroke={S.ink} strokeWidth={8} fill="none" /></g>}
    </svg>
    {s > L(1) && <Tag x={1000} y={900} text="MEGASPEED" sub="Singapore-based company" t={L(1)} cps={24} color="#d98a2b" size={46} />}
    {s > L(2) && <Tag x={1240} y={160} text="RESTRICTED CHIPS" sub="advanced AI chips need U.S. permission" t={L(2) + 0.4} cps={30} color={RED} size={38} />}
    {s > L(3) && <AbsoluteFill style={{ background: `rgba(8,10,20,${0.8 * prog(s, L(3), 0.3)})` }} />}
    <Card x={460} y={260} w={1000} h={460} t={L(3)} from="up"><div style={{ padding: 40, textAlign: "center" }}><div style={{ fontSize: 30, fontWeight: 900, color: "#8a8a92" }}>REUTERS REPORT · INTERNAL DOCUMENTS</div>
      {big(<span style={{ color: "#b8342b" }}>≈ $13.3 BILLION</span>, 110)}<div style={{ fontSize: 36, fontWeight: 800, marginTop: 10 }}>in contracts for export-controlled<br />Nvidia hardware</div></div></Card>
    {s > L(4) && <Stamp x={960} y={790} t={L(4)} text="MEGASPEED DENIES WRONGDOING" size={50} color="#2c9e55" rot={-4} />}
    <Source text="Sources: Reuters (via Decrypt), NPR, PBS · claims about Megaspeed are allegations; Megaspeed denies wrongdoing · map is schematic" t={L(0)} />
  </DarkStage>; };
const S1B: React.FC = () => { const { s } = useSec(); const { L, T } = C1;
  return <DarkStage c1="#3a2030" seed="n1b">
    {s < L(6) + 0.2 && <HandText x={960} y={440} text="November: it got personal." t={L(5) + 0.1} wps={6} size={90} align="center" glow="#ff7ab0" />}
    <Card x={360} y={170} w={1200} h={560} t={L(6)} rot={-1.5} from="up"><div style={{ padding: "36px 50px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, fontWeight: 800, color: "#7a7a84" }}><span>To: All employees</span><span>Nov 8, 2026</span></div>
      <div style={{ height: 3, background: "#ddd", margin: "16px 0 30px" }} />
      <div style={{ fontFamily: S.hand, fontSize: 70, fontWeight: 700, color: "#2b2333", textAlign: "center", marginTop: 40 }}>“I was unfaithful to my wife.”</div>
      <div style={{ fontSize: 28, fontWeight: 800, color: "#7a7a84", textAlign: "right", marginTop: 70 }}>— Jensen Huang, letter to staff (as reported)</div></div></Card>
    {s > L(7) && <Tag x={460} y={790} text="REPORTS LINKED IT TO A FORMER MEGASPEED EXECUTIVE" t={L(7)} cps={40} color="#d98a2b" size={38} />}
    <Source text="Sources: ABC News timeline, Fox Business timeline" t={L(6)} />
  </DarkStage>; };
const S1C: React.FC = () => { const { s } = useSec(); const { L, T } = C1;
  const pts = [{ l: "Nov 11", v: 0 }, { l: "", v: -6 }, { l: "low", v: -14, hi: true }, { l: "", v: -8 }, { l: "close", v: -4.3, hi: true }];
  return <DarkStage c1="#2a1420" seed="n1c">
    <Stamp x={480} y={180} t={L(8) + 0.2} text="RESIGNED" size={110} />
    <div style={{ position: "absolute", left: 360, top: 270, opacity: prog(s, L(8), 0.3) }}>{big("NOV 12", 70, "#fff")}</div>
    <svg width={1920} height={1080} style={svgFull}><LineChart x={900} y={300} w={860} h={460} pts={pts} vmin={-15} vmax={1} t={L(9)} t2={L(9) + 3} fmt={(v) => `${Math.round(v)}%`} yl="NVDA on Nov 12 · simplified" /></svg>
    {s > T("fourteen") && <Slam x={480} y={390} t={T("fourteen")} text="−14% at worst" size={56} color={RED} w={600} />}
    {s > T("closed") && <Slam x={480} y={460} t={T("closed")} text="close: −4.3%" size={56} color={GOLD} w={600} />}
    {s > L(10) && <Card x={160} y={580} w={640} h={260} t={L(10)} from="left"><div style={{ padding: 34 }}><div style={{ fontSize: 26, fontWeight: 900, color: "#8a8a92" }}>INTERIM CEO</div>{big(<span style={{ color: "#2b2333" }}>Colette Kress</span>, 64)}<div style={{ fontSize: 28, fontWeight: 800, marginTop: 8 }}>Nvidia's chief financial officer</div></div></Card>}
    <Source text="Sources: CNBC (close −4.34%), CoinDesk (intraday up to −14%), Nvidia SEC 8-K · chart path simplified" t={L(8)} />
  </DarkStage>; };
const S1D: React.FC = () => { const { s } = useSec(); const { L, T } = C1;
  const days = Array.from({ length: 12 }, (_, i) => 12 + i);
  const cur = Math.floor(ip(s, [L(11), L(11) + 1.6], [0, 11]));
  return <DarkStage c1="#1d3a2a" seed="n1d">
    <svg width={1920} height={1080} style={svgFull}>
      {days.map((d, i) => <g key={d} transform={`translate(${250 + (i % 6) * 240},${200 + Math.floor(i / 6) * 220})`} opacity={s > L(11) ? 1 : 0.3}>
        <rect x={-90} y={-80} width={180} height={170} rx={14} fill={i <= cur && s > L(11) ? (i === 11 ? "#2c9e55" : "#fffef6") : "#4a4a52"} stroke={S.ink} strokeWidth={5} />
        <rect x={-90} y={-80} width={180} height={40} rx={10} fill={i === 11 && i <= cur ? "#1d6e3a" : "#c8402f"} /><text y={-50} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={22} fill="#fff">NOV</text>
        <text y={50} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={64} fill={i === 11 && i <= cur ? "#fff" : "#2b2333"}>{d}</text>
        {i < 11 && i <= cur && s > L(11) && <path d="M-50,-20 L50,70 M50,-20 L-50,70" stroke={RED} strokeWidth={8} opacity={0.6} />}</g>)}
    </svg>
    {s > L(12) && <Stamp x={1600} y={560} t={L(12)} text="REINSTATED" size={70} color="#2c9e55" rot={-8} />}
    {s > L(12) && <Tag x={250} y={720} text="BOARD VOTE: UNANIMOUS" sub="Nov 23, 2026 · Nvidia SEC filing" t={L(12) + 0.3} cps={30} color={S.accent.green} size={46} />}
    {s > L(13) && <AbsoluteFill style={{ background: `rgba(5,8,15,${0.85 * prog(s, L(13), 0.4)})` }} />}
    {s > L(13) && <HandText x={960} y={430} text="…and then: the Senate." t={L(13) + 0.3} wps={4} size={90} align="center" glow={GOLD} />}
    <Source text="Source: Nvidia Form 8-K (Nov 23, 2026) · Fox News, ABC News timelines" t={L(11)} />
  </DarkStage>; };
export const N01: React.FC = () => { const { L } = C1; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="n1a" a={0} b={L(5) - 0.15} outTr="whip"><S1A /></Shot>
  <Shot id="n1b" a={L(5) - 0.15} b={L(8) - 0.15} inTr="whip" outTr="whip"><S1B /></Shot>
  <Shot id="n1c" a={L(8) - 0.15} b={L(11) - 0.2} inTr="whip" outTr="zoom"><S1C /></Shot>
  <Shot id="n1d" a={L(11) - 0.2} b={N01_DUR + 1} inTr="zoom"><S1D /></Shot></AbsoluteFill>; };

// ================= CH2: the hearing =================
const C2 = chap(D2 as ChData); export const N02_DUR = dur(C2);
const S2A: React.FC = () => { const { s } = useSec(); const { L } = C2;
  return <><Cam keys={[{ t: 0, x: 960, y: 520, z: 1.15 }, { t: L(2), x: 960, y: 560, z: 1.0 }]}><HearingRoom id="n2a" /></Cam>
    <Tag x={90} y={90} text="SENATE BANKING COMMITTEE" sub="Washington, D.C. · Dec 3, 2026" t={0.3} cps={30} color={GOLD} size={50} />
    <Card x={1180} y={300} w={620} h={300} t={L(1)} from="right" out={L(2) - 0.3}><div style={{ padding: 30 }}><div style={{ fontSize: 26, fontWeight: 900, color: "#8a8a92" }}>EARLIER THAT WEEK (REPORTS)</div>
      {big(<span style={{ color: "#2b2333" }}>Closed-door</span>, 64)}<div style={{ fontSize: 30, fontWeight: 800, marginTop: 6 }}>interview with House committees</div><svg width={80} height={80} style={{ marginTop: 6 }}><rect x={14} y={34} width={52} height={40} rx={8} fill={GOLD} stroke={S.ink} strokeWidth={5} /><path d="M24,34 L24,22 Q40,0 56,22 L56,34" stroke={S.ink} strokeWidth={7} fill="none" /></svg></div></Card>
    <Source text="Sources: CNBC, Decrypt, Yahoo Finance" t={0.5} />
  </>; };
const S2B: React.FC = () => { const { s } = useSec(); const { L, T } = C2;
  const chips = [{ w: "public", l: "PUBLIC" }, { w: "camera", l: "ON CAMERA" }, { w: "oath", l: "UNDER OATH" }];
  return <><Cam keys={[{ t: L(2), x: 960, y: 540, z: 1.0 }, { t: L(5), x: 960, y: 520, z: 1.1 }]}><WitnessCU id="n2b" heat={ip(s, [L(4), L(4) + 0.4], [0, 1])} /></Cam>
    {chips.map((c, i) => s > T(c.w) && <div key={i} style={{ position: "absolute", left: 120 + i * 580, top: 120, width: 520, textAlign: "center", transform: `scale(${prog(s, T(c.w), 0.3, Easing.out(Easing.back(2)))})`, background: i === 2 ? S.accent.red : "rgba(10,12,22,0.88)", border: `4px solid ${i === 2 ? "#fff" : GOLD}`, borderRadius: 14, fontFamily: S.bold, fontWeight: 900, fontSize: 54, color: "#fff", padding: "14px 0" }}>{c.l}</div>)}
    {s > L(3) && <Slam x={960} y={300} t={L(3)} text="≈ 3 HOURS" size={100} color={GOLD} w={800} out={L(4) - 0.1} />}
    {s > L(4) && <Tag x={560} y={320} text="BOTH PARTIES · TOUGH QUESTIONS" t={L(4)} cps={30} color={S.accent.red} size={50} />}
  </>; };
const S2C: React.FC = () => { const { s } = useSec(); const { L } = C2;
  const M = [{ l: "SMUGGLING", c: "#b8342b" }, { l: "PERSONAL", c: "#9b4fb0" }, { l: "CREDIBILITY", c: "#d98a2b" }, { l: "WASHINGTON", c: "#2c6fb3" }];
  return <DarkStage c1="#1d1a2e" seed="n2c">
    <HandText x={960} y={120} text="The 4 biggest moments" t={L(5)} wps={5} size={80} align="center" glow={GOLD} />
    {M.map((m, i) => <Card key={i} x={110 + i * 435} y={360} w={400} h={420} t={L(5) + 0.3 + i * 0.25} bg={m.c} from="up"><div style={{ color: "#fff", textAlign: "center", paddingTop: 60 }}>{big(`${i + 1}`, 160)}<div style={{ fontSize: 44, fontWeight: 900, marginTop: 30 }}>{m.l}</div></div></Card>)}
  </DarkStage>; };
export const N02: React.FC = () => { const { L } = C2; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="n2a" a={0} b={L(2) - 0.15} outTr="zoom"><S2A /></Shot>
  <Shot id="n2b" a={L(2) - 0.15} b={L(5) - 0.15} inTr="zoom" outTr="whip"><S2B /></Shot>
  <Shot id="n2c" a={L(5) - 0.15} b={N02_DUR + 1} inTr="whip"><S2C /></Shot></AbsoluteFill>; };
