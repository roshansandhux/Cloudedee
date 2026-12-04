// Ch7 market reaction, Ch8 what it means, Ch9 three scenarios, Ch10 what you can do, outro
import React from "react";
import { AbsoluteFill, Easing } from "remotion";
import { Cam, prog, S, Shot, useSec } from "../../styles/stickstory/core";
import { usePose2, useExpr2 } from "../../styles/stickstory/rig2";
import { GpuChip, HandText, Sparkle, Tag } from "../../styles/stickstory/fx";
import { big, Box, Card, chap, ChData, DarkStage, GOLD, ip, LineChart, LivingRoom, NV, PhoneChart, RED, Sil, Slam, Source, Stamp, svgFull, TvHearing, TvTicker } from "./NKit";
import { dur } from "./N1";
import { Pt } from "./N2";
import D7 from "./ch/n07.json"; import D8 from "./ch/n08.json"; import D9 from "./ch/n09.json"; import D10 from "./ch/n10.json"; import D11 from "./ch/n11.json";

// ================= CH7: market reaction =================
const C7 = chap(D7 as ChData); export const N07_DUR = dur(C7);
const S7A: React.FC = () => { const { s } = useSec(); const { L } = C7;
  const pts = [{ l: "open", v: 0 }, { l: "", v: -1.8 }, { l: "low", v: -3.7, hi: true }, { l: "", v: -2.4 }, { l: "", v: -1.5 }, { l: "close", v: -1.0, hi: true }];
  return <DarkStage c1="#1a2440" seed="n7a">
    <HandText x={960} y={70} text="How did the market react?" t={0.1} wps={6} size={70} align="center" glow={GOLD} />
    <svg width={1920} height={1080} style={svgFull}><LineChart x={260} y={260} w={1100} h={520} pts={pts} vmin={-4} vmax={0.5} t={L(1) - 0.3} t2={L(2) + 1.5} fmt={(v) => `${v.toFixed(1)}%`} yl="NVDA · Dec 3, 2026 · simplified path" /></svg>
    {s > L(1) + 1.5 && <Slam x={1620} y={300} t={L(1) + 1.5} text="−3.7%" size={90} color={RED} w={500} sub="at the worst point" />}
    {s > L(2) + 1 && <Slam x={1620} y={540} t={L(2) + 1} text="≈ −1%" size={90} color={GOLD} w={500} sub="at the close (most reports)" />}
    <Source text="Sources: Fox News, Investing.com, Yahoo Finance live blog · one outlet reported a −3% close; most reported ≈ −1% · path simplified" t={L(1)} />
  </DarkStage>; };
const S7B: React.FC = () => { const { s } = useSec(); const { L } = C7;
  const bars = [{ l: "DEC 2", sub: "day before", v: 3.2, t: L(3) + 0.2, c: "#d98a2b" }, { l: "DEC 3", sub: "hearing day", v: 1.0, t: L(3) + 0.8, c: GOLD }, { l: "NOV 12", sub: "resignation day", v: 4.34, t: L(4) + 0.4, c: RED }];
  return <DarkStage c1="#22182a" seed="n7b">
    <HandText x={960} y={90} text="Daily close, compared" t={L(3)} wps={6} size={64} align="center" />
    <svg width={1920} height={1080} style={svgFull}>
      <line x1={260} x2={1660} y1={300} y2={300} stroke="#fff" strokeWidth={5} opacity={0.6} />
      {bars.map((b, i) => { const p = prog(s, b.t, 0.7); return s > b.t && <g key={i} transform={`translate(${460 + i * 500},300)`}>
        <rect x={-120} y={0} width={240} height={b.v * 110 * p} rx={10} fill={b.c} stroke={S.ink} strokeWidth={6} />
        <text y={b.v * 110 * p + 70} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={60} fill="#fff">−{(b.v * p).toFixed(1)}%</text>
        <text y={-70} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={46} fill="#fff">{b.l}</text><text y={-30} textAnchor="middle" fontFamily={S.bold} fontWeight={800} fontSize={26} fill="#cfd8ff">{b.sub}</text></g>; })}
    </svg>
    <Source text="Sources: reports of Dec 2 drop (≈ −3.2%), Fox News/Investing.com (Dec 3 ≈ −1%), CNBC (Nov 12 −4.34%)" t={L(3)} />
  </DarkStage>; };
const S7C: React.FC = () => { const { s } = useSec(); const { L, T } = C7;
  const mp = usePose2([{ t: 0, p: "sofa" }, { t: T("flinched"), p: "recoil", stiff: 200 }, { t: T("panic"), p: "sofa" }, { t: L(6), p: "shrug" }, { t: L(7) + 0.5, p: "thinkChin" }]);
  const me = useExpr2([{ t: 0, e: "focused" }, { t: T("flinched"), e: "shock" }, { t: T("panic"), e: "smirk" }, { t: L(7), e: "focused" }]);
  const h = prog(s, L(7) + 1, 1), b = prog(s, T("business", 1) + 0.2, 1);
  return <><Cam keys={[{ t: L(5), x: 1050, y: 520, z: 1.12 }, { t: L(7), x: 960, y: 540, z: 1.0 }]}><LivingRoom id="n7c" mp={mp} me={me} tv={<TvTicker pct={-1.0} />} /></Cam>
    {s > T("flinched") && s < L(6) && <Slam x={1260} y={120} t={T("flinched")} text="FLINCHED…" size={80} color={GOLD} w={700} />}
    {s > T("panic") && s < L(6) && <Slam x={1260} y={230} t={T("panic")} text="…NOT PANICKED" size={80} color={NV} w={800} />}
    {s > L(6) && s < L(7) && <Slam x={1260} y={150} t={L(6)} text="WHY?" size={120} color="#fff" w={600} />}
    {s > L(7) && <div style={{ position: "absolute", left: 100, top: 640, width: 760, background: "rgba(10,12,22,0.9)", borderRadius: 18, border: `4px solid ${GOLD}`, padding: 26, fontFamily: S.bold, color: "#fff", opacity: prog(s, L(7), 0.3) }}>
      <div style={{ fontSize: 32, fontWeight: 900 }}>HEADLINES CHANGED</div><div style={{ height: 30, background: "#333", borderRadius: 15, marginTop: 8 }}><div style={{ width: `${h * 95}%`, height: 30, background: RED, borderRadius: 15 }} /></div>
      <div style={{ fontSize: 32, fontWeight: 900, marginTop: 18 }}>BUSINESS CHANGED</div><div style={{ height: 30, background: "#333", borderRadius: 15, marginTop: 8 }}><div style={{ width: `${b * 12}%`, height: 30, background: NV, borderRadius: 15 }} /></div>
      <div style={{ fontSize: 20, fontWeight: 800, color: "rgba(255,255,255,0.6)", marginTop: 12 }}>so far · illustration, not a measurement</div></div>}
  </>; };
export const N07: React.FC = () => { const { L } = C7; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="n7a" a={0} b={L(3) - 0.15} outTr="whip"><S7A /></Shot>
  <Shot id="n7b" a={L(3) - 0.15} b={L(5) - 0.15} inTr="whip" outTr="zoom"><S7B /></Shot>
  <Shot id="n7c" a={L(5) - 0.15} b={N07_DUR + 1} inTr="zoom"><S7C /></Shot></AbsoluteFill>; };

// ================= CH8: what it means =================
const C8 = chap(D8 as ChData); export const N08_DUR = dur(C8);
const Rack: React.FC<{ glow: number }> = ({ glow }) => { const { f } = useSec(); return <g>
  <rect x={-90} y={-300} width={180} height={300} rx={10} fill="#22262e" stroke={S.ink} strokeWidth={6} />
  {Array.from({ length: 8 }, (_, i) => <g key={i}><rect x={-76} y={-288 + i * 36} width={152} height={28} rx={4} fill="#343a46" />{[0, 1, 2].map((j) => <circle key={j} cx={-60 + j * 14} cy={-274 + i * 36} r={4} fill={(f + i * 7 + j * 3) % 20 < 12 ? NV : "#1a2a10"} opacity={0.4 + 0.6 * glow} />)}</g>)}</g>; };
const S8A: React.FC = () => { const { s } = useSec(); const { L, T } = C8;
  return <DarkStage c1="#1a2430" seed="n8a">
    <HandText x={960} y={70} text="Think of Nvidia as two things" t={L(1)} wps={6} size={66} align="center" glow={GOLD} />
    <svg width={1920} height={1080} style={svgFull}>
      {s > T("business") && <g opacity={prog(s, T("business"), 0.4)}>
        <rect x={140} y={220} width={780} height={640} rx={30} fill="rgba(118,185,0,0.1)" stroke={NV} strokeWidth={5} />
        <text x={530} y={290} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={54} fill="#fff">THE BUSINESS</text>
        {s > L(3) && [0, 1, 2].map((i) => <g key={i} transform={`translate(${330 + i * 200},${760}) scale(${prog(s, L(3) + 0.8 + i * 0.2, 0.3)})`}><Rack glow={prog(s, T("Data"), 0.6)} /></g>)}
        {s > L(3) && <g transform={`translate(530,390) scale(${0.35 * prog(s, L(3), 0.4, Easing.out(Easing.back(2)))})`}><GpuChip w={300} label="AI" /></g>}
      </g>}
      {s > T("people") && <g opacity={prog(s, T("people"), 0.4)}>
        <rect x={1000} y={220} width={780} height={640} rx={30} fill="rgba(255,194,61,0.08)" stroke={GOLD} strokeWidth={5} />
        <text x={1390} y={290} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={54} fill="#fff">THE PEOPLE</text>
        <g transform="translate(1390,840)"><Sil h={420} c="#0b0d13" rim="#ffd79a" /></g>
        <text x={1390} y={360} textAnchor="middle" fontFamily={S.bold} fontWeight={800} fontSize={30} fill={GOLD}>CEO · board · leadership</text></g>}
    </svg>
    {s > L(4) && <Card x={180} y={880} w={700} h={130} t={L(4)} bg="linear-gradient(180deg,#e9ffe0,#cdeebf)"><div style={{ padding: "18px 26px", fontSize: 30, fontWeight: 900, color: "#1f4d12" }}>Nothing in the testimony said<br />chip demand had disappeared</div></Card>}
    <Source text="Business description: general context · not a forecast" t={L(1)} />
  </DarkStage>; };
const S8B: React.FC = () => { const { s, f } = useSec(); const { L, T } = C8;
  const wob = s > L(8) ? Math.sin(f / 3) * 4 * (1 - prog(s, L(8) + 2.5, 1)) : 0;
  return <DarkStage c1="#2a2030" seed="n8b">
    <Slam x={960} y={60} t={T("Key")} text="KEY PERSON RISK" size={96} color={GOLD} w={1400} />
    <svg width={1920} height={1080} style={svgFull}>
      <g transform={`translate(700,860) rotate(${wob})`} opacity={prog(s, L(6), 0.4)}>
        <rect x={-30} y={-260} width={60} height={260} fill="#ffd79a" stroke={S.ink} strokeWidth={6} />
        <text x={0} y={-120} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={30} fill="#2b2333" transform="rotate(-90 0 -120)">ONE LEADER</text>
        <rect x={-300} y={-420} width={600} height={160} rx={14} fill="#3f7d1e" stroke={S.ink} strokeWidth={6} />
        <text x={0} y={-326} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={48} fill="#fff">THE COMPANY</text>
      </g>
      <rect x={300} y={860} width={800} height={20} fill="#555" />
    </svg>
    {s > L(7) && <Card x={1180} y={250} w={620} h={400} t={L(7)} from="right"><div style={{ padding: 34 }}><div style={{ fontSize: 26, fontWeight: 900, color: "#8a8a92" }}>HUANG & NVIDIA</div>
      {big(<span style={{ color: "#2b2333" }}>1993 → 2026</span>, 74)}<div style={{ fontSize: 32, fontWeight: 800, marginTop: 12 }}>Co-founder, leader ever since</div><div style={{ fontSize: 28, fontWeight: 800, color: RED, marginTop: 10 }}>(except those 11 days)</div></div></Card>}
    {s > L(8) && <Tag x={1180} y={700} text="STOCK CAN MOVE" sub="even if the business is fine" t={L(8)} cps={30} color={RED} size={50} />}
    <Source text="Nvidia founded 1993 · illustration of key-person risk" t={L(6)} />
  </DarkStage>; };
const S8C: React.FC = () => { const { s } = useSec(); const { L, T } = C8;
  const g = prog(s, T("index") + 0.3, 1);
  return <DarkStage c1="#1a2a40" seed="n8c">
    <Stamp x={460} y={180} t={L(9)} text="NOV 12: −4.3%" size={70} rot={-6} />
    <svg width={1920} height={1080} style={svgFull}>{s > L(10) && <g transform="translate(1260,560)" opacity={prog(s, L(10), 0.4)}>
      {Array.from({ length: 24 }, (_, i) => { const a0 = (i / 24) * Math.PI * 2 * g, a1 = ((i + 1) / 24) * Math.PI * 2 * g; const big = i === 0; const r = big ? 330 : 300;
        return <path key={i} d={`M0,0 L${r * Math.sin(a0)},${-r * Math.cos(a0)} A${r},${r} 0 0,1 ${r * Math.sin(a1)},${-r * Math.cos(a1)}Z`} fill={big ? NV : i % 2 ? "#2c6fb3" : "#3a7fc4"} stroke={S.ink} strokeWidth={3} />; })}
      <circle r={120} fill="#0b1426" stroke={S.ink} strokeWidth={5} /><text y={-6} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={40} fill="#fff">S&P 500</text><text y={36} textAnchor="middle" fontFamily={S.bold} fontWeight={800} fontSize={24} fill="#cfd8ff">index fund</text></g>}</svg>
    {s > T("biggest") && <Tag x={180} y={600} text="NVIDIA = ONE OF THE BIGGEST" sub="companies in the index" t={T("biggest")} cps={30} color={NV} size={50} />}
    <Source text="Pie is illustrative, slice not to scale · index funds hold Nvidia in proportion to its size" t={L(10)} />
  </DarkStage>; };
export const N08: React.FC = () => { const { L } = C8; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="n8a" a={0} b={L(5) - 0.15} outTr="whip"><S8A /></Shot>
  <Shot id="n8b" a={L(5) - 0.15} b={L(9) - 0.15} inTr="whip" outTr="whip"><S8B /></Shot>
  <Shot id="n8c" a={L(9) - 0.15} b={N08_DUR + 1} inTr="whip"><S8C /></Shot></AbsoluteFill>; };

// ================= CH9: three scenarios =================
const C9 = chap(D9 as ChData); export const N09_DUR = dur(C9);
const SC = [{ n: 1, l: "THE STORM PASSES", d: "Investigation wraps up, focus back on earnings", c: "#2c9e55" }, { n: 2, l: "THE DRAMA DRAGS ON", d: "Subpoenas, hearings, SEC probe: a bumpier ride", c: "#d98a2b" }, { n: 3, l: "A LEADERSHIP CHANGE", d: "New facts could pressure the board to act", c: "#c8402f" }];
const S9: React.FC = () => { const { s } = useSec(); const { L } = C9;
  const ts = [L(1), L(3), L(5)]; const act = s > L(8) ? -1 : s > L(5) ? 2 : s > L(3) ? 1 : s > L(1) ? 0 : -1;
  return <DarkStage c1="#1d2030" seed="n9">
    <HandText x={960} y={60} text="3 possibilities, not predictions" t={0.4} wps={6} size={64} align="center" glow={GOLD} />
    <svg width={1920} height={1080} style={svgFull}>
      <circle cx={960} cy={1000} r={26} fill="#fff" stroke={S.ink} strokeWidth={5} />
      {SC.map((c, i) => s > ts[i] && <path key={i} d={`M960,990 Q${960 + (i - 1) * 200},800 ${380 + i * 580},${700}`} stroke={c.c} strokeWidth={14} fill="none" strokeDasharray="1000" strokeDashoffset={1000 * (1 - prog(s, ts[i], 0.6))} opacity={act === -1 || act === i ? 1 : 0.35} />)}
    </svg>
    {SC.map((c, i) => <Card key={i} x={110 + i * 580} y={240} w={540} h={440} t={ts[i]} bg={c.c} from="up"><div style={{ padding: 30, color: "#fff", opacity: act === -1 || act === i ? 1 : 0.5 }}>
      <div style={{ fontSize: 28, fontWeight: 900, opacity: 0.85 }}>SCENARIO {c.n}</div>{big(c.l, 56)}<div style={{ fontSize: 32, fontWeight: 800, marginTop: 20 }}>{c.d}</div>
      {i === 2 && s > L(7) && <div style={{ marginTop: 22, background: "rgba(0,0,0,0.35)", borderRadius: 12, padding: "10px 16px", fontSize: 28, fontWeight: 900 }}>Last time (Nov 12): −4.3% close, up to −14% intraday</div>}</div></Card>)}
    {s > L(8) && <Stamp x={960} y={860} t={L(8) + 0.3} text="NOBODY KNOWS" size={80} color="#fff" rot={-3} />}
    <Source text="Scenarios are hypothetical, for education · past moves: CNBC, CoinDesk" t={L(1)} />
  </DarkStage>; };
export const N09: React.FC = () => <AbsoluteFill style={{ background: "#000" }}><Shot id="n9" a={0} b={N09_DUR + 1}><S9 /></Shot></AbsoluteFill>;

// ================= CH10: what you can do =================
const C10 = chap(D10 as ChData); export const N10_DUR = dur(C10);
const S10A: React.FC = () => { const { s } = useSec(); const { L } = C10;
  const mp = usePose2([{ t: 0, p: "sofa" }, { t: L(1), p: "tvPoint" }, { t: L(2), p: "thinkChin" }, { t: L(3), p: "shrug" }, { t: L(3) + 1.5, p: "sofa" }]);
  const me = useExpr2([{ t: 0, e: "focused" }, { t: L(1), e: "focused" }, { t: L(3), e: "smirk" }]);
  const tips = [{ t: L(1), h: "1 · KNOW WHAT YOU OWN", d: "Stock + funds: how much is Nvidia?" }, { t: L(2), h: "2 · WATCH CONCENTRATION", d: "One stock = huge share of your money? That's risk." }, { t: L(3), h: "3 · DON'T TRADE ONE DAY", d: "Hearing days are noisy." }];
  return <><LivingRoom id="n10a" day mp={mp} me={me} tv={<TvTicker pct={-1.0} />} />
    {tips.map((tp, i) => <Card key={i} x={80} y={110 + i * 220} w={860} h={190} t={tp.t} from="left"><div style={{ padding: "22px 30px" }}><div style={{ fontSize: 40, fontWeight: 900, color: ["#2c6fb3", "#d98a2b", "#c8402f"][i] }}>{tp.h}</div><div style={{ fontSize: 30, fontWeight: 800, marginTop: 10 }}>{tp.d}</div></div></Card>)}
    <Source text="General education, not personal advice" t={L(1)} /></>; };
const S10B: React.FC = () => { const { s } = useSec(); const { L, T } = C10;
  const W = [{ w: "investigation", l: "Board investigation result" }, { w: "S.E.C", l: "Any S.E.C. action" }, { w: "testimony", l: "Lutnick's testimony" }, { w: "export", l: "New export rules" }, { w: "earnings", l: "Nvidia's next earnings" }];
  return <DarkStage c1="#1a2436" seed="n10b">
    <HandText x={960} y={70} text="4 · Your watch list" t={L(4)} wps={5} size={72} align="center" glow={GOLD} />
    {W.map((w, i) => s > T(w.w) - 0.2 && <div key={i} style={{ position: "absolute", left: 420, top: 220 + i * 150, width: 1080, display: "flex", alignItems: "center", opacity: prog(s, T(w.w) - 0.2, 0.3), transform: `translateX(${(1 - prog(s, T(w.w) - 0.2, 0.4)) * -80}px)` }}>
      <div style={{ width: 90, height: 90, borderRadius: 45, background: GOLD, border: `5px solid ${S.ink}`, fontFamily: S.bold, fontWeight: 900, fontSize: 50, textAlign: "center", lineHeight: "82px", color: "#2b2333" }}>{i + 1}</div>
      <div style={{ marginLeft: 30, fontFamily: S.bold, fontWeight: 900, fontSize: 58, color: "#fff" }}>{w.l}</div></div>)}
  </DarkStage>; };
export const N10: React.FC = () => { const { L } = C10; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="n10a" a={0} b={L(4) - 0.15} outTr="whip"><S10A /></Shot>
  <Shot id="n10b" a={L(4) - 0.15} b={N10_DUR + 1} inTr="whip"><S10B /></Shot></AbsoluteFill>; };

// ================= OUTRO =================
const C11 = chap(D11 as ChData); export const N11_DUR = dur(C11, 2.5);
const S11A: React.FC = () => { const { s } = useSec(); const { L } = C11;
  const R = ["Chips were smuggled — but Nvidia didn't ship them there (his testimony)", "Admitted the relationship; a senator questioned his honesty", "Stock: about −1% at the close on hearing day", "Business steady for now; leadership question still open"];
  return <DarkStage c1="#1d1a2e" seed="n11a">
    <HandText x={960} y={70} text="Recap" t={0} wps={4} size={80} align="center" glow={GOLD} />
    {R.map((r, i) => s > L(i + 1) && <div key={i} style={{ position: "absolute", left: 200, top: 230 + i * 170, width: 1520, display: "flex", alignItems: "center", opacity: prog(s, L(i + 1), 0.3) }}>
      <svg width={80} height={80}><circle cx={40} cy={40} r={34} fill={NV} stroke={S.ink} strokeWidth={5} /><path d="M24,42 L36,54 L58,28" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
      <div style={{ marginLeft: 26, fontFamily: S.bold, fontWeight: 900, fontSize: 46, color: "#fff" }}>{r}</div></div>)}
  </DarkStage>; };
const S11B: React.FC = () => { const { s } = useSec(); const { L } = C11;
  return <DarkStage c1="#2a2a2a" seed="n11b">
    <Card x={360} y={160} w={1200} h={380} t={L(5)} bg="linear-gradient(180deg,#fff6d6,#f1e1a8)"><div style={{ padding: 40, textAlign: "center" }}><div style={{ fontSize: 30, fontWeight: 900, color: "#8a6a00" }}>IMPORTANT</div>
      {big(<span style={{ color: "#2b2333" }}>Education only.</span>, 84)}{big(<span style={{ color: RED }}>NOT financial advice.</span>, 84)}</div></Card>
    {s > L(6) && <div style={{ position: "absolute", left: 260, top: 620, width: 1400, textAlign: "center", fontFamily: S.bold, fontWeight: 800, fontSize: 30, color: "rgba(255,255,255,0.8)", opacity: prog(s, L(6), 0.4), lineHeight: 1.5 }}>
      Sources: CBS News · CNBC · NPR · PBS NewsHour · NBC News · Engadget · Rolling Stone · Al Jazeera · Fox News · ABC News · Reuters (via Decrypt) · Nvidia SEC filings<br /><span style={{ fontSize: 24, color: "rgba(255,255,255,0.55)" }}>Accusations are presented as claims, not facts. People shown as silhouettes; Maya is fictional.</span></div>}
  </DarkStage>; };
const S11C: React.FC = () => { const { s, f } = useSec(); const { L } = C11;
  const mp = usePose2([{ t: 0, p: "wave" }]); const me = useExpr2([{ t: 0, e: "happy" }]);
  const click = s > L(7) + 1.4; const p = prog(s, L(7), 0.4, Easing.out(Easing.back(1.8)));
  return <><LivingRoom id="n11c" mp={mp} me={me} tv={<TvHearing live={false} />} />
    <div style={{ position: "absolute", left: 160, top: 700, transform: `scale(${p * (click && s < L(7) + 1.6 ? 0.92 : 1)})`, background: click ? "#555" : "#e62117", color: "#fff", fontFamily: S.bold, fontWeight: 900, fontSize: 64, padding: "20px 60px", borderRadius: 14, border: `5px solid ${S.ink}`, boxShadow: "0 16px 30px rgba(0,0,0,0.5)" }}>{click ? "SUBSCRIBED ✓" : "SUBSCRIBE"}</div>
    {click && <svg width={1920} height={1080} style={svgFull}><g transform={`translate(${880},${700}) rotate(${Math.sin(f / 2) * 12 * (1 - prog(s, L(7) + 2.5, 0.5))})`}><path d="M-34,20 Q-34,-40 0,-44 Q34,-40 34,20 L44,30 L-44,30Z" fill={GOLD} stroke={S.ink} strokeWidth={5} /><circle cy={40} r={10} fill={GOLD} stroke={S.ink} strokeWidth={4} /></g></svg>}
    {click && <Sparkle x={500} y={720} t={L(7) + 1.4} size={60} />}
  </>; };
export const N11: React.FC = () => { const { L } = C11; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="n11a" a={0} b={L(5) - 0.15} outTr="zoom"><S11A /></Shot>
  <Shot id="n11b" a={L(5) - 0.15} b={L(7) - 0.15} inTr="zoom" outTr="whip"><S11B /></Shot>
  <Shot id="n11c" a={L(7) - 0.15} b={N11_DUR + 1} inTr="whip"><S11C /></Shot></AbsoluteFill>; };
