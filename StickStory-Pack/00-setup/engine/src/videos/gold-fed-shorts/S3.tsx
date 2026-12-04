// Short 3: "Gold just crashed. Three investors, three endings."
import React from "react";
import { AbsoluteFill, Easing } from "remotion";
import { prog, S, Shot, useSec } from "../../styles/stickstory/core";
import { Character, usePose2, useExpr2, Look2 } from "../../styles/stickstory/rig2";
import { HandText } from "../../styles/stickstory/fx";
import { big, Caps, Card, chap, ChData, F1, F2, F3, GOLD, GREEN, Pie, Pill, PriceLine, RED, Slam, Source, Stamp, svgV, TopTitle, VStage, W , FullVideoCTA } from "./SKit";
import D from "./ch/s3.json";
const C = chap(D as ChData); export const S3_DUR = Math.ceil((C.END + 1.2) * 10) / 10;
const { L, T } = C;
const FX = [200, 540, 880]; const LOOKS = [F1, F2, F3];
const Counter: React.FC<{ y?: number }> = ({ y = 1180 }) => <g><rect x={-40} y={y} width={W + 80} height={36} fill="#6b4a32" stroke={S.ink} strokeWidth={6} /><rect x={-40} y={y + 36} width={W + 80} height={700} fill="#3e2a1c" /></g>;
const Big: React.FC<{ id: string; L: Look2; keys: { t: number; p: string; stiff?: number }[]; ex: { t: number; e: any }[]; sweat?: boolean }> = ({ id, L: look, keys, ex, sweat }) => {
  const p = usePose2(keys); const e = useExpr2(ex);
  return <Character id={id} x={540} y={860} R={130} L={look} pose={p.pose} impact={p.impact} expr={e} clipY={1180} rim="#ffcf8a" sweat={sweat} />; };

const A: React.FC = () => { const { s } = useSec();
  return <VStage c1="#2a1414" seed="s3a">
    <svg width={W} height={1920} style={svgV}><PriceLine x={150} y={520} w={780} h={600} pts={[{ l: "record", v: 5595, hi: true }, { l: "", v: 5100 }, { l: "", v: 4400 }, { l: "now", v: 3650, hi: true }]} vmin={3200} vmax={5900} t={0.2} t2={2.2} /></svg>
    {s > 2.3 && <Slam x={540} y={300} t={2.3} text="−⅓" size={200} color={RED} w={800} />}
  </VStage>; };
const B: React.FC = () => { const { s } = useSec();
  const ps = [usePose2([{ t: 0, p: "wave" }]), usePose2([{ t: 0, p: "holdUp" }]), usePose2([{ t: 0, p: "sCalm" }])]; const e = useExpr2([{ t: 0, e: "happy" }]);
  return <VStage c1="#3a2a10" seed="s3b">
    <TopTitle text="BOUGHT GOLD NEAR THE TOP" t={L(1)} />
    <svg width={W} height={1920} style={svgV}>
      {FX.map((x, i) => <Character key={i} id={`b${i}`} x={x} y={960} R={78} L={LOOKS[i]} pose={ps[i].pose} impact={ps[i].impact} expr={e} clipY={1180} rim="#ffcf8a" />)}
      <Counter />
      {FX.map((x, i) => <g key={`g${i}`} transform={`translate(${x},1150)`}><rect x={-70} y={-40} width={140} height={44} rx={6} fill={GOLD} stroke={S.ink} strokeWidth={5} /><rect x={-50} y={-70} width={100} height={34} rx={6} fill="#ffd75e" stroke={S.ink} strokeWidth={5} /></g>)}
      {FX.map((x, i) => <text key={`n${i}`} x={x} y={1290} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={44} fill="#fff">FRIEND {i + 1}</text>)}
    </svg>
  </VStage>; };
const Phone: React.FC = () => { const { s } = useSec(); return <div style={{ position: "absolute", left: 60, top: 300, width: 300, height: 520, background: "#1b1b22", borderRadius: 40, border: `6px solid ${S.ink}`, padding: 20, boxSizing: "border-box", transform: `rotate(-6deg) translateY(${Math.sin(s * 30) * 3}px)` }}>
  <div style={{ background: "#0f1626", height: "100%", borderRadius: 20, padding: 16, boxSizing: "border-box", fontFamily: S.bold }}><div style={{ color: "#fff", fontSize: 34, fontWeight: 900 }}>GOLD</div><div style={{ color: RED, fontSize: 60, fontWeight: 900 }}>▼ RED</div>
    <svg width={220} height={200}><polyline points="0,20 40,50 80,40 120,110 160,120 220,190" fill="none" stroke={RED} strokeWidth={8} /></svg></div></div>; };
const C1: React.FC = () => { const { s } = useSec();
  return <VStage c1="#3a1414" seed="s3c">
    <TopTitle text="FRIEND 1 · PANIC" t={L(2)} color={RED} />
    <svg width={W} height={1920} style={svgV}><Big id="f1" L={F1} keys={[{ t: 0, p: "sPhone" }, { t: L(3), p: "headGrab", stiff: 200 }]} ex={[{ t: 0, e: "worried" }, { t: L(3), e: "shock" }]} sweat /><Counter /></svg>
    <Phone />
    {s > T("bottom") && <Stamp x={560} y={560} t={T("bottom")} text="SOLD AT THE BOTTOM" size={44} rot={-6} />}
  </VStage>; };
const C2: React.FC = () => { const { s } = useSec();
  return <VStage c1="#141a3a" seed="s3d">
    <TopTitle text="FRIEND 2 · ALL IN" t={L(4)} color={GOLD} />
    <svg width={W} height={1920} style={svgV}><Big id="f2" L={F2} keys={[{ t: 0, p: "counterRest" }, { t: L(5), p: "slump" }]} ex={[{ t: 0, e: "worried" }, { t: L(5), e: "sad" }]} sweat={s > L(5)} /><Counter />
      <g transform={`translate(210,520) scale(${prog(s, T("savings"), 0.4, Easing.out(Easing.back(1.8)))})`}><Pie r={130} share={1} /><text y={14} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={40} fill="#2b2333">100%</text></g>
      {s > L(5) && <g opacity={prog(s, L(5), 0.4)}><circle cx={880} cy={420} r={70} fill="#f6f0d0" /><circle cx={850} cy={400} r={64} fill="#141a3a" /><text x={760} y={560} fontFamily={S.hand} fontWeight={700} fontSize={60} fill="#fff">can't sleep</text></g>}
    </svg>
  </VStage>; };
const C3: React.FC = () => { const { s } = useSec();
  return <VStage c1="#143a24" seed="s3e">
    <TopTitle text="FRIEND 3 · A SLICE" t={L(6)} color={GREEN} />
    <svg width={W} height={1920} style={svgV}><Big id="f3" L={F3} keys={[{ t: 0, p: "sCalm" }, { t: L(8), p: "sThink" }, { t: L(9), p: "fingerUp" }]} ex={[{ t: 0, e: "neutral" }, { t: L(8), e: "focused" }, { t: L(9), e: "smirk" }]} /><Counter />
      <g transform={`translate(210,520) scale(${prog(s, T("slice"), 0.4, Easing.out(Easing.back(1.8)))})`}><Pie r={130} share={0.12} /></g>
      {s > L(7) && <g transform="translate(210,720)" opacity={prog(s, L(7), 0.3)}><Pill text="REST: OTHER THINGS" c="#dce6ff" size={30} /></g>}
    </svg>
    <Card x={700} y={330} w={330} h={300} t={T("plan")} rot={4}><div style={{ padding: 20 }}><div style={{ fontSize: 34, fontWeight: 900 }}>MY PLAN</div>{["✓ small slice", "✓ hold long", "✓ no panic"].map((x) => <div key={x} style={{ fontSize: 30, fontWeight: 800, marginTop: 14, color: "#2c6a3a" }}>{x}</div>)}</div></Card>
  </VStage>; };
const Dd: React.FC = () => { const { s } = useSec();
  const ps = [usePose2([{ t: 0, p: "headGrab" }]), usePose2([{ t: 0, p: "slump" }]), usePose2([{ t: 0, p: "fingerUp" }])];
  const es = [useExpr2([{ t: 0, e: "shock" }]), useExpr2([{ t: 0, e: "sad" }]), useExpr2([{ t: 0, e: "smirk" }])];
  const end = ["SOLD AT\nBOTTOM", "STUCK &\nSTRESSED", "STUCK TO\nTHE PLAN"];
  return <VStage c1="#1d1a2e" seed="s3f">
    <TopTitle text="SAME GOLD · SAME CRASH" t={L(10)} />
    <svg width={W} height={1920} style={svgV}>
      {FX.map((x, i) => <Character key={i} id={`d${i}`} x={x} y={960} R={78} L={LOOKS[i]} pose={ps[i].pose} impact={ps[i].impact} expr={es[i]} clipY={1180} rim="#ffcf8a" />)}
      <Counter />
      {FX.map((x, i) => s > L(10) + 0.8 + i * 0.35 && end[i].split("\n").map((ln, j) => <text key={`${i}${j}`} x={x} y={1260 + j * 50} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={42} fill={[RED, GOLD, GREEN][i]} opacity={prog(s, L(10) + 0.8 + i * 0.35, 0.3)}>{ln}</text>))}
    </svg>
    {s > L(11) && <HandText x={540} y={330} text="The plan was the difference." t={L(11) + 0.5} wps={5} size={72} align="center" w={980} glow={GREEN} />}
  </VStage>; };
const E: React.FC = () => { const { s } = useSec(); const up = prog(s, T("Nobody"), 1);
  return <VStage c1="#2a1a1a" seed="s3g">
    <TopTitle text="GOLD IN 2026" t={L(12)} color={RED} />
    <svg width={W} height={1920} style={svgV}>
      <PriceLine x={120} y={440} w={560} h={560} pts={[{ l: "Jan", v: 5595, hi: true }, { l: "", v: 4600 }, { l: "this week", v: 3650, hi: true }]} vmin={3000} vmax={5900} t={L(12)} t2={L(12) + 3.5} />
      {s > T("Nobody") && <g opacity={up}><path d={`M680,${440 + 560 - (3650 - 3000) / 2900 * 560} L${680 + 260 * up},${600}`} stroke={GREEN} strokeWidth={8} strokeDasharray="20 14" fill="none" /><path d={`M680,${440 + 560 - (3650 - 3000) / 2900 * 560} L${680 + 260 * up},${1000}`} stroke={RED} strokeWidth={8} strokeDasharray="20 14" fill="none" />
        <text x={960} y={830} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={140} fill="#fff">?</text></g>}
    </svg>
    <Source text="Price: Trading Economics & market reports, Dec 2026 · path simplified · not a forecast" t={L(12)} />
  </VStage>; };
const F: React.FC = () => { const { s } = useSec();
  return <VStage c1="#143a24" seed="s3h">
    <svg width={W} height={1920} style={svgV}><g transform={`translate(540,800) scale(${prog(s, L(14), 0.5, Easing.out(Easing.back(1.6)))})`}><Pie r={260} share={0.12} /></g></svg>
    <HandText x={540} y={240} text="How much can one thing hurt you?" t={L(14) + 0.2} wps={5} size={70} align="center" w={980} glow={GOLD} />
    {s > L(15) && <Stamp x={540} y={1200} t={L(15)} text="NOT FINANCIAL ADVICE" size={44} rot={-4} />}
  </VStage>; };

export const Short3: React.FC = () => <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="s3a" a={0} b={L(1) - 0.15} outTr="whip"><A /></Shot>
  <Shot id="s3b" a={L(1) - 0.15} b={L(2) - 0.15} inTr="whip" outTr="whip"><B /></Shot>
  <Shot id="s3c" a={L(2) - 0.15} b={L(4) - 0.15} inTr="whip" outTr="whip"><C1 /></Shot>
  <Shot id="s3d" a={L(4) - 0.15} b={L(6) - 0.15} inTr="whip" outTr="whip"><C2 /></Shot>
  <Shot id="s3e" a={L(6) - 0.15} b={L(10) - 0.15} inTr="whip" outTr="zoom"><C3 /></Shot>
  <Shot id="s3f" a={L(10) - 0.15} b={L(12) - 0.15} inTr="zoom" outTr="whip"><Dd /></Shot>
  <Shot id="s3g" a={L(12) - 0.15} b={L(14) - 0.15} inTr="whip" outTr="whip"><E /></Shot>
  <Shot id="s3h" a={L(14) - 0.15} b={L(16) - 0.15} inTr="whip" outTr="zoom"><F /></Shot>
  <Shot id="s3z" a={L(16) - 0.15} b={S3_DUR + 1} inTr="zoom"><FullVideoCTA t={L(16) - 0.15} /></Shot>
  <Caps until={L(16) - 0.2} words={D.words} lines={D.lines} y={1380} />
</AbsoluteFill>;
