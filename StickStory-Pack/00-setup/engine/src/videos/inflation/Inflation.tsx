// "Inflation – An Animated Story" (Finn Sticks, ~11:00). Story format: narrator + Finn, Grandpa Walter, Maya, side characters.
// Voice is the clock: every beat is anchored to line starts / words (w(line, word)).
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, staticFile } from "remotion";
import { Cam, clamp, K as CK, Shot, useSec } from "../../styles/stickstory/core";
import { FINN, Look } from "../paycheck-48h/finn";
import { At, Bill, Coin, CostTag, GOLD, GREEN, INK, Jar, Notebook, Pop, pp, PriceTag, Rays, RED, Room, Shadow, Stamp, SVG, Table, UI, Window, Cart, Desk, Bed, Couch, WallClock, Plant } from "../millionaire-50/props";
import { BigMoney, Captions, CardBox, EndCard, Guy, makeW, MouthCtx, P, SectionHUD, Sparkle, walk, Arrow } from "../finnkit/kit";
import { Auto, GasPump, House, Lamp, Tree } from "../cheap-cars/props";
import { Phone, Confetti } from "../lottery-broke/props";
import { LINES, MOUTH, WORDS } from "./data";
import { Armchair, Bread, BusTicket, CandyBar, Cereal, ChipBag, Cloud, Coconut, CoinMachine, Crown, Frame, Gauge, Ghost, Laptop, LineChart, PalmTree, Pizza, Popcorn, Roll, Runner, Slice, Snail, Soda, Stall, Sticker, Ticket2, TrillionBill, Txt, TV } from "./props";

export const DURATION = 658; const END_CARD = 651.2;
const w = makeW(WORDS);
const st = (id: string) => LINES.find((x) => x.id === id)!.t;
const en = (id: string) => { const l = LINES.find((x) => x.id === id)!; return l.t + l.d; };
const cam = (k: [number, number, number, number][]): CK[] => k.map(([t, x, y, z]) => ({ t, x, y, z }));
const feet = (fy: number, k: number) => fy - 146 * k;
const GRAMPS: Look = { head: "#f1d1b0", headShade: "#d4ae8a", top: "#8a6a4a", topD: "#6a4e34", topL: "#a8865e", outfit: "sweater", tall: 1.0 };
const GACC = { glasses: true, stache: true, whiteHair: true };
const MAYA: Look = { head: "#f3dcc0", headShade: "#d6bb9a", top: "#e86a9a", topD: "#c04a78", topL: "#f590b6", outfit: "hoodie", tall: 0.95 };
const MHAIR = "#5a3a2a";
const SHOP: Look = { head: "#e3b98f", headShade: "#c39670", top: "#f4f4f6", topD: "#c9ccd6", topL: "#ffffff", outfit: "uniform", tall: 1.04 };
const MAYOR: Look = { head: "#e8c49a", headShade: "#c9a278", top: "#3d5bd9", topD: "#2c43a8", topL: "#6a84ea", outfit: "sweater", tall: 1.02 };
const SELLER: Look = { head: "#c98e62", headShade: "#a8714a", top: "#ffb347", topD: "#d98f2a", topL: "#ffc978", outfit: "sweater", tall: 0.95 };
const HAROLD: Look = { head: "#f3dcc0", headShade: "#d6bb9a", top: "#7a8090", topD: "#5a6070", topL: "#9aa0b0", outfit: "sweater", tall: 0.98 };
const BG: React.FC<{ c: string }> = ({ c }) => <AbsoluteFill style={{ background: c }} />;
const Sky: React.FC<{ c?: [string, string]; ground?: string; gy?: number; id: string }> = ({ c = ["#7cc8ff", "#d6f0ff"], ground = "#8fcf6a", gy = 880, id }) => <>
  <defs><linearGradient id={`sky_${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c[0]} /><stop offset="1" stopColor={c[1]} /></linearGradient></defs>
  <rect x={-400} y={-300} width={2720} height={gy + 300} fill={`url(#sky_${id})`} /><rect x={-400} y={gy} width={2720} height={700} fill={ground} /><line x1={-400} x2={2320} y1={gy} y2={gy} stroke={INK} strokeWidth={4} opacity={0.5} /></>;
const Stars: React.FC<{ n?: number }> = ({ n = 30 }) => <>{Array.from({ length: n }, (_, i) => <circle key={i} cx={(i * 137) % 1920} cy={(i * 71) % 460 + 20} r={2.5} fill="#fff" opacity={0.7} />)}</>;
const Panel: React.FC<{ x: number; y: number; t: number; w: number; children: React.ReactNode; r?: number; bg?: string; pad?: string }> = (p) => <CardBox x={p.x} y={p.y} w={p.w} t={p.t} r={p.r ?? -2} bg={p.bg} pad={p.pad ?? "18px 30px"}>{p.children}</CardBox>;
const Big: React.FC<{ children: React.ReactNode; c?: string; s?: number; a?: "center" | "left" }> = ({ children, c = INK, s = 52, a = "center" }) => <div style={{ fontWeight: 900, fontSize: s, color: c, textAlign: a, lineHeight: 1.15 }}>{children}</div>;
const usd = (v: number) => `$${Math.round(v).toLocaleString("en-US")}`;

/** full-screen chapter card */
const Chapter: React.FC<{ a: number; n: string; title: string; c: string }> = ({ a, n, title, c }) => { const { s } = useSec();
  return <><AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 45%, ${c}, #141a3a)` }} />
    <SVG><Rays c1="rgba(255,255,255,0.05)" c2="rgba(255,255,255,0)" cy={540} speed={3} /></SVG>
    <Pop t={a + 0.1} x={960} y={420} text={n} size={70} c="#fff" />
    <Pop t={a + 0.35} x={960} y={560} text={title} size={130} c={GOLD} rot={-2} />
    <div style={{ position: "absolute", left: 760, width: 400, top: 660, height: 8, borderRadius: 4, background: "#fff", opacity: 0.6, transform: `scaleX(${interpolate(s, [a + 0.3, a + 1.6], [0, 1], clamp)})` }} />
  </>; };

// ======================= COLD OPEN =======================
const OpenA: React.FC = () => { const { s } = useSec(); const t20 = w("f01", "twenty"); const tPz = w("f01", "pizza"); const tMv = w("f01", "movie"); const tPc = w("f01", "popcorn"); const tKing = w("f01", "king");
  const pull = interpolate(s, [w("n01", "amazing"), w("n01", "amazing") + 0.8], [0, 1], clamp);
  return <Cam keys={cam([[0, 900, 560, 1.15], [t20, 960, 540, 1.0], [tKing, 900, 520, 1.08]])}>
    <SVG><Room wall={["#bfd8ef", "#a9c6e2"]} floor={["#c9a27a", "#b48c64"]} fy={880} boards id="oa" /><Window x={1300} y={170} w={380} h={300} sky={["#ffc98a", "#ffe9c4"]} id="oaw" />
      <g transform="translate(330,880)"><rect x={-170} y={-640} width={340} height={640} fill="#a8733f" stroke={INK} strokeWidth={6} /><rect x={-150} y={-620} width={300} height={600} fill="#5a3a22" />
        <path d="M-150,-560 L150,-560" stroke="#c9ccd6" strokeWidth={8} />
        <path d="M-60,-560 L-110,-500 L-110,-260 L-10,-260 L-10,-500Z" fill="#3d7bf5" stroke={INK} strokeWidth={5} strokeLinejoin="round" /><path d="M40,-560 L0,-500 L0,-300 L100,-300 L100,-500Z" fill="#2fbf6a" stroke={INK} strokeWidth={5} strokeLinejoin="round" /></g>
      <Shadow x={760} y={880} rx={90} />
      <Guy id="fo" x={760} y={feet(880, 1.25)} k={1.25} talkAs="f" p={s < t20 - 0.3 ? P({ eyes: "open", mouth: "soft", lookX: -1, ra: 90, re: -40 }) : s < tKing - 0.2 ? P({ eyes: "wide", mouth: "grin", la: 30, le: -20, ra: 140, re: -20 }) : P({ eyes: "happy", mouth: "laugh", la: 150, le: -10, ra: 150, re: -10 })}
        rProp={s > t20 - 0.3 && s < tKing - 0.2 ? <g transform="translate(0,-14) rotate(-20) scale(0.55)"><Bill v="$20" /></g> : undefined} crown={s > tKing} />
      {s > w("n01", "amazing") && s < t20 - 0.3 && <g transform={`translate(${interpolate(pull, [0, 1], [430, 640])},${interpolate(pull, [0, 1], [-360 + 880, 520])}) rotate(${pull * 30}) scale(${0.5 + pull * 0.2})`}><Bill v="$20" /></g>}
      {s > t20 && <Sparkle x={900} y={520} t={t20} n={10} r={180} />}
      {s > tPz - 0.3 && <g transform={`translate(1380,330)`}><ellipse rx={380} ry={180} fill="#fff" stroke={INK} strokeWidth={6} opacity={pp(s, tPz - 0.3)} /><circle cx={-330} cy={210} r={26} fill="#fff" stroke={INK} strokeWidth={5} /><circle cx={-380} cy={260} r={16} fill="#fff" stroke={INK} strokeWidth={5} />
        {s > tPz && <g transform={`translate(-220,0) scale(${0.9 * pp(s, tPz)})`}><Pizza r={100} /></g>}{s > tMv && <g transform={`translate(10,0) scale(${pp(s, tMv)})`}><Ticket2 /></g>}{s > tPc && <g transform={`translate(230,10) scale(${pp(s, tPc)})`}><Popcorn /></g>}</g>}
    </SVG>
    <Pop t={tPc + 0.4} x={1380} y={580} text="= $20 (10 YEARS AGO)" size={50} c={GOLD} />
  </Cam>; };

const PizzaShop: React.FC<{ id: string; price: string; old?: string; tOld?: number }> = ({ id, price, old, tOld = 1e9 }) => { const { s } = useSec();
  return <><Room wall={["#ffe0b0", "#f7c98a"]} floor={["#c8402e", "#a8321f"]} fy={880} id={id} />
    {Array.from({ length: 22 }, (_, i) => <rect key={i} x={-400 + i * 120} y={880} width={60} height={300} fill="#fff" opacity={0.18} />)}
    <rect x={500} y={120} width={920} height={210} rx={18} fill="#2b2a33" stroke={INK} strokeWidth={6} /><Txt x={960} y={200} s={52} c="#ffd27a">TONY'S PIZZA</Txt>
    <Txt x={700} y={290} s={40} c="#fff" a="start">LARGE PIZZA</Txt><Txt x={1300} y={290} s={48} c={GREEN} a="end">{price}</Txt>
    {old && s > tOld && <g opacity={pp(s, tOld)}><Txt x={1300} y={380} s={44} c="#888" a="end">{old}</Txt><path d="M1170,368 L1310,368" stroke={RED} strokeWidth={8} /></g>}
    <rect x={-400} y={620} width={2720} height={260} fill="#a8733f" stroke={INK} strokeWidth={6} /><rect x={-400} y={600} width={2720} height={34} fill="#c9935a" stroke={INK} strokeWidth={6} />
    <g transform="translate(400,560)"><Pizza r={90} /></g><g transform="translate(1560,600) scale(0.7)"><Soda /></g></>; };
const OpenB: React.FC = () => { const { s } = useSec(); const tK = st("k01"); const tF2 = st("f02"); const tK2 = st("k02");
  return <Cam keys={cam([[13.7, 960, 540, 1.0], [tK, 1250, 520, 1.08], [tF2, 860, 520, 1.1], [tK2, 1250, 520, 1.08], [25.9, 1200, 520, 1.1]])}>
    <SVG><PizzaShop id="pb" price="$22.50" old="$12.00" tOld={w("f02", "twelve")} />
      <Shadow x={1640} y={620} rx={70} /><Guy id="kb" x={1640} y={feet(640, 1.2)} k={1.2} L={SHOP} cap={RED} talkAs="k" flip clipY={600}
        p={s < tK2 ? P({ eyes: "half", mouth: "flat", lookX: -1, ra: 60, re: -100 }) : P({ eyes: "half", mouth: "smile", lookX: -1, la: 110, le: -70, ra: 110, re: -70 })} />
      <Guy id="fb" x={interpolate(s, [13.7, 15.6], [-200, 700], { ...clamp, easing: Easing.out(Easing.quad) })} y={feet(1000, 1.3)} k={1.3} talkAs="f"
        p={s < 15.6 ? walk(P({ eyes: "happy", mouth: "grin" }), s, true, 2.6) : s < tF2 - 0.1 ? P({ eyes: "happy", mouth: "smile", lookX: 1, ra: 100, re: -60 }) : P({ eyes: "wide", mouth: "o", lookX: 1, la: 150, le: -120, ra: 150, re: -120 })}
        rProp={s > 15.6 && s < tF2 ? <g transform="translate(0,-10) scale(0.45)"><Bill v="$20" /></g> : undefined} />
    </SVG>
    <Pop t={tK + 0.6} x={1200} y={480} text="$22.50" size={100} c={RED} rot={-4} />
  </Cam>; };

const OpenC: React.FC = () => { const { s } = useSec(); const tQ = w("f03", "wait"); const tN = st("n04"); const tSt = w("n04", "quieter"); const tWal = w("n04", "wallet"); const tInf = w("n04", "inflation");
  const fx = interpolate(s, [25.9, 31.4], [300, 900], clamp); const walking = s < 31.4;
  const bite = interpolate(s, [tSt, tSt + 2.5], [0, 0.5], clamp);
  return <Cam keys={cam([[25.9, 800, 540, 1.0], [tQ, 960, 520, 1.1], [tN, 960, 540, 1.0], [tInf, 960, 520, 1.05]])}>
    <SVG><Sky c={["#0b1235", "#2a3478"]} ground="#2b2f45" id="oc" /><Stars />
      {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${-60 + i * 560},880)`}><House c={["#6a5480", "#4f5d8a", "#7a4f6a", "#3f6a6a"][i]} roof="#2a2240" door="#3a2a20" w={420} /></g>)}
      <rect x={-400} y={880} width={2720} height={300} fill="#3a3f52" /><g transform="translate(1500,880)"><Lamp /></g><ellipse cx={1565} cy={880} rx={170} ry={26} fill="#fff3b0" opacity={0.2} />
      <Shadow x={fx} y={900} rx={80} />
      <Guy id="fc" x={fx} y={feet(900, 1.2)} k={1.2} talkAs="f" glow="#ffe9a8"
        p={walking ? walk(P({ eyes: "half", mouth: "flat", lookY: 1 }), s, true) : s < tN ? P({ eyes: "wide", mouth: "o", la: 30, le: -110, ra: 90, re: -80, lookY: 0.5 }) : P({ eyes: "half", mouth: "frown", ra: 80, re: -100 })}
        lProp={<g transform="translate(0,10) scale(0.7)"><Slice /></g>} rProp={walking ? <g transform="translate(0,14) scale(0.5)"><Soda /></g> : undefined} />
      {s > tQ - 0.2 && <g transform={`translate(1260,440) scale(${1.3 * pp(s, tQ - 0.2)})`}>
        <defs><clipPath id="bitec"><rect x={-85} y={-60} width={170 * (1 - bite)} height={120} /></clipPath></defs>
        <g clipPath="url(#bitec)"><Bill v="$20" w={180} /></g>{bite > 0 && <path d={`M${85 - 170 * bite},-40 q-12,10 0,20 q-12,10 0,20 q-12,10 0,20`} stroke={INK} strokeWidth={3} fill="none" />}</g>}
      {s > tSt - 0.3 && <g transform={`translate(${interpolate(s, [tSt - 0.3, tSt + 1.5], [1800, 1440], clamp)},380)`}><Ghost o={Math.min(1, (s - tSt + 0.3) * 2) * (s > tInf + 0.8 ? 0.3 : 1)} /></g>}
    </SVG>
    <Pop t={tQ + 0.3} x={1260} y={250} text="WHO STOLE HALF?" size={64} c="#ff9f8f" t2={tN - 0.1} />
    <Pop t={tWal} x={960} y={160} text="IT'S IN YOUR WALLET" size={60} t2={tInf - 0.1} />
    <Pop t={tInf} x={960} y={170} text="INFLATION" size={140} c={RED} rot={-3} />
  </Cam>; };

const Title: React.FC<{ a: number }> = ({ a }) => { const { s } = useSec();
  return <><AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #2e3a7a, #0f1430)" }} />
    <SVG><Rays c1="#1d2350" c2="#252d66" cy={420} speed={3} />{Array.from({ length: 14 }, (_, i) => { const u = (s - a) * 0.5 + i / 14; const y = ((u % 1) + 1) % 1;
      return <g key={i} transform={`translate(${(i * 263) % 1920},${1100 - y * 1300}) rotate(${i * 30})`} opacity={0.5}><Txt s={70} c={GOLD}>$</Txt></g>; })}</SVG>
    <Pop t={a + 0.1} x={960} y={420} text="INFLATION" size={200} c={RED} rot={-2} />
    <Pop t={a + 0.6} x={960} y={600} text="AN ANIMATED STORY" size={64} c="#fff" />
  </>; };

// ======================= CH1 GRANDPA =======================
const Kitchen: React.FC<{ id: string; night?: boolean }> = ({ id, night }) => <><Room wall={night ? ["#3a3f6a", "#2e3358"] : ["#fff1d6", "#f5e1bd"]} floor={night ? ["#5a4a3a", "#4a3d30"] : ["#b98d5e", "#a67b4f"]} fy={880} boards id={id} />
  <Window x={1350} y={150} w={360} h={280} sky={night ? ["#0b1235", "#2a3478"] : ["#8fd3ff", "#e6f6ff"]} id={`${id}w`} />
  <rect x={-300} y={560} width={700} height={320} fill="#d9774a" stroke={INK} strokeWidth={6} /><rect x={-320} y={540} width={740} height={34} fill="#f4ecdc" stroke={INK} strokeWidth={5} />
  <g transform="translate(260,180)"><WallClock h={4} m={10} /></g><g transform="translate(1800,880) scale(0.9)"><Plant /></g></>;
const G1A: React.FC = () => { const { s } = useSec(); const tG = st("g01"); const tBr = w("g01", "bread"); const tMv = w("g01", "movie"); const tGas = w("g01", "gas"); const tF4 = st("f04"); const tStk = w("f04", "sticker"); const tG2 = st("g02"); const tSame = w("g02", "same"); const tWeak = w("g02", "weaker");
  const fin = interpolate(s, [47.6, 50.4], [2200, 1280], { ...clamp, easing: Easing.out(Easing.quad) });
  return <Cam keys={cam([[47.6, 960, 540, 1.0], [tG, 820, 540, 1.06], [tF4, 1100, 540, 1.06], [tG2, 960, 540, 1.0]])}>
    <SVG><Kitchen id="k1" />
      <Shadow x={760} y={900} rx={90} /><Guy id="g1" x={760} y={feet(900, 1.2)} k={1.2} L={GRAMPS} {...GACC} talkAs="g"
        p={s < tG ? P({ eyes: "happy", mouth: "smile", lookX: 1 }) : s < tF4 ? P({ eyes: "open", mouth: "smile", lookX: 1, ra: 140, re: -30 }) : s < tG2 ? P({ eyes: "half", mouth: "flat", lookX: 1 }) : P({ eyes: "open", mouth: "smile", lookX: 1, la: 40, le: -100, ra: 110, re: -40 })} />
      <Shadow x={fin} y={900} rx={90} /><Guy id="f1" x={fin} y={feet(900, 1.2)} k={1.2} talkAs="f" flip={s < 50.4}
        p={s < 50.4 ? walk(P({ eyes: "half", mouth: "flat" }), s, true) : s < tF4 ? P({ eyes: "open", mouth: "soft", lookX: -1 }) : s < tG2 ? P({ eyes: "wide", mouth: "grin", lookX: -1, ra: 100, re: -60 }) : P({ eyes: "open", mouth: "o", lookX: -1 })}
        rProp={s > tStk - 0.2 && s < tG2 ? <g transform="translate(0,-10) scale(0.5)"><Sticker /></g> : undefined} />
      {s > tSame && <><g transform={`translate(1020,420) scale(${0.9 * pp(s, tSame)})`}><Bread /></g><g transform={`translate(1500,420) scale(${0.9 * pp(s, tSame + 0.2)})`}><Bread /></g></>}
    </SVG>
    {s < tF4 && <Panel x={1360} y={430} w={560} t={tBr - 0.2} r={2} bg="#fdf3dc"><Big s={44} c="#8a6a2a">GRANDPA'S PRICES</Big>
      {([["Bread", "25¢", tBr], ["Movie ticket", "$1.50", tMv], ["Gas (gallon)", "36¢", tGas]] as [string, string, number][]).map(([a, b, t], i) => <div key={i} style={{ display: "flex", justifyContent: "space-between", fontWeight: 900, fontSize: 46, opacity: s > t ? 1 : 0.1, marginTop: 10 }}><span>{a}</span><span style={{ color: GREEN }}>{b}</span></div>)}</Panel>}
    {s > tSame && <><CostTag t={tSame + 0.1} x={1020} y={260} v="25¢" label="THEN" /><CostTag t={tSame + 0.4} x={1500} y={260} v="$3.50" label="NOW" c={RED} /></>}
    <Stamp t={tWeak} x={1260} y={620} text="SAME BREAD. WEAKER DOLLAR." size={52} rot={-4} />
  </Cam>; };

const G1B: React.FC = () => { const { s } = useSec(); const tUp = w("n06", "up"); const tLess = w("n06", "less"); const tThree = w("n07", "three"); const tStack = w("n07", "stacks");
  const years = interpolate(s, [tStack - 2.5, en("n07")], [0, 40], clamp);
  return <><BG c="#e9f4ff" /><Cam keys={cam([[75.2, 960, 540, 1.0], [94.4, 960, 540, 1.04]])}>
    <SVG><rect x={-400} y={-300} width={2720} height={1700} fill="#e9f4ff" />{Array.from({ length: 9 }, (_, i) => <line key={i} x1={-400} x2={2320} y1={i * 130} y2={i * 130} stroke="#d4e6f7" strokeWidth={3} />)}
      {s < st("n07") - 0.2 ? <>
        <g transform={`translate(560,520) scale(${2.2 - Math.min(1, Math.max(0, (s - tLess) / 1.2)) * 0.9})`}><Bill v="$1" /></g>
        <g transform="translate(1340,600)"><Cart full={1 - Math.min(1, Math.max(0, (s - tLess) / 1.2)) * 0.6} /></g>
        {s > tUp && <Arrow x1={1340} y1={300} x2={1340} y2={120} t={tUp} c={RED} label="PRICES" />}
      </> : <g transform="translate(260,860)">
        <line x1={0} y1={0} x2={1400} y2={0} stroke={INK} strokeWidth={6} /><line x1={0} y1={0} x2={0} y2={-640} stroke={INK} strokeWidth={6} />
        {Array.from({ length: 41 }, (_, i) => i <= years ? <rect key={i} x={i * 33 + 6} y={-Math.pow(1.03, i) * 190} width={24} height={Math.pow(1.03, i) * 190} fill={i % 10 === 0 ? RED : "#ff9f8f"} stroke={INK} strokeWidth={2} /> : null)}
        <Txt x={0} y={50} s={30} a="start">TODAY</Txt><Txt x={1340} y={50} s={30} a="end">+40 YEARS</Txt>
        {years > 39 && <Txt x={1330} y={-650} s={46} c={RED} a="end">PRICES ×3.3</Txt>}
      </g>}
    </SVG></Cam>
    <Pop t={st("n06") + 0.3} x={960} y={130} text="INFLATION = PRICES SLOWLY RISE" size={64} t2={st("n07") - 0.3} />
    {s < st("n07") - 0.2 && <Pop t={tLess} x={560} y={880} text="EACH $1 BUYS LESS" size={56} c={RED} />}
    <Pop t={tThree} x={700} y={140} text="~3% A YEAR (LONG-RUN AVERAGE)" size={54} c={GOLD} />
    <Pop t={tStack} x={1500} y={300} text="IT STACKS" size={70} c={RED} rot={-6} />
  </>; };

const G1C: React.FC = () => { const { s } = useSec(); const t72 = w("g03", "seventy"); const t24 = w("g03", "twenty"); const tDbl = w("g03", "double"); const tF5 = st("f05"); const t80 = w("f05", "eighty"); const tG4 = st("g04"); const tF19 = st("f19"); const tG16 = st("g16");
  return <Cam keys={cam([[94.4, 960, 540, 1.0], [tF5, 1060, 540, 1.04], [tF19, 960, 560, 1.08], [120.3, 980, 560, 1.1]])}>
    <SVG><Kitchen id="k1c" />
      <Shadow x={620} y={900} rx={90} /><Guy id="g1c" x={620} y={feet(900, 1.2)} k={1.2} L={GRAMPS} {...GACC} talkAs="g"
        p={s < tF5 ? P({ eyes: "open", mouth: "smile", lookX: 1, ra: 150, re: -20 }) : s < tG16 ? P({ eyes: "happy", mouth: "grin", lookX: 1, la: 40, le: -100 }) : P({ eyes: "happy", mouth: "smile", lookX: 1, ra: 120, re: -60, ht: -6 })} />
      <Shadow x={1300} y={900} rx={90} /><Guy id="f1c" x={1300} y={feet(900, 1.2)} k={1.2} talkAs="f"
        p={s < tF5 ? P({ eyes: "open", mouth: "soft", lookX: -1 }) : s < tG4 ? P({ eyes: "wide", mouth: "o", lookX: -1, ra: 100, re: -80 }) : s < tF19 ? P({ eyes: "half", mouth: "frown", lookX: -1 }) : P({ eyes: "open", mouth: "smile", lookX: -1, ra: 90, re: -100, ht: 6 })} />
      {s > tF5 && s < tF19 && <g transform={`translate(1640,560) scale(${pp(s, tF5)})`}><Pizza r={110} /></g>}
    </SVG>
    {s < tF5 && <Panel x={1000} y={330} w={760} t={t72 - 0.2} r={-2} bg="#2f5d46"><div style={{ color: "#f4f1e6", fontWeight: 900, fontSize: 40 }}>THE RULE OF 72</div>
      <div style={{ color: "#fff", fontWeight: 900, fontSize: 76, opacity: s > t24 - 0.3 ? 1 : 0.2 }}>72 ÷ 3% = <span style={{ color: GOLD }}>24 YEARS</span></div>
      <div style={{ color: "#9ef0b0", fontWeight: 900, fontSize: 38, opacity: s > tDbl ? 1 : 0 }}>…for prices to DOUBLE</div></Panel>}
    {s > tF5 && s < tF19 && <CostTag t={t80} x={1640} y={360} v="$80+?!" label="PIZZA LATER" c={RED} />}
    <Pop t={tG4 + 0.5} x={960} y={170} text="START SAVING FOR THAT PIZZA" size={56} c={GOLD} t2={tF19 - 0.1} />
  </Cam>; };

// ======================= CH2 COCONUT ISLAND =======================
const Island: React.FC<{ id: string; storm?: number }> = ({ id, storm = 0 }) => <>
  <Sky c={storm > 0.5 ? ["#4a5266", "#7a8296"] : ["#58c4ff", "#c8f0ff"]} ground="#f2d38a" gy={860} id={id} />
  <rect x={-400} y={700} width={2720} height={160} fill={storm > 0.5 ? "#3a6a8a" : "#2bb3c0"} /><path d="M-400,700 Q0,680 400,700 T1200,700 T2000,700 T2800,700" fill="none" stroke="#fff" strokeWidth={6} opacity={0.6} />
  {storm <= 0.5 && <circle cx={1700} cy={160} r={80} fill="#fff1b0" stroke={INK} strokeWidth={5} />}
  <g transform="translate(140,880)"><PalmTree k={1.1} /></g><g transform="translate(1820,880)"><PalmTree k={0.95} coconuts={2} /></g></>;
const coinRow = (n: number, x0: number, y: number, t: number, s: number) => Array.from({ length: n }, (_, i) => s > t + i * 0.06 ? <g key={i} transform={`translate(${x0 + (i % 10) * 64},${y - Math.floor(i / 10) * 64}) scale(${pp(s, t + i * 0.06)})`}><Coin r={26} /></g> : null);
const C2A: React.FC = () => { const { s } = useSec(); const tCoco = w("n08", "coconuts"); const tCoins = w("n08", "coins"); const tOne = w("n08", "costs"); const tMay = st("n09"); const tY1 = st("y01"); const tMake = w("y01", "make");
  const tTw = w("n10", "twenty"); const tWant = w("n10", "wants"); const tTwo = w("n11", "two"); const tY2 = st("y02");
  const coins = s < tMake ? 10 : 10 + Math.min(10, Math.floor(Math.max(0, s - tMake) * 6)); const price = s < tTwo ? 1 : 2;
  return <Cam keys={cam([[122.6, 960, 520, 1.12], [tCoco, 960, 540, 1.0], [tMay, 760, 540, 1.04], [tY2, 860, 540, 1.06]])}>
    <SVG><Island id="i2a" />
      <g transform="translate(1180,880)"><Stall /></g>
      {Array.from({ length: 10 }, (_, i) => s > tCoco + i * 0.08 ? <g key={i} transform={`translate(${960 + (i % 5) * 90},${640 - Math.floor(i / 5) * 60}) scale(${pp(s, tCoco + i * 0.08)})`}><Coconut r={30} /></g> : null)}
      <Shadow x={1380} y={890} rx={70} /><Guy id="sel" x={1380} y={feet(890, 1.05)} k={1.05} L={SELLER} hair="#2a1a12" flip p={s < tTwo ? P({ eyes: "happy", mouth: "smile", lookX: -1 }) : P({ eyes: "half", mouth: "smile", lookX: -1, ra: 150, re: -20 })} />
      {s > tMay && <><Shadow x={480} y={900} rx={90} /><Guy id="may" x={480} y={feet(900, 1.15)} k={1.15} L={MAYOR} hat chain talkAs="y"
        p={s < tY1 ? P({ eyes: "open", mouth: "smile", lookX: 1 }) : s < tY2 ? P({ eyes: "happy", mouth: "grin", lookX: 1, ra: 150, re: -20 }) : P({ eyes: "wide", mouth: "o", la: 150, le: -120, ra: 150, re: -120 })} />
        <g transform={`translate(160,900) scale(${0.8 * pp(s, tMake - 0.3)})`}><CoinMachine on={s > tMake && s < tMake + 2} /></g></>}
      {s > tMake && Array.from({ length: 10 }, (_, i) => { const u = s - tMake - i * 0.16; if (u < 0 || u > 1.2) return null; return <g key={i} transform={`translate(${290 + u * 300},${640 - u * 380 + u * u * 300}) rotate(${u * 400})`}><Coin r={22} /></g>; })}
    </SVG>
    <div style={{ position: "absolute", left: 60, top: 110, display: "flex", gap: 18 }}>
      {s > tCoins && <CounterPill label="COINS" v={String(coins)} c={coins > 10 ? RED : GOLD} />}{s > tCoco && <CounterPill label="COCONUTS" v="10" c="#7a4a2a" />}
      {s > tOne && <CounterPill label="1 COCONUT" v={`${price} COIN${price > 1 ? "S" : ""}`} c={price > 1 ? RED : GREEN} />}</div>
    <Pop t={tWant} x={1180} y={330} text="EVERYONE WANTS A COCONUT!" size={54} t2={tTwo - 0.1} />
    <Pop t={tY2 + 0.8} x={960} y={300} text="NOBODY IS RICHER" size={80} c="#ff9f8f" />
  </Cam>; };
const CounterPill: React.FC<{ label: string; v: string; c: string }> = ({ label, v, c }) => <div style={{ display: "flex", alignItems: "center", border: `6px solid ${INK}`, borderRadius: 16, overflow: "hidden", boxShadow: `0 8px 0 ${INK}`, fontFamily: UI, fontWeight: 900 }}>
  <div style={{ background: INK, color: "#fff", fontSize: 30, padding: "8px 14px" }}>{label}</div><div style={{ background: "#fff", color: c, fontSize: 44, padding: "2px 18px" }}>{v}</div></div>;
const C2B: React.FC = () => { const { s } = useSec(); const t13 = st("n13"); const tStorm = w("n13", "storm"); const tHalf = w("n13", "half"); const tAgain = w("n13", "again"); const t14 = st("n14");
  const tMore = w("n14", "money"); const tWork = w("n14", "workers"); const tShip = w("n14", "shipping"); const tMat = w("n14", "materials"); const tTag = w("n14", "tag");
  if (s < t13 - 0.2) return <><BG c="#fff2cc" /><SVG><Rays c1="#fff2cc" c2="#ffe7a3" cy={540} speed={2} />
      <g transform="translate(560,560)">{Array.from({ length: 16 }, (_, i) => <g key={i} transform={`translate(${(i % 4) * 70 - 105},${Math.floor(i / 4) * 70 - 105}) scale(${pp(s, st("n12") + 0.5 + i * 0.05)})`}><Coin r={30} /></g>)}</g>
      <g transform="translate(1360,560)">{Array.from({ length: 4 }, (_, i) => <g key={i} transform={`translate(${(i % 2) * 90 - 45},${Math.floor(i / 2) * 90 - 45}) scale(${pp(s, st("n12") + 1 + i * 0.1)})`}><Coconut r={38} /></g>)}</g>
      {s > w("n12", "chasing") && <Arrow x1={760} y1={560} x2={1220} y2={560} t={w("n12", "chasing")} c={RED} sw={16} />}
    </SVG>
      <Pop t={w("n12", "faster")} x={960} y={170} text="MONEY GROWS FASTER THAN STUFF" size={60} />
      <Panel x={960} y={850} w={1100} t={w("n12", "economists")} r={-1}><Big s={50}>"TOO MUCH MONEY CHASING <span style={{ color: RED }}>TOO FEW GOODS</span>"</Big></Panel></>;
  if (s < t14 - 0.2) { const blow = interpolate(s, [tHalf, tHalf + 1.5], [0, 1], clamp);
    return <Cam keys={cam([[t13, 960, 540, 1.0], [tStorm, 980, 520, 1.06]])}>
      <SVG><Island id="i2b" storm={s > tStorm ? 1 : 0} />
        {s > tStorm && <><g transform={`translate(${600 + Math.sin(s) * 40},160)`}><Cloud dark k={1.2} /></g><g transform={`translate(${1300 + Math.sin(s * 1.3) * 40},200)`}><Cloud dark /></g>
          {Array.from({ length: 40 }, (_, i) => { const y = ((s * 900 + i * 97) % 900); return <line key={i} x1={(i * 53) % 1920} y1={y} x2={(i * 53) % 1920 - 20} y2={y + 50} stroke="#cfe6ff" strokeWidth={4} opacity={0.6} />; })}</>}
        <g transform="translate(1180,880)"><Stall /></g>
        {Array.from({ length: 10 }, (_, i) => { const gone = i >= 5; const u = gone ? blow : 0;
          return <g key={i} transform={`translate(${960 + (i % 5) * 90 + u * 1400},${640 - Math.floor(i / 5) * 60 - u * 500}) rotate(${u * 600})`}><Coconut r={30} /></g>; })}
      </SVG>
      <Pop t={tHalf + 0.6} x={960} y={160} text="FEWER COCONUTS" size={70} c="#7ab8ff" t2={tAgain - 0.1} />
      <Pop t={tAgain} x={960} y={160} text="PRICE GOES UP AGAIN" size={70} c={RED} />
    </Cam>; }
  return <><BG c="#ffe9e0" /><SVG><rect x={-400} y={-300} width={2720} height={1700} fill="#ffe9e0" />
    {([[tMore, "MORE MONEY", "#2fbf6a"], [tWork, "WORKERS", "#3d7bf5"], [tShip, "SHIPPING", "#9b6bff"], [tMat, "MATERIALS", "#f2b134"]] as [number, string, string][]).map(([t, l, c], i) => s > t ? <g key={i} transform={`translate(${300 + i * 440},${interpolate(s, [t, t + 0.4], [-200, 430], { ...clamp, easing: Easing.out(Easing.back(1.4)) })})`}>
      <rect x={-180} y={-90} width={360} height={180} rx={24} fill={c} stroke={INK} strokeWidth={6} /><Txt y={14} s={44} c="#fff" sw={5}>{l}</Txt>
      {s > tTag && <Arrow x1={0} y1={100} x2={960 - 300 - i * 440} y2={300} t={tTag + i * 0.05} c={INK} sw={8} />}</g> : null)}
    {s > tTag && <g transform={`translate(960,820) scale(${1.8 * pp(s, tTag)})`}><PriceTag v="$$$↑" c={RED} /></g>}</SVG>
    <Pop t={t14 + 0.2} x={960} y={150} text="IN REAL LIFE: BOTH" size={66} /></>; };
const C2C: React.FC = () => { const { s } = useSec(); const tTwo = w("n15", "two"); const tLittle = w("n15", "little", 1); const tLot = w("n15", "lot"); const tDis = w("n15", "disaster");
  const v = s < tTwo ? 0 : s < tLot ? 2 : interpolate(s, [tLot, tLot + 0.8], [2, 11.5], clamp); const shake = s > tDis ? Math.sin(s * 50) * 4 : 0;
  return <><BG c="#eaf4ff" /><SVG><g transform={`translate(${960 + shake},720)`}><Gauge v={v} /></g>
    <Txt x={720} y={780} s={34} c="#3d7bf5">LOW</Txt><Txt x={960} y={420} s={34} c={GREEN}>~2% GOAL</Txt><Txt x={1200} y={780} s={34} c={RED}>TOO HIGH</Txt></SVG>
    <Pop t={st("n15") + 0.4} x={960} y={160} text="A LITTLE INFLATION IS NORMAL" size={60} />
    <Stamp t={tDis} x={1440} y={360} text="DISASTER" size={80} rot={10} /></>; };

// ======================= CH3 MAYA'S JAR =======================
const Bedroom: React.FC<{ id: string }> = ({ id }) => <><Room wall={["#f6dcef", "#ecc6e2"]} floor={["#c9a27a", "#b48c64"]} fy={880} boards id={id} />
  <Window x={1320} y={160} w={340} h={260} sky={["#ffc98a", "#ffe9c4"]} id={`${id}w`} />
  <g transform="translate(560,300)"><rect x={-200} y={-130} width={400} height={260} fill="#fff" stroke={INK} strokeWidth={6} /><g transform="scale(0.45) translate(0,120)"><Auto kind="sport" c="#3d7bf5" shine /></g><Txt y={110} s={30} c="#3d7bf5">DREAM CAR</Txt></g>
  <g transform="translate(560,880)"><Bed blanket="#e86a9a" /></g></>;
const C3A: React.FC = () => { const { s } = useSec(); const tJar = w("n16", "jar"); const tBed = w("n16", "bed"); const tM1 = st("m01"); const tF6 = st("f06");
  return <Cam keys={cam([[201.6, 960, 540, 1.0], [tJar, 760, 640, 1.15], [tM1, 960, 540, 1.0], [tF6, 1100, 540, 1.06]])}>
    <SVG><Bedroom id="b3" />
      <g transform={`translate(${s > tBed ? 560 : 760},${s > tBed ? 840 : 820}) scale(0.55)`}><Jar fill={0.75} label="$10K" /></g>
      <Shadow x={1080} y={900} rx={80} /><Guy id="m3" x={1080} y={feet(900, 1.15)} k={1.15} L={MAYA} hair={MHAIR} talkAs="m"
        p={s < tM1 ? P({ eyes: "happy", mouth: "smile", lookX: -1 }) : s < tF6 ? P({ eyes: "happy", mouth: "grin", ra: 150, re: -20, lookX: -1 }) : P({ eyes: "open", mouth: "soft", lookX: 1 })} />
      {s > tF6 - 0.5 && <><Shadow x={1560} y={900} rx={80} /><Guy id="f3" x={interpolate(s, [tF6 - 0.5, tF6 + 0.4], [2200, 1560], clamp)} y={feet(900, 1.2)} k={1.2} talkAs="f" p={P({ eyes: "half", mouth: "flat", lookX: -1, ra: 100, re: -70 })} /></>}
    </SVG>
    <Pop t={w("m01", "ten")} x={1000} y={170} text="$10,000 → DREAM CAR IN 10 YEARS" size={56} c={GREEN} />
  </Cam>; };
const C3B: React.FC = () => { const { s } = useSec(); const tToday = w("n17", "today"); const tTen = w("n17", "ten", 2); const tThirteen = w("n17", "thirteen"); const t18 = st("n18"); const tQuarter = w("n18", "quarters"); const tM2 = st("m02"); const tF7 = st("f07");
  const yr = Math.round(interpolate(s, [tTen - 0.6, tThirteen + 0.6], [0, 10], clamp)); const price = 10000 * Math.pow(1.03, yr);
  if (s < tM2 - 0.2) return <><BG c="#eef6ff" /><SVG><rect x={-400} y={-300} width={2720} height={1700} fill="#eef6ff" />
      <g transform={`translate(1360,${s < t18 ? 640 : 560}) scale(${s < t18 ? 1 : 0.9})`}><Auto kind="sport" c="#3d7bf5" shine /></g>
      <g transform={`translate(${s < t18 ? 420 : 380},740) scale(0.9)`}><Jar fill={0.75} label="$10,000" /></g>
      {s > t18 && <g transform="translate(260,880)"><rect x={0} y={0} width={1400} height={70} rx={20} fill="#fff" stroke={INK} strokeWidth={6} />
        <rect x={8} y={8} width={(1384) * 0.744 * interpolate(s, [t18 + 2.5, tQuarter], [1, 1], clamp) * Math.min(1, (s - t18) / 1.5)} height={54} rx={14} fill={GREEN} />
        <Txt x={700} y={50} s={40}>{`JAR BUYS ${Math.round(74.4 * Math.min(1, (s - t18) / 1.5))}% OF THE CAR`}</Txt></g>}</SVG>
      {s > tToday && <CostTag t={tToday} x={1360} y={300} v={usd(price)} label={s > tTen - 0.6 ? `YEAR ${yr}` : "TODAY"} c={yr > 0 ? RED : GREEN} />}
      <Pop t={w("n17", "three")} x={1360} y={150} text="+3% A YEAR" size={56} c={RED} t2={t18 - 0.1} />
      <Pop t={t18 + 0.3} x={420} y={300} text="STILL $10,000" size={56} c={GREEN} />
      <Stamp t={w("n18", "missing")} x={420} y={420} text="NOTHING MISSING" size={46} c={INK} rot={-6} /></>;
  return <Cam keys={cam([[tM2, 960, 540, 1.0], [tF7, 1100, 540, 1.08]])}>
    <SVG><Bedroom id="b3b" /><g transform="translate(560,840) scale(0.55)"><Jar fill={0.75} label="$10K" /></g>
      <Shadow x={1000} y={900} rx={80} /><Guy id="m3b" x={1000} y={feet(900, 1.15)} k={1.15} L={MAYA} hair={MHAIR} talkAs="m" p={P({ eyes: "wide", mouth: "o", lookX: 1, la: 150, le: -120, ra: 150, re: -120 })} />
      <Shadow x={1480} y={900} rx={80} /><Guy id="f3b" x={1480} y={feet(900, 1.2)} k={1.2} talkAs="f" p={s < tF7 ? P({ eyes: "half", mouth: "flat", lookX: -1 }) : P({ eyes: "open", mouth: "smile", lookX: -1, ra: 120, re: -50 })} />
    </SVG>
    <Panel x={960} y={210} w={900} t={tF7 + 1.5} r={-2}><Big s={46}>YOU DIDN'T LOSE DOLLARS.<br /><span style={{ color: RED }}>YOU LOST WHAT THEY CAN DO.</span></Big></Panel>
  </Cam>; };
const C3C: React.FC = () => { const { s } = useSec(); const t = st("n19"); const tSame = w("n19", "same"); const tLess = w("n19", "less");
  const buys = Math.round(interpolate(s, [tSame, tLess + 0.5], [100, 74], clamp));
  return <><BG c="#1d2350" /><SVG><Rays c1="#1d2350" c2="#252d66" cy={540} speed={2} />
    <g transform="translate(960,560) scale(1.35)"><Phone w={300}><rect x={-134} y={-260} width={268} height={60} fill={GREEN} /><Txt y={-218} s={30} c="#fff">MY BANK</Txt>
      <Txt y={-120} s={26} c="#777">BALANCE</Txt><Txt y={-60} s={60} c={INK}>$10,000</Txt>
      {s > tSame && <><Txt y={60} s={26} c="#777">WHAT IT BUYS</Txt><Txt y={120} s={60} c={buys < 100 ? RED : INK}>{`${buys}%`}</Txt></>}</Phone></g></SVG>
    <Pop t={t + 0.3} x={460} y={300} text="THE SNEAKY PART" size={64} c={GOLD} />
    <Pop t={tSame} x={1480} y={300} text="NUMBER: SAME" size={54} c={GREEN} /><Pop t={tLess} x={1480} y={420} text="BUYS: LESS" size={54} c={RED} /></>; };
const C3D: React.FC = () => { const { s } = useSec(); const t9 = w("n20", "nine"); const tGro = w("n20", "groceries"); const tRent = w("n20", "rent"); const tGas = w("n20", "gas");
  return <Cam keys={cam([[256.3, 960, 540, 1.0], [268.2, 980, 540, 1.05]])}>
    <SVG><Room wall={["#e6f2e6", "#d3e8d3"]} floor={["#c9ccd6", "#b6bac6"]} fy={880} id="sm" />
      {[0, 1, 2].map((r) => <g key={r}><rect x={-300} y={240 + r * 200} width={2520} height={24} fill="#a8733f" stroke={INK} strokeWidth={4} />
        {Array.from({ length: 22 }, (_, i) => <rect key={i} x={-280 + i * 115} y={160 + r * 200} width={80} height={80} rx={8} fill={["#e85d4a", "#f2b134", "#3d7bf5", "#2fbf6a"][(i + r) % 4]} stroke={INK} strokeWidth={3} />)}</g>)}
      <g transform="translate(700,860)"><Cart full={0.8} /></g>
      {([[tGro, "GROCERIES"], [tRent, "RENT"], [tGas, "GAS"]] as [number, string][]).map(([t, l], i) => s > t ? <g key={i} transform={`translate(${1150 + i * 290},${600 - i * 40}) scale(${pp(s, t)})`}><PriceTag v={`${l} ↑`} c={RED} /></g> : null)}
    </SVG>
    <Pop t={st("n20") + 0.5} x={960} y={130} text="NOT ALWAYS 3%..." size={56} t2={t9 - 0.1} />
    {s > t9 && <BigMoney t={t9} x={960} y={150} from={0} to={9} d={0.8} c={RED} size={130} prefix="+" suffix="% IN 1 YEAR" bg="#fff" />}
    <Pop t={w("n20", "twenty")} x={260} y={280} text="2022" size={90} c={GOLD} rot={-6} />
  </Cam>; };
const C3E: React.FC = () => { const { s } = useSec(); const tBill = w("n21", "bill"); const tBus = w("n21", "bus"); const tM3 = st("m03"); const tFired = w("m03", "fired");
  if (s < tM3 - 0.2) return <><BG c="#e4f2d8" /><Cam keys={cam([[268.2, 960, 540, 1.1], [tBill, 960, 540, 1.0]])}><SVG><rect x={-400} y={-300} width={2720} height={1700} fill="#e4f2d8" />
      {s > tBill - 0.6 && <g transform={`translate(960,470) scale(${1.4 * pp(s, tBill - 0.6)}) rotate(-3)`}><TrillionBill /></g>}
      {s > tBus && <g transform={`translate(960,830) scale(${1.4 * pp(s, tBus)})`}><BusTicket /></g>}
      {s > tBus && <Arrow x1={960} y1={640} x2={960} y2={720} t={tBus} c={RED} />}</SVG></Cam>
    <Pop t={st("n21") + 0.3} x={960} y={130} text="ZIMBABWE, 2008" size={64} c="#2f6b2a" />
    <Pop t={tBus + 0.4} x={1500} y={830} text="≈ ONE BUS RIDE" size={56} c={RED} /></>;
  return <Cam keys={cam([[tM3, 760, 600, 1.15]])}><SVG><Bedroom id="b3e" /><g transform="translate(560,840) scale(0.55)"><Jar fill={0.75} label="$10K" /></g>
    <Shadow x={1000} y={900} rx={80} /><Guy id="m3e" x={1000} y={feet(900, 1.15)} k={1.15} L={MAYA} hair={MHAIR} talkAs="m" p={P({ eyes: "half", mouth: "tight", lookX: -1, ra: 100, re: -10 })} /></SVG>
    <Stamp t={tFired} x={560} y={560} text="FIRED" size={110} rot={-12} /></Cam>; };

// ======================= CH4 SHRINKFLATION =======================
const C4A: React.FC = () => { const { s } = useSec(); const tF17 = st("f17"); const tAir = w("f17", "air"); const tDraw = w("n42", "drawer");
  const air = interpolate(s, [tAir - 0.3, tAir + 0.6], [0, 1], clamp);
  return <Cam keys={cam([[283.6, 960, 540, 1.0], [tF17, 1080, 500, 1.12]])}>
    <SVG><Kitchen id="k4" /><rect x={820} y={640} width={700} height={240} fill="#c9935a" stroke={INK} strokeWidth={6} />
      <rect x={840} y={interpolate(s, [tDraw, tDraw + 0.5], [640, 690], clamp)} width={660} height={90} rx={10} fill="#d9a86a" stroke={INK} strokeWidth={5} />
      <Shadow x={740} y={900} rx={80} /><Guy id="f4a" x={740} y={feet(900, 1.2)} k={1.2} talkAs="f" p={s < tF17 ? P({ eyes: "happy", mouth: "smile", lookX: 1 }) : P({ eyes: "half", mouth: "flat", lookX: 1, ra: 120, re: -50 })} />
      {s > tF17 - 0.3 && <g transform={`translate(1220,${420 - (1 - pp(s, tF17 - 0.3)) * 200}) scale(0.95)`}><ChipBag fill={1 - air * 0.5} air={air} />
        <defs><clipPath id="cbclip"><rect x={-110} y={-150} width={220} height={300} /></clipPath></defs>
        {air > 0 && <g clipPath="url(#cbclip)"><rect x={-130} y={-150} width={260} height={150 * air} fill="#cfe9ff" opacity={0.55} /><Txt y={-80} s={34} c="#3d7bf5" sw={4}>{air > 0.6 ? "AIR" : ""}</Txt></g>}</g>}
    </SVG>
    <CostTag t={tF17 + 0.6} x={1550} y={260} v="$3.99" label="SAME PRICE" />
  </Cam>; };
const C4B: React.FC = () => { const { s } = useSec(); const tSh = w("n43", "shrinkflation"); const tChip = w("n43", "chips"); const tCandy = w("n43", "candy"); const tRoll = w("n43", "toilet"); const tM7 = st("m07");
  const sh = (t: number) => interpolate(s, [t, t + 0.8], [1, 0.75], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  if (s < tM7 - 0.2) return <><BG c="#fff4e0" /><SVG><Rays c1="#fff4e0" c2="#ffe8c0" cy={540} speed={2} />
      <g transform={`translate(400,580) scale(${sh(tChip)})`}><ChipBag fill={sh(tChip) > 0.9 ? 1 : 0.8} /></g>
      <g transform={`translate(960,600)`}><CandyBar len={360 * sh(tCandy)} /></g>
      <g transform={`translate(1500,600)`}><Roll r={110 * sh(tRoll)} /></g></SVG>
    <Pop t={tSh} x={960} y={170} text="SHRINKFLATION" size={120} c={RED} rot={-3} />
    {([[tChip, 400, "FEWER CHIPS"], [tCandy, 960, "SMALLER BAR"], [tRoll, 1500, "THINNER ROLL"]] as [number, number, string][]).map(([t, x, l], i) => <Pop key={i} t={t + 0.6} x={x} y={860} text={l} size={44} />)}</>;
  const tall = interpolate(s, [tM7 + 0.6, tM7 + 1.6], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return <Cam keys={cam([[tM7, 960, 540, 1.0], [313.0, 1000, 520, 1.06]])}><SVG><Kitchen id="k4b" />
    <g transform="translate(1260,880)"><Cereal h={420 + tall * 120} w={260 - tall * 70} level={0.8 - tall * 0.3} /></g>
    <Shadow x={760} y={900} rx={80} /><Guy id="m4" x={760} y={feet(900, 1.15)} k={1.15} L={MAYA} hair={MHAIR} talkAs="m" p={P({ eyes: "wide", mouth: "o", lookX: 1, ra: 110, re: -60 })} /></SVG>
    <Pop t={tM7 + 1.6} x={1260} y={170} text="TALLER BOX, LESS CEREAL" size={56} c={GOLD} /></Cam>; };
const C4C: React.FC = () => { const { s } = useSec(); const tOz = w("n44", "ounce"); const tF18 = st("f18"); const t45 = st("n45"); const tRest = w("n45", "rest");
  const count = Math.min(41, Math.floor(Math.max(0, s - tF18 - 0.8) * 9));
  if (s < tF18 - 0.2) return <><BG c="#eef6ff" /><SVG><rect x={-400} y={-300} width={2720} height={1700} fill="#eef6ff" />
      <g transform="translate(560,560)"><ChipBag fill={1} /></g><g transform="translate(1360,560) scale(0.85)"><ChipBag fill={0.8} /></g>
      <Txt x={560} y={820} s={46}>$3.99 ÷ 10 oz</Txt><Txt x={1360} y={820} s={46}>$3.99 ÷ 8 oz</Txt></SVG>
    <Pop t={st("n44") + 0.6} x={960} y={150} text="SAME PRICE, LESS STUFF = PRICE INCREASE" size={54} />
    <CostTag t={tOz} x={560} y={300} v="40¢/oz" label="BEFORE" /><CostTag t={tOz + 0.4} x={1360} y={300} v="50¢/oz" label="NOW" c={RED} />
    <Stamp t={tOz + 0.9} x={960} y={950} text="CHECK PRICE PER OUNCE" size={52} c={GREEN} rot={-3} /></>;
  return <Cam keys={cam([[tF18, 960, 540, 1.0], [t45, 900, 520, 1.12]])}><SVG><Kitchen id="k4c" /><g transform="translate(700,880)"><Table w={700} /></g>
    <g transform="translate(1100,620) scale(0.6)"><ChipBag fill={0.8} /></g>
    {Array.from({ length: Math.min(count, 18) }, (_, i) => <ellipse key={i} cx={500 + (i % 9) * 46} cy={860 - Math.floor(i / 9) * 30} rx={20} ry={14} fill={GOLD} stroke={INK} strokeWidth={3} />)}
    <Shadow x={1420} y={900} rx={80} /><Guy id="f4c" x={1420} y={feet(900, 1.2)} k={1.2} talkAs="f" p={s < tRest ? P({ eyes: "half", mouth: "tight", lookX: -1, lookY: 1, ra: 80, re: -110 }) : P({ eyes: "happy", mouth: "laugh", ra: 150, re: -120 })} /></SVG>
    {s > tF18 + 0.8 && <div style={{ position: "absolute", left: 1420, top: 260, transform: "translate(-50%,-50%) rotate(-4deg)", fontFamily: UI, fontWeight: 900, fontSize: 110, color: GOLD, WebkitTextStroke: `9px ${INK}`, paintOrder: "stroke fill" }}>{count}</div>}
    <Pop t={tRest} x={960} y={160} text="...THEN HE ATE THE REST" size={60} c="#ff9f8f" /></Cam>; };

// ======================= CH5 THE RACE =======================
const Track: React.FC<{ id: string }> = ({ id }) => <><Sky c={["#8fd3ff", "#e6f6ff"]} ground="#6cc68e" gy={380} id={id} />
  {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-400} y={430 + i * 130} width={2720} height={124} fill={i % 2 ? "#e85d4a" : "#d9503e"} />)}
  {[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={-400} x2={2320} y1={430 + i * 130 - 3} y2={430 + i * 130 - 3} stroke="#fff" strokeWidth={6} />)}
  <rect x={160} y={420} width={16} height={660} fill="#fff" /><g>{Array.from({ length: 8 }, (_, i) => <rect key={i} x={1780 + (i % 2) * 30} y={430 + i * 82} width={30} height={82} fill={i % 2 ? "#fff" : INK} />)}</g></>;
const C5A: React.FC = () => { const { s } = useSec(); const tG5 = st("g05"); const tRun = w("g05", "runner"); const tFast = w("g05", "faster");
  if (s < tG5 + 1.5) return <Cam keys={cam([[334.8, 960, 540, 1.0], [tG5, 900, 540, 1.06]])}><SVG><Room wall={["#fff1d6", "#f5e1bd"]} floor={["#b98d5e", "#a67b4f"]} fy={880} boards id="lr5" />
    <g transform="translate(600,880)"><Armchair /></g>
    <Shadow x={980} y={900} rx={90} /><Guy id="g5" x={980} y={feet(900, 1.2)} k={1.2} L={GRAMPS} {...GACC} talkAs="g" p={P({ eyes: "open", mouth: "smile", lookX: 1, ra: 140, re: -30 })} />
    <Shadow x={1460} y={900} rx={90} /><Guy id="f5" x={1460} y={feet(900, 1.2)} k={1.2} talkAs="f" p={P({ eyes: "open", mouth: "soft", lookX: -1 })} /></SVG>
    <Pop t={w("n22", "fifty")} x={980} y={200} text="50 YEARS OF EXPERIENCE" size={54} c={GOLD} /></Cam>;
  const x = 200 + (s - tRun) * 120;
  return <Cam keys={cam([[tG5 + 1.5, 960, 600, 1.0]])}><SVG><Track id="t5" /><g transform={`translate(${x},560) scale(1.6)`}><Runner c={RED} label="INFLATION 3%" s={s} on /></g></SVG>
    <Pop t={tFast} x={960} y={200} text="YOUR MONEY MUST RUN FASTER" size={64} /></Cam>; };
const C5B: React.FC = () => { const { s } = useSec(); const t23 = st("n23"); const t24 = st("n24"); const t25 = st("n25"); const t26 = st("n26"); const tEm = w("n25", "emergency");
  const infl = 200 + (s - t23) * 52; const lanes = [490, 620, 750, 880, 1010];
  const lane = (i: number, t: number, speed: number, node: React.ReactNode) => s > t ? <g transform={`translate(${200 + (s - t) * speed + (i === 0 ? 0 : 0)},${lanes[i] + 40}) scale(${pp(s, t)})`}>{node}</g> : null;
  return <><Cam keys={cam([[352.0, 960, 640, 1.0], [384.5, 1000, 640, 1.04]])}><SVG><Track id="t5b" />
    <g transform={`translate(${Math.min(1700, infl)},${lanes[0] + 40}) scale(1.25)`}><Runner c={RED} label="INFLATION" s={s} on={infl < 1700} /></g>
    {lane(1, t23, 0, <g transform="scale(0.45)"><Jar fill={0.7} label="CASH" /></g>)}
    {lane(2, t24, 20, <g transform="scale(0.9)"><Snail /></g>)}
    {lane(3, t25, 50, <g transform="scale(1.25)"><Runner c="#3d7bf5" label="HIGH-YIELD" s={s} on /></g>)}
    {lane(4, t26, 0, <g transform="scale(1.25)"><Runner c={GREEN} label="STOCKS" s={s} on={false} /></g>)}</SVG>
  </Cam><>
    <div style={{ position: "absolute", right: 50, top: 110, display: "flex", flexDirection: "column", gap: 12, alignItems: "flex-end" }}>
      {s > t23 && <CounterPill label="CASH" v="0%" c={RED} />}{s > t24 && <CounterPill label="SAVINGS" v="<1%" c={RED} />}{s > t25 && <CounterPill label="HIGH-YIELD" v="≈ INFLATION" c="#3d7bf5" />}{s > t26 && <CounterPill label="STOCKS" v="?" c={GREEN} />}</div>
    <Pop t={w("n23", "passes")} x={700} y={180} text="LAPPED!" size={80} c={RED} t2={t24 - 0.1} />
    <Pop t={tEm} x={700} y={180} text="GREAT FOR EMERGENCY MONEY" size={54} c="#3d7bf5" t2={t26 - 0.1} />
  </></>; };
const C5C: React.FC = () => { const { s } = useSec(); const tPiece = w("g06", "piece"); const tRaise = w("g06", "raise"); const tGrow = w("g06", "grow"); const t27 = st("n27"); const tTen = w("n27", "ten"); const tSeven = w("n27", "seven");
  if (s < t27 - 0.2) return <Cam keys={cam([[384.5, 960, 540, 1.0], [tRaise, 1000, 520, 1.05]])}><SVG><Sky c={["#8fd3ff", "#e6f6ff"]} ground="#9ad17a" id="c5c" />
      <g transform="translate(960,880)"><rect x={-360} y={-460} width={720} height={460} fill="#f4ecdc" stroke={INK} strokeWidth={6} /><rect x={-380} y={-500} width={760} height={60} fill="#3d7bf5" stroke={INK} strokeWidth={6} /><Txt y={-455} s={40} c="#fff">PIZZA CO.</Txt>
        {Array.from({ length: 8 }, (_, i) => <rect key={i} x={-310 + (i % 4) * 160} y={-400 + Math.floor(i / 4) * 160} width={100} height={110} fill="#bfe4ff" stroke={INK} strokeWidth={4} />)}
        {s > tPiece && <path d="M360,-460 L360,0 L200,0 L200,-460Z" fill={GOLD} opacity={0.7 * pp(s, tPiece)} stroke={INK} strokeWidth={6} />}</g>
      {s > tGrow && <g transform="translate(1600,640)"><LineChart vals={[0.1, 0.2, 0.25, 0.4, 0.5, 0.7, 0.9]} w={360} h={300} p={interpolate(s, [tGrow, tGrow + 1], [0, 1], clamp)} /></g>}</SVG>
    <Pop t={tPiece} x={1500} y={280} text="YOU OWN A SLICE" size={56} c={GOLD} />
    <Pop t={tRaise} x={600} y={250} text="PRICES UP → THEIR PRICES UP" size={46} /></Cam>;
  return <><BG c="#1d2350" /><SVG><Rays c1="#1d2350" c2="#252d66" cy={540} speed={2} /><g transform="translate(960,640)"><LineChart vals={[0.02, 0.04, 0.03, 0.07, 0.1, 0.08, 0.15, 0.2, 0.18, 0.28, 0.35, 0.3, 0.45, 0.6, 0.55, 0.75, 0.95]} w={1300} h={480} p={interpolate(s, [t27, tTen], [0, 1], clamp)} /></g></SVG>
    <Pop t={t27 + 0.4} x={960} y={140} text="S&P 500 = 500 BIG U.S. COMPANIES" size={56} />
    {s > tTen && <Panel x={960} y={870} w={1100} t={tTen} r={-1}><Big s={50}>LONG-RUN AVG: <span style={{ color: GREEN }}>~10%/YEAR</span>{s > tSeven ? <> · <span style={{ color: GOLD }}>~7% AFTER INFLATION</span></> : null}</Big></Panel>}
    <div style={{ position: "absolute", right: 40, top: 30, fontFamily: UI, fontWeight: 700, fontSize: 22, color: "#c9d0f0" }}>Historical averages, not a promise</div></>; };
const C5D: React.FC = () => { const { s } = useSec(); const tF8 = st("f08"); const tG7 = st("g07"); const tTrip = w("g07", "trips");
  const x = 300 + (s - 411) * 260; const fall = interpolate(s, [tTrip, tTrip + 0.3], [0, 1], clamp);
  return <Cam keys={cam([[411.0, 960, 640, 1.0], [tTrip, 1100, 640, 1.1]])}><SVG><Track id="t5d" />
    <g transform={`translate(${Math.min(x, 1150)},${930 + fall * 20}) scale(1.5)`}><Runner c={GREEN} label="STOCKS" s={s} on={fall === 0} fall={fall} /></g>
    <g transform={`translate(${600 + (s - 411) * 50},660) scale(1.3)`}><Runner c={RED} label="INFLATION" s={s} on /></g>
    {s > tTrip && <g transform="translate(1160,990)"><path d="M-40,0 L40,0 L0,-50Z" fill="#9aa0b0" stroke={INK} strokeWidth={4} /></g>}</SVG>
    <Pop t={w("f08", "seven")} x={960} y={200} text="7% > 3%!" size={90} c={GREEN} t2={tG7 - 0.1} />
    <Pop t={tTrip + 0.2} x={960} y={200} text="...BUT IT TRIPS. A LOT." size={76} c={RED} /></Cam>; };

// ======================= CH6 THE CRASH =======================
const Living: React.FC<{ id: string; tv: React.ReactNode }> = ({ id, tv }) => <><Room wall={["#e8dcc4", "#d9cbb0"]} floor={["#8a6a4a", "#7a5a3c"]} fy={880} boards id={id} />
  <Window x={120} y={170} w={340} h={280} sky={["#9fb4c8", "#d8e2ec"]} id={`${id}w`} />
  <g transform="translate(1260,520)"><TV w={620}>{tv}</TV></g><rect x={1000} y={760} width={520} height={120} fill="#7a4a2a" stroke={INK} strokeWidth={6} /></>;
const crashVals = [0.9, 0.88, 0.8, 0.85, 0.7, 0.62, 0.5, 0.55, 0.42, 0.45];
const C6A: React.FC = () => { const { s } = useSec(); const tCrash = w("n28", "crashed"); const tHalf = w("n29", "half"); const tSell = w("n29", "selling"); const tG8 = st("g08");
  const p = interpolate(s, [tCrash - 0.3, tHalf], [0, 1], clamp);
  return <Cam keys={cam([[421.2, 960, 540, 1.0], [tCrash, 1160, 520, 1.12], [tG8, 760, 540, 1.04]])}><SVG><Living id="l6" tv={<><rect x={-310} y={-186} width={620} height={50} fill={RED} /><Txt y={-150} s={30} c="#fff">{s > tCrash ? "BREAKING: MARKETS CRASH" : "MARKET NEWS · 2008"}</Txt>
      <g transform="translate(0,40)"><LineChart vals={crashVals} w={520} h={260} p={p} c={RED} sw={8} /></g></>} />
    {s > tG8 - 0.2 && <g transform="translate(290,450)"><Guy id="har" x={0} y={-20} k={0.7} L={HAROLD} glasses p={P({ eyes: "wide", mouth: "o", ra: 150, re: -20 })} rProp={<g transform="translate(0,-60)"><rect x={-60} y={-30} width={120} height={60} fill="#fff" stroke={INK} strokeWidth={4} /><Txt y={14} s={34} c={RED}>SELL!</Txt></g>} /></g>}
    <g transform="translate(560,880)"><Armchair /></g>
    <Shadow x={760} y={900} rx={90} /><Guy id="g6" x={760} y={feet(900, 1.2)} k={1.2} L={GRAMPS} {...GACC} talkAs="g" p={s < tG8 ? P({ eyes: "open", mouth: "flat", lookX: 1 }) : P({ eyes: "half", mouth: "flat", lookX: -1, la: 100, le: -60 })} /></SVG>
    <Pop t={st("n28") + 0.5} x={600} y={150} text="2008" size={110} c={GOLD} rot={-6} t2={tCrash} />
    <Pop t={w("n28", "index")} x={960} y={1000 - 80} text="INDEX FUND = HUNDREDS OF COMPANIES" size={44} bg="rgba(255,255,255,0.92)" t2={tCrash - 0.1} />
    {s > tHalf && <BigMoney t={tHalf} x={1260} y={150} from={0} to={-50} d={0.8} c={RED} size={110} suffix="%" bg="#fff" />}
    <Pop t={tSell} x={500} y={160} text="EVERYONE'S SELLING" size={52} c="#ff9f8f" t2={tG8 - 0.1} />
    <Pop t={w("g08", "bottom")} x={290} y={170} text="HAROLD: SOLD AT THE BOTTOM" size={44} /></Cam>; };
const C6B: React.FC = () => { const { s } = useSec(); const t30 = st("n30"); const tNothing = w("n30", "nothing"); const tMonth = w("n30", "month"); const t31 = st("n31"); const tBack = w("n31", "back"); const tHar = w("n31", "harold");
  const t46 = st("n46"); const tSale = w("n46", "sale"); const tG15 = st("g15"); const tCart = w("g15", "cart"); const tG9 = st("g09"); const tPat = w("g09", "patience"); const tPan = w("g09", "panic");
  const vals = [...crashVals, 0.55, 0.62, 0.7, 0.78, 0.86, 0.95]; const p = interpolate(s, [t31, tBack + 0.5], [crashVals.length / vals.length, 1], clamp);
  if (s < t31 - 0.2) { const m = Math.floor(Math.max(0, s - tMonth + 0.3) * 4);
    return <Cam keys={cam([[446.0, 960, 540, 1.0], [tNothing, 860, 560, 1.1]])}><SVG><Living id="l6b" tv={<g transform="translate(0,40)"><LineChart vals={crashVals} w={520} h={260} c={RED} sw={8} /></g>} />
      <g transform="translate(560,880)"><Armchair /></g><Shadow x={760} y={900} rx={90} />
      <Guy id="g6b" x={760} y={feet(900, 1.2)} k={1.2} L={GRAMPS} {...GACC} talkAs="g" p={P({ eyes: "closed", mouth: "smile", la: 40, le: -100, ra: 40, re: -100 })} />
      {Array.from({ length: Math.min(m, 6) }, (_, i) => <g key={i} transform={`translate(${200 + i * 120},300) scale(${pp(s, tMonth - 0.3 + i / 4)})`}><rect x={-46} y={-46} width={92} height={92} rx={10} fill="#fff" stroke={INK} strokeWidth={4} /><rect x={-46} y={-46} width={92} height={26} rx={8} fill={GREEN} stroke={INK} strokeWidth={4} /><Txt y={30} s={30} c={GREEN}>+$</Txt></g>)}</SVG>
      <Pop t={tNothing} x={1060} y={170} text="HE DID... NOTHING." size={72} c={GOLD} />
      <Pop t={w("n30", "job")} x={960} y={860} text="KEPT JOB · KEPT EMERGENCY FUND · KEPT INVESTING" size={34} bg="rgba(255,255,255,0.92)" /></Cam>; }
  if (s < tG15 - 0.2) return <><BG c="#1d2350" /><SVG><Rays c1="#1d2350" c2="#252d66" cy={540} speed={2} /><g transform="translate(960,600)"><LineChart vals={vals} w={1300} h={480} p={p} c={p > 0.66 ? GREEN : RED} sw={10} /></g>
      {s > tSale && <g transform={`translate(700,${600 - 0.42 * 480 + 240 - 90}) scale(${pp(s, tSale)})`}><PriceTag v="ON SALE" c={GREEN} /></g>}</SVG>
    <Pop t={tBack} x={1400} y={170} text="CLIMBED BACK (~4 YEARS)" size={56} c={GREEN} />
    <Pop t={tHar} x={460} y={170} text="HAROLD: STILL WAITING..." size={48} c="#ff9f8f" t2={t46 - 0.1} />
    <Pop t={t46 + 0.4} x={460} y={170} text="SELLING = LOCKING IN LOSSES" size={46} c={RED} /></>;
  return <Cam keys={cam([[tG15, 960, 540, 1.0], [tG9, 900, 540, 1.08]])}><SVG><Room wall={["#e6f2e6", "#d3e8d3"]} floor={["#c9ccd6", "#b6bac6"]} fy={880} id="st6" />
    {[0, 1].map((r) => <g key={r}><rect x={-300} y={300 + r * 220} width={2520} height={24} fill="#a8733f" stroke={INK} strokeWidth={4} />{Array.from({ length: 22 }, (_, i) => <rect key={i} x={-280 + i * 115} y={220 + r * 220} width={80} height={80} rx={8} fill={["#e85d4a", "#f2b134", "#3d7bf5", "#2fbf6a"][(i + r) % 4]} stroke={INK} strokeWidth={3} />)}</g>)}
    <rect x={300} y={120} width={500} height={110} rx={14} fill={RED} stroke={INK} strokeWidth={6} /><Txt x={550} y={196} s={64} c="#fff" sw={5}>50% OFF!</Txt>
    <g transform={`translate(${interpolate(s, [tCart, tCart + 1], [1060, 1200], clamp)},860)`}><Cart full={interpolate(s, [tCart, tCart + 1.5], [0.1, 0.9], clamp)} /></g>
    <Shadow x={820} y={900} rx={90} /><Guy id="g6c" x={820} y={feet(900, 1.2)} k={1.2} L={GRAMPS} {...GACC} talkAs="g" p={s < tG9 ? walk(P({ eyes: "happy", mouth: "grin", ra: 60, re: -60 }), s, s > tCart) : P({ eyes: "open", mouth: "smile", ra: 140, re: -30 })} /></SVG>
    {s > tG9 && <Panel x={1300} y={300} w={760} t={tG9} r={2}><Big s={50}>THE MARKET REWARDS <span style={{ color: GREEN }}>PATIENCE</span>.{s > tPan ? <><br />IT PUNISHES <span style={{ color: RED }}>PANIC</span>.</> : null}</Big></Panel>}
  </Cam>; };
const C6C: React.FC = () => { const { s } = useSec(); const tSoon = w("n32", "soon"); const tMany = w("n32", "many"); const tBad = w("n32", "bad");
  return <><BG c="#f2f0ff" /><SVG><rect x={-400} y={-300} width={2720} height={1700} fill="#f2f0ff" /><rect x={958} y={250} width={4} height={600} fill={INK} opacity={0.3} />
    {s > tSoon && <g transform={`translate(520,560) scale(${pp(s, tSoon)})`}><rect x={-260} y={-200} width={520} height={400} rx={30} fill="#7ecbff" stroke={INK} strokeWidth={6} /><path d="M-60,-120 L60,-120 L60,40 Q0,110 -60,40Z" fill="#fff" stroke={INK} strokeWidth={6} />
      <Txt y={150} s={44} c="#fff" sw={5}>SAFE (SAVINGS)</Txt></g>}
    {s > tMany && <g transform={`translate(1400,560) scale(${pp(s, tMany)})`}><rect x={-260} y={-200} width={520} height={400} rx={30} fill="#9fe0b0" stroke={INK} strokeWidth={6} /><g transform="translate(0,-20)"><LineChart vals={[0.2, 0.5, 0.3, 0.6, 0.45, 0.85]} w={360} h={180} /></g>
      <Txt y={150} s={44} c="#fff" sw={5}>STOCKS</Txt></g>}</SVG>
    <Pop t={tSoon} x={520} y={250} text="NEED IT SOON?" size={56} /><Pop t={tMany} x={1400} y={250} text="10+ YEARS AWAY?" size={56} />
    <Stamp t={tBad} x={960} y={900} text="A CRASH = A BAD YEAR, NOT A DISASTER" size={46} c={GREEN} rot={-2} /></>; };

// ======================= CH7 THE QUIET PAY CUT =======================
const Porch: React.FC<{ id: string }> = ({ id }) => <><Sky c={["#ff9e6b", "#ffd6a8"]} ground="#9ad17a" id={id} /><g transform="translate(240,880)"><House c="#e8d4b0" roof="#8a4a3a" w={600} /></g><g transform="translate(1800,880)"><Tree s={1.2} /></g></>;
const C7A: React.FC = () => { const { s } = useSec(); const tF9 = st("f09"); const tG10 = st("g10"); const tF10 = st("f10"); const tG11 = st("g11"); const tCut = w("g11", "cut");
  return <Cam keys={cam([[499.3, 960, 540, 1.0], [tF9, 1060, 540, 1.06], [tG11, 900, 540, 1.1]])}><SVG><Porch id="p7" />
    <Shadow x={760} y={900} rx={90} /><Guy id="g7" x={760} y={feet(900, 1.2)} k={1.2} L={GRAMPS} {...GACC} talkAs="g" p={s < tG10 ? P({ eyes: "open", mouth: "smile", lookX: 1 }) : s < tG11 ? P({ eyes: "half", mouth: "flat", lookX: 1, la: 40, le: -100 }) : P({ eyes: "happy", mouth: "smile", lookX: 1, ra: 100, re: -60 })} />
    <Shadow x={1260} y={900} rx={90} /><Guy id="f7" x={1260} y={feet(900, 1.2)} k={1.2} talkAs="f"
      p={s < tG10 ? P({ eyes: "happy", mouth: "grin", lookX: -1, ra: 140, re: -30 }) : s < tG11 ? P({ eyes: "open", mouth: "soft", lookX: -1 }) : P({ eyes: "wide", mouth: "o", lookX: -1, la: 150, le: -120, ra: 150, re: -120 })}
      rProp={s < tG10 ? <g transform="translate(0,-20) scale(0.5)"><rect x={-90} y={-60} width={180} height={120} fill="#fff" stroke={INK} strokeWidth={6} /><Txt y={14} s={44} c={GREEN}>+2%</Txt></g> : undefined} /></SVG>
    <CostTag t={w("f09", "two")} x={1300} y={300} v="+2%" label="MY RAISE" t2={tG11} />
    <CostTag t={w("f10", "four")} x={1300} y={420} v="+4%" label="PRICES" c={RED} t2={tG11} />
    <Stamp t={tCut} x={1060} y={300} text="= A PAY CUT" size={90} rot={-8} /></Cam>; };
const C7B: React.FC = () => { const { s } = useSec(); const t34 = st("n34"); const tSkills = w("n34", "skills"); const t35 = st("n35"); const tFixed = w("n35", "fixed"); const tSame = w("n35", "same"); const tIncome = w("n35", "income"); const tEasier = w("n35", "easier");
  if (s < t35 - 0.2) { const g = (t: number) => interpolate(s, [t, t + 0.8], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
    return <><BG c="#eef6ff" /><SVG><rect x={-400} y={-300} width={2720} height={1700} fill="#eef6ff" /><g transform="translate(0,800)"><line x1={260} x2={1100} y1={0} y2={0} stroke={INK} strokeWidth={6} />
      <rect x={340} y={-200 * g(t34 + 0.5)} width={240} height={200 * g(t34 + 0.5)} fill={GREEN} stroke={INK} strokeWidth={6} /><Txt x={460} y={50} s={40}>PAY +2%</Txt>
      <rect x={760} y={-400 * g(t34 + 1.2)} width={240} height={400 * g(t34 + 1.2)} fill={RED} stroke={INK} strokeWidth={6} /><Txt x={880} y={50} s={40}>PRICES +4%</Txt></g>
      {s > tSkills && <g transform={`translate(1500,560) scale(${pp(s, tSkills)})`}><Laptop><Txt y={-80} s={34} c={GREEN}>NEW SKILLS</Txt><Txt y={-30} s={60}>📈</Txt></Laptop></g>}</SVG>
      <Pop t={t34 + 2} x={680} y={220} text="BUYING POWER: −2%" size={60} c={RED} /><Pop t={tSkills} x={1500} y={240} text="BEST INFLATION FIGHTER" size={50} c={GREEN} /></>; }
  const p = interpolate(s, [tSame, tEasier + 0.5], [0, 1], clamp);
  return <><BG c="#fff7e6" /><SVG><rect x={-400} y={-300} width={2720} height={1700} fill="#fff7e6" /><g transform="translate(960,620)">
    <line x1={-640} x2={640} y1={240} y2={240} stroke={INK} strokeWidth={6} /><line x1={-640} x2={-640} y1={240} y2={-280} stroke={INK} strokeWidth={6} />
    <LineChart vals={[0.35, 0.35, 0.35, 0.35, 0.35]} w={1200} h={480} p={s > tSame ? p : 0} c="#3d7bf5" sw={10} />
    {s > tIncome && <LineChart vals={[0.35, 0.45, 0.56, 0.68, 0.82]} w={1200} h={480} p={interpolate(s, [tIncome, tIncome + 1.5], [0, 1], clamp)} c={GREEN} sw={10} />}</g></SVG>
    <Pop t={tFixed} x={960} y={140} text="FIXED-RATE LOAN" size={70} c={GOLD} />
    {s > tSame && <Pop t={tSame} x={560} y={790} text="PAYMENT: SAME" size={46} c="#3d7bf5" />}{s > tIncome && <Pop t={tIncome} x={1400} y={300} text="INCOME: UP (HOPEFULLY)" size={46} c={GREEN} />}
    <Stamp t={tEasier} x={1400} y={860} text="EASIER EVERY YEAR" size={56} c={GREEN} rot={-4} /></>; };
const C7C: React.FC = () => { const { s } = useSec(); const tG12 = st("g12");
  return <Cam keys={cam([[542.5, 1000, 540, 1.08], [tG12, 820, 560, 1.12]])}><SVG><Porch id="p7c" />
    <Shadow x={760} y={900} rx={90} /><Guy id="g7c" x={760} y={feet(900, 1.2)} k={1.2} L={GRAMPS} {...GACC} talkAs="g" p={s < tG12 ? P({ eyes: "open", mouth: "smile", lookX: 1 }) : P({ eyes: "happy", mouth: "grin", lookX: 1, ra: 120, re: -60 })} />
    <Shadow x={1260} y={900} rx={90} /><Guy id="f7c" x={1260} y={feet(900, 1.2)} k={1.2} talkAs="f" p={P({ eyes: "half", mouth: "smile", lookX: -1, ra: 110, re: -70 })} /></SVG>
    <Pop t={w("f11", "villain")} x={1260} y={220} text="VILLAIN... MOSTLY" size={60} c={RED} /></Cam>; };

// ======================= CH8 THE PLAN =======================
const C8: React.FC = () => { const { s } = useSec(); const ts = [st("f12"), st("m04"), st("f13"), st("m05"), st("f14")]; const t37 = st("n37");
  const items = ["Emergency fund → high-yield savings", "Money for soon (the car) → safe", "10+ years → low-cost index fund, monthly", "Don't panic when it drops", "Grow your skills & pay"];
  const who = s < ts[1] ? "f" : s < ts[2] ? "m" : s < ts[3] ? "f" : s < ts[4] ? "m" : "f";
  return <Cam keys={cam([[550.5, 960, 540, 1.0], [597.0, 980, 540, 1.04]])}><SVG><Kitchen id="k8" night /><g transform="translate(1340,880)"><Table w={760} /></g>
    <g transform="translate(1340,840) rotate(-4)"><Notebook w={130} /></g>
    <Shadow x={1040} y={900} rx={80} /><Guy id="f8" x={1040} y={feet(900, 1.15)} k={1.15} talkAs="f" glow="#ffe9a8" p={P({ eyes: who === "f" ? "happy" : "open", mouth: "smile", lookX: 1, ra: who === "f" ? 140 : 40, re: who === "f" ? -30 : -100 })} />
    <Shadow x={1660} y={900} rx={80} /><Guy id="m8" x={1660} y={feet(900, 1.1)} k={1.1} L={MAYA} hair={MHAIR} talkAs="m" glow="#ffe9a8" flip p={P({ eyes: who === "m" ? "happy" : "open", mouth: "smile", lookX: -1, ra: who === "m" ? 140 : 40, re: who === "m" ? -30 : -100 })} /></SVG>
    <Panel x={500} y={470} w={860} t={st("n36") + 0.6} r={-2} pad="24px 34px"><Big s={42} a="left">THE PLAN</Big>
      {items.map((t, i) => <div key={i} style={{ display: "flex", gap: 16, alignItems: "center", fontWeight: 900, fontSize: 34, height: 92, opacity: s > ts[i] ? 1 : 0.12 }}>
        <div style={{ minWidth: 52, height: 52, border: `6px solid ${INK}`, borderRadius: 10, background: s > ts[i] + 0.4 ? GREEN : "#fff", color: "#fff", textAlign: "center", lineHeight: "42px", fontSize: 36 }}>{s > ts[i] + 0.4 ? "✓" : i + 1}</div>{t}</div>)}</Panel>
    <Pop t={t37 + 0.4} x={1340} y={250} text="NO SECRET TRICK. JUST A PLAN." size={50} c={GOLD} /></Cam>; };

// ======================= EPILOGUE =======================
const E1: React.FC = () => { const { s } = useSec(); const tCash = w("n38", "cash"); const tMath = w("n38", "math"); const tKept = w("n38", "kept"); const tM6 = st("m06");
  return <Cam keys={cam([[597.5, 960, 540, 1.0], [tM6, 1000, 540, 1.08]])}><SVG><Sky c={["#8fd3ff", "#e6f6ff"]} ground="#c9ccd6" id="e1" />
    <rect x={200} y={240} width={720} height={130} rx={18} fill="#3d7bf5" stroke={INK} strokeWidth={6} /><Txt x={560} y={330} s={64} c="#fff" sw={5}>CAR DEALER</Txt><Confetti t={tCash} seed="e1" d={2.5} />
    <g transform="translate(1200,940)"><Auto kind="sport" c="#3d7bf5" shine /></g>
    <Shadow x={560} y={940} rx={80} /><Guy id="m9" x={560} y={feet(940, 1.15)} k={1.15} L={MAYA} hair={MHAIR} talkAs="m" p={P({ eyes: "happy", mouth: "laugh", la: 150, le: -10, ra: 150, re: -10 })} /></SVG>
    <CostTag t={tCash} x={1200} y={330} v="$13,439" label="PAID IN CASH" />
    <Pop t={tMath} x={1200} y={460} text="(JUST LIKE THE MATH SAID)" size={40} />
    <Stamp t={tKept} x={560} y={180} text="MONEY KEPT UP" size={64} c={GREEN} rot={-6} /></Cam>; };
const E2: React.FC = () => { const { s } = useSec(); const t = st("n39"); const tW1 = w("n39", "twice"); const tW2 = w("n39", "twice", 1); const tToday = w("n39", "today");
  const vals = [0.1, 0.25, 0.18, 0.35, 0.22, 0.4, 0.55, 0.42, 0.6, 0.75, 0.9]; const p = interpolate(s, [t, tToday + 0.6], [0, 1], clamp);
  return <><BG c="#1d2350" /><SVG><Rays c1="#1d2350" c2="#252d66" cy={540} speed={2} /><g transform="translate(860,600)"><LineChart vals={vals} w={1200} h={500} p={p} /></g>
    {s > tW1 && <g transform="translate(1600,400)"><rect x={-110} y={-50} width={220} height={100} rx={20} fill={RED} stroke={INK} strokeWidth={6} /><Txt y={18} s={50} c="#fff">SELL?</Txt>{s > tW1 + 0.8 && <path d="M-120,-60 L120,60 M120,-60 L-120,60" stroke={INK} strokeWidth={12} />}</g>}
    {s > tW2 && <g transform="translate(1600,620)"><rect x={-110} y={-50} width={220} height={100} rx={20} fill={RED} stroke={INK} strokeWidth={6} /><Txt y={18} s={50} c="#fff">SELL?</Txt>{s > tW2 + 0.8 && <path d="M-120,-60 L120,60 M120,-60 L-120,60" stroke={INK} strokeWidth={12} />}</g>}</SVG>
    <Pop t={t + 0.3} x={600} y={150} text="FINN'S INDEX FUND" size={60} c={GOLD} />
    <Pop t={tToday} x={860} y={820} text="WORTH WAY MORE THAN HE PUT IN" size={54} c={GREEN} bg="rgba(43,35,51,0.85)" /></>; };
const E3: React.FC = () => { const { s } = useSec(); const tBill = w("n40", "bill"); const tG13 = st("g13"); const t41 = st("n41"); const tFaster = w("n41", "faster");
  if (s < t41 - 0.2) return <Cam keys={cam([[621.4, 960, 500, 1.15], [tBill, 960, 480, 1.25], [tG13, 960, 540, 1.0]])}><SVG><Room wall={["#e8dcc4", "#d9cbb0"]} floor={["#8a6a4a", "#7a5a3c"]} fy={880} boards id="e3" />
    <g transform="translate(960,380)"><Frame w={420} h={300}><g transform="scale(1.1)"><Bill v="$20" /></g></Frame></g><Sparkle x={960} y={380} t={tBill} n={10} r={260} />
    {s > tG13 - 0.2 && <><Shadow x={600} y={900} rx={90} /><Guy id="g9" x={600} y={feet(900, 1.2)} k={1.2} L={GRAMPS} {...GACC} talkAs="g" p={P({ eyes: "happy", mouth: "smile", lookX: 1, ra: 140, re: -40 })} />
      <Shadow x={1320} y={900} rx={90} /><Guy id="f9" x={1320} y={feet(900, 1.2)} k={1.2} talkAs="f" p={P({ eyes: "happy", mouth: "smile", lookX: -1 })} /></>}</SVG>
    <Pop t={tBill + 0.3} x={960} y={140} text="THE MOST EXPENSIVE $20" size={56} c={GOLD} /></Cam>;
  const x = 200 + (s - t41) * 140;
  return <Cam keys={cam([[t41, 960, 640, 1.0]])}><SVG><Track id="e3t" /><g transform={`translate(${x},640) scale(1.3)`}><Runner c={RED} label="INFLATION" s={s} on /></g>
    {s > tFaster - 1 && <g transform={`translate(${200 + (s - tFaster + 1) * 420},900) scale(1.3)`}><Runner c={GREEN} label="YOUR MONEY" s={s} on /></g>}</SVG>
    <Pop t={tFaster} x={960} y={200} text="MAKE YOUR MONEY RUN FASTER" size={64} c={GREEN} /></Cam>; };
const E4: React.FC = () => { const { s } = useSec(); const tG14 = st("g14"); const tIdx = w("g14", "index");
  return <Cam keys={cam([[640.6, 960, 540, 1.0], [tG14, 860, 540, 1.08]])}><SVG><PizzaShop id="e4" price="$24.99" />
    <Shadow x={1640} y={620} rx={70} /><Guy id="k9" x={1640} y={feet(640, 1.2)} k={1.2} L={SHOP} cap={RED} flip clipY={600} p={P({ eyes: "happy", mouth: "smile", lookX: -1 })} />
    <Shadow x={520} y={1000} rx={90} /><Guy id="g10" x={520} y={feet(1000, 1.3)} k={1.3} L={GRAMPS} {...GACC} talkAs="g" p={s < tG14 ? P({ eyes: "open", mouth: "smile", lookX: 1 }) : P({ eyes: "happy", mouth: "laugh", lookX: 1, ra: 110, re: -60 })} />
    <Shadow x={900} y={1000} rx={90} /><Guy id="f10" x={900} y={feet(1000, 1.3)} k={1.3} talkAs="f" p={P({ eyes: "happy", mouth: "grin", lookX: -1, ra: 140, re: -30 })} /></SVG>
    <Pop t={tIdx} x={700} y={300} text="BRING THE INDEX FUND" size={60} c={GOLD} /></Cam>; };

const CH: [number, string, string, string][] = [[47.6, "CHAPTER 1", "GRANDPA'S PRICES", "#e85d4a"], [120.3, "CHAPTER 2", "COCONUT ISLAND", "#2bb3c0"], [199.2, "CHAPTER 3", "MAYA'S JAR", "#e86a9a"],
  [281.0, "CHAPTER 4", "THE SHRINKING SNACK", "#f2b134"], [332.2, "CHAPTER 5", "THE RACE", "#2fbf6a"], [418.6, "CHAPTER 6", "THE CRASH", "#9b6bff"], [496.6, "CHAPTER 7", "THE QUIET PAY CUT", "#3d7bf5"],
  [550.1, "CHAPTER 8", "THE PLAN", "#2fbf6a"], [594.9, "EPILOGUE", "TEN YEARS LATER", "#f2b134"]];
const CARD = 2.6;
const S: [string, number, number, React.ReactNode][] = [
  ["oa", 0, 13.7, <OpenA />], ["ob", 13.7, 25.9, <OpenB />], ["oc", 25.9, 43.3, <OpenC />], ["tt", 43.3, 47.6, <Title a={43.3} />],
  ["g1a", 47.6, 75.2, <G1A />], ["g1b", 75.2, 94.4, <G1B />], ["g1c", 94.4, 120.3, <G1C />],
  ["c2a", 120.3 + CARD, 159.4, <C2A />], ["c2b", 159.4, 188.8, <C2B />], ["c2c", 188.8, 199.2, <C2C />],
  ["c3a", 199.2 + CARD, 218.0, <C3A />], ["c3b", 218.0, 247.5, <C3B />], ["c3c", 247.5, 256.3, <C3C />], ["c3d", 256.3, 268.2, <C3D />], ["c3e", 268.2, 281.0, <C3E />],
  ["c4a", 281.0 + CARD, 295.0, <C4A />], ["c4b", 295.0, 313.0, <C4B />], ["c4c", 313.0, 332.2, <C4C />],
  ["c5a", 332.2 + CARD, 352.0, <C5A />], ["c5b", 352.0, 384.5, <C5B />], ["c5c", 384.5, 411.0, <C5C />], ["c5d", 411.0, 418.6, <C5D />],
  ["c6a", 418.6 + CARD, 446.0, <C6A />], ["c6b", 446.0, 486.0, <C6B />], ["c6c", 486.0, 496.6, <C6C />],
  ["c7a", 496.6 + CARD, 515.5, <C7A />], ["c7b", 515.5, 542.5, <C7B />], ["c7c", 542.5, 550.1, <C7C />],
  ["c8", 550.1 + CARD, 594.9, <C8 />],
  ["e1", 594.9 + CARD, 610.6, <E1 />], ["e2", 610.6, 621.4, <E2 />], ["e3", 621.4, 640.6, <E3 />], ["e4", 640.6, 647.2, <E4 />],
];

export const Inflation: React.FC = () => <MouthCtx.Provider value={MOUTH}>
  <AbsoluteFill style={{ background: "#000" }}>
    {S.map(([id, a, b, node]) => <Shot key={id} id={id} a={a} b={b} inTr={a === 0 ? "cut" : "whip"} outTr="whip">{node}</Shot>)}
    {CH.filter((c) => c[0] > 50).map(([a, n, t, c]) => <Shot key={n} id={`ch${a}`} a={a} b={a + CARD} inTr="zoom" outTr="whip"><Chapter a={a} n={n} title={t} c={c} /></Shot>)}
    <Shot id="en" a={647.2} b={DURATION} inTr="whip"><EndCard tLike={w("f16", "like")} tSub={w("f16", "subscribe")} tEnd={END_CARD} rays={["#e85d4a", "#f06a58"]} /></Shot>
    <SectionHUD secs={CH.map(([a, n, t, c]) => [a > 50 ? a + CARD : a, n, t, c] as [number, string, string, string])} from={47.6} to={647.2} />
    <Captions WORDS={WORDS} LINES={LINES} hide={[[43.2, 47.6], ...CH.filter((c) => c[0] > 50).map(([a]) => [a - 0.05, a + CARD] as [number, number]), [END_CARD - 0.1, 999]]}
      names={{ g: "GRANDPA", m: "MAYA", k: "SHOPKEEPER", y: "MAYOR" }} />
    <AbsoluteFill style={{ pointerEvents: "none", background: "radial-gradient(ellipse 80% 75% at 50% 50%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.26) 100%)" }} />
    <Audio src={staticFile("inflation/mix.wav")} />
  </AbsoluteFill>
</MouthCtx.Provider>;
