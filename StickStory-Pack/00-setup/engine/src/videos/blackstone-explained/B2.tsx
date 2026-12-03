// Ch3 how it started, Ch4 three buckets, Ch5 borrowing trick, Ch6 dry powder
import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { Cam, clamp, eio, K, prog, S, Shot, useSec } from "../../styles/stickstory/core";
import { usePose2, useExpr2 } from "../../styles/stickstory/rig2";
import { HandText, Sparkle, Tag } from "../../styles/stickstory/fx";
import { Bubble, Bucket, Card, Castle, chap, ChData, Coin, DarkStage, FlyCoin, IconFactory, IconHand, IconHouse, ip, Jar, Kitchen, Money, Person, PriceTag, Slam, Source, Stamp, svgFull } from "./BKit";
import D3 from "./ch/b03.json"; import D4 from "./ch/b04.json"; import D5 from "./ch/b05.json"; import D6 from "./ch/b06.json";
const dur = (C: { END: number }, pad = 0.9) => Math.ceil((C.END + pad) * 10) / 10;
const big = (txt: React.ReactNode, size = 60, color = "#fff") => <div style={{ fontFamily: S.bold, fontWeight: 900, fontSize: size, color, textShadow: "0 6px 16px rgba(0,0,0,0.5)" }}>{txt}</div>;

// ================= CH3: how it started =================
const C3 = chap(D3 as ChData); export const B03_DUR = dur(C3);
const Cal: React.FC<{ year: string; x: number; y: number; t: number }> = ({ year, x, y, t }) => <Card x={x} y={y} w={300} h={260} t={t} rot={-3}>
  <div style={{ height: 70, background: "#c8402f", color: "#fff", fontSize: 34, fontWeight: 900, textAlign: "center", lineHeight: "70px" }}>YEAR</div>
  <div style={{ fontSize: 110, fontWeight: 900, textAlign: "center", lineHeight: "170px" }}>{year}</div></Card>;
const S3A: React.FC = () => {
  const { s } = useSec(); const { L, T } = C3;
  return <DarkStage c1="#4a3a26" c2="#120c06" dust="rgba(255,220,160,0.25)" seed="b3a">
    <Cal year="1985" x={150} y={150} t={L(0)} />
    <svg width={1920} height={1080} style={svgFull}>
      <g transform="translate(940,920)" opacity={prog(s, L(1), 0.5)}><Person h={420} c="#3a3f55" skin="#2a2a35" hair="#1a1a22" /></g>
      <g transform="translate(1300,920)" opacity={prog(s, L(1) + 0.3, 0.5)}><Person h={440} c="#3a3f55" skin="#2a2a35" hair="#1a1a22" /></g>
      <rect x={760} y={680} width={720} height={40} rx={8} fill="#7a5638" stroke={S.ink} strokeWidth={6} /><rect x={760} y={720} width={720} height={200} fill="#5e4028" stroke={S.ink} strokeWidth={6} />
      {s > T("thousand") - 0.3 && <g transform={`translate(1120,${680 - 40 * prog(s, T("thousand") - 0.3, 0.4, Easing.out(Easing.back(2)))})`}>{[0, 1, 2, 3].map((i) => <rect key={i} x={-60} y={-i * 14} width={120} height={14} rx={3} fill="#7fc79a" stroke={S.ink} strokeWidth={3} />)}</g>}
    </svg>
    {s > L(1) && <Tag x={560} y={150} text="2 BANKERS, EX-LEHMAN BROTHERS" sub="STEPHEN SCHWARZMAN & PETER PETERSON" t={L(1)} cps={30} color={S.accent.gold} size={40} />}
    {s > T("thousand") && <div style={{ position: "absolute", left: 960, top: 420, width: 320, textAlign: "center", opacity: prog(s, T("thousand"), 0.3) }}>{big("$400,000", 64, S.accent.gold)}</div>}
    <Source text="Founded 1 Oct 1985 · Sources: Blackstone history (Wikipedia, Bisnow) · silhouettes are illustrative" t={L(0)} />
  </DarkStage>;
};
const S3B: React.FC = () => {
  const { s } = useSec(); const { L } = C3;
  return <DarkStage c1="#2a3346" seed="b3b">
    <Card x={180} y={200} w={700} h={430} t={L(2)} rot={-2}><div style={{ padding: 40 }}><div style={{ fontSize: 30, fontWeight: 900, color: "#8a8a92" }}>START-UP MONEY</div>{big("$400,000", 110, "#1f7a3a")}
      <div style={{ fontSize: 38, fontWeight: 900, marginTop: 20 }}>≈ one nice house<br /><span style={{ fontSize: 30, color: "#6a6a72" }}>in some cities</span></div></div></Card>
    {s > L(3) && <svg width={1920} height={1080} style={svgFull}><g transform={`translate(1280,${470}) scale(${prog(s, L(3), 0.4, Easing.out(Easing.back(1.6))) * 2.6})`}><IconHouse /></g></svg>}
    {s > L(4) && <AbsoluteFill style={{ background: `rgba(10,12,22,${0.85 * prog(s, L(4), 0.3)})` }} />}
    {s > L(4) && <><HandText x={960} y={170} text="At first: no buying companies." t={L(4)} wps={4} size={60} align="center" />
      <Card x={360} y={360} w={520} h={300} t={L(5)} from="left"><div style={{ padding: 34, textAlign: "center" }}><div style={{ fontSize: 30, fontWeight: 900, color: "#8a8a92" }}>JOB #1</div>{big(<span style={{ color: "#2b2333" }}>ADVICE</span>, 80)}<div style={{ fontSize: 30, fontWeight: 800 }}>for companies that want to merge</div></div></Card>
      <Card x={1040} y={360} w={520} h={300} t={L(6) + 1.2} from="right"><div style={{ padding: 34, textAlign: "center" }}><div style={{ fontSize: 30, fontWeight: 900, color: "#8a8a92" }}>SLOWLY…</div>{big(<span style={{ color: "#2c6fb3" }}>FIRST FUND</span>, 70)}<div style={{ fontSize: 30, fontWeight: 800 }}>money to buy companies</div></div></Card>
      {s > L(6) && <div style={{ position: "absolute", left: 880, top: 470, width: 160, textAlign: "center", opacity: prog(s, L(6), 0.3) }}>{big("→", 90)}</div>}</>}
  </DarkStage>;
};
const S3C: React.FC = () => {
  const { s } = useSec(); const { L, T } = C3;
  const yrs = [{ y: "1985", t: L(7) - 0.4, l: "$400K start" }, { y: "2007", t: L(7), l: "Shares on the stock market" }, { y: "2019", t: L(8) - 0.8, l: "Becomes a corporation" }, { y: "2026", t: L(8), l: "≈ $1.37 trillion" }];
  const g = ip(s, [L(7), L(8) + 2.5], [0.05, 1]);
  return <DarkStage c1="#1a2a40" seed="b3c">
    <svg width={1920} height={1080} style={svgFull}>
      <line x1={140} x2={1780} y1={880} y2={880} stroke="#cfe2ff" strokeWidth={6} />
      {yrs.map((y, i) => s > y.t && <g key={i} transform={`translate(${220 + i * 500},880)`} opacity={prog(s, y.t, 0.3)}><circle r={16} fill={S.accent.gold} stroke={S.ink} strokeWidth={4} />
        <text y={60} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={44} fill="#fff">{y.y}</text><text y={100} textAnchor="middle" fontFamily={S.bold} fontWeight={800} fontSize={26} fill="#cfd8ff">{y.l}</text></g>)}
      <g transform={`translate(960,800) scale(${0.35 + g * 0.8})`}><Jar w={300} fill={g} label="BLACKSTONE" seed="b3c" /></g>
    </svg>
    {s > T("trillion") - 0.5 && <div style={{ position: "absolute", left: 0, top: 70, width: 1920, textAlign: "center" }}>{big(<Money from={400000} to={1370000000000} t={L(8) + 0.3} t2={T("trillion")} />, 84, S.accent.gold)}</div>}
    {s > L(9) && <Slam x={1500} y={200} t={L(9)} text="3,000,000×" size={96} color={S.accent.green} sub="bigger" w={700} />}
  </DarkStage>;
};
export const B03: React.FC = () => { const { L } = C3; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="b3a" a={0} b={L(2) - 0.15} outTr="whip"><S3A /></Shot>
  <Shot id="b3b" a={L(2) - 0.15} b={L(7) - 0.4} inTr="whip" outTr="zoom"><S3B /></Shot>
  <Shot id="b3c" a={L(7) - 0.4} b={B03_DUR + 1} inTr="zoom"><S3C /></Shot></AbsoluteFill>; };

// ================= CH4: three buckets =================
const C4 = chap(D4 as ChData); export const B04_DUR = dur(C4);
const BUCK = [{ c: "#2c6fb3", l: "COMPANIES", i: <IconFactory k={0.7} /> }, { c: "#2c9e55", l: "BUILDINGS", i: <IconHouse k={0.7} /> }, { c: "#c8402f", l: "LENDING", i: <IconHand k={0.7} /> }];
const S4A: React.FC = () => {
  const { s } = useSec(); const { L } = C4;
  const lp = usePose2([{ t: 0, p: "lookUp" }, { t: L(1) + 0.5, p: "handsTable" }]); const np = usePose2([{ t: 0, p: "counterRest" }, { t: L(1), p: "holdUp", stiff: 160 }]);
  const le = useExpr2([{ t: 0, e: "focused" }, { t: L(1) + 0.6, e: "shock" }]); const ne = useExpr2([{ t: 0, e: "happy" }]);
  const tilt = ip(s, [L(1), L(1) + 0.6], [0, -70]);
  return <Cam keys={[{ t: 0, x: 960, y: 560, z: 1.12 }, { t: 6.4, x: 960, y: 600, z: 1.2 }]}><Kitchen id="b4a" lp={lp} np={np} le={le} ne={ne} hideNora={false}
    table={<>{BUCK.map((b, i) => s > L(1) + i * 0.25 && <g key={i} transform={`translate(${560 + i * 400},${840}) scale(${0.62 * prog(s, L(1) + i * 0.25, 0.35, Easing.out(Easing.back(1.8)))})`}><Bucket color={b.c} label={b.l} icon={b.i} fill={ip(s, [L(1) + 0.7, L(1) + 2], [0, 1])} /></g>)}
      <g transform={`translate(1000,690) rotate(${tilt})`}><Jar w={220} fill={ip(s, [L(1) + 0.6, L(1) + 2.4], [0.7, 0.2])} label="BLACKSTONE" seed="b4a" /></g>
      {s > L(1) + 0.6 && s < L(1) + 2.6 && Array.from({ length: 14 }, (_, i) => { const ph = ((s - L(1) - 0.6) * 1.4 + i / 14) % 1; const tx = 560 + (i % 3) * 400; return <g key={i} transform={`translate(${880 + (tx - 880) * ph},${560 + ph * 180 - Math.sin(ph * Math.PI) * 90})`}><Coin r={18} /></g>; })}</>} /></Cam>;
};
const S4B: React.FC = () => {
  const { s } = useSec(); const { L, T } = C4; const fix = prog(s, L(4) + 0.3, 1.2);
  return <DarkStage c1="#1a2a48" seed="b4b">
    <div style={{ position: "absolute", left: 70, top: 56 }}>{big(<><span style={{ color: "#6fb0ff" }}>BUCKET 1</span> · buy whole companies</>, 52)}</div>
    <svg width={1920} height={1080} style={svgFull}>
      <g transform="translate(560,640)"><rect x={-130} y={-260} width={260} height={480} rx={36} fill="#22283a" stroke="#cfd8ff" strokeWidth={8} /><text y={-170} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={30} fill="#cfd8ff">APP</text>
        <rect x={-90} y={-120} width={180} height={90} rx={12} fill="#2c6fb3" /><text y={-62} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={34} fill="#fff">1 share</text>
        {s > T("whole", 2) && <path d="M-150,-280 L150,200" stroke={S.accent.red} strokeWidth={16} strokeLinecap="round" opacity={prog(s, T("whole", 2), 0.2)} />}</g>
      <g transform={`translate(1320,${700}) scale(${s > T("whole", 2) ? 2.6 + 0.2 * prog(s, T("whole", 2), 0.4, Easing.out(Easing.back(2))) : 1.4})`}><IconFactory /></g>
      {s > L(4) && <g transform={`translate(1500,420) rotate(${Math.sin(s * 8) * 20 * (1 - fix)})`} opacity={1 - prog(s, L(5), 0.3)}><path d="M-60,-10 L40,-10 L60,-30 L80,-10 L60,10 L40,-10" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" /></g>}
      {s > L(4) + 1.4 && <g transform="translate(1060,840)"><PriceTag text={fix > 0.9 ? "$$$" : "$$"} color={fix > 0.9 ? "#c8f5d4" : "#fff"} /></g>}
    </svg>
    {s > T("whole", 2) && <Tag x={1160} y={180} text="THE WHOLE COMPANY" t={T("whole", 2)} cps={26} color={S.accent.gold} size={40} />}
    {s > L(5) && <Stamp x={960} y={980} t={L(5)} text="PRIVATE EQUITY" color="#6fb0ff" rot={-4} size={56} />}
  </DarkStage>;
};
const S4C: React.FC = () => {
  const { s } = useSec(); const { L, T } = C4;
  const bl = [{ w: "Apartments", k: "apartments", c: "#ffd8d4" }, { w: "Dorms", k: "dorms", c: "#e7dcff" }, { w: "Hotels", k: "hotels", c: "#fff1b0" }, { w: "Offices", k: "offices", c: "#d6e6ff" }, { w: "Warehouses", k: "warehouses", c: "#c8f5d4" }];
  return <DarkStage c1="#1c3a2c" seed="b4c">
    <div style={{ position: "absolute", left: 70, top: 56 }}>{big(<><span style={{ color: "#76e3a0" }}>BUCKET 2</span> · buy buildings</>, 52)}</div>
    {bl.map((b, i) => <Card key={i} x={110 + i * 350} y={300} w={320} h={360} t={T(b.k) - 0.1} from="up" bg={`linear-gradient(${b.c},#fff)`}>
      <svg width={310} height={230} style={{ display: "block" }}><g transform="translate(155,150)">
        {i === 4 ? <g><rect x={-120} y={-60} width={240} height={110} fill="#9aa4b5" stroke={S.ink} strokeWidth={5} /><path d="M-130,-60 L0,-110 L130,-60Z" fill="#7a8494" stroke={S.ink} strokeWidth={5} />{[-80, 0, 80].map((x) => <rect key={x} x={x - 28} y={-10} width={56} height={60} fill="#5a6474" stroke={S.ink} strokeWidth={4} />)}</g>
          : <g><rect x={-70} y={-110 + i * 6} width={140} height={160 - i * 6} fill={["#e88a6e", "#9b8bd6", "#e8c25e", "#7ea8d8"][i]} stroke={S.ink} strokeWidth={5} />{Array.from({ length: 9 }, (_, j) => <rect key={j} x={-52 + (j % 3) * 38} y={-92 + i * 6 + Math.floor(j / 3) * 42} width={26} height={26} fill="#fff7d6" stroke={S.ink} strokeWidth={3} />)}</g>}
      </g></svg><div style={{ fontSize: 36, fontWeight: 900, textAlign: "center" }}>{b.w}</div></Card>)}
    {s > L(8) && <Stamp x={960} y={820} t={L(8) + 0.3} text="ONE OF THE BIGGEST PROPERTY OWNERS" color="#76e3a0" rot={-3} size={46} />}
  </DarkStage>;
};
const S4D: React.FC = () => {
  const { s } = useSec(); const { L, T } = C4; const lend = prog(s, T("lends"), 1.0, eio); const back = prog(s, T("interest"), 1.2, eio);
  return <DarkStage c1="#3a1c1c" seed="b4d">
    <div style={{ position: "absolute", left: 70, top: 56 }}>{big(<><span style={{ color: "#ff8a7a" }}>BUCKET 3</span> · lend money</>, 52)}</div>
    <svg width={1920} height={1080} style={svgFull}>
      <g transform="translate(420,640)"><Jar w={260} fill={0.6} label="BLACKSTONE" seed="b4d" /></g>
      <g transform="translate(1500,700)"><g transform="scale(2.4)"><IconFactory /></g><text y={190} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={40} fill="#fff">A COMPANY</text></g>
      <g opacity={s < T("bank") + 1.5 ? 1 : 0.25}><g transform="translate(960,330)"><rect x={-130} y={-70} width={260} height={130} fill="#9aa4b5" stroke={S.ink} strokeWidth={6} /><path d="M-150,-70 L0,-140 L150,-70Z" fill="#7a8494" stroke={S.ink} strokeWidth={6} /><text y={20} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={44} fill="#2b2333">BANK</text></g>
        {s > T("instead") && s < T("lends") && <path d="M840,360 L760,300" stroke={S.accent.red} strokeWidth={0} />}</g>
      {s > T("bank") + 1.2 && <path d="M820,260 L1100,400" stroke={S.accent.red} strokeWidth={16} strokeLinecap="round" opacity={prog(s, T("bank") + 1.2, 0.2)} />}
      {lend > 0 && lend < 1 && <g transform={`translate(${560 + 820 * lend},${520 - Math.sin(lend * Math.PI) * 120})`}><Coin r={46} /></g>}
      {back > 0 && back < 1 && [0, 1, 2].map((i) => { const p = Math.max(0, Math.min(1, back * 1.3 - i * 0.15)); return <g key={i} transform={`translate(${1380 - 820 * p},${600 + Math.sin(p * Math.PI) * 100})`}><Coin r={26} label="%" c="#c8f5d4" /></g>; })}
    </svg>
    {s > T("interest") && <Tag x={1180} y={180} text="+ INTEREST" t={T("interest")} cps={20} color={S.accent.green} size={44} />}
    {s > L(11) && <Stamp x={960} y={980} t={L(11)} text="PRIVATE CREDIT" color="#ff8a7a" rot={-4} size={56} />}
    {s > L(12) && <svg width={1920} height={1080} style={svgFull}><path d={`M300,900 Q900,${900 - 400 * prog(s, L(12), 1)} 1700,${880 - 700 * prog(s, L(12), 1)}`} fill="none" stroke={S.accent.green} strokeWidth={12} strokeDasharray="20 14" opacity={0.0} /></svg>}
    {s > L(12) && <Slam x={480} y={160} t={L(12) + 0.2} text="FASTEST-GROWING" size={60} color={S.accent.green} w={700} />}
  </DarkStage>;
};
const S4E: React.FC = () => {
  const { s, f } = useSec(); const { L } = C4;
  return <DarkStage c1="#232038" seed="b4e">
    <Slam x={960} y={150} t={L(13)} text="PRIVATE" size={190} color={S.accent.gold} />
    {s > L(14) && <svg width={1920} height={1080} style={svgFull}><g transform="translate(960,620)" opacity={prog(s, L(14), 0.3)}>
      <rect x={-420} y={-80} width={840} height={160} rx={16} fill="#0c1020" stroke="#cfd8ff" strokeWidth={5} />
      {Array.from({ length: 6 }, (_, i) => <text key={i} x={-400 + ((i * 140 + f * 3) % 840) - 20} opacity={((i * 140 + f * 3) % 840) > 700 ? 0 : 1} y={16} fontFamily="monospace" fontWeight={900} fontSize={40} fill={i % 2 ? S.accent.red : S.accent.green}>{["BX ▲", "XYZ ▼", "ABC ▲", "QRS ▼", "LMN ▲", "TUV ▼"][i]}</text>)}
      <path d="M-440,-100 L440,100 M-440,100 L440,-100" stroke={S.accent.red} strokeWidth={14} opacity={prog(s, L(14) + 1.2, 0.2)} /></g></svg>}
    {s > L(14) && <HandText x={960} y={760} text="Not traded on the stock market every second." t={L(14)} wps={4} size={52} align="center" />}
    {s > L(15) && <Card x={1320} y={820} w={440} h={170} t={L(15)} rot={4} bg="#ffe98a"><div style={{ padding: 26, fontFamily: S.hand, fontSize: 46, textAlign: "center", fontWeight: 700 }}>Remember this!</div></Card>}
  </DarkStage>;
};
export const B04: React.FC = () => { const { L } = C4; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="b4a" a={0} b={L(2) - 0.15} outTr="whip"><S4A /></Shot>
  <Shot id="b4b" a={L(2) - 0.15} b={L(6) - 0.15} inTr="whip" outTr="whip"><S4B /></Shot>
  <Shot id="b4c" a={L(6) - 0.15} b={L(9) - 0.15} inTr="whip" outTr="whip"><S4C /></Shot>
  <Shot id="b4d" a={L(9) - 0.15} b={L(13) - 0.15} inTr="whip" outTr="zoom"><S4D /></Shot>
  <Shot id="b4e" a={L(13) - 0.15} b={B04_DUR + 1} inTr="zoom"><S4E /></Shot></AbsoluteFill>; };

// ================= CH5: the borrowing trick =================
const C5 = chap(D5 as ChData); export const B05_DUR = dur(C5);
const Stack: React.FC<{ x: number; v: number; color: string; label: string; scale?: number }> = ({ x, v, color, label, scale = 4 }) => <g transform={`translate(${x},860)`}>
  <rect x={-90} y={-v * scale} width={180} height={v * scale} rx={8} fill={color} stroke={S.ink} strokeWidth={5} />
  <text y={-v * scale - 20} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={44} fill="#fff">${Math.round(v)}</text>
  <text y={56} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={32} fill="#cfd8ff">{label}</text></g>;
const S5A: React.FC = () => {
  const { s } = useSec(); const { L, T } = C5;
  return <DarkStage c1="#2a2a44" seed="b5a">
    <HandText x={960} y={80} text="How do you buy a whole company?" t={L(0)} wps={4} size={64} align="center" />
    <svg width={1920} height={1080} style={svgFull}>
      {s > L(2) && <g transform={`translate(560,720) scale(${3 * prog(s, L(2), 0.4, Easing.out(Easing.back(1.6)))})`}><IconHouse /></g>}
      {s > T("down") && <g opacity={prog(s, T("down"), 0.3)}><rect x={1000} y={720} width={700} height={70} rx={10} fill="#76e3a0" stroke={S.ink} strokeWidth={5} /><rect x={1000} y={720} width={180} height={70} rx={10} fill="#ffc23d" stroke={S.ink} strokeWidth={5} />
        <text x={1090} y={830} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={30} fill="#ffc23d">DOWN PAYMENT</text></g>}
      {s > T("borrow") && <text x={1440} y={830} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={30} fill="#76e3a0" opacity={prog(s, T("borrow"), 0.3)}>BORROWED FROM A BANK</text>}
    </svg>
    {s > L(4) && <Stamp x={1350} y={560} t={L(4)} text="MORTGAGE" color="#76e3a0" rot={-6} size={64} />}
  </DarkStage>;
};
const S5B: React.FC = () => {
  const { s } = useSec(); const { L } = C5; const p1 = prog(s, L(6), 0.8, eio), p2 = prog(s, L(6) + 1.2, 0.8, eio);
  return <DarkStage c1="#1a2a40" seed="b5b">
    <HandText x={960} y={90} text="Buyout firms do the same with companies." t={L(5)} wps={4} size={58} align="center" />
    <svg width={1920} height={1080} style={svgFull}>
      <g transform="translate(360,760)"><Jar w={240} fill={0.6} label="THE JAR" seed="b5b" /></g>
      <g transform="translate(360,420)"><rect x={-120} y={-60} width={240} height={120} fill="#9aa4b5" stroke={S.ink} strokeWidth={6} /><text y={16} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={44} fill="#2b2333">BANK</text></g>
      <g transform="translate(1450,720) scale(2.8)"><IconFactory /></g>
      {p1 > 0 && p1 < 1 && <g transform={`translate(${480 + 860 * p1},${620 - Math.sin(p1 * Math.PI) * 120})`}><Coin r={40} label="SOME" /></g>}
      {p2 > 0 && p2 < 1 && <g transform={`translate(${480 + 860 * p2},${420 + 200 * p2})`}><Coin r={60} label="BORROWED" c="#c8f5d4" /></g>}
    </svg>
  </DarkStage>;
};
const S5C: React.FC = () => {
  const { s } = useSec(); const { L, T } = C5;
  const price = s < L(9) ? 100 : s < L(16) ? ip(s, [L(9), L(9) + 1], [100, 130]) : ip(s, [L(16), L(16) + 1], [130, 80]);
  const leo = s < L(10) ? 30 : s < L(16) ? ip(s, [L(10) + 0.5, L(11)], [30, 60]) : ip(s, [L(17), L(17) + 1], [60, 10]);
  const bank = s < L(10) ? 70 : s < L(16) ? ip(s, [L(10), L(10) + 1], [70, 0]) : 70;
  const crack = prog(s, L(16), 0.8);
  const scaleSeesaw = s > L(18) ? 1 : 0;
  return <DarkStage c1="#2c2240" seed="b5c">
    <div style={{ position: "absolute", left: 70, top: 56 }}>{big(<>Leo's <span style={{ color: S.accent.gold }}>toy castle</span> deal</>, 52)}</div>
    <svg width={1920} height={1080} style={svgFull}>
      <g transform="translate(960,700)"><Castle k={1.5} crack={crack} /></g>
      <g transform="translate(1080,300)"><PriceTag text={`$${Math.round(price)}`} color={s > L(16) ? "#ffd8d4" : s > L(9) ? "#c8f5d4" : "#fff"} rot={-6} /></g>
      {s > L(8) && <Stack x={300} v={leo} color="#ffc23d" label="LEO'S MONEY" />}
      {s > L(8) + 1.5 && <Stack x={1620} v={bank} color="#9aa4b5" label={s > L(10) && s < L(16) ? "PAID BACK ✔" : "BORROWED"} />}
    </svg>
    {s > L(9) && s < L(16) && <Tag x={760} y={170} text="CASTLE +30%" t={L(9) + 0.6} cps={22} color={S.accent.green} size={40} />}
    {s > L(12) && s < L(15) && <Slam x={330} y={250} t={L(12)} text="2×" size={140} color={S.accent.green} w={400} />}
    {s > L(14) && s < L(15) && <Stamp x={960} y={980} t={L(14)} text="LEVERAGE" color={S.accent.gold} rot={-4} size={60} />}
    {s > L(16) && s < L(18) && <Tag x={760} y={170} text="CASTLE −20%" t={L(16)} cps={22} color={S.accent.red} size={40} />}
    {s > L(17) && s < L(18) && <Slam x={330} y={250} t={L(17) + 0.6} text="−67%" size={110} color={S.accent.red} w={400} />}
    {scaleSeesaw > 0 && <AbsoluteFill style={{ background: `rgba(10,8,20,${0.85 * prog(s, L(18), 0.3)})` }} />}
    {scaleSeesaw > 0 && <><Slam x={560} y={380} t={L(18) + 0.2} text="WINS BIGGER" size={80} color={S.accent.green} w={800} /><Slam x={1360} y={520} t={T("losses")} text="LOSSES BIGGER" size={80} color={S.accent.red} w={800} /></>}
  </DarkStage>;
};
const S5D: React.FC = () => {
  const { s } = useSec(); const { L, T } = C5;
  return <DarkStage c1="#1a2a40" seed="b5d">
    <svg width={1920} height={1080} style={svgFull}>
      <g transform="translate(480,700)"><Jar w={260} fill={0.6} label="BLACKSTONE" seed="b5d" /></g>
      <g transform="translate(1400,720) scale(2.6)"><IconFactory /></g><text x={1400} y={900} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={36} fill="#fff">THE COMPANY IT BOUGHT</text>
      {s > T("sits") && <g transform="translate(1400,380)" opacity={prog(s, T("sits"), 0.3)}><rect x={-150} y={-60} width={300} height={120} rx={14} fill="#ffd8d4" stroke={S.ink} strokeWidth={6} /><text y={16} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={44} fill="#8a2a20">THE LOAN</text>
        <path d="M0,60 L0,220" stroke={S.ink} strokeWidth={10} strokeDasharray="18 10" /></g>}
    </svg>
    {s > L(20) && <Source text="Illustrative numbers. Real deals are much more complicated." t={L(20)} />}
    {s > L(20) && <div style={{ position: "absolute", left: 0, top: 120, width: 1920, textAlign: "center", fontFamily: S.hand, fontWeight: 700, fontSize: 48, color: "#fff", opacity: prog(s, L(20), 0.3) }}>Illustrative numbers · real deals are much more complicated</div>}
  </DarkStage>;
};
export const B05: React.FC = () => { const { L } = C5; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="b5a" a={0} b={L(5) - 0.15} outTr="whip"><S5A /></Shot>
  <Shot id="b5b" a={L(5) - 0.15} b={L(7) - 0.15} inTr="whip" outTr="zoom"><S5B /></Shot>
  <Shot id="b5c" a={L(7) - 0.15} b={L(19) - 0.15} inTr="zoom" outTr="whip"><S5C /></Shot>
  <Shot id="b5d" a={L(19) - 0.15} b={B05_DUR + 1} inTr="whip"><S5D /></Shot></AbsoluteFill>; };

// ================= CH6: dry powder =================
const C6 = chap(D6 as ChData); export const B06_DUR = dur(C6);
export const B06: React.FC = () => {
  const { s } = useSec(); const { L, T } = C6;
  const lp = usePose2([{ t: 0, p: "handsTable" }, { t: L(4) - 0.3, p: "kidUp", stiff: 120 }, { t: L(5), p: "handsTable" }]);
  const np = usePose2([{ t: 0, p: "explain" }, { t: L(3), p: "count" }, { t: L(6), p: "point" }]);
  const le = useExpr2([{ t: 0, e: "focused" }, { t: L(4) - 0.3, e: "worried" }, { t: L(6), e: "shock" }]);
  const ne = useExpr2([{ t: 0, e: "neutral" }, { t: L(5), e: "smirk" }]);
  const shake = s > L(4) - 0.3 && s < L(5) ? Math.sin(s * 40) * 4 : 0;
  return <AbsoluteFill style={{ background: "#000" }}>
    <Cam keys={[{ t: 0, x: 960, y: 560, z: 1.15 }, { t: L(3), x: 960, y: 560, z: 1.2 }, { t: L(4), x: 820, y: 560, z: 1.3 }, { t: L(6), x: 960, y: 540, z: 1.05 }]}>
      <Kitchen id="b6" lp={lp} np={np} le={le} ne={ne} table={<g transform={`translate(${960 + shake},770)`}><Jar w={300} fill={0.5} label="WAITING" seed="b6" /></g>}
        front={s > L(6) ? <svg width={1920} height={1080} style={svgFull}><g transform={`translate(${ip(s, [L(6), L(6) + 2.5], [2100, 1500])},900)`}><path d="M-120,-120 L-90,0 L90,0 L120,-120Z" fill="none" stroke="#fff" strokeWidth={10} /><circle cx={-70} cy={30} r={18} fill="#fff" /><circle cx={70} cy={30} r={18} fill="#fff" /><path d="M120,-120 L160,-160" stroke="#fff" strokeWidth={10} /></g></svg> : undefined} /></Cam>
    <Slam x={960} y={70} t={L(0) + 1.2} text="DRY POWDER" size={110} color={S.accent.gold} out={L(3) - 0.2} />
    {s > L(1) && s < L(3) && <HandText x={960} y={220} text="promised money, not spent yet" t={L(1)} wps={4} size={50} align="center" color="#2b2333" />}
    {s > L(3) && <Card x={560} y={60} w={800} h={210} t={L(3)} rot={-1}><div style={{ padding: "24px 34px", textAlign: "center" }}><div style={{ fontSize: 28, fontWeight: 900, color: "#8a8a92" }}>WAITING TO BE SPENT · SEPT 2026</div>
      <div style={{ fontSize: 96, fontWeight: 900, color: "#1f7a3a" }}>{s > T("billion") - 1.5 ? "≈ $229 billion" : <Money from={0} to={229000000000} t={L(3) + 1} t2={T("billion")} />}</div></div></Card>}
    <Bubble x={560} y={330} t={L(4)} out={L(5) + 0.4} text="That's a lot of waiting money." w={480} />
    {s > L(6) && <Tag x={60} y={900} text="PRICES FALL → GO SHOPPING" t={L(6) + 0.8} cps={26} color={S.accent.green} size={40} />}
    <Source text="Dry powder $228.9B at 30 Sep 2026 · Source: Blackstone Q3 2026 results (via Quartz)" t={L(3)} />
  </AbsoluteFill>;
};
