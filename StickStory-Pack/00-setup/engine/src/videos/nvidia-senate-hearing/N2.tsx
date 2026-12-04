// Ch3–Ch6: the four moments (smuggling, personal, credibility, Washington)
import React from "react";
import { AbsoluteFill, Easing } from "remotion";
import { Cam, prog, S, Shot, useSec } from "../../styles/stickstory/core";
import { usePose2, useExpr2 } from "../../styles/stickstory/rig2";
import { ChipFly, HandText, Ring, Tag } from "../../styles/stickstory/fx";
import { big, Box, Card, chap, ChData, Claim, DarkStage, GOLD, HearingRoom, ip, LivingRoom, Moment, NV, Phone, Quote, RED, Sil, Slam, Source, Stamp, svgFull, TvHearing, WitnessCU } from "./NKit";
import { dur } from "./N1";
import D3 from "./ch/n03.json"; import D4 from "./ch/n04.json"; import D5 from "./ch/n05.json"; import D6 from "./ch/n06.json";

/** header + statement card */
export const Pt: React.FC<{ x: number; y: number; w: number; h: number; t: number; out?: number; head: string; text: React.ReactNode; color?: string; size?: number; from?: "pop" | "up" | "left" | "right"; foot?: string }> = ({ x, y, w, h, t, out, head, text, color = "#2b2333", size = 50, from = "pop", foot }) =>
  <Card x={x} y={y} w={w} h={h} t={t} out={out} from={from}><div style={{ padding: "26px 34px" }}><div style={{ fontSize: 24, fontWeight: 900, color: "#8a8a92", letterSpacing: 2 }}>{head}</div>
    <div style={{ fontSize: size, fontWeight: 900, color, lineHeight: 1.12, marginTop: 10 }}>{text}</div>{foot && <div style={{ fontSize: 22, fontWeight: 800, color: "#8a8a92", marginTop: 12 }}>{foot}</div>}</div></Card>;

// ================= CH3: smuggling =================
const C3 = chap(D3 as ChData); export const N03_DUR = dur(C3);
const S3A: React.FC = () => { const { s } = useSec(); const { L } = C3;
  return <><Cam keys={[{ t: 0, x: 960, y: 540, z: 1.0 }, { t: L(3), x: 960, y: 520, z: 1.12 }]}><WitnessCU id="n3a" /></Cam>
    <Moment n={1} title="THE SMUGGLING QUESTION" t={0.1} out={L(1) - 0.2} />
    <Pt x={90} y={110} w={820} h={250} t={L(1)} head="ACKNOWLEDGED, FOR THE FIRST TIME" text={<>Advanced Nvidia chips <span style={{ color: RED }}>were smuggled into China</span></>} from="left" />
    <Pt x={1010} y={110} w={820} h={250} t={L(2)} head="BUT, HE SAID" text={<>Nvidia <span style={{ color: "#2c9e55" }}>didn't ship them</span> there</>} from="right" />
    <Source text="Sources: NPR, PBS NewsHour, CNBC (Dec 3, 2026) · statements paraphrased" t={L(1)} />
  </>; };
const CHAIN = [{ x: 260, l: "NVIDIA", c: "#3f7d1e" }, { x: 720, l: "CUSTOMER", c: "#2c6fb3" }, { x: 1180, l: "CUSTOMER'S\nCUSTOMER", c: "#6a4fb3" }, { x: 1640, l: "???", c: "#555a66" }];
const S3B: React.FC = () => { const { s } = useSec(); const { L, T } = C3;
  const ts = [L(3) + 0.8, L(4) + 0.3, L(5) + 0.2, L(6) + 0.2];
  return <DarkStage c1="#18283a" seed="n3b">
    <HandText x={960} y={110} text="His explanation: the supply chain" t={L(3)} wps={6} size={70} align="center" glow={GOLD} />
    <svg width={1920} height={1080} style={svgFull}>
      {CHAIN.map((b, i) => s > ts[i] && <g key={i} transform={`translate(${b.x},480) scale(${prog(s, ts[i], 0.4, Easing.out(Easing.back(1.8)))})`}><Box label="" c={b.c} w={300} />
        {b.l.split("\n").map((ln, j, a) => <text key={j} y={12 + (j - (a.length - 1) / 2) * 40} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={36} fill="#fff">{ln}</text>)}</g>)}
      {[0, 1, 2].map((i) => s > ts[i + 1] && <path key={i} d={`M${CHAIN[i].x + 160},480 L${CHAIN[i + 1].x - 160},480`} stroke="#fff" strokeWidth={8} markerEnd="" opacity={0.7} strokeDasharray={i === 2 ? "16 12" : undefined} />)}
      {[0, 1, 2].map((i) => s > ts[i + 1] && <path key={`h${i}`} d={`M${CHAIN[i + 1].x - 175},462 L${CHAIN[i + 1].x - 155},480 L${CHAIN[i + 1].x - 175},498`} stroke="#fff" strokeWidth={8} fill="none" opacity={0.7} />)}
      <ChipFly a={[260, 480]} c={[490, 380]} b={[720, 480]} t={L(4) + 0.4} d={0.9} color={NV} />
      <ChipFly a={[720, 480]} c={[950, 380]} b={[1180, 480]} t={L(5) + 0.4} d={0.9} color={NV} />
      <ChipFly a={[1180, 480]} c={[1410, 380]} b={[1640, 480]} t={L(6) + 0.3} d={0.9} color={NV} />
      {s > L(6) + 1.2 && <g opacity={prog(s, L(6) + 1.2, 0.4)}>
        <path d="M1640,560 Q1660,700 1560,800" stroke={RED} strokeWidth={8} fill="none" strokeDasharray="18 12" />
        <circle cx={1530} cy={850} r={70} fill="#b8342b" stroke={S.ink} strokeWidth={6} /><text x={1530} y={864} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={34} fill="#fff">CHINA</text>
        <text x={1700} y={720} fontFamily={S.hand} fontWeight={700} fontSize={44} fill={RED}>leak?</text></g>}
    </svg>
    <Quote x={170} y={680} w={1000} t={L(7)} text="very complicated" who="Huang, describing the supply chain" src="as quoted by CNBC" size={64} />
    <Source text="Diagram is a simplified illustration of how chips can pass through resellers · Sources: CNBC, NPR" t={L(3)} />
  </DarkStage>; };
const S3C: React.FC = () => { const { s } = useSec(); const { L } = C3;
  return <DarkStage c1="#1f2a20" seed="n3c">
    <Pt x={150} y={170} w={760} h={300} t={L(8)} head="HUANG ALSO TESTIFIED" text={<>Megaspeed itself <span style={{ color: "#2c9e55" }}>did not divert</span> chips</>} from="left" />
    <Pt x={1010} y={170} w={760} h={300} t={L(9)} head="NVIDIA SAYS" text={<>Inspections found <span style={{ color: "#2c9e55" }}>no diversion</span></>} from="right" />
    <Card x={560} y={560} w={800} h={300} t={C3.T("compliance") - 0.3} bg="linear-gradient(180deg,#e9ffe0,#cdeebf)"><div style={{ padding: 34, textAlign: "center" }}><div style={{ fontSize: 26, fontWeight: 900, color: "#4d7a3a" }}>NEW ROLE</div>{big(<span style={{ color: "#1f4d12" }}>Chief Compliance Officer</span>, 62)}<div style={{ fontSize: 28, fontWeight: 800, marginTop: 10 }}>to tighten export-control checks</div></div></Card>
    <Source text="Sources: NPR, PBS, CBS News, 24/7 Wall St. · these are the company's and Huang's statements; investigations are ongoing" t={L(8)} />
  </DarkStage>; };
const S3D: React.FC = () => { const { s } = useSec(); const { L, T } = C3;
  const cut = prog(s, T("shrink"), 0.8);
  return <DarkStage c1="#2a1a1a" seed="n3d">
    <HandText x={960} y={90} text="China rules can change fast" t={L(10)} wps={5} size={72} align="center" glow={RED} />
    <svg width={1920} height={1080} style={svgFull}>
      <g transform="translate(960,600)">
        <circle r={300} fill="#2c6fb3" stroke={S.ink} strokeWidth={8} />
        <path d={`M0,0 L0,-300 A300,300 0 0,1 ${300 * Math.sin(1.2)},${-300 * Math.cos(1.2)}Z`} fill="#b8342b" stroke={S.ink} strokeWidth={8} transform={`translate(${cut * 120},${-cut * 90}) rotate(${cut * 14})`} opacity={1 - cut * 0.5} />
        <text y={40} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={46} fill="#fff">WHERE NVIDIA</text><text y={95} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={46} fill="#fff">CAN SELL</text>
        <text x={150 + cut * 120} y={-170 - cut * 90} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={34} fill="#fff">CHINA</text>
      </g>
    </svg>
    {s > T("rule") && <Stamp x={1520} y={360} t={T("rule")} text="NEW RULE" size={80} />}
    <Source text="Illustration only · slice size is not to scale" t={L(10)} />
  </DarkStage>; };
export const N03: React.FC = () => { const { L } = C3; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="n3a" a={0} b={L(3) - 0.15} outTr="whip"><S3A /></Shot>
  <Shot id="n3b" a={L(3) - 0.15} b={L(8) - 0.15} inTr="whip" outTr="whip"><S3B /></Shot>
  <Shot id="n3c" a={L(8) - 0.15} b={L(10) - 0.15} inTr="whip" outTr="zoom"><S3C /></Shot>
  <Shot id="n3d" a={L(10) - 0.15} b={N03_DUR + 1} inTr="zoom"><S3D /></Shot></AbsoluteFill>; };

// ================= CH4: personal =================
const C4 = chap(D4 as ChData); export const N04_DUR = dur(C4);
const S4A: React.FC = () => { const { s } = useSec(); const { L } = C4;
  return <><Cam keys={[{ t: 0, x: 960, y: 540, z: 1.0 }, { t: L(2), x: 960, y: 500, z: 1.12 }]}><WitnessCU id="n4a" /></Cam>
    <Moment n={2} title="THE PERSONAL QUESTIONS" t={0.1} out={L(1) - 0.2} />
    <Pt x={460} y={120} w={1000} h={230} t={L(1)} head="ADMITTED UNDER OATH" text={<>A relationship with the <span style={{ color: "#9b4fb0" }}>former Megaspeed executive</span></>} size={48} />
    <Source text="Sources: Rolling Stone, Al Jazeera, NBC News (Dec 3, 2026)" t={L(1)} />
  </>; };
const S4B: React.FC = () => { const { s } = useSec(); const { L } = C4;
  const rows = ["Name", "Employment", "Foreign contacts", "Close relationships"];
  return <DarkStage c1="#24203a" seed="n4b">
    <Card x={140} y={150} w={760} h={740} t={L(2)} rot={-2} from="up"><div style={{ padding: 40 }}><div style={{ fontSize: 26, fontWeight: 900, color: "#8a8a92" }}>ILLUSTRATIVE FORM</div>{big(<span style={{ color: "#2b2333" }}>SECURITY CLEARANCE</span>, 52)}
      {rows.map((r, i) => <div key={i} style={{ display: "flex", alignItems: "center", marginTop: 34, fontSize: 32, fontWeight: 800 }}><div style={{ width: 44, height: 44, border: `4px solid ${S.ink}`, borderRadius: 6, marginRight: 20, background: i < 3 ? "#d6f5cf" : "#fff", textAlign: "center", lineHeight: "40px", color: "#2c9e55" }}>{i < 3 ? "✓" : ""}</div>{r}{i === 3 && <span style={{ color: RED, marginLeft: 16 }}>— not disclosed</span>}</div>)}
    </div></Card>
    <Pt x={1000} y={170} w={780} h={250} t={L(3)} head="HIS ANSWER" text={<>His lawyers told him he <span style={{ color: "#2c6fb3" }}>didn't have to</span> disclose it</>} size={46} from="right" />
    <Pt x={1000} y={470} w={780} h={250} t={L(4)} head="HE ALSO SAID" text={<>He <span style={{ color: "#2c9e55" }}>never gave her</span> sensitive information</>} size={46} from="right" />
    <Source text="Form is an illustration, not the real document · Sources: Rolling Stone, Al Jazeera" t={L(2)} />
  </DarkStage>; };
const S4C: React.FC = () => { const { s } = useSec(); const { L, T } = C4;
  return <DarkStage c1="#1e2a3a" seed="n4c">
    <svg width={1920} height={1080} style={svgFull}>
      <line x1={200} x2={1720} y1={560} y2={560} stroke="#cfe2ff" strokeWidth={6} />
      {[{ x: 420, y: "2025", l: "Board asks about it", t: L(5) + 0.3 }, { x: 960, y: "2025", l: "He denies it (reports)", t: T("denied") }, { x: 1500, y: "DEC 2026", l: "Admits it under oath", t: T("denied") + 0.8 }].map((e, i) => s > e.t && <g key={i} transform={`translate(${e.x},560)`} opacity={prog(s, e.t, 0.3)}>
        <circle r={20} fill={i === 2 ? RED : GOLD} stroke={S.ink} strokeWidth={5} /><text y={-60} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={50} fill="#fff">{e.y}</text>
        <text y={80} textAnchor="middle" fontFamily={S.bold} fontWeight={800} fontSize={34} fill="#cfd8ff">{e.l}</text></g>)}
    </svg>
    <Source text="Reported by ABC News / Fox Business timelines; not independently confirmed here" t={L(5)} />
  </DarkStage>; };
const S4D: React.FC = () => { const { s } = useSec(); const { L, T } = C4;
  const mp = usePose2([{ t: 0, p: "thinkChin" }, { t: L(7), p: "palmsUp" }, { t: L(8) + 1, p: "sofa" }]); const me = useExpr2([{ t: 0, e: "focused" }, { t: L(7), e: "neutral" }]);
  const TT = (w: string) => w.includes("#") ? T(w.split("#")[0], +w.split("#")[1]) : T(w);
  const P = [{ w: "board#2", l: "BOARD" }, { w: "regulators", l: "REGULATORS" }, { w: "government", l: "GOVERNMENT" }];
  return <><Cam keys={[{ t: L(6), x: 1080, y: 520, z: 1.15 }, { t: L(8), x: 960, y: 540, z: 1.0 }]}><LivingRoom id="n4d" mp={mp} me={me} tv={<TvHearing />} /></Cam>
    {s > L(7) && <Slam x={960} y={110} t={L(7)} text="TRUST" size={130} color={GOLD} w={800} />}
    {P.map((p, i) => s > TT(p.w) && <div key={i} style={{ position: "absolute", left: 170 + i * 560, top: 300, width: 460, textAlign: "center", transform: `scale(${prog(s, TT(p.w), 0.3, Easing.out(Easing.back(2)))})`, background: "rgba(10,12,22,0.88)", border: `4px solid ${GOLD}`, borderRadius: 14, fontFamily: S.bold, fontWeight: 900, fontSize: 46, color: "#fff", padding: "16px 0" }}>{p.l}</div>)}
  </>; };
export const N04: React.FC = () => { const { L } = C4; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="n4a" a={0} b={L(2) - 0.15} outTr="whip"><S4A /></Shot>
  <Shot id="n4b" a={L(2) - 0.15} b={L(5) - 0.15} inTr="whip" outTr="whip"><S4B /></Shot>
  <Shot id="n4c" a={L(5) - 0.15} b={L(6) - 0.15} inTr="whip" outTr="zoom"><S4C /></Shot>
  <Shot id="n4d" a={L(6) - 0.15} b={N04_DUR + 1} inTr="zoom"><S4D /></Shot></AbsoluteFill>; };

// ================= CH5: credibility =================
const C5 = chap(D5 as ChData); export const N05_DUR = dur(C5);
const S5A: React.FC = () => { const { s } = useSec(); const { L } = C5;
  return <><Cam keys={[{ t: 0, x: 960, y: 560, z: 1.0 }, { t: L(3), x: 600, y: 480, z: 1.25 }]}><HearingRoom id="n5a" tense={ip(s, [L(1), L(1) + 0.6], [0, 1])} pointer={1} /></Cam>
    <Moment n={3} title="THE CREDIBILITY CLASH" t={0.1} out={L(1) - 0.2} />
    <Pt x={940} y={110} w={900} h={330} t={L(1)} head="SEN. ELIZABETH WARREN (D-MASS.) ACCUSED HUANG OF LYING TO" text={<>the public · his investors · <span style={{ color: RED }}>possibly regulators</span></>} size={50} from="right" />
    {s > L(2) && <Claim x={1000} y={470} t={L(2)} text="HER ACCUSATION · NOT PROVEN" />}
    <Source text="Sources: Engadget, CBS News, NBC News · senators shown as silhouettes" t={L(1)} />
  </>; };
const S5B: React.FC = () => { const { s } = useSec(); const { L } = C5;
  return <DarkStage c1="#2a1f2a" seed="n5b">
    <svg width={1920} height={1080} style={svgFull}><g transform="translate(400,1000)"><Sil h={560} c="#0f121b" rim="#ff9a8a" arm={1} /></g><g transform="translate(1520,1000)"><Sil h={560} c="#0b0d13" rim="#ffd79a" /></g></svg>
    <Card x={140} y={120} w={820} h={250} t={L(3)} from="left"><div style={{ padding: 30 }}><div style={{ fontSize: 24, fontWeight: 900, color: "#8a8a92" }}>THE SENATOR WANTED</div>{big(<span style={{ color: "#2b2333" }}>A simple <span style={{ color: RED }}>YES</span> or <span style={{ color: RED }}>NO</span></span>, 64)}<div style={{ fontSize: 28, fontWeight: 800, marginTop: 6 }}>were your past statements true?</div></div></Card>
    <Quote x={1000} y={200} w={760} t={L(4)} text="They were truthful." who="Huang's answer (paraphrased)" src="Engadget" size={62} />
    {s > L(4) + 0.8 && <Tag x={1000} y={560} text="NOT A YES OR NO" t={L(4) + 0.8} cps={30} color={GOLD} size={46} />}
  </DarkStage>; };
const S5C: React.FC = () => { const { s } = useSec(); const { L, T } = C5;
  return <DarkStage c1="#1a2236" seed="n5c">
    <Pt x={120} y={150} w={780} h={300} t={L(5)} head="REPORTEDLY" text={<>The <span style={{ color: "#2c6fb3" }}>S.E.C.</span> is looking into whether info was kept from investors</>} size={44} from="left" />
    {s > L(6) && <svg width={1920} height={1080} style={svgFull}>{[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${1060 + i * 150},${560})`} opacity={prog(s, L(6) + i * 0.1, 0.3)}><Sil h={170} c="#0f121b" rim="#8fb0ff" /></g>)}
      <text x={1360} y={610} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={34} fill="#fff" opacity={prog(s, L(6), 0.3)}>NVIDIA BOARD MEMBERS</text></svg>}
    <Card x={1080} y={110} w={560} h={240} t={T("subpoena")} rot={3}><div style={{ padding: 28, textAlign: "center" }}><div style={{ fontSize: 24, fontWeight: 900, color: "#8a8a92" }}>U.S. SENATE</div>{big(<span style={{ color: "#2b2333" }}>SUBPOENA</span>, 72)}<div style={{ fontSize: 26, fontWeight: 800 }}>signaled, not yet issued</div></div></Card>
    {s > L(7) && <HandText x={960} y={760} text="= they could be legally forced to testify" t={L(7)} wps={5} size={60} align="center" glow={GOLD} />}
    <Source text="Sources: CBS News (subpoena signal), reporting on SEC probe via Engadget/CNBC" t={L(5)} />
  </DarkStage>; };
const S5D: React.FC = () => { const { L } = C5;
  return <><Cam keys={[{ t: L(8), x: 960, y: 540, z: 1.0 }, { t: L(8) + 4, x: 960, y: 520, z: 1.1 }]}><WitnessCU id="n5d" /></Cam>
    <Pt x={460} y={120} w={1000} h={220} t={L(8) + 0.2} head="HUANG ALSO SAID" text={<>The board <span style={{ color: "#2c6fb3" }}>never asked him to leave</span></>} size={52} /></>; };
export const N05: React.FC = () => { const { L } = C5; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="n5a" a={0} b={L(3) - 0.15} outTr="whip"><S5A /></Shot>
  <Shot id="n5b" a={L(3) - 0.15} b={L(5) - 0.15} inTr="whip" outTr="whip"><S5B /></Shot>
  <Shot id="n5c" a={L(5) - 0.15} b={L(8) - 0.15} inTr="whip" outTr="zoom"><S5C /></Shot>
  <Shot id="n5d" a={L(8) - 0.15} b={N05_DUR + 1} inTr="zoom"><S5D /></Shot></AbsoluteFill>; };

// ================= CH6: Washington =================
const C6 = chap(D6 as ChData); export const N06_DUR = dur(C6);
const Dome: React.FC<{ k?: number }> = ({ k = 1 }) => <g transform={`scale(${k})`} fill="#e9e4d8" stroke={S.ink} strokeWidth={5}>
  <rect x={-420} y={-60} width={840} height={60} /><rect x={-300} y={-150} width={600} height={90} />
  {Array.from({ length: 13 }, (_, i) => <rect key={i} x={-290 + i * 46} y={-145} width={14} height={80} fill="#cfc8b8" />)}
  <rect x={-170} y={-220} width={340} height={70} /><path d="M-160,-220 Q-160,-420 0,-430 Q160,-420 160,-220Z" />
  <rect x={-24} y={-480} width={48} height={52} /><path d="M-14,-480 L0,-520 L14,-480Z" /></g>;
const S6A: React.FC = () => { const { s } = useSec(); const { L, T } = C6;
  return <DarkStage c1="#1d2a4a" seed="n6a">
    <svg width={1920} height={1080} style={svgFull}><g transform="translate(960,1060)" opacity={0.85}><Dome k={1.25} /></g>
      {s > L(2) && <g transform={`translate(1500,560) scale(2.6) rotate(${Math.sin(s * 30) * (s < T("twice") + 1 ? 6 : 0)})`}><Phone w={60} ring={s < T("twice") + 1} /></g>}</svg>
    <Moment n={4} title="THE WASHINGTON CONNECTION" t={0.1} out={L(1) - 0.2} />
    <Pt x={120} y={150} w={820} h={220} t={L(1)} head="PRESIDENT TRUMP" text={<>has <span style={{ color: "#2c6fb3" }}>publicly backed</span> Huang</>} size={54} from="left" />
    {s > T("twice") && <Slam x={1500} y={760} t={T("twice")} text="2 CALLS" size={90} color={GOLD} w={600} sub="after he resigned (per Huang)" />}
    <Source text="Sources: NPR, CBS News (Dec 3, 2026)" t={L(1)} />
  </DarkStage>; };
const S6B: React.FC = () => { const { s } = useSec(); const { L } = C6;
  return <DarkStage c1="#22263a" seed="n6b">
    <Pt x={160} y={140} w={1600} h={260} t={L(3)} head="HUANG TESTIFIED HE DIDN'T KNOW" text={<>that Trump and Commerce Secretary <span style={{ color: "#2c6fb3" }}>Howard Lutnick</span> hold investments in Nvidia</>} size={50} from="up" />
    <Pt x={160} y={470} w={1600} h={260} t={L(4)} head="FOX NEWS REPORTED" text={<>When the board brought him back, it cited input from <span style={{ color: RED }}>senior levels of the U.S. government</span></>} size={50} from="up" />
    <Source text="Sources: NPR, CBS News, Fox News" t={L(3)} />
  </DarkStage>; };
const S6C: React.FC = () => { const { s } = useSec(); const { L, T } = C6;
  const tilt = Math.sin(s * 2.2) * 6 * prog(s, L(6), 0.5);
  return <DarkStage c1="#1d2a3a" seed="n6c">
    <Card x={160} y={160} w={640} h={330} t={L(5)} rot={-2}><div style={{ height: 70, background: "#c8402f", color: "#fff", fontSize: 32, fontWeight: 900, textAlign: "center", lineHeight: "70px" }}>NEXT UP</div>
      <div style={{ padding: 26, textAlign: "center" }}>{big(<span style={{ color: "#2b2333" }}>Lutnick</span>, 76)}<div style={{ fontSize: 30, fontWeight: 800 }}>expected to face Congress</div></div></Card>
    {s > L(6) && <svg width={1920} height={1080} style={svgFull}><g transform="translate(1320,620)" opacity={prog(s, L(6), 0.4)}>
      <rect x={-12} y={-40} width={24} height={330} fill="#c9a24e" stroke={S.ink} strokeWidth={5} /><path d="M-120,290 L120,290 L80,250 L-80,250Z" fill="#c9a24e" stroke={S.ink} strokeWidth={5} />
      <g transform={`rotate(${tilt})`}><rect x={-380} y={-56} width={760} height={18} rx={8} fill="#c9a24e" stroke={S.ink} strokeWidth={5} />
        {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 340},-40) rotate(${-tilt})`}><path d={`M-120,120 Q0,190 120,120Z`} fill="#e7d4a0" stroke={S.ink} strokeWidth={5} /><line x1={-110} y1={120} x2={0} y2={0} stroke={S.ink} strokeWidth={3} /><line x1={110} y1={120} x2={0} y2={0} stroke={S.ink} strokeWidth={3} />
          <text y={240} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={44} fill="#fff">{d < 0 ? "BUSINESS" : "POLITICS"}</text></g>)}</g></g></svg>}
    <Source text="Source: CNBC (upcoming Lutnick testimony)" t={L(5)} />
  </DarkStage>; };
export const N06: React.FC = () => { const { L } = C6; return <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="n6a" a={0} b={L(3) - 0.15} outTr="whip"><S6A /></Shot>
  <Shot id="n6b" a={L(3) - 0.15} b={L(5) - 0.15} inTr="whip" outTr="whip"><S6B /></Shot>
  <Shot id="n6c" a={L(5) - 0.15} b={N06_DUR + 1} inTr="whip"><S6C /></Shot></AbsoluteFill>; };
