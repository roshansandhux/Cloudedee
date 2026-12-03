// Ch10 401(k), Ch11 where you meet it, Ch12 what it means, Ending
import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { Cam, clamp, eio, K, prog, S, Shot, useSec } from "../../styles/stickstory/core";
import { usePose2, useExpr2 } from "../../styles/stickstory/rig2";
import { HandText, Sparkle, Tag } from "../../styles/stickstory/fx";
import { Bubble, Card, chap, ChData, Coin, DarkStage, IconFactory, IconHouse, ip, Jar, Kitchen, Money, Slam, Source, Stamp, svgFull } from "./BKit";
import D10 from "./ch/b10.json"; import D11 from "./ch/b11.json"; import D12 from "./ch/b12.json"; import D13 from "./ch/b13.json";
const dur = (C: { END: number }, pad = 0.9) => Math.ceil((C.END + pad) * 10) / 10;
const big = (txt: React.ReactNode, size = 60, color = "#fff") => <div style={{ fontFamily: S.bold, fontWeight: 900, fontSize: size, color, textShadow: "0 6px 16px rgba(0,0,0,0.5)" }}>{txt}</div>;

// ================= CH10: 401(k) =================
const C10 = chap(D10 as ChData); export const B10_DUR = dur(C10);
const S10A: React.FC = () => {
  const { s } = useSec(); const { L, T } = C10; const opts = ["U.S. stock fund", "International fund", "Bond fund", "Target-date 2055"];
  const nw = prog(s, T("offer") , 0.5, Easing.out(Easing.back(1.6)));
  return <DarkStage c1="#1c2a40" seed="b10a">
    <div style={{ position: "absolute", left: 100, top: 140, width: 1120, height: 760, borderRadius: 26, background: "#2a2d34", border: `8px solid ${S.ink}`, padding: 26, boxSizing: "border-box" }}>
      <div style={{ width: "100%", height: "100%", borderRadius: 12, background: "#f4f7fb", fontFamily: S.bold, padding: "30px 44px", boxSizing: "border-box" }}>
        <div style={{ fontSize: 44, fontWeight: 900, color: "#1f3f7a" }}>My 401(k) · choose investments</div>
        {opts.map((o, i) => <div key={o} style={{ marginTop: 18, padding: "16px 24px", borderRadius: 12, border: "3px solid #c9d2e0", background: "#fff", fontSize: 34, fontWeight: 800 }}>○ {o}</div>)}
        {nw > 0 && <div style={{ marginTop: 18, padding: "16px 24px", borderRadius: 12, border: "4px solid #d36a1b", background: "#fff4e6", fontSize: 36, fontWeight: 900, transform: `scale(${nw})`, transformOrigin: "0 50%" }}>○ Private markets <span style={{ background: "#d36a1b", color: "#fff", borderRadius: 8, padding: "2px 12px", fontSize: 26, marginLeft: 12 }}>NEW</span></div>}
      </div></div>
    <HandText x={960} y={30} text="The jar reaches for your retirement account." t={L(0)} wps={4} size={52} align="center" />
    {s > L(1) && <Card x={1270} y={380} w={600} h={280} t={L(1) + 0.3} rot={-2}><div style={{ padding: "24px 32px" }}><div style={{ fontSize: 28, fontWeight: 900, color: "#8a8a92" }}>JANUARY 2026</div>{big(<span style={{ color: "#2b2333" }}>Blackstone + Empower</span>, 52)}<div style={{ fontSize: 28, fontWeight: 800 }}>private funds inside 401(k) plans</div></div></Card>}
    <Source text="Empower partnership announced Jan 2026 · Source: Bloomberg" t={L(1)} />
  </DarkStage>;
};
const S10B: React.FC = () => {
  const { s } = useSec(); const { L } = C10; const tilt = s < L(3) ? -10 : s < L(4) ? 10 : interpolate(s, [L(4), L(4) + 0.8], [10, 0], clamp);
  return <DarkStage c1="#2a2238" seed="b10b">
    <svg width={1920} height={1080} style={svgFull}><g transform="translate(960,760)"><rect x={-14} y={-360} width={28} height={360} fill="#c9a26b" stroke={S.ink} strokeWidth={5} /><path d="M-140,0 L140,0 L100,-40 L-100,-40Z" fill="#a8824e" stroke={S.ink} strokeWidth={5} />
      <g transform={`translate(0,-360) rotate(${tilt})`}><rect x={-520} y={-10} width={1040} height={20} rx={10} fill="#c9a26b" stroke={S.ink} strokeWidth={5} /></g></g></svg>
    <Card x={160} y={260 + Math.sin(-tilt * Math.PI / 180) * -500} w={640} h={300} t={L(2)} from="left" bg="linear-gradient(#eaffef,#c8f5d4)"><div style={{ padding: "26px 32px" }}><div style={{ fontSize: 30, fontWeight: 900, color: "#2c6e49" }}>SUPPORTERS SAY</div><div style={{ fontSize: 38, fontWeight: 900, marginTop: 10 }}>Regular workers should get the same investments as pensions & rich families.</div></div></Card>
    <Card x={1120} y={260 + Math.sin(tilt * Math.PI / 180) * -500} w={640} h={300} t={L(3)} from="right" bg="linear-gradient(#fff0ee,#ffd2cc)"><div style={{ padding: "26px 32px" }}><div style={{ fontSize: 30, fontWeight: 900, color: "#8a2a20" }}>CRITICS ASK</div><div style={{ fontSize: 38, fontWeight: 900, marginTop: 10 }}>Will savers understand the fees… and the narrow exit door?</div></div></Card>
    {s > L(4) && <HandText x={960} y={70} text="Both questions are fair." t={L(4)} wps={3} size={64} align="center" color={S.accent.gold} />}
    {s > L(5) && <Tag x={600} y={940} text="IF IT SHOWS UP IN YOUR PLAN: NOW YOU KNOW WHAT TO ASK" t={L(5) + 0.5} cps={34} color={S.accent.gold} size={34} />}
  </DarkStage>;
};
export const B10: React.FC = () => { const { L } = C10; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="b10a" a={0} b={L(2) - 0.15} outTr="whip"><S10A /></Shot>
  <Shot id="b10b" a={L(2) - 0.15} b={B10_DUR + 1} inTr="whip"><S10B /></Shot></AbsoluteFill>; };

// ================= CH11: where you meet Blackstone =================
const C11 = chap(D11 as ChData); export const B11_DUR = dur(C11);
export const B11: React.FC = () => {
  const { s } = useSec(); const { L } = C11;
  const panels = [{ t: L(2), l: "Your apartment building", c: "#ffd8d4", i: <IconHouse k={1.6} /> },
    { t: L(3), l: "The box on your doorstep", c: "#fff1b0", i: <g><rect x={-70} y={-50} width={140} height={100} fill="#d9a066" stroke={S.ink} strokeWidth={5} /><path d="M-70,-50 L0,-80 L70,-50" fill="#e8b47a" stroke={S.ink} strokeWidth={5} /><rect x={-14} y={-50} width={28} height={100} fill="#c08a52" /></g> },
    { t: L(4), l: "The hotel on holiday", c: "#d6e6ff", i: <g><rect x={-60} y={-90} width={120} height={150} fill="#d8d2c4" stroke={S.ink} strokeWidth={5} />{Array.from({ length: 6 }, (_, j) => <rect key={j} x={-44 + (j % 2) * 52} y={-74 + Math.floor(j / 2) * 44} width={36} height={30} fill="#ffd479" stroke={S.ink} strokeWidth={3} />)}</g> },
    { t: L(5), l: "Your teacher's pension", c: "#c8f5d4", i: <Coin r={64} label="PENSION" /> }];
  const fade = prog(s, L(6) - 0.2, 0.5);
  return <DarkStage c1="#1e2a40" seed="b11">
    <HandText x={960} y={60} text="You might meet it many times a day…" t={L(1)} wps={4} size={56} align="center" />
    {panels.map((p, i) => <div key={i} style={{ opacity: 1 - fade * 0.75 }}><Card x={100 + i * 440} y={260} w={400} h={460} t={p.t - 0.1} from="up" bg={`linear-gradient(${p.c},#fff)`}>
      <svg width={390} height={260} style={{ display: "block" }}><g transform="translate(195,150)">{p.i}</g></svg>
      <div style={{ padding: "0 20px", fontSize: 34, fontWeight: 900, textAlign: "center" }}>{p.l}</div>
      <div style={{ marginTop: 12, fontFamily: S.hand, fontSize: 28, textAlign: "center", color: "#6a6a72" }}>might link back to one of its funds</div></Card></div>)}
    {s > L(6) && <HandText x={960} y={780} text="It's not a brand you buy." t={L(6)} wps={3.5} size={56} align="center" />}
    {s > L(7) && <Slam x={960} y={870} t={L(7)} text="THE COMPANY BEHIND THE COMPANIES" size={66} color={S.accent.gold} w={1700} />}
  </DarkStage>;
};

// ================= CH12: what it means for you =================
const C12 = chap(D12 as ChData); export const B12_DUR = dur(C12);
export const B12: React.FC = () => {
  const { s } = useSec(); const { L } = C12;
  const np = usePose2([{ t: 0, p: "count" }, { t: L(5), p: "explain" }]); const lp = usePose2([{ t: 0, p: "lookUp" }, { t: L(5), p: "handsTable" }]);
  const ne = useExpr2([{ t: 0, e: "focused" }, { t: L(5), e: "neutral" }]); const le = useExpr2([{ t: 0, e: "focused" }]);
  const pts = [{ t: L(1), n: "1", a: "A manager of other people's money", b: "pensions, insurers, universities, wealthy families… maybe your 401(k)" }, { t: L(3), n: "2", a: "Paid two ways", b: "steady yearly fee + a big slice of profits" }, { t: L(4), n: "3", a: "\"Private\" = you may wait", b: "to get your money out" }];
  const qs = [{ t: L(5) + 1.2, q: "What are ALL the fees?" }, { t: L(6), q: "How fast can I get my money out?" }, { t: L(7), q: "What if everyone wants out at once?" }];
  const ph2 = s > L(5) - 0.2;
  return <AbsoluteFill style={{ background: "#000" }}>
    <Cam keys={[{ t: 0, x: 1100, y: 560, z: 1.0 }, { t: B12_DUR, x: 1100, y: 560, z: 1.05 }]}><Kitchen id="b12" lp={lp} np={np} le={le} ne={ne} /></Cam>
    <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(10,10,20,0.88) 0%, rgba(10,10,20,0.75) 52%, rgba(10,10,20,0) 70%)" }} />
    <div style={{ position: "absolute", left: 70, top: 60 }}>{big(ph2 ? "Before you invest, ask:" : "3 things to remember", 58, S.accent.gold)}</div>
    {!ph2 && pts.map((p, i) => <Card key={i} x={70} y={200 + i * 230} w={1000} h={200} t={p.t} from="left"><div style={{ display: "flex", alignItems: "center", height: "100%", gap: 28, padding: "0 30px" }}>
      <div style={{ width: 90, height: 90, borderRadius: 45, background: S.accent.gold, border: `5px solid ${S.ink}`, fontSize: 54, fontWeight: 900, textAlign: "center", lineHeight: "82px", flexShrink: 0 }}>{p.n}</div>
      <div><div style={{ fontSize: 42, fontWeight: 900 }}>{p.a}</div><div style={{ fontSize: 28, fontWeight: 700, color: "#5a5a62" }}>{p.b}</div></div></div></Card>)}
    {ph2 && qs.map((q, i) => <Card key={i} x={70} y={220 + i * 220} w={1000} h={170} t={q.t} from="left"><div style={{ display: "flex", alignItems: "center", height: "100%", gap: 26, padding: "0 30px", fontSize: 46, fontWeight: 900 }}><span style={{ color: "#2c6fb3", fontSize: 64 }}>?</span>{q.q}</div></Card>)}
    <Source text="General information, not financial advice." t={0} />
  </AbsoluteFill>;
};

// ================= ENDING =================
const C13 = chap(D13 as ChData); export const B13_DUR = Math.ceil((C13.END + 3.2) * 10) / 10;
export const B13: React.FC = () => {
  const { s, f } = useSec(); const { L } = C13;
  const lp = usePose2([{ t: 0, p: "lookUp" }, { t: L(1), p: "ask" }, { t: L(4) - 0.2, p: "kidUp", stiff: 200 }, { t: L(5), p: "handsTable" }]);
  const np = usePose2([{ t: 0, p: "counterRest" }, { t: L(2), p: "thumbsUp" }, { t: L(5), p: "explain" }]);
  const le = useExpr2([{ t: 0, e: "neutral" }, { t: L(1), e: "focused" }, { t: L(4) - 0.2, e: "laugh" }, { t: L(6), e: "happy" }]);
  const ne = useExpr2([{ t: 0, e: "happy" }, { t: L(4), e: "laugh" }, { t: L(5), e: "happy" }]);
  const end = s > L(7) - 0.2; const click = prog(s, L(7) + 2.2, 0.25);
  return <AbsoluteFill style={{ background: "#000" }}>
    <Cam keys={[{ t: 0, x: 420, y: 340, z: 1.6 }, { t: L(1) - 0.4, x: 420, y: 340, z: 1.6 }, { t: L(1), x: 960, y: 540, z: 1.08 }, { t: L(6), x: 960, y: 540, z: 1.15 }]}>
      <Kitchen id="b13" night tower={0.6 + 0.4 * Math.sin(f * 0.08)} lp={lp} np={np} le={le} ne={ne} table={<g transform="translate(960,770)"><Jar w={200} fill={s > L(6) ? 0.08 : 0.7} label={s > L(6) ? "LEO" : "BLACKSTONE"} seed="b13" /></g>} /></Cam>
    <Bubble x={680} y={160} t={L(1)} out={L(2) - 0.1} text="So it's a giant jar… and they get paid for holding it." w={600} size={38} />
    <Bubble x={1300} y={120} t={L(2)} out={L(4) - 0.1} text="Yep." w={240} />
    {s > L(3) && s < L(4) && <div style={{ position: "absolute", left: 0, top: 40, width: 1920, textAlign: "center" }}>{big(<Money from={400000} to={1370000000000} t={L(3) + 1} t2={L(3) + 5.5} />, 80, S.accent.gold)}</div>}
    <Bubble x={680} y={160} t={L(4)} out={L(5) - 0.1} text="Can I have a jar?" w={460} size={52} />
    <Bubble x={1300} y={110} t={L(5)} out={L(7) - 0.3} text="Start small. Every big jar began with a few coins." w={560} size={38} />
    {end && <AbsoluteFill style={{ background: `rgba(6,6,16,${0.82 * prog(s, L(7) - 0.2, 0.4)})` }} />}
    {end && <>
      <HandText x={960} y={200} text="Next time: another giant company you use every day without knowing it." t={L(7)} wps={4.5} size={50} align="center" w={1500} />
      <div style={{ position: "absolute", left: 960 - 330, top: 480, width: 660, height: 150, borderRadius: 30, background: click > 0.5 ? "#4a4a52" : "#e62117", border: `7px solid ${S.ink}`, fontFamily: S.bold, fontWeight: 900, fontSize: 66, color: "#fff", textAlign: "center", lineHeight: "136px", transform: `scale(${prog(s, L(7) + 0.4, 0.4, Easing.out(Easing.back(1.8))) * (1 - 0.06 * Math.sin(click * Math.PI))})` }}>{click > 0.5 ? "SUBSCRIBED ✔" : "SUBSCRIBE"}</div>
      {s > L(7) + 1 && <svg width={1920} height={1080} style={svgFull}><g transform={`translate(${interpolate(click, [0, 1], [1500, 1020])},${interpolate(click, [0, 1], [860, 590])})`}><path d="M0,0 L0,60 L14,48 L24,72 L34,68 L24,44 L44,44Z" fill="#fff" stroke={S.ink} strokeWidth={5} /></g></svg>}
      {s > L(8) && <div style={{ position: "absolute", left: 0, top: 820, width: 1920, textAlign: "center", fontFamily: S.bold, fontWeight: 800, fontSize: 32, color: "rgba(255,255,255,0.85)", opacity: prog(s, L(8), 0.3) }}>Not financial advice · Leo & Aunt Nora are illustrative characters</div>}
    </>}
    <AbsoluteFill style={{ background: "#000", opacity: prog(s, B13_DUR - 1.0, 0.9) }} />
  </AbsoluteFill>;
};
