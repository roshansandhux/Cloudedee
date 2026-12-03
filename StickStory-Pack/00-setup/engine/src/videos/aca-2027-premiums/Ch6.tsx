// Chapter 6 - "New rules this year" + 6b "Will the help come back?" + X "Three people, three bills"
import React from "react";
import { AbsoluteFill, Easing, interpolate, random } from "remotion";
import { clamp, Cam, eio, Flash, K, prog, S, Shot, useSec } from "../../styles/stickstory/core";
import { Character, Look2, usePose2, useExpr2 } from "../../styles/stickstory/rig2";
import { HandText, Shock, Sparkle, Tag } from "../../styles/stickstory/fx";
import { Standee } from "../../styles/stickstory/fx2";
import { Bakery, Card, chap, ChData, DarkStage, Floor3D, LINDA, mk, MK, Person, PCOL, Phone, SKINS, Slam, Source, Stamp, TOM } from "./Kit";
import D6 from "./ch/ch6.json";
import D6B from "./ch/ch6b.json";
import DX from "./ch/chx.json";

// =============== CHAPTER 6 ===============
const C6 = chap(D6 as ChData);
export const CH6_DUR = Math.ceil((C6.END + 0.9) * 10) / 10;
const S6A: React.FC = () => {
  const { s } = useSec(); const { L, T } = C6; const scr = prog(s, L(1) - 0.3, 0.6, Easing.out(Easing.back(1.2)));
  const docs = ["Photo ID", "Proof of income", "Social Security number"];
  return <DarkStage c1="#1a2c48" seed="c6a">
    <HandText x={960} y={70} text="New rules this year." t={L(0)} wps={4.5} size={64} align="center" color={S.accent.gold} />
    <div style={{ position: "absolute", left: 160, top: 190, width: 1000, height: 680, transform: `scale(${scr})`, transformOrigin: "50% 100%", borderRadius: 22, background: "#eef2f8", border: `8px solid ${S.ink}`, boxShadow: "0 40px 80px rgba(0,0,0,0.6)", fontFamily: S.bold, overflow: "hidden" }}>
      <div style={{ height: 60, background: "#d4dbe6", borderBottom: `4px solid ${S.ink}` }} />
      <div style={{ padding: "40px 60px" }}>
        <div style={{ fontSize: 26, fontWeight: 900, color: "#2c6fb3", letterSpacing: 3 }}>STEP 2 OF 6</div>
        <div style={{ fontSize: 64, fontWeight: 900, color: "#17213a", marginTop: 6 }}>Verify your identity</div>
        <div style={{ display: "flex", gap: 30, marginTop: 40 }}>
          <div style={{ width: 300, height: 190, borderRadius: 18, background: "linear-gradient(135deg,#d6e6ff,#a9c4ec)", border: `5px solid ${S.ink}`, position: "relative" }}>
            <div style={{ position: "absolute", left: 24, top: 30, width: 90, height: 110, borderRadius: 12, background: "#fff", border: `4px solid ${S.ink}` }} />{[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 136, top: 44 + i * 36, width: 130 - i * 20, height: 14, borderRadius: 7, background: "#5a7aa8" }} />)}</div>
          <div style={{ flex: 1 }}>{s > L(2) - 0.2 && <div style={{ display: "inline-block", padding: "10px 20px", borderRadius: 30, background: "#fff3d6", border: "4px solid #e0a020", fontSize: 26, fontWeight: 900, color: "#7a4a10", opacity: prog(s, L(2) - 0.2, 0.3) }}>e.g. first-time applicant + very low premium</div>}
            {s > L(3) && <div style={{ marginTop: 26, display: "flex", alignItems: "center", gap: 16, fontSize: 28, fontWeight: 900, color: "#3a46b8", opacity: prog(s, L(3), 0.3) }}><div style={{ width: 54, height: 54, borderRadius: 27, background: "#3a46b8", color: "#fff", textAlign: "center", lineHeight: "54px", fontSize: 30 }}>✓</div>checked by an outside company</div>}</div>
        </div>
        <div style={{ marginTop: 40, height: 18, borderRadius: 9, background: "#d4dbe6" }}><div style={{ width: `${30 + 40 * prog(s, L(2), 4)}%`, height: 18, borderRadius: 9, background: "#2c6fb3" }} /></div>
      </div></div>
    {docs.map((d, i) => <Card key={i} x={1250} y={250 + i * 150} w={520} h={120} t={L(4) + i * 0.35} from="right"><div style={{ display: "flex", alignItems: "center", gap: 20, padding: "28px 30px", fontSize: 34, fontWeight: 900 }}><span style={{ color: "#2c9e55", fontSize: 40 }}>✔</span>{d}</div></Card>)}
    {s > T("last") - 0.2 && <Stamp x={1510} y={760} t={T("last") - 0.2} text="DON'T WAIT" color={S.accent.red} rot={-8} size={56} />}
    <Tag x={70} y={900} text="NEW: EXTRA IDENTITY CHECKS" sub="SOME APPLICANTS IN HEALTHCARE.GOV STATES" t={L(1)} cps={24} color={S.accent.cyan} size={40} />
    <Source text="Source: NPR (Nov 1, 2026), CMS · examples simplified · have your documents ready" t={L(1)} />
  </DarkStage>;
};
const S6B: React.FC = () => {
  const { s } = useSec(); const { L, T } = C6;
  return <DarkStage c1="#2a2238" seed="c6b">
    <div style={{ position: "absolute", left: 460, top: 200, width: 1000, height: 640, borderRadius: 20, background: "linear-gradient(#e9e4da,#d0c8b8)", border: `8px solid ${S.ink}`, boxShadow: "0 30px 60px rgba(0,0,0,0.6)", fontFamily: S.bold, textAlign: "center" }}>
      <div style={{ height: 110, background: "#3a4658", color: "#fff", fontSize: 48, fontWeight: 900, lineHeight: "110px", letterSpacing: 4 }}>BROKER REGISTRATION</div>
      <div style={{ margin: "60px auto 0", width: 600, height: 300, borderRadius: 14, background: "#1d2230", border: `6px solid ${S.ink}`, position: "relative", overflow: "hidden" }}>
        <svg width={600} height={300} style={{ position: "absolute" }}><g transform={`translate(300,290) scale(${prog(s, L(5), 0.4)})`}><Person h={230} c="#5a6474" skin={SKINS[2]} /></g></svg>
        <div style={{ position: "absolute", inset: 0, background: `repeating-linear-gradient(90deg, rgba(255,255,255,0.0) 0 40px, rgba(200,200,210,0.85) 40px 50px)`, opacity: prog(s, T("paused") - 0.2, 0.4) }} /></div>
    </div>
    {s > T("paused") && <Stamp x={960} y={470} t={T("paused")} text="PAUSED" color={S.accent.red} rot={-10} size={110} />}
    {s > T("stricter") - 0.2 && <Card x={1440} y={640} w={420} h={170} t={T("stricter") - 0.2} rot={4}><div style={{ padding: "26px 30px", fontSize: 36, fontWeight: 900, textAlign: "center" }}>+ stricter<br />ID checks</div></Card>}
    <Tag x={70} y={70} text="CRACKDOWN ON BROKERS" sub="NEW REGISTRATIONS PAUSED · SEPT 2026" t={L(5)} cps={24} color={S.accent.red} size={40} />
    <Source text="Source: CMS moratorium on new broker registrations (Sept 23, 2026)" t={L(5)} />
  </DarkStage>;
};
const S6C: React.FC = () => {
  const { s } = useSec(); const { L, T } = C6; const ring = s > L(8) - 0.2 && s < T("hang") - 0.05; const off = s >= T("hang");
  const lp = usePose2([{ t: 0, p: "counterRest" }, { t: L(8) + 0.5, p: "lookRight" }, { t: T("security") - 0.2, p: "facepalm", stiff: 150 }, { t: T("hang") + 0.2, p: "thumbsUp", stiff: 200 }]);
  const tp = usePose2([{ t: 0, p: "counterRest" }, { t: L(8) + 0.2, p: "phoneEar", stiff: 160 }, { t: T("hang"), p: "holdUp", stiff: 260 }, { t: T("hang") + 0.6, p: "armsCross" }]);
  const le = useExpr2([{ t: 0, e: "neutral" }, { t: L(8) + 0.5, e: "worried" }, { t: T("hang") + 0.2, e: "smirk" }]);
  const te = useExpr2([{ t: 0, e: "neutral" }, { t: L(8) + 0.2, e: "focused" }, { t: T("security"), e: "angry" }, { t: T("hang") + 0.6, e: "smirk" }]);
  const cam: K[] = [{ t: 28.8, x: 1100, y: 520, z: 1.3 }, { t: L(8) + 1, x: 1130, y: 480, z: 1.5 }, { t: T("hang") + 0.3, x: 1000, y: 520, z: 1.25 }, { t: 44.5, x: 980, y: 520, z: 1.2 }];
  const flags = ["“FREE plan!”", "“Just need your Social Security number…”"];
  return <AbsoluteFill style={{ background: "#2a1a10" }}>
    <Cam keys={cam} shake={[{ t: T("hang"), amp: 8 }]}><Bakery id="c6c" mood="day" lp={lp} tp={tp} le={le} te={te} tProp={s > L(8) - 0.2 && !off ? <g transform="translate(-6,-18)"><Phone w={36} ring={false} /></g> : undefined} /></Cam>
    {ring && flags.map((fl, i) => { const t = i === 0 ? T("free") - 0.2 : T("security") - 0.3; return s > t ? <div key={i} style={{ position: "absolute", left: 1220 - i * 60, top: 130 + i * 150, maxWidth: 640, padding: "16px 26px", borderRadius: 26, background: "#fff", border: `5px solid ${S.ink}`, fontFamily: S.hand, fontWeight: 700, fontSize: 40, color: "#2b2b30", transform: `scale(${prog(s, t, 0.3, Easing.out(Easing.back(2)))})` }}><span style={{ color: S.accent.red, fontFamily: S.bold, fontWeight: 900 }}>🚩 </span>{fl}</div> : null; })}
    {s > L(7) && s < L(8) && <Slam x={960} y={160} t={L(7) + 0.2} text="SCAM ALERT" size={110} color={S.accent.red} />}
    {off && s < L(9) && <Slam x={1350} y={150} t={T("hang")} text="HANG UP." size={120} color={S.accent.gold} />}
    {s > L(9) && <Card x={1180} y={140} w={640} h={260} t={L(9)} rot={-2} bg="linear-gradient(#eaffef,#c8f5d4)"><div style={{ padding: "30px 40px" }}><div style={{ fontSize: 28, fontWeight: 900, color: "#2c6e49" }}>GO STRAIGHT TO</div><div style={{ fontSize: 54, fontWeight: 900 }}>HealthCare.gov</div><div style={{ fontSize: 30, fontWeight: 800, color: "#5a5a62" }}>or your state's official marketplace</div></div></Card>}
    <Tag x={70} y={900} text="NEVER GIVE YOUR SSN TO A COLD CALLER" t={L(8) + 1} cps={26} color={S.accent.red} size={38} />
  </AbsoluteFill>;
};
const CalPage: React.FC<{ m: string; d: string; t: number; hot?: boolean; label: string }> = ({ m, d, t, hot, label }) => { const { s } = useSec(); const p = prog(s, t, 0.5, Easing.out(Easing.back(1.6)));
  return p > 0 ? <div style={{ position: "absolute", left: -150, top: -400 * p, width: 300, height: 380, transform: `scale(${p})`, transformOrigin: "50% 100%" }}>
    <div style={{ width: 300, height: 340, borderRadius: 16, background: "#fffdf8", border: `7px solid ${S.ink}`, boxSizing: "border-box", overflow: "hidden", fontFamily: S.bold, textAlign: "center", boxShadow: hot ? `0 0 40px ${S.accent.red}` : undefined }}>
      <div style={{ height: 90, background: hot ? "#c8402f" : "#2c6fb3", color: "#fff", fontSize: 50, fontWeight: 900, lineHeight: "90px" }}>{m}</div>
      <div style={{ fontSize: 170, fontWeight: 900, lineHeight: "230px", color: "#2b2b30" }}>{d}</div></div>
    <div style={{ position: "absolute", left: -60, top: -80, width: 420, textAlign: "center", fontFamily: S.hand, fontWeight: 700, fontSize: 40, color: "#fff", textShadow: "0 3px 8px #000" }}>{label}</div></div> : null; };
const S6D: React.FC = () => {
  const { s } = useSec(); const { L, T, Wd } = C6;
  const keys: MK[] = [{ t: 44.0, x: -450, y: -40, z: 0.85, tilt: 50, rz: -3 }, { t: L(12), x: -200, y: -40, z: 0.92, tilt: 48 }, { t: L(13), x: 300, y: -40, z: 1.0, tilt: 46, rz: 3 }, { t: L(14), x: 600, y: -40, z: 0.95, tilt: 48, rz: 4 }, { t: 64.6, x: 620, y: -40, z: 0.97, tilt: 48, rz: 4 }];
  const x = mk(keys, s, "x"), y = mk(keys, s, "y"), z = mk(keys, s, "z"), tilt = mk(keys, s, "tilt"), rz = mk(keys, s, "rz");
  const lock = prog(s, L(14) + 0.3, 0.5, Easing.out(Easing.back(1.6)));
  return <DarkStage c1="#1e2a40" seed="c6d">
    <AbsoluteFill style={{ perspective: 1400, perspectiveOrigin: "50% 30%" }}>
      <Floor3D x={x} y={y} z={z} tilt={tilt} rz={rz} grid="rgba(120,170,255,0.15)" base="#0f1a33">
        <div style={{ position: "absolute", left: -900, top: -10, width: 2100, height: 20, borderRadius: 10, background: "linear-gradient(90deg,#47d7ff,#ffc23d,#ff3b30)", boxShadow: "0 0 30px #ffc23d" }} />
        <Standee x={-600} y={0}><CalPage m="NOV" d="1" t={L(11)} label="Open enrollment starts" /></Standee>
        <Standee x={0} y={0}><CalPage m="DEC" d="15" t={L(12)} hot label="Coverage from Jan 1" /></Standee>
        <Standee x={600} y={0}><CalPage m="JAN" d="15" t={L(13)} hot label="Final deadline" /></Standee>
        <Standee x={1050} y={0}>{lock > 0 && <svg width={260} height={300} style={{ position: "absolute", left: -130, top: -300 * lock, overflow: "visible" }}><g transform={`scale(${lock}) translate(130,150)`}><path d="M-60,-20 L-60,-70 Q-60,-120 0,-120 Q60,-120 60,-70 L60,-20" fill="none" stroke="#9aa4b5" strokeWidth={22} /><rect x={-90} y={-30} width={180} height={150} rx={20} fill="#ffc23d" stroke={S.ink} strokeWidth={8} /><circle cy={30} r={16} fill={S.ink} /></g></svg>}</Standee>
      </Floor3D></AbsoluteFill>
    {s > L(14) && <HandText x={960} y={170} text="Miss it → usually wait a whole year" t={L(14)} wps={4} size={60} align="center" color={S.accent.gold} />}
    {s > T("unless") && <div style={{ position: "absolute", left: 0, top: 265, width: 1920, textAlign: "center", fontFamily: S.hand, fontWeight: 700, fontSize: 40, color: "#cfd8ff", opacity: prog(s, T("unless"), 0.3) }}>(unless a major life change opens a special enrollment period)</div>}
    <Tag x={70} y={70} text="MARK THESE DATES" sub="HEALTHCARE.GOV STATES · SOME STATES DIFFER" t={L(10)} cps={24} color={S.accent.red} size={40} />
  </DarkStage>;
};
export const Ch6: React.FC = () => <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="c6a" a={0} b={20.4} outTr="whip"><S6A /></Shot>
  <Shot id="c6b" a={20.4} b={29.0} inTr="whip" outTr="whip"><S6B /></Shot>
  <Shot id="c6c" a={29.0} b={44.2} inTr="whip" outTr="whip"><S6C /></Shot>
  <Shot id="c6d" a={44.2} b={CH6_DUR + 1} inTr="whip"><S6D /></Shot>
</AbsoluteFill>;

// =============== CHAPTER 6b: the fight in Washington ===============
const CB = chap(D6B as ChData);
export const CH6B_DUR = Math.ceil((CB.END + 0.9) * 10) / 10;
const Dome: React.FC = () => <svg width={1920} height={1080} style={{ position: "absolute" }}>
  <defs><linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2a2050" /><stop offset="60%" stopColor="#c86a5a" /><stop offset="100%" stopColor="#f0b070" /></linearGradient></defs>
  <rect width={1920} height={1080} fill="url(#dusk)" />
  <g transform="translate(960,700)" fill="#1a1428" opacity={0.85}>
    <rect x={-520} y={-120} width={1040} height={200} /><rect x={-200} y={-260} width={400} height={150} /><path d="M-170,-260 Q-170,-460 0,-470 Q170,-460 170,-260Z" /><rect x={-14} y={-540} width={28} height={80} /><circle cy={-550} r={16} />
    {Array.from({ length: 14 }, (_, i) => <rect key={i} x={-480 + i * 70} y={-100} width={22} height={170} fill="#2e2440" />)}
  </g>
  <rect y={780} width={1920} height={300} fill="#120e1c" />
</svg>;
const S6bA: React.FC = () => {
  const { s, f } = useSec(); const { L } = CB;
  const tug = Math.sin(s * 1.3) * 30 + interpolate(s, [L(2), L(3) + 2, L(4), L(6) + 3], [0, -80, -80, 60], { ...clamp, easing: eio });
  const pro = ["Lower premiums", "Millions more covered", "Healthier pool", "Squeezed middle"]; const con = ["Big cost to taxpayers", "Money to insurers & brokers", "$0 plans invited fraud", "Could pull people off job coverage"];
  const proT = [CB.T("low") - 0.2, CB.T("millions") - 0.2, CB.T("healthier") - 0.3, CB.T("squeezed") - 0.3], conT = [CB.T("expensive") - 0.3, CB.T("flowed") - 0.2, CB.T("fraud") - 0.4, CB.T("pull") - 0.2];
  return <AbsoluteFill>
    <Dome />
    <HandText x={960} y={60} text="Will the extra help come back?" t={L(0)} wps={4.5} size={64} align="center" color="#fff" />
    <svg width={1920} height={1080} style={{ position: "absolute" }}>
      <path d={`M${300 + tug},900 Q960,${930 + Math.sin(f * 0.3) * 6} ${1620 + tug},900`} stroke="#c9a46a" strokeWidth={14} fill="none" />
      {[0, 1, 2].map((i) => <g key={`l${i}`} transform={`translate(${200 + i * 110 + tug},980) scale(-1,1)`}><Person h={180} c="#2fc26b" skin={SKINS[i]} /></g>)}
      {[0, 1, 2].map((i) => <g key={`r${i}`} transform={`translate(${1500 + i * 110 + tug},980)`}><Person h={180} c="#ff9a3d" skin={SKINS[i + 2]} /></g>)}
      <rect x={950 + tug} y={880} width={20} height={44} fill={S.accent.red} />
    </svg>
    <div style={{ position: "absolute", left: 80, top: 180, fontFamily: S.bold, fontWeight: 900, fontSize: 44, color: "#76ff3a", opacity: prog(s, L(2), 0.3), textShadow: "0 3px 8px #000" }}>SUPPORTERS</div>
    <div style={{ position: "absolute", right: 80, top: 180, fontFamily: S.bold, fontWeight: 900, fontSize: 44, color: "#ffb36b", opacity: prog(s, L(4), 0.3), textShadow: "0 3px 8px #000" }}>CRITICS</div>
    {pro.map((p, i) => <Card key={i} x={80} y={250 + i * 105} w={520} h={88} t={proT[i]} from="left" bg="linear-gradient(#eaffef,#c8f5d4)"><div style={{ padding: "20px 24px", fontSize: 32, fontWeight: 900 }}>✔ {p}</div></Card>)}
    {con.map((p, i) => <Card key={i} x={1220} y={250 + i * 105} w={630} h={88} t={conT[i]} from="right" bg="linear-gradient(#fff3e6,#ffd8b0)"><div style={{ padding: "22px 20px", fontSize: 26, fontWeight: 900, whiteSpace: "nowrap" }}>✖ {p}</div></Card>)}
    {s > L(7) && <div style={{ position: "absolute", left: 0, top: 720, width: 1920, textAlign: "center", fontFamily: S.hand, fontWeight: 700, fontSize: 48, color: "#fff", textShadow: "0 3px 10px #000", opacity: prog(s, L(7), 0.3) }}>Both sides have real numbers behind them.</div>}
    <Source text="Arguments summarised from KFF, CBPP, Paragon Health Institute, CBO estimates · not an endorsement" t={L(2)} />
  </AbsoluteFill>;
};
const S6bB: React.FC = () => {
  const { s } = useSec(); const { L, T } = CB; const sand = prog(s, L(9), 5);
  return <DarkStage c1="#2a1c2c" seed="c6bb">
    <Card x={260} y={260} w={700} h={460} t={L(8)} rot={-2}><div style={{ padding: "36px 46px" }}><div style={{ fontSize: 28, fontWeight: 900, color: "#8a8a92", letterSpacing: 2 }}>AS OF THIS VIDEO</div>
      <div style={{ fontSize: 54, fontWeight: 900, lineHeight: 1.15, marginTop: 20 }}>Extra help for 2027:</div><div style={{ fontSize: 86, fontWeight: 900, color: S.accent.red, whiteSpace: "nowrap" }}>NOT BACK</div></div></Card>
    <svg width={1920} height={1080} style={{ position: "absolute", opacity: prog(s, L(9), 0.4) }}><g transform="translate(1400,520)">
      <path d="M-120,-220 L120,-220 L120,-200 Q120,-60 10,0 Q120,60 120,200 L120,220 L-120,220 L-120,200 Q-120,60 -10,0 Q-120,-60 -120,-200Z" fill="rgba(200,230,255,0.25)" stroke="#e0bb7a" strokeWidth={10} />
      <path d={`M-90,${-180 + 160 * sand} L90,${-180 + 160 * sand} Q60,-60 0,-10 Q-60,-60 -90,${-180 + 160 * sand}Z`} fill="#ffc23d" />
      <path d={`M-100,200 L100,200 L${60 - 50 * sand},${200 - 150 * sand} L${-60 + 50 * sand},${200 - 150 * sand}Z`} fill="#ffc23d" /><rect x={-3} y={-10} width={6} height={210} fill="#ffc23d" opacity={0.8} /></g></svg>
    {s > L(9) && <HandText x={1400} y={830} text="Don't wait for Washington." t={L(9)} wps={4} size={56} align="center" w={900} color={S.accent.gold} />}
    {s > L(10) && <Stamp x={1400} y={190} t={T("deadline")} text="DEADLINE: DEC 15" color={S.accent.red} rot={-6} size={56} />}
  </DarkStage>;
};
export const Ch6b: React.FC = () => <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="c6ba" a={0} b={36.5} outTr="whip"><S6bA /></Shot>
  <Shot id="c6bb" a={36.5} b={CH6B_DUR + 1} inTr="whip"><S6bB /></Shot>
</AbsoluteFill>;

// =============== CHAPTER X: three people, three bills ===============
const CX = chap(DX as ChData);
export const CHX_DUR = Math.ceil((CX.END + 0.9) * 10) / 10;
const MARIA: Look2 = { hair: "bob", hairColor: "#1e1410", hairLight: "#4a3020", outfit: "hoodie", hoodie: ["#ffb02e", "#d0801a", "#ffd27a"], skin: ["#e0a878", "#c08050", "#8a5030"], lips: "#b0485a", earrings: "#47d7ff", brow: "#1e1410" };
const JAMES: Look2 = { hair: "spiky", hairColor: "#3a2a20", hairLight: "#6a5040", outfit: "jacket", hoodie: ["#4a8a5a", "#2e5e3a", "#7ab88a"], skin: ["#9a6a4a", "#7a4a2a", "#4a2a14"], beard: true, brow: "#2a1a10" };
const Panel: React.FC<{ x: number; on: number; color: string; title: string; sub: string; verdict: string; vt: number; vc: string; children: React.ReactNode }> = ({ x, on, color, title, sub, verdict, vt, vc, children }) => {
  const { s } = useSec(); if (on <= 0) return null;
  return <div style={{ position: "absolute", left: x, top: 150, width: 560, height: 820, transform: `translateY(${(1 - on) * 900}px)`, borderRadius: 26, background: `linear-gradient(180deg, ${color}55, #0c0e18 75%)`, border: `5px solid ${color}`, overflow: "hidden" }}>
    <svg width={560} height={480} style={{ position: "absolute", left: 0, top: 40, overflow: "visible" }}>{children}</svg>
    <div style={{ position: "absolute", left: 0, top: 470, width: 560, height: 6, background: color }} />
    <div style={{ position: "absolute", left: 0, top: 500, width: 560, textAlign: "center", fontFamily: S.bold }}><div style={{ fontSize: 54, fontWeight: 900, color: "#fff" }}>{title}</div><div style={{ fontSize: 28, fontWeight: 800, color: "#cfd8ff", marginTop: 6 }}>{sub}</div></div>
    {s > vt && <div style={{ position: "absolute", left: 30, top: 650, width: 500, padding: "16px 0", textAlign: "center", borderRadius: 16, background: vc, border: `5px solid ${S.ink}`, fontFamily: S.bold, fontWeight: 900, fontSize: 38, color: "#fff", transform: `scale(${prog(s, vt, 0.35, Easing.out(Easing.back(2)))})` }}>{verdict}</div>}
  </div>;
};
const SXA: React.FC = () => {
  const { s } = useSec(); const { L, T } = CX;
  const mp = usePose2([{ t: 0, p: "idle" }, { t: L(1) + 0.3, p: "wave", stiff: 200 }, { t: L(2), p: "thumbsUp", stiff: 180 }]); const me = useExpr2([{ t: 0, e: "happy" }, { t: L(4), e: "laugh" }]);
  const jp = usePose2([{ t: 0, p: "idle" }, { t: L(5) + 0.3, p: "wave", stiff: 200 }, { t: L(7), p: "shrug", stiff: 160 }, { t: L(8) + 1, p: "facepalm" }]); const je = useExpr2([{ t: 0, e: "happy" }, { t: L(7), e: "worried" }, { t: L(8) + 1, e: "sad" }]);
  const lp = usePose2([{ t: 0, p: "idle" }, { t: L(10), p: "headGrab", stiff: 200 }, { t: L(12), p: "fingerUp", stiff: 200 }]); const le = useExpr2([{ t: 0, e: "worried" }, { t: L(10), e: "shock" }, { t: L(12), e: "focused" }]);
  const tp = usePose2([{ t: 0, p: "idle" }, { t: L(10) + 0.2, p: "recoil", stiff: 220 }, { t: L(12), p: "point", stiff: 180 }]); const te = useExpr2([{ t: 0, e: "worried" }, { t: L(10), e: "shock" }, { t: L(12), e: "focused" }]);
  const o1 = prog(s, L(1) - 0.3, 0.6, eio), o2 = prog(s, L(5) - 0.3, 0.6, eio), o3 = prog(s, L(9) - 0.3, 0.6, eio);
  const fin = prog(s, L(13), 0.5); const hi = (k: number) => s > L(13) ? 1 : k === 0 ? (s < L(5) ? 1 : 0.35) : k === 1 ? (s < L(9) ? 1 : 0.35) : 1;
  return <DarkStage c1="#1e2438" seed="cxa">
    <HandText x={960} y={40} text={s < L(13) ? "Three quick examples" : "Same law. Completely different bills."} t={s < L(13) ? L(0) : L(14)} wps={4.5} size={60} align="center" color={S.accent.gold} />
    <div style={{ opacity: hi(0) }}><Panel x={80} on={o1} color="#47d7ff" title="MARIA, 30" sub="single · ≈ $40,000 / year" verdict="13%? MOSTLY NOT HER" vt={L(4)} vc="#2c9e55">
      <Character id="maria" x={280} y={250} R={80} L={MARIA} pose={mp.pose} impact={mp.impact} expr={me} clipY={460} rim="#9fe6ff" /></Panel></div>
    <div style={{ opacity: hi(1) }}><Panel x={680} on={o2} color="#ffb36b" title="JAMES, 45" sub="single · ≈ $70,000 / year" verdict="PAYS THE FULL +13%" vt={L(8)} vc="#d36a1b">
      <Character id="james" x={280} y={250} R={80} L={JAMES} pose={jp.pose} impact={jp.impact} expr={je} clipY={460} rim="#ffd0a0" /></Panel></div>
    <Panel x={1280} on={o3} color="#ff6a5e" title="LINDA & TOM, 60" sub="couple · ≈ $400 over the line" verdict="THE CLIFF = EVERYTHING" vt={L(11)} vc="#c8402f">
      <Character id="xl" x={180} y={270} R={70} L={LINDA} pose={lp.pose} impact={lp.impact} expr={le} clipY={460} rim="#ffd0c0" />
      <Character id="xt" x={390} y={270} R={70} L={TOM} pose={tp.pose} impact={tp.impact} expr={te} clipY={460} rim="#ffd0c0" /></Panel>
    {s > L(2) && s < L(5) - 0.4 && <div style={{ position: "absolute", left: 120, top: 120, fontFamily: S.hand, fontWeight: 700, fontSize: 34, color: "#9fe6ff", opacity: prog(s, L(2), 0.3) }}>under the cliff → credit grows with prices</div>}
    {s > L(6) && s < L(9) - 0.4 && <div style={{ position: "absolute", left: 720, top: 120, fontFamily: S.hand, fontWeight: 700, fontSize: 34, color: "#ffd0a0", opacity: prog(s, L(6), 0.3) }}>over the cliff ($62,600 single) → $0 credit</div>}
    {s > L(12) && s < L(13) && <div style={{ position: "absolute", left: 1290, top: 120, width: 560, textAlign: "center", fontFamily: S.hand, fontWeight: 700, fontSize: 32, color: "#ffc0b8", opacity: prog(s, L(12), 0.3) }}>small income change &gt; any coupon</div>}
    {s > L(16) && <AbsoluteFill style={{ background: `rgba(5,6,12,${0.93 * prog(s, L(16), 0.4)})` }} />}
    {s > L(16) && <HandText x={960} y={420} text="Don't judge your price by the headline." t={L(16)} wps={4} size={72} align="center" />}
    {s > L(17) && <Slam x={960} y={580} t={L(17) + 0.2} text="CHECK YOUR NUMBER" size={96} color={S.accent.gold} />}
    <Source text="Illustrative people · 2026 rules (48 states + DC) · not financial advice" t={L(1)} />
  </DarkStage>;
};
export const ChX: React.FC = () => <AbsoluteFill style={{ background: "#000" }}><Shot id="cxa" a={0} b={CHX_DUR + 1}><SXA /></Shot></AbsoluteFill>;
