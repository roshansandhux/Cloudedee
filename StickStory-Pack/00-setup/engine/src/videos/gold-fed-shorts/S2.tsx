// Short 2: "Are central banks dumping gold? Three neighbours explain it."
import React from "react";
import { AbsoluteFill, Easing } from "remotion";
import { prog, S, Shot, useSec } from "../../styles/stickstory/core";
import { HandText, Tag } from "../../styles/stickstory/fx";
import { big, Caps, Card, chap, ChData, Coin, GOLD, GREEN, House, ip, Jar, Pill, RED, Slam, Source, Stamp, svgV, TopTitle, VStage, W , FullVideoCTA } from "./SKit";
import D from "./ch/s2.json";
const C = chap(D as ChData); export const S2_DUR = Math.ceil((C.END + 1.2) * 10) / 10;
const { L, T } = C;
const HX = [190, 540, 890];

const Paper: React.FC<{ head: string; sub?: string; children?: React.ReactNode }> = ({ head, sub, children }) => <div style={{ width: "100%", height: "100%", background: "#f4efe2", fontFamily: S.bold }}>
  <div style={{ textAlign: "center", fontFamily: "Georgia, serif", fontWeight: 900, fontSize: 44, padding: "14px 0", borderBottom: "6px double #2b2333", color: "#2b2333" }}>THE DAILY VILLAGE</div>
  <div style={{ textAlign: "center", fontWeight: 900, fontSize: 96, lineHeight: 1, padding: "24px 20px 10px", color: "#1a1a1a" }}>{head}</div>
  {sub && <div style={{ textAlign: "center", fontWeight: 800, fontSize: 34, color: "#6a6a72" }}>{sub}</div>}{children}</div>;

const A: React.FC = () => { const { s } = useSec(); const p = prog(s, 0.2, 0.7, Easing.out(Easing.back(1.4)));
  return <VStage c1="#2a2a2a" seed="s2a">
    <div style={{ position: "absolute", left: 90, top: 380, width: 900, height: 760, transform: `rotate(${(1 - p) * 540 - 4}deg) scale(${p})`, boxShadow: "0 40px 80px rgba(0,0,0,0.6)", border: "6px solid #2b2333", overflow: "hidden" }}>
      <Paper head="BANKS DUMPING GOLD?!" sub="…is that the whole story?"><svg width={900} height={340}><g transform="translate(450,300)"><Jar w={200} fill={0.4} seed="s2p" /></g></svg></Paper></div>
  </VStage>; };

const Street: React.FC<{ hl?: number; labels?: React.ReactNode }> = ({ hl = -1, labels }) => { const { s } = useSec();
  const f1 = ip(s, [L(2) + 0.8, L(2) + 3], [0.8, 0.45]), f2 = ip(s, [L(3) + 0.8, L(3) + 3], [0.8, 0.45]), f3 = ip(s, [L(4) + 0.6, L(4) + 3], [0.55, 0.95]);
  const fills = [f1, f2, f3];
  return <svg width={W} height={1920} style={svgV}>
    <rect x={0} y={1000} width={W} height={920} fill="#2c3a2a" />
    {HX.map((x, i) => <g key={i} opacity={hl < 0 || hl === i ? 1 : 0.35}>
      <g transform={`translate(${x},1000)`}><House w={250} n={i + 1} roof={["#b8442f", "#2c6fb3", "#3f8a4a"][i]} /></g>
      <g transform={`translate(${x},1280)`}><Jar w={170} fill={fills[i]} seed={`s2j${i}`} /></g></g>)}
    {[[2, 0, -1], [3, 1, -1], [4, 2, 1]].map(([li, h, dir]) => s > L(li) + 0.8 && s < L(li) + 3 && [...Array(6)].map((_, k) => { const ph = ((s - L(li) - 0.8) * 0.9 + k / 6) % 1; const x = HX[h];
      return <g key={`${li}${k}`} transform={`translate(${dir < 0 ? x + ph * 120 * (h === 0 ? -1 : 1) : x + (1 - ph) * 150},${dir < 0 ? 1100 - ph * 300 : 800 + ph * 300})`} opacity={1 - Math.abs(ph - 0.5)}><Coin r={22} /></g>; }))}
    {labels}
  </svg>; };

const B: React.FC = () => { const { s } = useSec(); const hl = s > L(4) ? 2 : s > L(3) ? 1 : s > L(2) ? 0 : -1;
  return <VStage c1="#1a2440" seed="s2b">
    <TopTitle text="3 NEIGHBOURS · 3 JARS" t={L(1)} />
    <Street hl={hl} labels={<>
      {s > T("war") && <g transform={`translate(${HX[0] + 40},${560}) scale(${prog(s, T("war"), 0.3, Easing.out(Easing.back(2)))})`}><Pill text="WAR COSTS" c="#ffd6d0" size={38} /></g>}
      {s > T("losing") && <g transform={`translate(${HX[1]},${470}) scale(${prog(s, T("losing"), 0.3, Easing.out(Easing.back(2)))})`}><Pill text="MONEY LOSING VALUE" c="#ffe9c4" size={36} /></g>}
      {s > T("calm") && <g transform={`translate(${HX[2] - 40},${560}) scale(${prog(s, T("calm"), 0.3, Easing.out(Easing.back(2)))})`}><Pill text="KEEPS BUYING" c="#d6ffe0" size={38} /></g>}
    </>} />
  </VStage>; };
const Cc: React.FC = () => { const { s } = useSec(); const p = prog(s, L(5), 0.5, Easing.out(Easing.back(1.4)));
  return <VStage c1="#2a2a2a" seed="s2c">
    <div style={{ position: "absolute", left: 70, top: 330, width: 940, height: 900, transform: `scale(${p}) rotate(-2deg)`, boxShadow: "0 40px 80px rgba(0,0,0,0.6)", border: "6px solid #2b2333", overflow: "hidden" }}>
      <Paper head={s > L(6) - 0.1 ? "GOLD SELL-OFF!" : "…"}>
        <svg width={940} height={600}><g transform="translate(250,420)"><House w={230} n={1} roof="#b8442f" /></g><g transform="translate(690,420)"><House w={230} n={2} roof="#2c6fb3" /></g>
          <text x={470} y={540} textAnchor="middle" fontFamily={S.bold} fontWeight={800} fontSize={34} fill="#6a6a72">Neighbour #3? Not in the story.</text></svg></Paper></div>
  </VStage>; };
const Dd: React.FC = () => { const { s } = useSec();
  const lab = (i: number, t: number, a: string, b: string, c: string) => s > t && <div key={i} style={{ position: "absolute", left: HX[i] - 170, top: 300 + (i === 1 ? 120 : 0), width: 340, opacity: prog(s, t, 0.3), transform: `translateY(${(1 - prog(s, t, 0.3)) * 30}px)`, background: "rgba(10,12,22,0.9)", border: `4px solid ${c}`, borderRadius: 16, padding: "14px 10px", textAlign: "center", fontFamily: S.bold }}>
    <div style={{ fontSize: 44, fontWeight: 900, color: "#fff" }}>{a}</div><div style={{ fontSize: 30, fontWeight: 800, color: c, marginTop: 4 }}>{b}</div></div>;
  return <VStage c1="#1a2440" seed="s2d">
    <Street />
    {lab(0, T("Russia"), "RUSSIA", "≈ −22 t in Q2", RED)}
    {lab(1, T("Turkey"), "TURKEY", "selling to defend the lira", GOLD)}
    {lab(2, T("central") - 0.2, "MOST CENTRAL BANKS", "≈ +345 t in H1 2026", GREEN)}
    {s > L(10) && <Slam x={540} y={1500} t={L(10)} text="SLOWER — STILL BUYING" size={64} color={GREEN} w={1000} />}
    <Source text="Sources: World Gold Council (Gold Demand Trends Q2 2026), CNBC, Visual Capitalist · houses are an illustration" t={L(7)} />
  </VStage>; };
const E: React.FC = () => { const { s } = useSec();
  return <VStage c1="#1d1a2e" seed="s2e">
    <Street />
    <Slam x={540} y={330} t={L(11) + 0.2} text="WHICH NEIGHBOUR?" size={100} color={GOLD} w={1040} />
    {[0, 1, 2].map((i) => s > L(11) + 0.6 + i * 0.2 && <div key={i} style={{ position: "absolute", left: HX[i] - 40, top: 560, fontFamily: S.bold, fontWeight: 900, fontSize: 110, color: "#fff", opacity: prog(s, L(11) + 0.6 + i * 0.2, 0.3), textShadow: "0 6px 16px #000" }}>?</div>)}
  </VStage>; };

export const Short2: React.FC = () => <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="s2a" a={0} b={L(1) - 0.15} outTr="whip"><A /></Shot>
  <Shot id="s2b" a={L(1) - 0.15} b={L(5) - 0.15} inTr="whip" outTr="zoom"><B /></Shot>
  <Shot id="s2c" a={L(5) - 0.15} b={L(7) - 0.15} inTr="zoom" outTr="whip"><Cc /></Shot>
  <Shot id="s2d" a={L(7) - 0.15} b={L(11) - 0.15} inTr="whip" outTr="whip"><Dd /></Shot>
  <Shot id="s2e" a={L(11) - 0.15} b={L(12) - 0.15} inTr="whip" outTr="zoom"><E /></Shot>
  <Shot id="s2z" a={L(12) - 0.15} b={S2_DUR + 1} inTr="zoom"><FullVideoCTA t={L(12) - 0.15} /></Shot>
  <Caps until={L(12) - 0.2} words={D.words} lines={D.lines} y={1600} />
</AbsoluteFill>;
