// Chapter 5 - "Insurers are leaving"
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, staticFile } from "remotion";
import { clamp, eio, Flash, prog, S, Shot, useSec } from "../../styles/stickstory/core";
import { HandText, Shock, Tag } from "../../styles/stickstory/fx";
import { Card, chap, ChData, DarkStage, mk, MK, Person, PCOL, SKINS, SLUG, Slam, Source, Stamp } from "./Kit";
import US from "../../../public/aca-2027-premiums/us.json";
import D from "./ch/ch5.json";
const { T, L, END, Wd } = chap(D as ChData);
export const CH5_DUR = Math.ceil((END + 0.9) * 10) / 10;
const STATES = (US as unknown as { states: Record<string, string> }).states;

// A: insurer street - shutters come down
const SHOPS = [{ n: "AETNA", c: "#7d3cb5", t: () => T("left") - 0.1, note: "LEFT FOR 2026 · ~1M PEOPLE" }, { n: "CIGNA", c: "#1f7ab8", t: () => Wd(3, 6) - 0.2, note: "ALL MARKETPLACE STATES · 2027" },
  { n: "MOLINA", c: "#1f9a8a", t: () => -1, note: "" }, { n: "MEDICA", c: "#c8402f", t: () => -1, note: "" }, { n: "CARESOURCE", c: "#2c6fb3", t: () => -1, note: "" }];
const SA: React.FC = () => {
  const { s } = useSec(); const camX = interpolate(s, [0, L(1), L(3), L(4) + 2], [0, -60, -360, -380], { ...clamp, easing: eio }); const z = interpolate(s, [0, L(3), 19.6], [0.95, 1.05, 1.1], clamp);
  return <DarkStage c1="#1e2238" seed="c5a">
    <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: `translateX(${camX}px) scale(${z})`, transformOrigin: "50% 60%" }}>
      <svg width={2600} height={1080} style={{ position: "absolute", overflow: "visible" }}>
        <defs><pattern id="sh5" width={20} height={20} patternUnits="userSpaceOnUse"><rect width={20} height={20} fill="#8a909c" /><line x1={0} y1={18} x2={20} y2={18} stroke="#5a606c" strokeWidth={3} /></pattern></defs>
        <rect x={-400} y={880} width={3200} height={300} fill="#10121c" /><rect x={-400} y={870} width={3200} height={14} fill="#2a2e3c" />
        {SHOPS.map((sh, i) => { const x = 140 + i * 420; const t = sh.t(); const d = t > 0 ? prog(s, t, 0.5, Easing.in(Easing.quad)) : 0;
          return <g key={i} transform={`translate(${x},455) scale(0.85)`}>
            <rect x={0} y={0} width={360} height={500} fill="#e9e4da" stroke={S.ink} strokeWidth={7} />
            <rect x={-14} y={-70} width={388} height={86} rx={10} fill={d > 0.9 ? "#555a66" : sh.c} stroke={S.ink} strokeWidth={7} />
            <text x={180} y={-12} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={sh.n.length > 7 ? 40 : 50} fill="#fff">{sh.n}</text>
            <rect x={40} y={90} width={280} height={410} fill="#ffe9b0" stroke={S.ink} strokeWidth={6} />
            <g transform="translate(180,320)"><Person h={170} c={PCOL[i]} skin={SKINS[i]} /></g>
            <rect x={40} y={90} width={280} height={410 * d} fill="url(#sh5)" stroke={S.ink} strokeWidth={5} />
            {d > 0.95 && <text x={180} y={330} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={52} fill="#c8402f" transform="rotate(-10 180 330)">CLOSED</text>}
          </g>; })}
      </svg>
    </div>
    {s > T("left") && s < L(3) && <Slam x={1350} y={90} t={L(2)} text="~1 MILLION" size={96} color={S.accent.gold} sub="Aetna customers had to find a new plan (2026)" />}
    {s > L(4) && <Slam x={1200} y={90} t={L(4)} text="~369,000" size={96} color={S.accent.cyan} sub="Cigna enrollees · 11 states (2027)" />}
    <Tag x={70} y={70} text="INSURERS ARE LEAVING" t={L(0)} cps={24} color={S.accent.red} size={40} />
    <Source text="Sources: healthinsurance.org, Quartz/KFF insurer-exit trackers · storefronts illustrative" t={1} />
  </DarkStage>;
};

// A2: the map - Molina shrinks, Medica & CareSource exits
const MEDICA = ["Iowa", "Kansas", "Oklahoma"], CARE = ["West Virginia", "Ohio", "Indiana"];
const SA2: React.FC = () => {
  const { s } = useSec();
  const keys: MK[] = [{ t: 19.2, x: 1900, y: 1050, z: 0.52, tilt: 30 }, { t: L(6) - 0.3, x: 1900, y: 1050, z: 0.55, tilt: 36 }, { t: L(6) + 1.2, x: 1700, y: 950, z: 0.78, tilt: 44, rz: -4 }, { t: L(7) + 1.0, x: 2550, y: 860, z: 0.85, tilt: 44, rz: -6 }, { t: 31.4, x: 2560, y: 860, z: 0.87, tilt: 44, rz: -6 }];
  const x = mk(keys, s, "x"), y = mk(keys, s, "y"), z = mk(keys, s, "z"), tilt = mk(keys, s, "tilt"), rz = mk(keys, s, "rz");
  const hi = (names: string[], t: number, c: string) => names.map((n, i) => { const p = prog(s, t + i * 0.45, 0.35); return p > 0 ? <path key={n} d={STATES[n]} fill={c} fillOpacity={0.55 * p} stroke="#fff" strokeWidth={8} strokeOpacity={p} style={{ filter: `drop-shadow(0 0 20px ${c})` }} /> : null; });
  const lab = (n: string, lon: number, lat: number) => null;
  return <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 35%, #0b1f45 0%, #040b1e 70%)", perspective: 1500, perspectiveOrigin: "50% 35%" }}>
    <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transformStyle: "preserve-3d", transform: `translate(960px,600px) rotateX(${tilt}deg) rotateZ(${rz}deg) scale(${z}) translate(${-x}px,${-y}px)` }}>
      <div style={{ position: "absolute", left: -3000, top: -3000, width: 9840, height: 8160, background: "#03102a" }} />
      <Img src={staticFile(`${SLUG}/map.jpg`)} style={{ position: "absolute", left: 0, top: 0, width: 3840, height: 2160 }} />
      <svg width={3840} height={2160} style={{ position: "absolute", left: 0, top: 0 }}>
        {hi(MEDICA, T("Iowa") - 0.1, S.accent.red)}{hi(CARE, T("Virginia") - 0.4, "#ff9a3d")}
      </svg>
    </div>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 260, background: "linear-gradient(#040b1e, rgba(4,11,30,0))" }} />
    {s < L(6) && <Card x={1180} y={200} w={600} h={330} t={L(5) - 0.1}>
      <div style={{ height: 14, background: "#1f9a8a" }} /><div style={{ padding: "26px 40px", textAlign: "center" }}><div style={{ fontSize: 50, fontWeight: 900, color: "#1f9a8a" }}>MOLINA</div>
        <div style={{ fontSize: 110, fontWeight: 900, lineHeight: 1.1 }}>14 <span style={{ color: S.accent.red }}>→ {s > Wd(5, 7) - 0.1 ? 6 : "?"}</span></div><div style={{ fontSize: 30, fontWeight: 800, color: "#8a8a92" }}>STATES</div></div></Card>}
    {s > L(6) - 0.1 && <Tag x={70} y={760} text="MEDICA LEAVING" sub="IOWA · KANSAS · OKLAHOMA" t={L(6) - 0.1} cps={24} color={S.accent.red} size={40} />}
    {s > L(7) - 0.1 && <Tag x={70} y={880} text="CARESOURCE LEAVING" sub="WEST VIRGINIA · OHIO · INDIANA" t={L(7) - 0.1} cps={24} color="#ff9a3d" size={40} />}
    <Tag x={70} y={70} text="2027 EXITS" t={L(5) - 0.2} cps={24} color={S.accent.cyan} size={40} />
    <Source text="Source: Quartz insurer-exit list for 2027 · exits shown are statewide marketplace exits as reported" t={L(5)} />
  </AbsoluteFill>;
};

// B: single-insurer counties 93 -> 165
const SB: React.FC = () => {
  const { s, f } = useSec(); const t0 = Wd(9, 13) - 0.2, t1 = Wd(9, 19) + 0.3;
  const n = Math.round(interpolate(s, [t0, t0 + 0.4, t1 - 0.6, t1], [0, 93, 93, 165], { ...clamp, easing: eio }));
  const one = s > L(10) - 0.2;
  return <DarkStage c1="#24203a" seed="c5b">
    <HandText x={960} y={80} text="When insurers leave, competition disappears." t={L(8)} wps={4.5} size={58} align="center" />
    <svg width={1920} height={1080} style={{ position: "absolute", opacity: one ? 1 - prog(s, L(10) - 0.2, 0.4) * 0.8 : 1 }}>{Array.from({ length: 240 }, (_, i) => { const c = i % 24, r = Math.floor(i / 24); const lit = random(`ct${i}`) * 240 < n * 1.2;
      return <rect key={i} x={240 + c * 60} y={260 + r * 60} width={52} height={52} rx={8} fill={lit ? S.accent.red : "#2a3450"} opacity={lit ? 0.9 : 0.6} style={lit ? { filter: `drop-shadow(0 0 6px ${S.accent.red})` } : undefined} />; })}</svg>
    {s > t0 && !one && <Slam x={960} y={880} t={t0} text={`${n} counties`} size={84} color={S.accent.red} sub="with only ONE insurer to choose from" />}
    {one && <svg width={1920} height={1080} style={{ position: "absolute" }}><g transform={`translate(960,820) scale(${prog(s, L(10) - 0.2, 0.5, Easing.out(Easing.back(1.6)))})`}>
      <rect x={-160} y={-440} width={320} height={440} rx={12} fill="#2c6fb3" stroke={S.ink} strokeWidth={10} /><rect x={-110} y={-380} width={220} height={380} fill="#ffe9b0" stroke={S.ink} strokeWidth={8} /><circle cx={70} cy={-190} r={14} fill={S.ink} />
      <text y={-470} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={60} fill="#fff">THE ONLY INSURER</text></g></svg>}
    {s > L(11) && <Stamp x={1450} y={560} t={L(11)} text="TAKE IT OR LEAVE IT" color={S.accent.gold} rot={-10} size={50} />}
    <Tag x={70} y={960} text="1-INSURER COUNTIES: 93 → 165" t={L(9)} cps={24} color={S.accent.red} size={38} />
    <Source text="Source: healthinsurance.org analysis · tiles illustrative" t={L(9)} />
  </DarkStage>;
};

// C: your plan ends -> auto-moved into a plan you never chose
const SC: React.FC = () => {
  const { s, f } = useSec(); const belt = s > L(14) - 0.3; const bx = interpolate(s, [L(14) - 0.3, L(14) + 2.2], [300, 1150], { ...clamp, easing: eio });
  const crack = prog(s, T("ends") - 0.1, 0.4);
  return <DarkStage c1="#20283a" seed="c5c">
    <HandText x={960} y={80} text="Here's why this matters for you." t={L(12)} wps={4.5} size={60} align="center" color={S.accent.gold} />
    <svg width={1920} height={1080} style={{ position: "absolute" }}>
      <rect x={160} y={760} width={1600} height={50} rx={25} fill="#3a4050" stroke={S.ink} strokeWidth={6} />
      {Array.from({ length: 20 }, (_, i) => <circle key={i} cx={190 + ((i * 80 + (belt ? s * 120 : 0)) % 1560)} cy={785} r={14} fill="#5a6070" stroke={S.ink} strokeWidth={3} />)}
      {/* the new box */}
      <g transform="translate(1400,760)"><path d="M-170,0 L-150,-260 L150,-260 L170,0Z" fill="#c99a5a" stroke={S.ink} strokeWidth={8} /><text y={-140} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={44} fill="#3a2a10">NEW PLAN</text><text y={-80} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={70} fill="#3a2a10">???</text></g>
    </svg>
    <div style={{ position: "absolute", left: bx - 150, top: 520 + (crack > 0 && !belt ? Math.sin(f * 2) * 4 : 0), width: 300, height: 220, borderRadius: 16, background: "#fff", border: `6px solid ${S.ink}`, fontFamily: S.bold, textAlign: "center", boxSizing: "border-box", transform: `rotate(${belt ? Math.sin(s * 4) * 3 : 0}deg)`, opacity: 1 - prog(s, L(14) + 2.2, 0.4) }}>
      <div style={{ height: 50, background: crack > 0.5 ? "#888" : "#2c6fb3", color: "#fff", fontSize: 26, fontWeight: 900, lineHeight: "50px" }}>YOUR 2026 PLAN</div>
      <div style={{ fontSize: 30, fontWeight: 900, marginTop: 30, color: crack > 0.5 ? S.accent.red : "#2b2b30" }}>{crack > 0.5 ? "ENDING" : "ACTIVE"}</div>
      {crack > 0 && <svg width={300} height={220} style={{ position: "absolute", left: 0, top: 0 }}><path d="M150,0 L130,60 L170,110 L140,170 L160,220" stroke={S.ink} strokeWidth={5} fill="none" opacity={crack} /></svg>}</div>
    {["DIFFERENT PRICE", "DIFFERENT DOCTORS", "DIFFERENT DEDUCTIBLE"].map((t, i) => { const tt = [T("price"), T("doctors"), T("deductible")][i] - 0.2;
      return <Card key={i} x={180 + i * 400} y={230} w={360} h={130} t={tt} from="up" bg="linear-gradient(#fff3d6,#ffe0a0)"><div style={{ fontSize: 34, fontWeight: 900, textAlign: "center", padding: "26px 10px", color: "#7a3a10" }}>{t}</div></Card>; })}
    {s > L(15) && s < L(16) && <div style={{ position: "absolute", left: 1200, top: 900, fontFamily: S.hand, fontWeight: 700, fontSize: 48, color: "#fff", opacity: prog(s, L(15), 0.3) }}>…or pick one yourself</div>}
    {s > T("never") - 0.1 && <Stamp x={1400} y={420} t={T("never") - 0.1} text="NEVER CHOSE IT" color={S.accent.red} rot={-8} size={58} />}
    <Tag x={70} y={900} text="IF YOUR INSURER LEAVES" sub="YOU MAY BE MOVED INTO ANOTHER PLAN" t={L(13)} cps={24} color={S.accent.red} size={40} />
  </DarkStage>;
};

export const Ch5: React.FC = () => <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="c5a" a={0} b={19.4} outTr="whip"><SA /></Shot>
  <Shot id="c5a2" a={19.4} b={31.0} inTr="whip" outTr="whip"><SA2 /></Shot>
  <Shot id="c5b" a={31.0} b={44.9} inTr="whip" outTr="whip"><SB /></Shot>
  <Shot id="c5c" a={44.9} b={CH5_DUR + 1} inTr="whip"><SC /></Shot>
</AbsoluteFill>;
