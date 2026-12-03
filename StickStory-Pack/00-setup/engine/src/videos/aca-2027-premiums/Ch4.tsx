// Chapter 4 - "Why 2027 costs more" (risk pool bucket, +13%, sticker price vs what you pay)
import React from "react";
import { AbsoluteFill, Easing, interpolate, random } from "remotion";
import { clamp, Cam, eio, Flash, FreezeLook, K, prog, S, Shot, useSec } from "../../styles/stickstory/core";
import { usePose2, useExpr2 } from "../../styles/stickstory/rig2";
import { HandText, Shock, Sparkle, Tag } from "../../styles/stickstory/fx";
import { Box3D, Standee } from "../../styles/stickstory/fx2";
import { Bakery, Card, chap, ChData, DarkStage, Floor3D, mk, MK, Person, PCOL, SKINS, Slam, Source, Stamp } from "./Kit";
import D from "./ch/ch4.json";
const { T, L, END, Wd } = chap(D as ChData);
export const CH4_DUR = Math.ceil((END + 0.9) * 10) / 10;

// A: the shared bucket
const BK = { x: 960, y: 760, w: 420, h: 360 };
const SA: React.FC = () => {
  const { s, f } = useSec();
  const level = interpolate(s, [L(1), L(3), L(8), L(8) + 3], [0.35, 0.85, 0.85, 0.3], { ...clamp, easing: eio });
  const leave = (i: number) => Math.max(0, s - L(5) - i * 0.25);
  const price = interpolate(s, [L(4), L(4) + 0.4, L(8) + 1, L(8) + 2], [1, 1.25, 1.25, 1.7], { ...clamp, easing: Easing.out(Easing.back(2)) });
  const healthy = [[380, 0], [560, 1], [1360, 2], [1540, 3]] as const; const sick = [[760, 0], [1180, 1]] as const;
  return <DarkStage c1="#17304a" seed="c4a">
    <svg width={1920} height={1080} style={{ position: "absolute" }}>
      <defs><clipPath id="bkc"><path d={`M${BK.x - BK.w / 2},${BK.y - BK.h} L${BK.x + BK.w / 2},${BK.y - BK.h} L${BK.x + BK.w * 0.4},${BK.y} L${BK.x - BK.w * 0.4},${BK.y}Z`} /></clipPath>
        <linearGradient id="wtr" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#7fe8a0" /><stop offset="100%" stopColor="#1f8a4c" /></linearGradient></defs>
      <ellipse cx={BK.x} cy={BK.y + 10} rx={260} ry={36} fill="rgba(0,0,0,0.5)" />
      <path d={`M${BK.x - BK.w / 2},${BK.y - BK.h} L${BK.x + BK.w / 2},${BK.y - BK.h} L${BK.x + BK.w * 0.4},${BK.y} L${BK.x - BK.w * 0.4},${BK.y}Z`} fill="#3a4658" stroke={S.ink} strokeWidth={10} />
      <g clipPath="url(#bkc)"><rect x={BK.x - 300} y={BK.y - BK.h * level + Math.sin(s * 3) * 5} width={600} height={BK.h} fill="url(#wtr)" />
        {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={BK.x - 160 + (i % 7) * 52} cy={BK.y - BK.h * level + 30 + Math.floor(i / 7) * 50} r={18} fill="#ffc23d" stroke={S.ink} strokeWidth={3} opacity={level > 0.2 + i * 0.04 ? 0.9 : 0} />)}</g>
      <path d={`M${BK.x - BK.w / 2 - 20},${BK.y - BK.h} Q${BK.x},${BK.y - BK.h - 220} ${BK.x + BK.w / 2 + 20},${BK.y - BK.h}`} fill="none" stroke="#9aa4b5" strokeWidth={10} />
      {s > L(8) && Array.from({ length: 3 }, (_, i) => { const ph = (s * 1.4 + i / 3) % 1; return <circle key={i} cx={BK.x + BK.w * 0.4 - 10} cy={BK.y - 30 + ph * 140} r={10 - ph * 4} fill="#7fe8a0" opacity={1 - ph} />; })}
      {/* healthy payers */}
      {healthy.map(([x, i]) => { const lv = leave(i); const lx = x + (x < 960 ? -1 : 1) * (lv * lv * 300 + lv * 120); const coin = ((s * 0.8 + i * 0.27) % 1);
        return <g key={i}><g transform={`translate(${lx},860) scale(${lv > 0 && x < 960 ? -1 : 1},1)`}><Person h={170} c={S.accent.green} skin={SKINS[i]} walk={lv > 0 ? f * 0.45 : 0} /></g>
          {s > L(1) && lv === 0 && <circle cx={interpolate(coin, [0, 1], [x, BK.x + (x < 960 ? -60 : 60)])} cy={680 - Math.sin(coin * Math.PI) * 200} r={14} fill="#ffc23d" stroke={S.ink} strokeWidth={3} opacity={coin < 0.95 ? 1 : 0} />}</g>; })}
      {/* sick takers */}
      {sick.map(([x, i]) => <g key={i} transform={`translate(${x},860)`} opacity={prog(s, L(2) - 0.3, 0.3)}><Person h={160} c="#ff9a8f" skin={SKINS[i + 2]} /><g transform="translate(0,-150)"><rect x={-22} y={-8} width={44} height={16} rx={4} fill="#fff" stroke={S.ink} strokeWidth={3} /><rect x={-6} y={-22} width={12} height={44} rx={4} fill="#ff3b30" /></g>
        {s > L(2) && <circle cx={x < 960 ? 70 - ((s * 0.9) % 1) * 60 : -70 + ((s * 0.9) % 1) * 60} cy={-120 + ((s * 0.9) % 1) * 40} r={14} fill="#ffc23d" stroke={S.ink} strokeWidth={3} />}</g>)}
    </svg>
    {s > L(6) - 0.2 && s < L(7) + 0.4 && <div style={{ position: "absolute", left: 1380, top: 470, padding: "14px 24px", borderRadius: 30, background: "#fff", border: `5px solid ${S.ink}`, fontFamily: S.hand, fontWeight: 700, fontSize: 40, color: "#2b2b30", transform: `scale(${prog(s, L(6) - 0.2, 0.3, Easing.out(Easing.back(2)))})` }}>“I'll probably be fine.”</div>}
    <div style={{ position: "absolute", left: 1420, top: 120, transform: `scale(${price}) rotate(-6deg)`, transformOrigin: "50% 50%", opacity: prog(s, L(3), 0.4) }}>
      <svg width={360} height={160} style={{ overflow: "visible" }}><path d="M10,10 L270,10 L340,80 L270,150 L10,150Z" fill="#fff6ea" stroke={S.ink} strokeWidth={8} strokeLinejoin="round" /><circle cx={270} cy={80} r={12} fill="#111" />
        <text x={140} y={104} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={64} fill={price > 1.1 ? S.accent.red : "#1f7a3a"}>{price > 1.5 ? "$$$ ↑↑" : price > 1.1 ? "$$ ↑" : "$"}</text></svg></div>
    <Tag x={70} y={70} text="INSURANCE = A SHARED BUCKET" sub="EVERYONE PAYS IN · THE SICK TAKE OUT" t={L(0) + 0.3} cps={24} color={S.accent.cyan} size={40} />
    {s > L(7) && <Tag x={70} y={900} text="SICKER POOL → HIGHER PRICES" t={L(8)} cps={24} color={S.accent.red} size={40} />}
  </DarkStage>;
};

// B: 2026 +26%, 2027 +13% ; HealthCare.gov states +11% vs state-run +16%
const SB: React.FC = () => {
  const { s } = useSec();
  const keys: MK[] = [{ t: 28.0, x: -300, y: -120, z: 0.78, tilt: 58, rz: -4 }, { t: L(12) + 0.5, x: -300, y: -120, z: 0.82, tilt: 56, rz: -3 }, { t: L(13) - 0.1, x: 700, y: -40, z: 0.92, tilt: 54, rz: 4 }, { t: 49.5, x: 720, y: -40, z: 0.98, tilt: 52, rz: 5 }];
  const x = mk(keys, s, "x"), y = mk(keys, s, "y"), z = mk(keys, s, "z"), tilt = mk(keys, s, "tilt"), rz = mk(keys, s, "rz");
  const bars = [{ bx: -560, v: 26, t: Wd(10, 9) - 0.3, lab: "2026", c: ["#8a1d16", "#ff6a5e"] }, { bx: -60, v: 13, t: L(12) - 0.1, lab: "2027", c: ["#8a1d16", "#ff3b30"] },
    { bx: 520, v: 11, t: L(13) + 0.2, lab: "HEALTHCARE.GOV STATES", c: ["#1d3a8a", "#47a0ff"] }, { bx: 1000, v: 16, t: L(14) + 0.2, lab: "STATE-RUN MARKETS", c: ["#5a1d8a", "#b06bff"] }];
  return <DarkStage c1="#2a1a2a" seed="c4b">
    <AbsoluteFill style={{ perspective: 1400, perspectiveOrigin: "50% 30%" }}>
      <Floor3D x={x} y={y} z={z} tilt={tilt} rz={rz} grid="rgba(255,120,110,0.15)" base="#1e0f18">
        {bars.map((b, i) => { const h = b.v * 15 * prog(s, b.t, 0.6, Easing.out(Easing.back(1.4)));
          return <div key={i} style={{ transformStyle: "preserve-3d" }}>
            <div style={{ position: "absolute", left: b.bx - 200, top: 110, width: 400, textAlign: "center", fontFamily: S.bold, fontWeight: 900, fontSize: i < 2 ? 54 : 34, color: "#ffd8d4", opacity: prog(s, b.t, 0.3) }}>{b.lab}</div>
            <Standee x={b.bx} y={0}>{h > 2 && <><Box3D w={200} dpt={170} h={h} front={`linear-gradient(to top, ${b.c[0]}, ${b.c[1]} 75%, #fff8)`} side={b.c[0]} top={b.c[1]} />
              <div style={{ position: "absolute", left: -150, top: -h - 100, width: 300, textAlign: "center", fontFamily: S.bold, fontWeight: 900, fontSize: 78, color: "#fff", textShadow: "0 4px 10px #000" }}>+{b.v}%</div></>}</Standee></div>; })}
      </Floor3D></AbsoluteFill>
    <Tag x={70} y={70} text={s < L(13) - 0.2 ? "BENCHMARK PRICE (BEFORE SUBSIDIES)" : "2027 BY TYPE OF MARKETPLACE"} sub={s < L(13) - 0.2 ? "AVERAGE YEARLY INCREASE" : "AVERAGE BENCHMARK INCREASE"} t={s < L(13) - 0.2 ? L(10) : L(13) - 0.2} cps={26} color={S.accent.red} size={40} />
    <Source text="Average benchmark silver premium changes · Source: KFF (2026 ≈ +26%, 2027 ≈ +13%)" t={L(10)} />
  </DarkStage>;
};

// C: a 40-year-old: $625 -> $703 a month
const SC: React.FC = () => {
  const { s } = useSec(); const v = interpolate(s, [Wd(15, 18) - 0.2, Wd(15, 23) + 0.3], [625, 703], { ...clamp, easing: Easing.out(Easing.cubic) });
  return <DarkStage c1="#1e2f40" seed="c4c">
    <svg width={1920} height={1080} style={{ position: "absolute" }}><g transform={`translate(520,880) scale(${prog(s, L(15) - 0.2, 0.5, Easing.out(Easing.back(1.8)))})`}><Person h={420} c={S.accent.cyan} skin={SKINS[1]} hair="#5a3a20" /></g></svg>
    <div style={{ position: "absolute", left: 360, top: 150, width: 320, textAlign: "center", fontFamily: S.bold, fontWeight: 900, fontSize: 54, color: "#fff", opacity: prog(s, L(15), 0.3) }}>AGE 40</div>
    <Card x={850} y={250} w={820} h={520} t={L(15) + 0.2} rot={1.5}>
      <div style={{ padding: "40px 54px" }}>
        <div style={{ fontSize: 28, fontWeight: 900, letterSpacing: 3, color: "#8a8a92" }}>BENCHMARK SILVER PLAN · PER MONTH</div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 30, marginTop: 30 }}><span style={{ fontSize: 36, fontWeight: 900, color: "#8a8a92" }}>2026</span><span style={{ fontSize: 80, fontWeight: 900, color: "#5a5a62" }}>$625</span></div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 30, marginTop: 10, opacity: prog(s, Wd(15, 18) - 0.3, 0.3) }}><span style={{ fontSize: 36, fontWeight: 900, color: S.accent.red }}>2027</span><span style={{ fontSize: 130, fontWeight: 900, color: S.accent.red }}>${Math.round(v)}</span></div>
        <div style={{ fontFamily: S.hand, fontSize: 40, color: "#5a5a62", marginTop: 8, opacity: prog(s, Wd(15, 23) + 0.4, 0.3) }}>+$78 a month · full price, before any tax credit</div>
      </div></Card>
    <Source text="Average benchmark silver premium for a 40-year-old · Source: KFF" t={L(15)} />
  </DarkStage>;
};

// D: ~4 points of the increase came from people leaving
const SD: React.FC = () => {
  const { s } = useSec(); const H = 560, base = 880, u = H / 28;
  const seg = (y0: number, v: number, c: string, p: number) => <rect x={0} y={base - (y0 + v * p) * u} width={260} height={v * p * u} fill={c} stroke={S.ink} strokeWidth={5} />;
  const p1 = prog(s, L(16), 0.6), p2 = prog(s, Wd(16, 8) - 0.1, 0.5), p3 = prog(s, Wd(16, 17), 0.6), p4 = prog(s, Wd(16, 21) - 0.2, 0.5);
  return <DarkStage c1="#2a2238" seed="c4d">
    <svg width={1920} height={1080} style={{ position: "absolute" }}>
      <line x1={420} x2={1500} y1={base} y2={base} stroke="#fff" strokeWidth={5} />
      <g transform="translate(560,0)">{seg(0, 22, "#ff6a5e", p1)}{seg(22, 4, S.accent.gold, p2)}</g>
      <g transform="translate(1100,0)">{seg(0, 9, "#ff6a5e", p3)}{seg(9, 4, S.accent.gold, p4)}</g>
      <text x={690} y={base + 56} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={42} fill="#ffd8d4">2026 ≈ +26%</text>
      <text x={1230} y={base + 56} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={42} fill="#ffd8d4" opacity={p3}>2027 ≈ +13%</text>
    </svg>
    {p2 > 0 && <div style={{ position: "absolute", left: 830, top: base - 26 * u - 20, fontFamily: S.hand, fontWeight: 700, fontSize: 40, color: S.accent.gold, opacity: p2 }}>← ~4 points: people leaving</div>}
    {p4 > 0 && <div style={{ position: "absolute", left: 1370, top: base - 13 * u - 30, fontFamily: S.hand, fontWeight: 700, fontSize: 40, color: S.accent.gold, opacity: p4 }}>← ~4 again?</div>}
    <Tag x={70} y={70} text="WHY PRICES ROSE" sub="ESTIMATED SHARE FROM A SICKER POOL" t={L(16)} cps={24} color={S.accent.gold} size={40} />
    <Source text="Estimates from insurer rate filings · Sources: KFF, Brookings (illustrative split)" t={L(16)} />
  </DarkStage>;
};

// E: the sticker price vs what you pay
const SE: React.FC = () => {
  const { s } = useSec(); const alarm = s > L(17) && s < L(19); const BX = 1100, BY = 260, BW = 320, BH = 560;
  const grow = prog(s, L(23), 1.2, eio); const share = 0.32; const total = 1 + 0.13 * grow;
  const bar = prog(s, L(21) - 0.2, 0.6, eio), rest = prog(s, L(22), 0.6, eio);
  return <DarkStage c1={alarm ? "#4a1414" : "#20263a"} seed="c4e">
    {s < L(19) + 0.3 && <div style={{ opacity: 1 - prog(s, L(19), 0.3) }}><HandText x={960} y={360} text="But wait." t={L(17)} wps={4} size={130} align="center" color={S.accent.red} />
      <HandText x={960} y={560} text="The most important part of this whole video:" t={L(18)} wps={4} size={64} align="center" /></div>}
    {s > L(19) && <>
      <div style={{ position: "absolute", left: 140, top: 250, transform: `rotate(-6deg) scale(${prog(s, L(19), 0.5, Easing.out(Easing.back(1.7)))})` }}>
        <svg width={600} height={260} style={{ overflow: "visible" }}><path d="M14,14 L470,14 L580,130 L470,246 L14,246Z" fill="#fff6ea" stroke={S.ink} strokeWidth={10} strokeLinejoin="round" /><circle cx={470} cy={130} r={18} fill="#111" />
          <text x={240} y={92} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={36} fill="#888">STICKER PRICE</text><text x={240} y={196} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={100} fill={S.accent.red}>+13%</text></svg></div>
      {s > L(20) && <div style={{ position: "absolute", left: 160, top: 600, width: 700, fontFamily: S.hand, fontWeight: 700, fontSize: 48, color: "#fff", opacity: prog(s, L(20), 0.4) }}>With a tax credit, you <span style={{ color: S.accent.gold }}>don't</span> pay the sticker price.</div>}
      {s > L(21) - 0.2 && <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <rect x={BX - 8} y={BY - 8 - (total - 1) * BH} width={BW + 16} height={BH * total + 16} rx={20} fill="none" stroke="#fff" strokeWidth={5} opacity={0.5} />
        <rect x={BX} y={BY + BH - BH * share * bar} width={BW} height={BH * share * bar} rx={12} fill="#47a0ff" stroke={S.ink} strokeWidth={5} />
        {rest > 0 && <rect x={BX} y={BY + BH * (1 - share) - BH * (1 - share) * rest - (total - 1) * BH * rest} width={BW} height={(BH * (1 - share) + (total - 1) * BH) * rest} rx={12} fill="#2fc26b" stroke={S.ink} strokeWidth={5} style={{ filter: grow > 0 ? "drop-shadow(0 0 18px #2fc26b)" : undefined }} />}
      </svg>}
      {s > L(21) && <div style={{ position: "absolute", left: BX + BW + 40, top: BY + BH - BH * share / 2 - 50, fontFamily: S.bold, opacity: prog(s, L(21), 0.3) }}><div style={{ fontSize: 46, fontWeight: 900, color: "#7cc0ff" }}>YOU PAY</div><div style={{ fontFamily: S.hand, fontSize: 36, color: "#fff" }}>a share of income {grow > 0.5 ? "(same)" : ""}</div></div>}
      {s > L(22) && <div style={{ position: "absolute", left: BX + BW + 40, top: BY + 120 - 70 * grow, fontFamily: S.bold, opacity: prog(s, L(22), 0.3) }}><div style={{ fontSize: 46, fontWeight: 900, color: S.accent.green }}>GOVERNMENT PAYS</div><div style={{ fontFamily: S.hand, fontSize: 36, color: "#fff" }}>the rest {grow > 0.5 ? "+ the increase" : ""}</div></div>}
      {s > L(23) && <Tag x={70} y={900} text="UNDER THE CLIFF" sub="THE PRICE JUMP MOSTLY LANDS ON THE GOVERNMENT" t={L(23)} cps={24} color={S.accent.green} size={40} />}
    </>}
    <Flash t={L(17)} d={0.25} color="255,60,50" max={0.3} />
  </DarkStage>;
};

// F: above the cliff, like Linda & Tom: every dollar
const SF: React.FC = () => {
  const { s } = useSec();
  const lp = usePose2([{ t: 0, p: "counterRest" }, { t: T("Linda") , p: "lookRight" }, { t: T("every") - 0.1, p: "facepalm", stiff: 160 }]);
  const tp = usePose2([{ t: 0, p: "counterRest" }, { t: T("Linda") + 0.2, p: "holdUp", stiff: 200 }, { t: T("every"), p: "slump" }]);
  const le = useExpr2([{ t: 0, e: "worried" }, { t: T("every") - 0.1, e: "sad" }]);
  const te = useExpr2([{ t: 0, e: "worried" }, { t: T("Linda") + 0.2, e: "focused" }, { t: T("every"), e: "sad" }]);
  const cam: K[] = [{ t: 89.3, x: 968, y: 520, z: 1.2 }, { t: T("every"), x: 968, y: 500, z: 1.35 }, { t: 95.8, x: 968, y: 500, z: 1.42 }];
  return <AbsoluteFill style={{ background: "#2a1a10" }}>
    <Cam keys={cam}><Bakery id="c4f" mood="evening" lp={lp} tp={tp} le={le} te={te} /></Cam>
    <Card x={1260} y={140} w={560} h={420} t={T("Linda") + 0.3} rot={3}>
      <div style={{ padding: "30px 40px" }}><div style={{ fontSize: 26, fontWeight: 900, color: "#8a8a92", letterSpacing: 2 }}>ABOVE THE CLIFF</div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 34, fontWeight: 900, marginTop: 30 }}><span>Sticker price</span><span>100%</span></div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 34, fontWeight: 900, marginTop: 14, color: S.accent.green }}><span>Tax credit</span><span>$0</span></div>
        <div style={{ height: 4, background: "#ddd", margin: "20px 0" }} />
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 46, fontWeight: 900, color: S.accent.red }}><span>YOU PAY</span><span>ALL OF IT</span></div></div></Card>
    {s > T("every") && <Stamp x={1540} y={640} t={T("every") + 0.2} text="+13% ON YOU" color={S.accent.red} rot={-8} size={54} />}
  </AbsoluteFill>;
};

// G: almost nobody left to buy from
const SG: React.FC = () => {
  const { s } = useSec(); const shut = (i: number) => prog(s, L(26) + 0.4 + i * 0.25, 0.4, Easing.in(Easing.quad));
  return <DarkStage c1="#1a1a2c" seed="c4g">
    <svg width={1920} height={1080} style={{ position: "absolute" }}>
      <rect x={0} y={860} width={1920} height={220} fill="#10121c" />
      {[0, 1, 2, 3, 4].map((i) => { const x = 160 + i * 330; const open = i === 2; const sh = open ? 0 : shut(i > 2 ? i - 1 : i);
        return <g key={i} transform={`translate(${x},420)`}>
          <rect x={0} y={0} width={280} height={440} fill="#2a3040" stroke={S.ink} strokeWidth={6} /><rect x={-10} y={-40} width={300} height={60} rx={8} fill={open ? "#2c6fb3" : "#4a5060"} stroke={S.ink} strokeWidth={6} />
          <text x={140} y={0} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={28} fill="#fff">INSURER</text>
          <rect x={30} y={90} width={220} height={350} fill={open ? "#ffe9b0" : "#1a1d26"} stroke={S.ink} strokeWidth={5} />
          <rect x={30} y={90} width={220} height={350 * sh} fill="url(#shut)" stroke={S.ink} strokeWidth={4} />
          {sh > 0.95 && <text x={140} y={300} textAnchor="middle" fontFamily={S.bold} fontWeight={900} fontSize={34} fill="#c8402f" transform="rotate(-10 140 300)">CLOSED</text>}
        </g>; })}
      <defs><pattern id="shut" width={20} height={20} patternUnits="userSpaceOnUse"><rect width={20} height={20} fill="#8a909c" /><line x1={0} y1={18} x2={20} y2={18} stroke="#5a606c" strokeWidth={3} /></pattern></defs>
    </svg>
    <HandText x={960} y={110} text="In some places, there's almost nobody left to buy from." t={L(26)} wps={4} size={60} align="center" color={S.accent.gold} />
    <div style={{ opacity: 1 - prog(s, L(26), 0.3) }}><HandText x={960} y={110} text="And there's another problem…" t={L(25)} wps={4} size={64} align="center" /></div>
  </DarkStage>;
};

export const Ch4: React.FC = () => <AbsoluteFill style={{ background: "#000" }}>
  <Shot id="c4a" a={0} b={28.0} outTr="whip"><SA /></Shot>
  <Shot id="c4b" a={28.0} b={49.0} inTr="whip" outTr="whip"><SB /></Shot>
  <Shot id="c4c" a={49.0} b={57.9} inTr="whip" outTr="cut"><SC /></Shot>
  <Shot id="c4d" a={57.9} b={69.0} inTr="cut" outTr="cut"><SD /></Shot>
  <Shot id="c4e" a={69.0} b={89.4} inTr="cut" outTr="whip"><SE /></Shot>
  <Shot id="c4f" a={89.4} b={95.3} inTr="whip" outTr="whip"><SF /></Shot>
  <Shot id="c4g" a={95.3} b={CH4_DUR + 1} inTr="whip"><SG /></Shot>
</AbsoluteFill>;
