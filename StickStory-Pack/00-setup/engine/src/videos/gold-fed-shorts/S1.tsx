// Short 1: "Why does gold crash when the Fed raises rates? One village explains it."
import React from "react";
import { AbsoluteFill, Easing } from "remotion";
import { prog, S, Shot, useSec } from "../../styles/stickstory/core";
import { Character, usePose2, useExpr2 } from "../../styles/stickstory/rig2";
import { HandText } from "../../styles/stickstory/fx";
import { BANKER, BankBox, big, BLUE, Caps, Card, chap, ChData, Coin, GOLD, GoldBox, GREEN, ip, Person, Pill, PriceLine, RED, Slam, Source, Stamp, svgV, TopTitle, VStage, W , FullVideoCTA } from "./SKit";
import D from "./ch/s1.json";
const C = chap(D as ChData); export const S1_DUR = Math.ceil((C.END + 1.2) * 10) / 10;
const { L, T } = C;

const Table: React.FC<{ y?: number }> = ({ y = 1180 }) => <g><rect x={-40} y={y} width={W + 80} height={30} fill="#a86e33" stroke={S.ink} strokeWidth={6} /><rect x={-40} y={y + 30} width={W + 80} height={500} fill="#7a4b2a" /></g>;
const Village: React.FC = () => <g opacity={0.5}>{[[120, 520], [300, 480], [800, 500], [960, 530]].map(([x, y], i) => <g key={i} transform={`translate(${x},${y})`}><rect x={-60} y={-80} width={120} height={80} fill="#3a3550" /><path d="M-75,-78 L0,-140 L75,-78Z" fill="#2a2540" /><rect x={-20} y={-55} width={30} height={24} fill="#ffd479" opacity={0.7} /></g>)}</g>;

const A: React.FC = () => { const { s } = useSec();
  return <VStage c1="#3a2a10" seed="s1a">
    <svg width={W} height={1920} style={svgV}><g transform={`translate(540,${1050 + prog(s, 0.6, 1.2) * 120}) rotate(${prog(s, 0.6, 1.2) * 8})`}><GoldBox w={420} glow={1} /></g></svg>
    <Slam x={540} y={330} t={0.3} text="GOLD ↓" size={170} color={RED} w={1000} />
    {s > T("Fed") && <Slam x={540} y={540} t={T("Fed")} text="RATES ↑" size={150} color={GREEN} w={1000} />}
  </VStage>; };
const B: React.FC = () => { const { s } = useSec();
  const walk = ip(s, [L(4) + 0.3, L(4) + 2.2], [0, 1]);
  return <VStage c1="#1e2a48" seed="s1b">
    <TopTitle text="ONE VILLAGE · TWO BOXES" t={L(1)} />
    <svg width={W} height={1920} style={svgV}><Village /><Table />
      <g transform={`translate(290,1190) scale(${prog(s, L(1) + 0.2, 0.4, Easing.out(Easing.back(1.8)))})`}><GoldBox w={340} glow={s > L(2) ? 1 : 0} level={1 + walk} /></g>
      <g transform={`translate(790,1190) scale(${prog(s, L(1) + 0.6, 0.4, Easing.out(Easing.back(1.8)))})`}><BankBox w={300} glow={s > L(3) && s < L(4) ? 1 : 0} /></g>
      {s > T("nothing") && <g transform={`translate(290,${780}) scale(${prog(s, T("nothing"), 0.3, Easing.out(Easing.back(2)))})`}><Pill text="PAYS 0%" c="#fff" size={46} /></g>}
      {s > L(3) + 0.8 && <g transform={`translate(790,${780}) scale(${prog(s, L(3) + 0.8, 0.3, Easing.out(Easing.back(2)))})`}><Pill text={s > L(4) ? "PAYS ≈ 0%" : "PAYS INTEREST"} c={s > L(4) ? "#cfd6e0" : "#d6ffe0"} size={42} /></g>}
      {s > L(4) && [0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${1100 - walk * (700 + i * 40) - i * 60},1180)`}><Person h={180} c={["#47d7ff", "#ff7ab0", "#76ff3a", "#ffc23d", "#9b6bff"][i]} walk={s * 8 + i} /></g>)}
    </svg>
    {s > T("piles") && <Slam x={540} y={370} t={T("piles")} text="EVERYONE → GOLD" size={80} color={GOLD} w={1000} />}
  </VStage>; };
const Cb: React.FC = () => { const { s } = useSec();
  const bp = usePose2([{ t: 0, p: "counterRest" }, { t: T("panics"), p: "headGrab", stiff: 200 }, { t: T("raises", 2) + 0.2, p: "fingerUp" }]);
  const be = useExpr2([{ t: 0, e: "worried" }, { t: T("panics"), e: "shock" }, { t: T("raises", 2) + 0.2, e: "focused" }]);
  const temp = ip(s, [L(5) + 0.2, L(5) + 2], [0.2, 0.95]);
  return <VStage c1="#3a1f1f" seed="s1c">
    <TopTitle text="PRICES RISING TOO FAST" t={L(5) + 0.2} color={RED} />
    <svg width={W} height={1920} style={svgV}>
      <g transform="translate(170,1150)"><rect x={-40} y={-620} width={80} height={620} rx={40} fill="#fff" stroke={S.ink} strokeWidth={7} /><rect x={-24} y={-600 * temp} width={48} height={600 * temp - 10} rx={24} fill={RED} /><circle cy={10} r={70} fill={RED} stroke={S.ink} strokeWidth={7} /><text x={70} y={-560} fontFamily={S.bold} fontWeight={900} fontSize={44} fill="#fff">PRICES</text></g>
      <Character id="bk" x={640} y={880} R={120} L={BANKER} pose={bp.pose} impact={bp.impact} expr={be} clipY={1180} rim="#ffcf8a" />
      <rect x={300} y={1180} width={780} height={40} fill="#5a3720" stroke={S.ink} strokeWidth={6} /><rect x={320} y={1220} width={740} height={400} fill="#3e2616" />
      {s > T("raises", 2) && <g transform={`translate(640,460) scale(${prog(s, T("raises", 2), 0.3, Easing.out(Easing.back(2)))})`}><Pill text="BANK BOX PAYS MORE ↑" c="#d6ffe0" size={44} /></g>}
    </svg>
    <Source text="The banker = a central bank like the Fed (illustration)" t={L(6)} />
  </VStage>; };
const Dd: React.FC = () => { const { s } = useSec();
  const fl = s > L(9) ? Math.min(1, (s - L(9)) / 3) : 0;
  return <VStage c1="#1e2a48" seed="s1d">
    <TopTitle text="THE VILLAGERS DO THE MATH" t={L(7)} />
    <svg width={W} height={1920} style={svgV}><Table />
      <g transform="translate(290,1190)"><GoldBox w={340} level={2 - fl * 1.6} /></g><g transform="translate(790,1190)"><BankBox w={300} glow={s > L(8) ? 1 : 0} /></g>
      {s > T("still") && <g transform={`translate(290,720) scale(${prog(s, T("still"), 0.3, Easing.out(Easing.back(2)))})`}><Pill text="0%" c="#fff" size={80} /></g>}
      {s > T("more") && <g transform={`translate(790,720) scale(${prog(s, T("more"), 0.3, Easing.out(Easing.back(2)))})`}><Pill text="MORE %" c="#d6ffe0" size={70} /></g>}
      {s > L(9) && s < L(10) + 1.5 && [...Array(10)].map((_, i) => { const ph = ((s - L(9)) * 0.9 + i / 10) % 1; return <g key={i} transform={`translate(${290 + ph * 500},${1000 - Math.sin(ph * Math.PI) * 260})`}><Coin r={30} /></g>; })}
      {s > L(10) && <g transform={`translate(540,${520})`} opacity={prog(s, L(10), 0.3)}>
        <rect x={-300} y={-110} width={600} height={170} rx={20} fill="rgba(10,12,22,0.88)" stroke={RED} strokeWidth={6} />
        <text y={-30} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={50} fill="#fff">SELLERS &gt; BUYERS</text>
        <text y={40} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={56} fill={RED}>GOLD PRICE ↓</text></g>}
    </svg>
  </VStage>; };
const E: React.FC = () => { const { s } = useSec();
  return <VStage c1="#2a1a1a" seed="s1e">
    <TopTitle text="WHAT'S HAPPENING NOW" t={L(11)} color={RED} />
    <svg width={W} height={1920} style={svgV}><PriceLine x={170} y={420} w={740} h={520} pts={[{ l: "Jan 2026", v: 5595, hi: true }, { l: "", v: 4700 }, { l: "Dec 4", v: 3650, hi: true }]} vmin={3200} vmax={5800} t={L(12)} t2={L(12) + 4} /></svg>
    {s > L(12) + 4.2 && <Slam x={540} y={1030} t={L(12) + 4.2} out={T("Inflation") - 0.3} text="≈ −35%" size={110} color={RED} w={800} sub="from the record" />}
    <Card x={70} y={1060} w={450} h={190} t={T("Inflation")} from="left"><div style={{ padding: 22, textAlign: "center" }}><div style={{ fontSize: 26, fontWeight: 900, color: "#8a8a92" }}>U.S. INFLATION</div>{big(<span style={{ color: RED }}>≈ 3.8%</span>, 74)}</div></Card>
    <Card x={560} y={1060} w={450} h={190} t={T("ninth") - 0.6} from="right"><div style={{ padding: 22, textAlign: "center" }}><div style={{ fontSize: 26, fontWeight: 900, color: "#8a8a92" }}>FED · DEC 9</div>{big(<span style={{ color: BLUE }}>HIKE EXPECTED</span>, 50)}</div></Card>
    <Source text="Gold: Trading Economics, market reports (path simplified) · Inflation & Fed odds: Forbes, Reuters poll, Kalshi/Polymarket · Dec 4, 2026" t={L(12)} />
  </VStage>; };
const F: React.FC = () => { const { s } = useSec(); const tilt = 10 * prog(s, L(14) + 0.3, 0.8);
  return <VStage c1="#1e2a48" seed="s1f">
    <svg width={W} height={1920} style={svgV}><g transform="translate(540,1250)">
      <rect x={-14} y={-520} width={28} height={520} fill="#c9a24e" stroke={S.ink} strokeWidth={5} /><path d="M-140,0 L140,0 L100,-40 L-100,-40Z" fill="#c9a24e" stroke={S.ink} strokeWidth={5} />
      <g transform={`translate(0,-520) rotate(${tilt})`}><rect x={-420} y={-12} width={840} height={24} rx={10} fill="#c9a24e" stroke={S.ink} strokeWidth={5} />
        <g transform={`translate(-360,0) rotate(${-tilt})`}><line x1={0} y1={0} x2={0} y2={140} stroke={S.ink} strokeWidth={4} /><g transform="translate(0,330)"><GoldBox w={220} /></g></g>
        <g transform={`translate(360,0) rotate(${-tilt})`}><line x1={0} y1={0} x2={0} y2={100} stroke={S.ink} strokeWidth={4} /><g transform="translate(0,300)"><BankBox w={200} glow={1} /></g></g></g></g></svg>
    <HandText x={540} y={300} text="When safe money pays, gold has to compete." t={L(14)} wps={5} size={70} align="center" w={960} glow={GOLD} />
    {s > L(15) && <Stamp x={540} y={1290} t={L(15)} text="NOT FINANCIAL ADVICE" size={54} rot={-4} />}
  </VStage>; };

export const Short1: React.FC = () => <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="s1a" a={0} b={L(1) - 0.15} outTr="whip"><A /></Shot>
  <Shot id="s1b" a={L(1) - 0.15} b={L(5) - 0.15} inTr="whip" outTr="whip"><B /></Shot>
  <Shot id="s1c" a={L(5) - 0.15} b={L(7) - 0.15} inTr="whip" outTr="whip"><Cb /></Shot>
  <Shot id="s1d" a={L(7) - 0.15} b={L(11) - 0.15} inTr="whip" outTr="zoom"><Dd /></Shot>
  <Shot id="s1e" a={L(11) - 0.15} b={L(14) - 0.15} inTr="zoom" outTr="whip"><E /></Shot>
  <Shot id="s1f" a={L(14) - 0.15} b={L(16) - 0.15} inTr="whip" outTr="zoom"><F /></Shot>
  <Shot id="s1z" a={L(16) - 0.15} b={S1_DUR + 1} inTr="zoom"><FullVideoCTA t={L(16) - 0.15} /></Shot>
  <Caps until={L(16) - 0.2} words={D.words} lines={D.lines} />
</AbsoluteFill>;
