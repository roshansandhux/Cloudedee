// Cold open + chapter 1 (giant jar) + chapter 2 (whose money)
import React from "react";
import { AbsoluteFill, Easing, interpolate, random } from "remotion";
import { Cam, clamp, eio, K, prog, S, Shot, useSec } from "../../styles/stickstory/core";
import { usePose2, useExpr2 } from "../../styles/stickstory/rig2";
import { Counter, HandText, Sparkle, Tag } from "../../styles/stickstory/fx";
import { Money, Bubble, Card, chap, ChData, Coin, FlyCoin, IconFactory, IconHouse, Jar, Kitchen, Slam, svgFull } from "./BKit";
import D0 from "./ch/b00.json"; import D1 from "./ch/b01.json"; import D2 from "./ch/b02.json";
const dur = (C: { END: number }, pad = 0.9) => Math.ceil((C.END + pad) * 10) / 10;

// ---------- city at night with one glowing tower ----------
export const City: React.FC<{ glow?: number; seed?: string }> = ({ glow = 1, seed = "c" }) => {
  const { s } = useSec();
  return <AbsoluteFill style={{ background: "linear-gradient(#060a1e, #1a1840 70%, #2c2350)" }}>
    <svg width={1920} height={1080} style={svgFull}>
      {Array.from({ length: 90 }, (_, i) => <circle key={i} cx={random(`${seed}x${i}`) * 1920} cy={random(`${seed}y${i}`) * 520} r={random(`${seed}r${i}`) * 2 + 0.6} fill="#fff" opacity={0.3 + 0.5 * Math.abs(Math.sin(s * 1.3 + i))} />)}
      {Array.from({ length: 26 }, (_, i) => { const w = 60 + random(`${seed}w${i}`) * 90, h = 180 + random(`${seed}h${i}`) * 360, x = i * 76 - 40; const hero = i === 13;
        const H = hero ? 760 : h, W = hero ? 150 : w;
        return <g key={i}><rect x={x} y={1080 - H} width={W} height={H} fill={hero ? "#1d2550" : i % 2 ? "#10142c" : "#151a36"} stroke={hero ? `rgba(255,214,120,${glow})` : "none"} strokeWidth={5} />
          {Array.from({ length: Math.floor(H / 40) * 3 }, (_, j) => <rect key={j} x={x + 12 + (j % 3) * (W / 3.3)} y={1080 - H + 20 + Math.floor(j / 3) * 40} width={W / 6} height={16} fill={random(`${seed}l${i}_${j}`) > (hero ? 0.1 : 0.6) ? (hero ? `rgba(255,214,120,${0.4 + 0.6 * glow})` : "#ffd479") : "#1e2647"} opacity={hero ? 1 : 0.7} />)}</g>; })}
      <ellipse cx={13 * 76 + 35} cy={500} rx={260} ry={520} fill={`rgba(255,200,110,${0.16 * glow})`} style={{ filter: "blur(30px)" }} />
    </svg></AbsoluteFill>;
};

const C0 = chap(D0 as ChData); export const B00_DUR = dur(C0);
const SA: React.FC = () => {
  const { s } = useSec(); const { L, T } = C0;
  const cam: K[] = [{ t: 0, x: 960, y: 540, z: 1.0 }, { t: 13, x: 1030, y: 470, z: 1.25 }];
  const items = [{ t: T("apartment"), txt: "the apartment down your street", icon: <IconHouse k={0.9} />, x: 230 }, { t: T("warehouse"), txt: "the warehouse that ships your packages", icon: <IconFactory k={0.9} />, x: 780 }, { t: T("pension"), txt: "a slice of your teacher's pension", icon: <Coin r={50} label="PENSION" />, x: 1330 }];
  return <AbsoluteFill>
    <Cam keys={cam}><City glow={prog(s, 0.5, 2)} /></Cam>
    <HandText x={960} y={110} text="A company you've never thought about…" t={L(0)} wps={4} size={64} align="center" color="#fff" />
    {items.map((it, i) => <Card key={i} x={it.x} y={640} w={380} h={330} t={it.t - 0.1} from="up">
      <svg width={370} height={170} style={{ display: "block" }}><g transform="translate(185,95)">{it.icon}</g></svg>
      <div style={{ padding: "0 22px", fontSize: 30, fontWeight: 900, textAlign: "center" }}>{it.txt}</div></Card>)}
  </AbsoluteFill>;
};
const SB: React.FC = () => {
  const { s } = useSec(); const { L, T } = C0;
  return <AbsoluteFill><City glow={1} seed="c2" /><AbsoluteFill style={{ background: "rgba(5,6,20,0.65)" }} />
    <div style={{ position: "absolute", left: 0, top: 300, width: 1920, textAlign: "center", fontFamily: S.bold, fontWeight: 900, color: S.accent.gold, fontSize: 130, textShadow: "0 0 40px rgba(255,194,61,0.5)" }}>
      <Money from={0} to={1370000000000} t={L(2) + 0.3} t2={L(2) + 2.6} /></div>
    {s > L(2) + 2.6 && <div style={{ position: "absolute", left: 0, top: 470, width: 1920, textAlign: "center", fontFamily: S.hand, fontWeight: 700, fontSize: 50, color: "#fff", opacity: prog(s, L(2) + 2.6, 0.4) }}>managed (about $1.37 trillion)</div>}
    {s > L(3) && <HandText x={960} y={640} text="More than the whole economy of most countries." t={L(3)} wps={4} size={56} align="center" color="#9fe6ff" />}
    <div style={{ position: "absolute", left: 30, bottom: 24, fontFamily: S.bold, fontSize: 20, color: "rgba(255,255,255,0.6)" }}>Assets under management, Q3 2026 · Source: Blackstone Q3 2026 results</div>
  </AbsoluteFill>;
};
const SC: React.FC = () => {
  const { s } = useSec(); const { L } = C0;
  const lp = usePose2([{ t: 0, p: "lookUp" }, { t: L(5) - 0.3, p: "ask", stiff: 200 }, { t: L(6) + 0.5, p: "kidUp", stiff: 200 }]);
  const np = usePose2([{ t: 0, p: "counterRest" }, { t: L(7), p: "explain" }]);
  const le = useExpr2([{ t: 0, e: "focused" }, { t: L(5) - 0.3, e: "shock" }, { t: L(6) + 0.5, e: "laugh" }]);
  const ne = useExpr2([{ t: 0, e: "neutral" }, { t: L(5) + 0.4, e: "smirk" }, { t: L(7), e: "happy" }]);
  const cam: K[] = [{ t: 21, x: 760, y: 470, z: 1.45 }, { t: L(6) - 0.2, x: 800, y: 480, z: 1.4 }, { t: L(6) + 0.2, x: 960, y: 540, z: 1.0 }];
  return <AbsoluteFill>
    <Cam keys={cam}><Kitchen id="b0c" night tower={1} lp={lp} np={np} le={le} ne={ne} /></Cam>
    {s < L(6) && <Tag x={60} y={70} text="LEO, 5" sub="ILLUSTRATIVE CHARACTER" t={L(4)} cps={22} color={S.accent.gold} size={40} />}
    <Bubble x={720} y={140} t={L(5)} out={L(6) - 0.2} text="But what IS it?" w={520} size={56} />
    {s > L(6) && <AbsoluteFill style={{ background: `rgba(6,6,18,${0.72 * prog(s, L(6), 0.3)})` }} />}
    {s > L(6) && <Slam x={960} y={300} t={L(6)} text="BLACKSTONE" size={170} color={S.accent.gold} sub="explained like you're 5" />}
    {s > L(8) && <div style={{ position: "absolute", left: 0, top: 920, width: 1920, textAlign: "center", fontFamily: S.bold, fontWeight: 800, fontSize: 30, color: "#fff", opacity: prog(s, L(8), 0.3) }}>General information · not financial advice</div>}
  </AbsoluteFill>;
};
export const B00: React.FC = () => { const { L } = C0; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="b0a" a={0} b={L(2) - 0.15} outTr="zoom"><SA /></Shot>
  <Shot id="b0b" a={L(2) - 0.15} b={L(4) - 0.2} inTr="zoom" outTr="whip"><SB /></Shot>
  <Shot id="b0c" a={L(4) - 0.2} b={B00_DUR + 1} inTr="whip"><SC /></Shot></AbsoluteFill>; };

// ---------- chapter 1: the giant jar ----------
const C1 = chap(D1 as ChData); export const B01_DUR = dur(C1);
export const B01: React.FC = () => {
  const { s } = useSec(); const { L, T } = C1;
  const lp = usePose2([{ t: 0, p: "handsTable" }, { t: L(3), p: "lookUp" }, { t: L(8) - 0.2, p: "ask", stiff: 200 }, { t: L(10), p: "handsTable" }]);
  const np = usePose2([{ t: 0, p: "counterRest" }, { t: L(1), p: "explain" }, { t: L(4), p: "point" }, { t: L(8), p: "counterRest" }, { t: L(9), p: "thumbsUp", stiff: 220 }]);
  const le = useExpr2([{ t: 0, e: "focused" }, { t: L(3), e: "shock" }, { t: L(5), e: "focused" }, { t: L(8), e: "smirk" }, { t: L(10), e: "laugh" }]);
  const ne = useExpr2([{ t: 0, e: "happy" }, { t: L(5), e: "neutral" }, { t: L(9), e: "laugh" }]);
  const drop = interpolate(s, [L(0) + 0.6, L(0) + 1.1], [-700, 0], { ...clamp, easing: Easing.bounce });
  const fill = interpolate(s, [L(3), L(4)], [0.05, 0.6], clamp);
  const cam: K[] = [{ t: 0, x: 960, y: 540, z: 1.0 }, { t: L(3), x: 960, y: 560, z: 1.15 }, { t: L(5), x: 960, y: 560, z: 1.15 }, { t: L(8) - 0.3, x: 760, y: 500, z: 1.35 }, { t: L(9) + 0.2, x: 960, y: 540, z: 1.05 }];
  const srcs = [[200, 140], [1700, 160], [120, 520], [1800, 520], [520, -60], [1400, -60], [960, -100], [300, 300], [1600, 340]];
  return <AbsoluteFill style={{ background: "#000" }}>
    <Cam keys={cam}><Kitchen id="b1" lp={lp} np={np} le={le} ne={ne}
      table={<g transform={`translate(960,${770 + drop})`}><Jar w={300} fill={fill} label={s > L(4) ? "BLACKSTONE" : undefined} seed="b1" /></g>}
      front={<svg width={1920} height={1080} style={svgFull}>{s > L(3) && s < L(4) + 1 && srcs.flatMap(([x, y], i) => [0, 1, 2].map((k) => <FlyCoin key={`${i}${k}`} x0={x} y0={y} x1={960} y1={560} t={L(3) + i * 0.18 + k * 0.55} d={0.7} r={26} />))}</svg>} /></Cam>
    {s > T("expert") && s < L(4) && <Tag x={60} y={70} text="AN EXPERT LOOKS AFTER IT" t={T("expert")} cps={26} color={S.accent.gold} size={40} />}
    {s > L(5) && s < L(8) && <Card x={1180} y={60} w={680} h={200} t={L(5)} out={L(8) - 0.4} rot={2}><div style={{ padding: "26px 34px" }}><div style={{ fontSize: 30, color: "#8a8a92", fontWeight: 900 }}>NOT ITS OWN MONEY</div><div style={{ fontSize: 50, fontWeight: 900 }}>{s > L(7) ? <>= an <span style={{ color: "#2c6fb3" }}>asset manager</span></> : "other people's money"}</div></div></Card>}
    <Bubble x={640} y={150} t={L(8)} out={L(9) - 0.1} text="So it's like a babysitter… for money?" w={560} />
    <Bubble x={1300} y={120} t={L(9)} out={B01_DUR} text="A very, VERY expensive babysitter." w={560} />
  </AbsoluteFill>;
};

// ---------- chapter 2: whose money ----------
const C2 = chap(D2 as ChData); export const B02_DUR = dur(C2);
export const B02: React.FC = () => {
  const { s } = useSec(); const { L, T } = C2;
  const lp = usePose2([{ t: 0, p: "lookUp" }, { t: L(5) - 0.2, p: "point", stiff: 200 }, { t: L(7), p: "handsTable" }]);
  const np = usePose2([{ t: 0, p: "count" }, { t: L(5), p: "counterRest" }, { t: L(6), p: "explain" }]);
  const le = useExpr2([{ t: 0, e: "focused" }, { t: L(5) - 0.2, e: "shock" }, { t: L(7), e: "focused" }]);
  const ne = useExpr2([{ t: 0, e: "happy" }, { t: L(6), e: "neutral" }]);
  const coins = [{ t: T("pension"), l: "PENSIONS", c: "#9fe6ff", x0: 200 }, { t: T("insurance"), l: "INSURERS", c: "#c8f5d4", x0: 1720 }, { t: T("universities"), l: "UNIVERSITIES", c: "#ffd8d4", x0: 160 }, { t: T("savings", 2), l: "COUNTRY FUNDS", c: "#e7dcff", x0: 1760 }, { t: T("rich"), l: "RICH FAMILIES", c: "#fff1b0", x0: 300 }, { t: T("regular"), l: "REGULAR SAVERS", c: "#ffe0b0", x0: 1600 }];
  const shown = coins.filter((c) => s > c.t + 1.1);
  return <AbsoluteFill style={{ background: "#000" }}>
    <Cam keys={[{ t: 0, x: 960, y: 520, z: 1.1 }, { t: L(5) - 0.3, x: 960, y: 520, z: 1.1 }, { t: L(5), x: 780, y: 500, z: 1.3 }, { t: L(7), x: 960, y: 540, z: 1.05 }]}>
      <Kitchen id="b2" lp={lp} np={np} le={le} ne={ne} table={<g transform="translate(960,770)"><Jar w={300} fill={0.6 + shown.length * 0.05} label="BLACKSTONE" seed="b2" /></g>}
        front={<svg width={1920} height={1080} style={svgFull}>{coins.map((c, i) => <FlyCoin key={i} x0={c.x0} y0={120} x1={960} y1={600} t={c.t} d={1.1} r={60} label={c.l.split(" ")[0]} c={c.c} />)}</svg>} /></Cam>
    <div style={{ position: "absolute", left: 50, top: 60, display: "flex", flexDirection: "column", gap: 12 }}>{shown.map((c, i) => <div key={i} style={{ padding: "10px 22px", borderRadius: 12, background: c.c, border: `4px solid ${S.ink}`, fontFamily: S.bold, fontWeight: 900, fontSize: 30, opacity: prog(s, c.t + 1.1, 0.3), transform: `translateX(${(1 - prog(s, c.t + 1.1, 0.3, Easing.out(Easing.back(1.6)))) * -300}px)` }}>{c.l}</div>)}</div>
    <Bubble x={700} y={160} t={L(5)} out={L(6) + 0.6} text="So my teacher's money might be in there?" w={560} />
    {s > L(7) && <HandText x={1200} y={130} text="That's why it matters." t={L(7) + 0.6} wps={3} size={54} align="center" w={900} color="#2b2333" />}
  </AbsoluteFill>;
};
