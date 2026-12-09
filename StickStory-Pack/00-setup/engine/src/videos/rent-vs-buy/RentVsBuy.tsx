// "Rent vs Buy – An Animated Story" (Finn Sticks, ~5:10). Dark cinematic short-film style: night grades, light pools, rain, grain, letterbox, black title cards.
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, staticFile } from "remotion";
import { Cam, clamp, K as CK, Shot, useSec } from "../../styles/stickstory/core";
import { Look } from "../paycheck-48h/finn";
import { Bill, Card, CREAM, GOLD, GREEN, INK, Jar, pp, RED, Room, Shadow, SVG, Table, UI, Window, Bed, Couch, AlarmClock, Plant } from "../millionaire-50/props";
import { Captions, EndCard, Guy, makeW, MouthCtx, P, walk } from "../finnkit/kit";
import { House, Lamp, Tree, Bucket, Scale } from "../cheap-cars/props";
import { Phone, Bill2 } from "../lottery-broke/props";
import { LineChart, Txt } from "../inflation/props";
import { LINES, MOUTH, WORDS } from "./data";
import { Dark, FilmCard, Flash, flash, Glow, Grain, Letterbox, Line, Rain, Tint, Vignette } from "./cine";

export const DURATION = 310; const END_CARD = 303.2;
const w = makeW(WORDS);
const st = (id: string) => LINES.find((x) => x.id === id)!.t;
const en = (id: string) => { const l = LINES.find((x) => x.id === id)!; return l.t + l.d; };
const cam = (k: [number, number, number, number][]): CK[] => k.map(([t, x, y, z]) => ({ t, x, y, z }));
const feet = (fy: number, k: number) => fy - 146 * k;
const MAYA: Look = { head: "#f3dcc0", headShade: "#d6bb9a", top: "#c9537e", topD: "#9c3a60", topL: "#e07aa0", outfit: "hoodie", tall: 0.95 };
const MH = "#4a2e22";
const BANKER: Look = { head: "#d9a878", headShade: "#b8875a", top: "#26324f", topD: "#18203a", topL: "#3a4a70", outfit: "uniform", tall: 1.06 };
const REALTOR: Look = { head: "#f0cfae", headShade: "#d2ad88", top: "#b8332e", topD: "#8a2420", topL: "#d6524a", outfit: "sweater", tall: 0.98 };
const FIXER: Look = { head: "#b07a52", headShade: "#8e5c38", top: "#3d6fa8", topD: "#2a5080", topL: "#5a8cc4", outfit: "uniform", tall: 1.04 };
const RENTER: Look = { head: "#e3b98f", headShade: "#c39670", top: "#3f8f6a", topD: "#2c6a4c", topL: "#5aae86", outfit: "hoodie", tall: 0.98 };
const usd = (v: number) => `$${Math.round(v).toLocaleString("en-US")}`;
const NIGHT = "#070a16";
const BG: React.FC<{ c: string }> = ({ c }) => <AbsoluteFill style={{ background: c }} />;
const Moon: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 60 }) => <g><circle cx={x} cy={y} r={r * 2.2} fill="#cfe0ff" opacity={0.06} /><circle cx={x} cy={y} r={r} fill="#e8eeff" /><circle cx={x + r * 0.35} cy={y - r * 0.15} r={r * 0.9} fill="#0b1024" opacity={0.9} /></g>;
const NightSky: React.FC<{ id: string; gy?: number; c?: [string, string]; ground?: string }> = ({ id, gy = 880, c = ["#05081a", "#1a2240"], ground = "#0c1120" }) => <>
  <defs><linearGradient id={`ns_${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c[0]} /><stop offset="1" stopColor={c[1]} /></linearGradient></defs>
  <rect x={-800} y={-800} width={3520} height={gy + 800} fill={`url(#ns_${id})`} /><rect x={-800} y={gy} width={3520} height={900} fill={ground} /></>;
/** a two-storey house with lit windows (for night/dusk exteriors) */
const BigHouse: React.FC<{ lit?: number; body?: string; roof?: string; eyes?: number }> = ({ lit = 1, body = "#3a3f55", roof = "#1d2030", eyes = 0 }) => <g>
  <rect x={-360} y={-520} width={720} height={520} fill={body} stroke={INK} strokeWidth={6} />
  <path d="M-410,-520 L0,-780 L410,-520Z" fill={roof} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  <rect x={160} y={-760} width={70} height={150} fill={roof} stroke={INK} strokeWidth={5} />
  {[[-220, -430], [220, -430], [-220, -220]].map(([x, y], i) => <g key={i}><rect x={x - 80} y={y} width={160} height={130} fill="#ffcf6a" opacity={0.25 + 0.75 * lit} stroke={INK} strokeWidth={5} />
    <line x1={x} x2={x} y1={y} y2={y + 130} stroke={INK} strokeWidth={4} /><line x1={x - 80} x2={x + 80} y1={y + 65} y2={y + 65} stroke={INK} strokeWidth={4} /></g>)}
  {eyes > 0 && [[-220, -365], [220, -365]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={30} ry={30 * eyes} fill="#1a0b08" opacity={0.85} />)}
  <rect x={120} y={-260} width={120} height={260} rx={6} fill="#4a2a1e" stroke={INK} strokeWidth={5} /><circle cx={215} cy={-130} r={7} fill={GOLD} />
  <rect x={100} y={-10} width={160} height={14} fill="#555" stroke={INK} strokeWidth={3} /></g>;
const Suitcase: React.FC = () => <g><rect x={-70} y={-110} width={140} height={110} rx={14} fill="#a8553a" stroke={INK} strokeWidth={5} /><path d="M-26,-110 L-26,-134 L26,-134 L26,-110" stroke={INK} strokeWidth={6} fill="none" /><rect x={-70} y={-64} width={140} height={10} fill="#7a3a24" /></g>;
const Heater: React.FC<{ broke?: boolean }> = ({ broke }) => <g><rect x={-70} y={-300} width={140} height={300} rx={40} fill="#cfd4de" stroke={INK} strokeWidth={6} /><rect x={-40} y={-180} width={80} height={46} rx={8} fill="#2b2a33" />
  <text y={-148} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={24} fill={broke ? "#5ab0ff" : "#ff8a5c"}>{broke ? "COLD" : "HOT"}</text><path d="M-20,0 L-20,30 M20,0 L20,30" stroke={INK} strokeWidth={8} /></g>;
const Key: React.FC = () => <g><circle cx={-30} cy={0} r={22} fill="none" stroke={GOLD} strokeWidth={10} /><path d="M-8,0 L50,0 M34,0 L34,16 M46,0 L46,12" stroke={GOLD} strokeWidth={10} strokeLinecap="round" /></g>;
const Contract: React.FC<{ n: number }> = ({ n }) => <g><rect x={-150} y={-190} width={300} height={380} rx={8} fill={CREAM} stroke={INK} strokeWidth={5} />
  {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-110} y={-150 + i * 30} width={i % 3 === 2 ? 140 : 220} height={9} rx={4} fill="#c9c2b2" />)}
  <path d="M-110,140 L110,140" stroke={INK} strokeWidth={3} />{n > 0 && <path d={`M-100,130 q20,-30 40,0 t40,0 t40,-10`} stroke="#1a3a8a" strokeWidth={5} fill="none" strokeLinecap="round" />}</g>;
const Drip: React.FC<{ x: number; y0: number; y1: number; sp?: number; off?: number }> = ({ x, y0, y1, sp = 1.1, off = 0 }) => { const { s } = useSec(); const u = ((s + off) * sp) % 1; const y = y0 + (y1 - y0) * u * u;
  return <g><path d={`M${x - 10},${y} Q${x},${y - 28} ${x + 10},${y} A10,10 0 1,1 ${x - 10},${y}Z`} fill="#8ec5ff" stroke={INK} strokeWidth={3} /></g>; };
const Scissors: React.FC<{ o: number }> = ({ o }) => <g><g transform={`rotate(${-o * 20})`}><path d="M0,0 L130,-8 L130,4Z" fill="#c9ccd6" stroke={INK} strokeWidth={4} /><circle cx={-30} cy={-18} r={18} fill="none" stroke={RED} strokeWidth={8} /></g>
  <g transform={`rotate(${o * 20})`}><path d="M0,0 L130,8 L130,-4Z" fill="#c9ccd6" stroke={INK} strokeWidth={4} /><circle cx={-30} cy={18} r={18} fill="none" stroke={RED} strokeWidth={8} /></g></g>;
/** soft white lines on black for statement cards */
const Rule: React.FC<{ t: number; y: number; n: string; text: string; sub?: string }> = ({ t, y, n, text, sub }) => { const { s } = useSec(); const p = interpolate(s, [t, t + 0.5], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) }); if (p <= 0) return null;
  return <div style={{ position: "absolute", left: 300, top: y, opacity: p, transform: `translateX(${(1 - p) * -40}px)`, fontFamily: UI, display: "flex", alignItems: "center", gap: 34 }}>
    <div style={{ width: 86, height: 86, borderRadius: 43, border: "4px solid #e0312b", color: "#fff", fontWeight: 900, fontSize: 44, display: "flex", alignItems: "center", justifyContent: "center" }}>{n}</div>
    <div><div style={{ color: "#fff", fontWeight: 900, fontSize: 54 }}>{text}</div>{sub && <div style={{ color: "#8a8f9c", fontWeight: 800, fontSize: 30, marginTop: 4 }}>{sub}</div>}</div></div>; };
const Tag: React.FC<{ t: number; x: number; y: number; v: string; label?: string; c?: string; t2?: number }> = ({ t, x, y, v, label, c = "#fff", t2 = 1e9 }) => { const { s } = useSec(); const p = pp(s, t); const o = interpolate(s, [t2 - 0.3, t2], [1, 0], clamp); if (p <= 0 || o <= 0) return null;
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${0.85 + 0.15 * p})`, opacity: Math.min(1, p) * o, textAlign: "center", fontFamily: UI, whiteSpace: "nowrap" }}>
    {label && <div style={{ color: "#c9ccd6", fontWeight: 800, fontSize: 30, letterSpacing: 4 }}>{label}</div>}
    <div style={{ color: c, fontWeight: 900, fontSize: 88, WebkitTextStroke: `6px ${INK}`, paintOrder: "stroke fill", textShadow: "0 8px 30px rgba(0,0,0,0.7)" }}>{v}</div></div>; };

// ======================= 1. 3 AM =======================
const Night3AM: React.FC = () => { const { s } = useSec(); const t3 = st("n03");
  return <><Cam keys={cam([[0, 860, 600, 1.45], [12.5, 820, 620, 1.3], [t3, 680, 680, 1.7], [16, 660, 690, 1.8]])}>
    <SVG><Room wall={["#1b2238", "#141a2c"]} floor={["#151827", "#0e1019"]} fy={860} id="b1" />
      <Window x={1240} y={150} w={420} h={340} sky={["#060a1c", "#182448"]} id="b1w" /><Moon x={1500} y={240} r={40} />
      <g transform="translate(860,700)"><Bed blanket="#4a3a6a" /></g>
      <Guy id="mb" x={590} y={735 + 168 * 1.05} k={1.05} only="head" L={MAYA} hair={MH} p={P({ eyes: s < 6 ? "open" : "wide", mouth: s > t3 ? "tight" : "flat", lookY: -1, lookX: 0.3 })} />
      <g transform="translate(320,790)"><rect x={-90} y={0} width={180} height={150} fill="#2a2234" stroke={INK} strokeWidth={5} /><g transform="translate(0,-40) scale(0.9)"><AlarmClock time="3:00" red /></g></g>
      <Glow id="clk" x={320} y={750} r={240} c="#ff3b30" o={0.28} />
      <Dark id="b1" a={0.72} lights={[[1450, 320, 420], [320, 760, 260], [600, 720, 260]]} />
    </SVG></Cam>
    <Line t={st("n02") + 0.6} t2={en("n02") + 0.2} y={260} size={46} c="#c9ccd6">A BIG HOUSE. A YARD. HER NAME ON THE DOOR.</Line>
  </>; };
const Title: React.FC = () => <FilmCard a={15.4} b={19.3} top="THE HOUSE THAT" bottom="OWNED HER." small="RENT VS BUY" />;
const YearCard: React.FC = () => <FilmCard a={19.3} b={21.3} top="ONE YEAR EARLIER" />;

// ======================= 2. flashback: Finn's apartment =======================
const Flat: React.FC<{ id: string; warm?: boolean }> = ({ id, warm }) => <><Room wall={warm ? ["#d8c4a8", "#c4ad8e"] : ["#7e8aa0", "#6c7890"]} floor={["#6a5040", "#57402f"]} fy={880} boards id={id} />
  <Window x={1260} y={170} w={360} h={300} sky={warm ? ["#ffb070", "#ffe0b0"] : ["#9fb4d4", "#c8d6ea"]} id={`${id}w`} /><g transform="translate(1600,880)"><Plant /></g>
  <rect x={180} y={300} width={220} height={150} fill="#e9e2d2" stroke={INK} strokeWidth={5} /><path d="M200,430 L260,350 L300,400 L330,370 L380,430Z" fill="#7a9a6a" /></>;
const Flashback: React.FC = () => { const { s } = useSec(); const tF = st("f01"); const tM2 = st("m02");
  return <><Cam keys={cam([[21.3, 980, 560, 1.12], [tF, 1160, 560, 1.22], [tM2, 820, 560, 1.22], [31, 900, 560, 1.15]])}>
    <SVG><Flat id="fb" warm /><g transform="translate(1260,880)"><Couch c="#5a6a8a" /></g>
      <Shadow x={720} y={890} rx={90} /><Guy id="m1" x={720} y={feet(890, 1.3)} k={1.3} L={MAYA} hair={MH} talkAs="m"
        p={s < tF ? P({ eyes: "open", mouth: "flat", la: 40, le: -100, ra: 110, re: -40, lookX: 1 }) : s < tM2 ? P({ eyes: "open", mouth: "flat", lookX: 1 }) : P({ eyes: "wide", mouth: "o", la: 130, le: -30, ra: 130, re: -30, lookX: 1 })} />
      <Shadow x={1200} y={890} rx={90} /><Guy id="f1" x={1200} y={feet(890, 1.3)} k={1.3} talkAs="f" flip p={P({ eyes: s > tF ? "half" : "open", mouth: "soft", lookX: 1, ra: 60, re: -110 })} />
      <Dark id="fb" a={0.3} c="#1a1008" lights={[[1440, 320, 600], [960, 600, 700]]} /></SVG></Cam>
    <Line t={tM2 + 0.4} t2={en("m02") + 0.4} y={200} size={44} c="#ffd27a">PARENTS. COWORKERS. THE INTERNET.</Line>
  </>; };

// ======================= 3. the bank =======================
const Bank: React.FC = () => { const { s } = useSec(); const tB = st("b01"); const t80 = w("n05", "eighty"); const tLot = w("n05", "lot");
  return <><Cam keys={cam([[31, 960, 540, 1.0], [tLot, 960, 520, 1.1], [tB, 1220, 520, 1.25], [en("b01"), 1100, 520, 1.3]])}>
    <SVG><Room wall={["#2b3142", "#222737"]} floor={["#3a2c24", "#2a1f19"]} fy={880} id="bk" />
      {[300, 760, 1220, 1680].map((x) => <rect key={x} x={x - 50} y={60} width={100} height={820} fill="#343a4e" stroke={INK} strokeWidth={4} />)}
      <rect x={760} y={170} width={400} height={90} rx={8} fill="#1b2030" stroke={INK} strokeWidth={4} /><Txt x={960} y={232} s={50} c="#c9a75a">FIRST CITY BANK</Txt>
      <g transform="translate(1320,630)"><Table w={620} c="#5a3a26" /></g><g transform="translate(1320,610)"><Lamp /></g>
      <Shadow x={1560} y={890} rx={80} /><Guy id="bkr" x={1560} y={feet(890, 1.25)} k={1.25} L={BANKER} glasses talkAs="b" flip clipY={640}
        p={s < tB ? P({ eyes: "half", mouth: "smile", lookX: 1 }) : P({ eyes: "happy", mouth: "grin", lookX: 1, la: 100, le: -40 })} glow="#ffcf6a" />
      <Shadow x={880} y={900} rx={90} /><Guy id="m2" x={880} y={feet(900, 1.3)} k={1.3} L={MAYA} hair={MH} glow="#ffcf6a"
        p={s < tB ? P({ eyes: "open", mouth: "flat", lookX: 1, ra: 40, re: -60 }) : P({ eyes: "wide", mouth: "grin", lookX: 1, la: 140, le: -20, ra: 140, re: -20 })} />
      {s > tB && <g transform={`translate(1250,${590 - 20 * pp(s, tB)}) rotate(-6)`}><rect x={-110} y={-70} width={220} height={140} rx={6} fill={CREAM} stroke={INK} strokeWidth={4} /><Txt y={-24} s={24} c={GREEN}>APPROVED</Txt><Txt y={30} s={40}>$450,000</Txt></g>}
      <Dark id="bk" a={0.66} lights={[[1385, 270, 420], [1250, 600, 360], [880, 600, 320]]} /></SVG></Cam>
    <Tag t={t80} t2={tLot} x={620} y={300} v="$80,000" label="MAYA'S SALARY" />
    <Tag t={w("b01", "four") } x={760} y={300} v="$450,000" label="APPROVED UP TO" c="#ffd27a" />
  </>; };
const Borrow: React.FC = () => <><BG c="#000" />
  <Line t={st("n06") + 0.2} y={330} size={54} c="#8a8f9c">HERE'S WHAT NOBODY TELLS YOU.</Line>
  <Line t={w("n06", "borrow") - 0.6} y={500} size={66}>THE BANK DECIDES WHAT YOU CAN BORROW.</Line>
  <Line t={w("n06", "live") - 0.4} y={640} size={66} c="#e0312b">NOT WHAT YOU CAN LIVE WITH.</Line></>;

// ======================= 4. the house at dusk =======================
const Dusk: React.FC = () => { const { s } = useSec(); const tR = st("r01"); const t43 = w("n08", "forty"); const tHers = w("n08", "hers"); const t5 = w("n07", "five");
  const inSign = s > st("n08") - 0.3 && s < tHers - 0.3;
  if (inSign) { const n = Math.min(43, Math.floor(interpolate(s, [st("n08"), t43 + 1.0], [0, 43], clamp)));
    return <><Cam keys={cam([[st("n08") - 0.3, 960, 560, 1.0], [tHers, 960, 520, 1.15]])}><SVG><Room wall={["#2a2230", "#1d1824"]} floor={["#2a1f19", "#1d1612"]} fy={900} id="sg" />
      <g transform="translate(960,700)"><Table w={1100} c="#4a3020" /></g>{[-1, 0, 1].map((i) => <g key={i} transform={`translate(${960 + i * 330},560) rotate(${i * 4})`}><Contract n={n > 0 ? 1 : 0} /></g>)}
      <g transform={`translate(${1000 + Math.sin(s * 9) * 60},${660 + Math.cos(s * 13) * 12}) rotate(30)`}><rect x={-8} y={-120} width={16} height={130} rx={6} fill="#1b2030" stroke={INK} strokeWidth={3} /></g>
      <Dark id="sg" a={0.7} lights={[[960, 560, 620]]} /></SVG></Cam>
      <div style={{ position: "absolute", right: 170, top: 150, fontFamily: UI, color: "#fff", fontWeight: 900, fontSize: 130, WebkitTextStroke: `6px ${INK}`, paintOrder: "stroke fill" }}>{n}<span style={{ fontSize: 40, color: "#8a8f9c" }}> SIGNATURES</span></div></>; }
  return <><Cam keys={cam([[52.3, 960, 500, 1.0], [tR, 760, 560, 1.15], [en("r01"), 820, 560, 1.18], [tHers, 960, 540, 1.05], [69, 960, 520, 1.12]])}>
    <SVG><NightSky id="dk" c={["#2a1d3a", "#c46a4a"]} ground="#1d2418" gy={900} />
      <g transform="translate(1260,900)"><BigHouse lit={0.6} body="#5a5a6e" roof="#2a2838" /></g><g transform="translate(420,900)"><Tree s={1.2} /></g>
      <rect x={1050} y={640} width={130} height={170} fill="#f4f0e6" stroke={INK} strokeWidth={4} /><Txt x={1115} y={700} s={22} c={RED}>FOR SALE</Txt><Txt x={1115} y={760} s={30}>$400K</Txt><rect x={1108} y={810} width={14} height={90} fill="#7a5a3a" />
      {s > tHers - 0.3 && <path d="M1050,690 L1180,760" stroke={RED} strokeWidth={14} />}{s > tHers - 0.3 && <Txt x={1115} y={630} s={34} c={GOLD} rot={-8}>SOLD</Txt>}
      <Shadow x={620} y={960} rx={80} /><Guy id="re" x={620} y={feet(960, 1.25)} k={1.25} L={REALTOR} hair="#c99a4a" talkAs="r" glow="#ffb070"
        p={s < tR ? P({ eyes: "happy", mouth: "smile", lookX: 1, ra: 150, re: -20 }) : P({ eyes: "happy", mouth: "grin", lookX: 1, ra: 140, re: -30 })} rProp={<g transform="translate(0,-10) scale(0.9)"><Key /></g>} />
      <Shadow x={860} y={960} rx={80} /><Guy id="m3" x={860} y={feet(960, 1.25)} k={1.25} L={MAYA} hair={MH} glow="#ffb070" flip p={P({ eyes: "happy", mouth: "grin", lookX: 1, la: 30, ra: 30 })} />
      <Dark id="dk" a={0.5} c="#120a18" lights={[[1260, 600, 600], [740, 740, 420]]} /></SVG></Cam>
    <Tag t={w("n07", "four")} t2={t5 + 2.8} x={600} y={220} v="$400,000" label="THE PERFECT HOUSE" />
    <Tag t={t5} t2={tR} x={1280} y={220} v="5% DOWN" label="EVERYTHING SHE SAVED" c="#ffd27a" />
  </>; };

// ======================= 5. Finn's tiny cold apartment =======================
const FinnFlat: React.FC = () => { const { s } = useSec(); const tF = st("f02"); const tCold = w("n09", "cold");
  return <><Cam keys={cam([[69, 960, 540, 1.0], [tCold, 900, 560, 1.12], [tF, 900, 520, 1.28], [80.8, 900, 520, 1.34]])}>
    <SVG><Flat id="ff" /><rect x={-400} y={-300} width={600} height={1500} fill="#0a0d18" /><rect x={1720} y={-300} width={700} height={1500} fill="#0a0d18" />
      <g transform="translate(1340,880)"><Couch c="#6a5a4a" /></g>
      <Shadow x={900} y={890} rx={90} /><Guy id="f2" x={900} y={feet(890, 1.3)} k={1.3} talkAs="f" glow="#9fc4ff"
        p={s < tCold ? P({ eyes: "open", mouth: "soft", la: 40, le: -100, ra: 40, re: -100 }) : s < tF ? P({ eyes: "half", mouth: "flat", la: 70, le: -150, ra: 70, re: -150, dy: 6 }) : P({ eyes: "happy", mouth: "smile", lookX: -0.4, ra: 100, re: -50 })} />
      {s > tCold && s < tF && [0, 1].map((i) => <path key={i} d={`M${860 + i * 40},${560 - ((s * 40 + i * 20) % 40)} q10,-14 0,-28`} stroke="#fff" strokeWidth={3} fill="none" opacity={0.5} />)}
      <Dark id="ff" a={0.45} c="#0a1428" lights={[[1440, 320, 500], [900, 620, 420]]} /></SVG></Cam>
    <Tag t={w("n09", "seventeen")} x={1330} y={230} v="$1,700" label="RENT / MONTH" />
    <Line t={tF + 1.4} t2={en("f02") + 0.6} y={180} size={44} c="#ffd27a">BORING. BUT PREDICTABLE.</Line>
  </>; };

// ======================= CH1: the first bill =======================
const BILLS: [string, string, string][] = [["MORTGAGE", "$2,528", RED], ["PROPERTY TAX", "$367", "#9b6bff"], ["INSURANCE", "$150", "#3d7bf5"], ["PMI", "$158", "#e88a2a"]];
const FirstBill: React.FC = () => { const { s } = useSec(); const t11 = st("n11"); const ts = [w("n11", "twenty"), w("n11", "tax"), w("n11", "insurance"), w("n11", "fee")]; const t12 = st("n12"); const tM = st("m03"); const tHalf = w("n12", "half");
  return <><Cam keys={cam([[83.2, 960, 560, 1.2], [t11, 960, 540, 1.25], [t12, 960, 560, 1.25], [tM, 700, 520, 1.6], [107, 680, 520, 1.7]])}>
    <SVG><Room wall={["#2a2a36", "#1e1e28"]} floor={["#241a16", "#18110e"]} fy={880} id="fb1" />
      <g transform="translate(960,240)"><path d="M0,-300 L0,-20" stroke="#111" strokeWidth={4} /><path d="M-80,40 L80,40 L40,-20 L-40,-20Z" fill="#2b2a33" stroke={INK} strokeWidth={4} /></g>
      <g transform="translate(960,720)"><Table w={1200} c="#4a3020" /></g>
      <Shadow x={700} y={900} rx={90} /><Guy id="m4" x={700} y={feet(900, 1.3)} k={1.3} L={MAYA} hair={MH} talkAs="m" clipY={730} glow="#ffcf6a"
        p={s < t12 ? P({ eyes: "open", mouth: "flat", lookX: 1, lookY: 0.6, ra: 60, re: -80 }) : s < tM ? P({ eyes: "wide", mouth: "o", lookX: 1, lookY: 0.6, la: 150, le: -120, ra: 150, re: -120 }) : P({ eyes: "happy", mouth: "grin", lookX: 0, bl: 18, br: 18, dy: 0 })} />
      {BILLS.map(([l, a, c], i) => s > ts[i] - 0.1 && <g key={l} transform={`translate(${1060 + i * 150},${640 - i * 14 - (1 - Math.min(1, pp(s, ts[i] - 0.1))) * 200}) rotate(${-8 + i * 6}) scale(0.62)`}><Bill2 label={l} amt={a} c={c} /></g>)}
      {s > tM && <path d={`M${660},${450} q6,10 0,16 a6,6 0 1,1 -1,0`} fill="#8ec5ff" stroke={INK} strokeWidth={2} transform={`translate(0,${((s - tM) * 30) % 30})`} />}
      <Glow id="fb1" x={960} y={300} r={520} c="#ffcf6a" o={0.22} />
      <Dark id="fb1" a={0.82} lights={[[960, 520, 640]]} /></SVG></Cam>
    {ts.map((t, i) => <Tag key={i} t={t} t2={i < 3 ? ts[i + 1] : t12} x={1340} y={200} v={BILLS[i][1]} label={BILLS[i][0]} c={i === 0 ? "#fff" : "#ffd27a"} />)}
    <Tag t={t12} t2={tM} x={1300} y={210} v="$3,203" label="EVERY MONTH" c="#ff5a4e" />
    <Line t={tHalf} t2={tM} y={330} x={1300} size={40} c="#c9ccd6">MORE THAN HALF HER TAKE-HOME PAY</Line>
  </>; };

// ======================= interest vs principal =======================
const Interest: React.FC = () => { const { s } = useSec(); const t30 = w("n13", "thirty"); const t4 = w("n13", "four"); const tI = w("n14", "interest"); const tGone = w("n14", "never");
  const g1 = interpolate(s, [t30, t30 + 1.4], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) }); const g2 = interpolate(s, [t4, t4 + 1.0], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const H = 560; const tot = 30338; const hI = (26478 / tot) * H * g1; const hP = (3860 / tot) * H * g2;
  return <><BG c="#06070c" /><SVG><Glow id="it" x={960} y={560} r={700} c="#3a4a7a" o={0.25} />
    <line x1={460} x2={1460} y1={860} y2={860} stroke="#3a3f55" strokeWidth={4} />
    <rect x={620} y={860 - hI} width={260} height={hI} fill={s > tI ? "#b8282a" : "#5a5f75"} stroke={INK} strokeWidth={5} />
    <rect x={1040} y={860 - hP} width={260} height={hP} fill="#2fbf6a" stroke={INK} strokeWidth={5} />
    {s > tGone && Array.from({ length: 10 }, (_, i) => { const u = ((s - tGone) * 0.6 + i * 0.1) % 1; return <g key={i} transform={`translate(${640 + (i * 23) % 220},${860 - hI - u * 300}) rotate(${i * 30 + u * 90})`} opacity={1 - u}><Bill v="$" w={70} /></g>; })}</SVG>
    <Line t={st("n13") + 0.4} y={150} size={44} c="#8a8f9c">MAYA'S FIRST YEAR OF LOAN PAYMENTS</Line>
    {g1 > 0 && <Line t={t30} x={750} y={860 - hI - 60} size={56}>{usd(26478 * g1)}</Line>}
    {g1 > 0.95 && <Line t={t30 + 1.4} x={750} y={910} size={36} c={s > tI ? "#ff5a4e" : "#8a8f9c"}>{s > tI ? "INTEREST → THE BANK" : "?"}</Line>}
    {g2 > 0 && <Line t={t4} x={1170} y={860 - hP - 60} size={56} c="#6dffa8">{usd(3860 * g2)}</Line>}
    {g2 > 0.95 && <Line t={t4 + 1} x={1170} y={910} size={36} c="#6dffa8">HER HOUSE</Line>}</>; };

// ======================= landlord vs bank =======================
const WhoGets: React.FC = () => { const { s } = useSec(); const tL = w("n15", "landlord"); const tB = w("n15", "bank"); const tT = w("n15", "tax"); const tI = w("n15", "insurance"); const tG = w("n15", "gone");
  const Box: React.FC<{ t: number; x: number; y: number; label: string; c: string }> = ({ t, x, y, label, c }) => { const p = pp(s, t); if (p <= 0) return null;
    return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${p})`, padding: "14px 30px", border: `4px solid ${c}`, color: "#fff", fontFamily: UI, fontWeight: 900, fontSize: 44, borderRadius: 10, background: "rgba(0,0,0,0.6)" }}>{label}</div>; };
  return <><BG c="#06070c" /><SVG><line x1={960} x2={960} y1={120} y2={940} stroke="#2a2e3e" strokeWidth={4} />
    <Shadow x={480} y={760} rx={80} /><Guy id="f3" x={480} y={feet(760, 1.05)} k={1.05} p={P({ eyes: "open", mouth: "soft", ra: 80, re: -40 })} glow="#9fc4ff" />
    <Shadow x={1440} y={760} rx={80} /><Guy id="m5" x={1440} y={feet(760, 1.05)} k={1.05} L={MAYA} hair={MH} p={P({ eyes: s > tG ? "half" : "open", mouth: "flat", ra: 80, re: -40 })} glow="#ffcf6a" />
    {s > tG && [0, 1].map((side) => Array.from({ length: 5 }, (_, i) => { const u = ((s - tG) * 0.5 + i * 0.2) % 1; return <g key={`${side}${i}`} transform={`translate(${(side ? 1440 : 480) + (i - 2) * 50},${420 - u * 260})`} opacity={1 - u}><Bill v="$" w={60} /></g>; }))}</SVG>
    <Line t={st("n15")} y={160} x={480} size={56}>RENT</Line><Line t={w("n15", "owning")} y={160} x={1440} size={56}>OWN</Line>
    <Box t={tL} x={480} y={860} label="LANDLORD" c="#8a8f9c" />
    <Box t={tB} x={1240} y={860} label="BANK" c="#e0312b" /><Box t={tT} x={1480} y={860} label="TAX" c="#e0312b" /><Box t={tI} x={1700} y={860} label="INSURANCE" c="#e0312b" />
    <Line t={tG} y={540} size={50} c="#ff5a4e">SOME MONEY IS SIMPLY GONE.</Line></>; };

// ======================= CH2: the storm =======================
const STRIKES = [136.9, 139.6, 141.0, 145.2];
const StormOut: React.FC = () => { const { s } = useSec(); const f = flash(s, STRIKES);
  return <><Cam keys={cam([[136.4, 960, 560, 1.0], [140.6, 1000, 540, 1.12]])} shake={[{ t: 136.95, amp: 10 }, { t: 139.65, amp: 8 }]}>
    <SVG><NightSky id="so" c={["#0a0e1e", "#26304e"]} ground="#0c1018" gy={900} />
      {f > 0.5 && <path d="M1500,-50 L1440,120 L1490,130 L1400,320 L1460,330 L1380,520" stroke="#eef3ff" strokeWidth={8} fill="none" strokeLinejoin="round" />}
      <g transform="translate(960,900)"><BigHouse lit={0.55} body="#3e4460" roof="#1a1d2a" /></g><g transform="translate(300,900)"><Tree s={1.3} /></g>
      <Rain n={170} o={0.5} />
      <Dark id="so" a={0.55 - f * 0.45} c="#02030a" lights={[[740, 520, 220], [1180, 520, 220], [740, 720, 200]]} /></SVG></Cam>
    <Flash strikes={STRIKES} /></>; };
const StormIn: React.FC = () => { const { s } = useSec(); const tM = st("m04"); const tW = w("n17", "water"); const t9 = w("n17", "nine"); const f = flash(s, STRIKES);
  return <><Cam keys={cam([[140.5, 700, 460, 1.5], [tW, 860, 560, 1.25], [t9, 900, 560, 1.32]])} shake={[{ t: 141.05, amp: 6 }, { t: 145.25, amp: 6 }]}>
    <SVG><Room wall={["#1c2030", "#151826"]} floor={["#1a1512", "#120e0c"]} fy={880} id="si" />
      <rect x={-400} y={-300} width={2720} height={360} fill="#12141f" /><path d="M820,60 Q900,140 980,90 Q1040,150 1110,60" fill="#3a3a3a" opacity={0.6} />
      <Window x={1360} y={220} w={320} h={300} sky={["#03040a", "#0e1428"]} id="siw" />
      <Drip x={960} y0={70} y1={790} /><Drip x={960} y0={70} y1={790} off={0.5} /><Drip x={1040} y0={70} y1={790} sp={0.9} off={0.2} />
      <g transform="translate(990,880)"><Bucket /></g>
      <Shadow x={600} y={900} rx={90} /><Guy id="m6" x={600} y={feet(900, 1.3)} k={1.3} L={MAYA} hair={MH} talkAs="m" glow="#9fc4ff"
        p={s < tW ? P({ eyes: "wide", mouth: "o", lookY: -1, lookX: 0.6, la: 150, le: -120, ra: 150, re: -120 }) : P({ eyes: "wide", mouth: "tight", lookX: 1, lookY: -0.3, ra: 60, re: -110 })} />
      <Dark id="si" a={0.6 - f * 0.45} c="#03050d" lights={[[1520, 370, 380], [600, 600, 360], [990, 760, 300]]} /></SVG></Cam>
    <Flash strikes={STRIKES} />
    <Tag t={t9} x={1450} y={680} v="$9,000" label="NEW ROOF" c="#ff5a4e" /></>; };

const NoOne: React.FC = () => { const { s } = useSec(); const tL = w("n18", "landlord"); const tFix = w("n18", "fixes"); const tPay = w("n18", "pays");
  return <><Cam keys={cam([[148, 960, 560, 1.05], [en("n18"), 960, 540, 1.2]])}><SVG><rect x={-800} y={-800} width={3520} height={2680} fill="#05060b" />
    <g transform="translate(960,600) scale(1.05)"><Phone w={280}><Txt y={-210} s={26} c="#8a8f9c">CONTACTS</Txt>
      {["Mom", "Work", "Pizza"].map((n, i) => <g key={n}><rect x={-110} y={-170 + i * 70} width={220} height={54} rx={10} fill="#eef0f5" /><Txt y={-134 + i * 70} s={26}>{n}</Txt></g>)}
      {s > tL && <g><rect x={-110} y={50} width={220} height={70} rx={10} fill="#ffe3e0" stroke={RED} strokeWidth={3} /><Txt y={80} s={22} c={RED}>LANDLORD</Txt><Txt y={108} s={18} c="#888">no results</Txt></g>}</Phone></g>
    <Glow id="no" x={960} y={560} r={420} c="#9fc4ff" o={0.25} /></SVG></Cam>
    <Line t={tFix} x={480} y={540} size={50}>YOU FIX IT.</Line><Line t={tPay} x={1440} y={540} size={50} c="#ff5a4e">YOU PAY.</Line></>; };

const NoFund: React.FC = () => { const { s } = useSec(); const tE = w("n19", "emergency"); const tC = w("n19", "credit"); const swipe = interpolate(s, [tC + 0.2, tC + 1.0], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return <><Cam keys={cam([[156, 960, 540, 1.0], [tC, 1100, 540, 1.1]])}><SVG><Room wall={["#1e2030", "#171925"]} floor={["#1b1512", "#120e0c"]} fy={820} id="nf" />
    <g transform="translate(960,820)"><Table w={1400} c="#3a2618" /></g><g transform="translate(640,800)"><Jar fill={0.02} label="EMERGENCY" /></g>
    {s > tC && <g transform={`translate(${1150 + swipe * 260},${560}) rotate(${-10 + swipe * 10})`}><Card label="CREDIT" c="#2b2a33" w={300} /></g>}
    {s > tC && <g transform="translate(1340,660)"><rect x={-140} y={-80} width={280} height={160} rx={16} fill="#2b2a33" stroke={INK} strokeWidth={5} /><rect x={-110} y={-56} width={220} height={60} rx={6} fill="#0d0f14" /><Txt y={-12} s={32} c={swipe > 0.95 ? "#ff5a4e" : "#7dffb0"}>{swipe > 0.95 ? "$9,000" : "SWIPE"}</Txt></g>}
    <Dark id="nf" a={0.75} lights={[[640, 640, 320], [1260, 620, 420]]} /></SVG></Cam>
    <Tag t={tE} x={640} y={250} v="$0" label="EMERGENCY FUND" c="#ff5a4e" />
    <Tag t={tC + 1.1} x={1300} y={250} v="+ 24% APR" label="ON A CREDIT CARD" c="#ffd27a" /></>; };

const WhatIf: React.FC = () => { const { s } = useSec(); const tM = st("m05"); const tCar = w("m05", "car"); const tJob = w("m05", "job");
  const beat = Math.max(0, Math.sin(s * Math.PI * 2 * 1.2)) ** 8;
  const words: [number, string, number, number][] = [[tCar, "THE CAR?", 560, 300], [tJob, "MY JOB?", 1360, 260], [tJob + 0.9, "WHAT IF", 700, 520], [tJob + 1.4, "WHAT IF", 1250, 470], [tJob + 1.8, "WHAT IF", 960, 360]];
  return <><Cam keys={cam([[164.2, 860, 640, 1.3], [tM, 720, 680, 1.6 + beat * 0.03], [172.2, 680, 690, 1.8]])}><SVG><Room wall={["#141a2c", "#10141f"]} floor={["#0e1019", "#090a10"]} fy={860} id="wi" />
    <g transform="translate(860,700)"><Bed blanket="#3a2e5a" /></g>
    <Guy id="mw" x={590} y={735 + 168 * 1.05} k={1.05} only="head" L={MAYA} hair={MH} talkAs="m" p={P({ eyes: "wide", mouth: "tight", lookY: -1 })} />
    <g transform="translate(320,750) scale(0.9)"><AlarmClock time="3:00" red /></g><Glow id="wic" x={320} y={750} r={260} c="#ff3b30" o={0.3 + beat * 0.15} />
    <Dark id="wi" a={0.8} lights={[[600, 720, 300], [320, 750, 220]]} /></SVG></Cam>
    {words.map(([t, x2, x, y], i) => <Line key={i} t={t} t2={en("m05") + 0.6} x={x} y={y} size={i < 2 ? 60 : 44} c={i < 2 ? "#fff" : "#8a8f9c"}>{x2}</Line>)}
    <Line t={st("n20") + 0.3} t2={tM} y={260} size={46} c="#c9ccd6">EVERY NIGHT. 3:00 AM.</Line></>; };

const HousePoor: React.FC = () => { const { s } = useSec(); const tH = w("n21", "house"); const tP = w("n21", "paycheck"); const eyes = interpolate(s, [tP - 0.3, tP + 0.6], [0, 1], clamp);
  return <><Cam keys={cam([[172.2, 960, 540, 1.0], [179.5, 960, 520, 1.18]])}><SVG><NightSky id="hp" c={["#020308", "#0d1020"]} ground="#030408" gy={900} /><Moon x={400} y={200} r={50} />
    <g transform="translate(960,900)"><BigHouse lit={1} body="#2c3044" roof="#12141e" eyes={eyes} /></g>
    <Glow id="hp1" x={740} y={560} r={260} c="#ffb84a" o={0.35} /><Glow id="hp2" x={1180} y={560} r={260} c="#ffb84a" o={0.35} />
    <Dark id="hp" a={0.45} lights={[[740, 540, 200], [1180, 540, 200], [740, 740, 180]]} /></SVG></Cam>
    <Line t={tH} y={160} size={110} c="#e0312b">HOUSE POOR.</Line>
    <Line t={tP - 0.2} y={290} size={44} c="#c9ccd6">THE HOME OWNS YOUR PAYCHECK.</Line></>; };

// ======================= CH3: the other side =======================
const FinnHeater: React.FC = () => { const { s } = useSec(); const tF = st("f03"); const t23 = st("n23"); const fixed = s > t23 + 1.5;
  const fx = interpolate(s, [t23, t23 + 1.4], [1900, 1300], { ...clamp, easing: Easing.out(Easing.quad) });
  return <><Cam keys={cam([[182.1, 960, 540, 1.05], [tF, 860, 540, 1.22], [t23, 1060, 540, 1.05], [193.9, 1100, 540, 1.1]])}><SVG><Flat id="fh" />
    <g transform="translate(1560,880)"><Heater broke={!fixed} /></g>
    <Shadow x={760} y={890} rx={90} /><Guy id="f4" x={760} y={feet(890, 1.3)} k={1.3} talkAs="f"
      p={s < t23 ? P({ eyes: "open", mouth: "soft", lookX: 1, ra: 150, re: -150 }) : P({ eyes: "happy", mouth: "smile", lookX: 1, la: 40, le: -100 })} rProp={s < t23 ? <g transform="translate(0,-20) scale(0.22)"><Phone w={200} /></g> : undefined} />
    {s > t23 && <><Shadow x={fx} y={890} rx={80} /><Guy id="fx" x={fx} y={feet(890, 1.25)} k={1.25} L={FIXER} cap="#2a5080" flip p={walk(P({ eyes: "happy", mouth: "smile", lookX: -1, ra: fixed ? 150 : 40, re: fixed ? -30 : -60 }), s, s < t23 + 1.4, 2.2)} /></>}
    <Dark id="fh" a={0.3} c="#0a1428" lights={[[1440, 320, 500], [960, 620, 700]]} /></SVG></Cam>
    <Tag t={t23 + 1.6} x={1100} y={230} v="$0" label="FINN PAID" c="#6dffa8" /></>; };
const Invest: React.FC = () => { const { s } = useSec(); const t = st("n24"); const tI = w("n24", "invested"); const p = interpolate(s, [tI, en("n24") + 0.5], [0, 1], clamp);
  const vals = Array.from({ length: 13 }, (_, i) => 0.05 + i * 0.065 + Math.sin(i * 1.7) * 0.03);
  return <><BG c="#060a10" /><SVG><Glow id="iv" x={960} y={560} r={800} c="#2a6a4a" o={0.25} /><g transform="translate(960,640)"><LineChart vals={vals} w={1200} h={460} p={p} /></g></SVG>
    <Tag t={w("n24", "fifteen")} x={960} y={200} v="$1,500 / MONTH" label="WHAT FINN DIDN'T SPEND ON A HOUSE" c="#6dffa8" />
    <Line t={tI + 2} y={920} size={40} c="#8a8f9c">QUIETLY GROWING IN THE BACKGROUND</Line></>; };
const Leave: React.FC = () => { const { s } = useSec(); const tO = w("n25", "offer"); const t30 = w("n25", "thirty"); const tL = w("n25", "left"); const tF = st("f04");
  const x = interpolate(s, [tL, tL + 3.2], [880, 1240], clamp); const sun = interpolate(s, [203.1, 216.3], [0, 1], clamp);
  return <><Cam keys={cam([[203.1, 960, 540, 1.0], [t30, 900, 560, 1.12], [tF, 1120, 540, 1.22], [216.3, 1140, 540, 1.28]])}><SVG>
    <NightSky id="lv" c={["#2a3a6a", "#ffb070"]} ground="#20242a" gy={900} /><circle cx={1500} cy={880 - sun * 160} r={110} fill="#ffd27a" opacity={0.9} />
    <g transform="translate(560,900) scale(0.9)"><BigHouse lit={0.2} body="#6a6a7a" roof="#3a3848" /></g>
    {s > t30 - 0.2 && <g transform={`translate(560,520) scale(${Math.min(1, pp(s, t30 - 0.2))}) rotate(-4)`}><rect x={-120} y={-80} width={240} height={160} rx={6} fill={CREAM} stroke={INK} strokeWidth={4} /><Txt y={-20} s={28}>30 DAYS</Txt><Txt y={26} s={28}>NOTICE</Txt></g>}
    <Shadow x={x} y={940} rx={80} /><Guy id="f5" x={x} y={feet(940, 1.25)} k={1.25} talkAs="f" glow="#ffb070"
      p={walk(P({ eyes: s > tO ? "happy" : "open", mouth: "smile", lookX: 1, ra: 20, re: -10 }), s, s > tL && s < tL + 3.2, 2)} rProp={<g transform="translate(0,40)"><Suitcase /></g>} />
    <Dark id="lv" a={0.35 * (1 - sun)} c="#0a0a18" lights={[[1500, 760, 700]]} /></SVG></Cam>
    <Tag t={tO} t2={t30} x={1320} y={220} v="NEW JOB" label="ANOTHER CITY. BETTER PAY." c="#ffd27a" /></>; };

// ======================= CH4: the truth =======================
const Truth: React.FC = () => { const { s } = useSec(); const t26 = st("n26"); const tNot = w("n26", "not"); const t27 = st("n27"); const tGrow = w("n27", "grow"); const tPay = w("n27", "payment"); const tRent = w("n27", "rent");
  const tilt = interpolate(s, [t26, t26 + 1.2, tNot, tNot + 1], [0, 14, 14, 0], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  if (s < t27 - 0.2) return <><BG c="#07080e" /><SVG><Glow id="tr" x={960} y={560} r={700} c="#5a5f75" o={0.22} /><g transform="translate(960,960)"><Scale tilt={tilt}
    left={<Txt y={-10} s={40} c={INK}>RENT</Txt>} right={<Txt y={-10} s={40} c={INK}>BUY</Txt>} /></g></SVG>
    <Line t={tNot} y={190} size={70} c="#ffd27a">NOT ALWAYS.</Line></>;
  const p = interpolate(s, [tGrow - 0.6, tGrow + 2], [0, 1], clamp);
  return <><Cam keys={cam([[t27, 960, 540, 1.0], [234.5, 960, 540, 1.06]])}><SVG><NightSky id="tr2" c={["#3a4a7a", "#ffcf9a"]} ground="#2a3a2a" gy={900} />
    <g transform="translate(560,900) scale(0.75)"><BigHouse lit={0.4} body="#c9b89a" roof="#6a4a3a" /></g>
    <g transform="translate(1350,640)"><rect x={-430} y={-280} width={860} height={500} rx={16} fill="rgba(5,8,16,0.75)" stroke="#3a3f55" strokeWidth={3} /><g transform="translate(0,170)"><LineChart vals={[0.1, 0.18, 0.16, 0.28, 0.35, 0.33, 0.45, 0.55, 0.62, 0.7, 0.8]} w={720} h={360} p={p} /></g></g>
    <Dark id="tr2" a={0.35} lights={[[560, 650, 500]]} /></SVG></Cam>
    <Line t={tGrow} x={1350} y={300} size={44} c="#6dffa8">HOME VALUES TEND TO GROW</Line>
    <Line t={tPay} x={560} y={180} size={40}>EVERY PAYMENT = MORE OF IT IS YOURS</Line>
    <Line t={tRent} x={1350} y={860} size={40} c="#ffd27a">NO RENT INCREASES</Line></>; };
const Rules: React.FC = () => { const { s } = useSec(); const tD = w("n28", "dreams"); const tN = w("n28", "numbers");
  if (s < st("n29") - 0.4) return <><BG c="#000" /><Line t={st("n28") + 0.2} y={360} size={56} c="#8a8f9c">A HOME ONLY WORKS WHEN IT FITS YOUR LIFE.</Line>
    <Line t={tD} y={520} size={80} c="#555">NOT YOUR DREAMS.</Line>{s > tD + 0.5 && <div style={{ position: "absolute", left: 560, top: 516, width: 800 * Math.min(1, (s - tD - 0.5) * 3), height: 10, background: "#e0312b" }} />}
    <Line t={tN - 0.3} y={680} size={90} c="#fff">YOUR ACTUAL NUMBERS.</Line></>;
  return <><BG c="#030305" /><div style={{ position: "absolute", left: 300, top: 110, fontFamily: UI, fontWeight: 900, color: "#e0312b", fontSize: 34, letterSpacing: 8 }}>BEFORE YOU BUY</div>
    <Rule t={st("n29")} y={190} n="1" text="PLAN TO STAY 5+ YEARS" sub="buying and selling costs eat short stays" />
    <Rule t={st("n30")} y={330} n="2" text="HOUSING UNDER ~1/3 OF INCOME" sub="your number, not the bank's" />
    <Rule t={st("n31")} y={470} n="3" text="20% DOWN = NO PMI" sub="put down as much as you comfortably can" />
    <Rule t={st("n32")} y={610} n="4" text="3–6 MONTHS SAVED AFTER THE KEYS" sub="your emergency fund" />
    <Rule t={st("n33")} y={750} n="5" text="1–2% OF PRICE / YEAR FOR REPAIRS" sub="because the roof will break" /></>; };

// ======================= CH5: the morning =======================
const Morning: React.FC = () => { const { s } = useSec(); const tR = w("n34", "rooms"); const tS = w("n34", "spending"); const tC = w("n34", "credit"); const tE = w("n34", "emergency");
  const ph = s < tS - 0.3 ? 0 : s < tC - 0.3 ? 1 : 2;
  return <><Cam keys={cam([[275.2, 960, 540, 1.0], [285.3, 960, 540, 1.08]])}><SVG><Room wall={["#e8d6be", "#d4c0a4"]} floor={["#8a6a4a", "#76583c"]} fy={880} boards id="mo" />
    <Window x={1340} y={160} w={360} h={300} sky={["#ffb070", "#ffe6c4"]} sun="#ffd27a" id="mow" />
    {ph === 0 && <>{[[1220, RENTER, "r1"], [1480, { ...RENTER, top: "#d9a23a", topD: "#a87a22", topL: "#efc260" }, "r2"]].map(([x, L, id]) => <g key={id as string}><Shadow x={x as number} y={890} rx={80} /><Guy id={id as string} x={x as number} y={feet(890, 1.2)} k={1.2} L={L as Look} flip p={P({ eyes: "happy", mouth: "smile", lookX: 1, ra: 120, re: -40 })} rProp={<g transform="translate(0,40) scale(0.7)"><Suitcase /></g>} /></g>)}
      <Txt x={1350} y={560} s={40} c={GREEN}>+ ROOMMATES</Txt></>}
    {ph === 1 && <g transform="translate(1300,560)"><g transform={`translate(${-60 - (s - tS) * 30},0) rotate(-8)`}><Card label="CREDIT" c="#2b2a33" w={300} /></g><g transform="translate(140,-10)"><Scissors o={Math.abs(Math.sin(s * 8))} /></g></g>}
    {ph === 2 && <g transform="translate(1320,820)"><Jar fill={interpolate(s, [tE - 0.5, tE + 3], [0.05, 0.7], clamp)} label="EMERGENCY" /></g>}
    <Shadow x={600} y={890} rx={90} /><Guy id="m7" x={600} y={feet(890, 1.3)} k={1.3} L={MAYA} hair={MH} p={P({ eyes: "happy", mouth: ph === 0 ? "smile" : "grin", lookX: 1, ra: ph === 2 ? 120 : 60, re: -40 })} />
    <Dark id="mo" a={0.2} c="#2a1a10" lights={[[1520, 310, 700], [800, 600, 700]]} /></SVG></Cam>
    <Tag t={tC + 0.6} t2={tE} x={1000} y={260} v="PAID OFF" label="CREDIT CARD" c="#6dffa8" /></>; };
const Slept: React.FC = () => { const { s } = useSec();
  return <><Cam keys={cam([[285.3, 820, 620, 1.3], [288.9, 780, 640, 1.42]])}><SVG><Room wall={["#e8cfae", "#d6b890"]} floor={["#8a6a4a", "#76583c"]} fy={860} id="sl" />
    <Window x={1240} y={150} w={420} h={340} sky={["#ffb070", "#ffe6c4"]} sun="#ffd27a" id="slw" />
    <g transform="translate(860,700)"><Bed blanket="#e0a0b0" /></g>
    <Guy id="ms" x={590} y={735 + 168 * 1.05} k={1.05} only="head" L={MAYA} hair={MH} talkAs="m" p={P({ eyes: "closed", mouth: "smile" })} />
    <g transform="translate(320,790)"><rect x={-90} y={0} width={180} height={150} fill="#a07a5a" stroke={INK} strokeWidth={5} /><g transform="translate(0,-40) scale(0.9)"><AlarmClock time="7:30" /></g></g>
    <Glow id="sl" x={1450} y={320} r={800} c="#ffd27a" o={0.35} />
    {[0, 1, 2].map((i) => { const u = ((s * 0.4 + i / 3) % 1); return <Txt key={i} x={640 + u * 60} y={600 - u * 120} s={30 + u * 20} c="#7a6a8a">z</Txt>; })}</SVG></Cam></>; };
const Porch: React.FC = () => { const { s } = useSec(); const t35 = st("n35"); const t36 = st("n36"); const tC = w("n36", "charge");
  return <><Cam keys={cam([[288.9, 960, 560, 1.12], [298.6, 960, 580, 1.0]])}><SVG><NightSky id="pc" c={["#ff9a6a", "#ffe6c4"]} ground="#4a6a3a" gy={900} /><circle cx={1580} cy={640} r={120} fill="#fff0c4" opacity={0.9} />
    <g transform="translate(760,900)"><BigHouse lit={0.1} body="#c9a88a" roof="#7a4a3a" /></g><defs><linearGradient id="pcd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity={0.75} /><stop offset="1" stopColor="#000" stopOpacity={0} /></linearGradient></defs><rect x={-800} y={-400} width={3520} height={820} fill="url(#pcd)" /><g transform="translate(1680,900)"><Tree s={1.1} /></g>
    <Shadow x={1100} y={960} rx={80} /><Guy id="m8" x={1100} y={feet(960, 1.2)} k={1.2} L={MAYA} hair={MH} glow="#ffcf9a" p={P({ eyes: "happy", mouth: "smile", lookX: 1, ra: 80, re: -110 })} /></SVG></Cam>
    <Line t={t35 + 0.2} t2={t36 - 0.3} y={200} size={58}>A HOUSE SHOULD GIVE YOU A HOME.</Line>
    <Line t={w("n35", "sleep") - 0.4} t2={t36 - 0.3} y={300} size={58} c="#ff5a4e">NOT STEAL YOUR SLEEP.</Line>
    <Line t={t36} y={200} size={64}>RENT OR BUY.</Line><Line t={tC - 0.5} y={300} size={58} c="#ffd27a">JUST STAY IN CHARGE.</Line></>; };

// ======================= assembly =======================
const S: [string, number, number, React.ReactNode, ("cut" | "zoom" | "whip")?][] = [
  ["n3am", 0, 15.4, <Night3AM />], ["title", 15.4, 19.3, <Title />], ["yr", 19.3, 21.3, <YearCard />],
  ["fb", 21.3, 31.0, <Flashback />], ["bank", 31.0, 44.2, <Bank />], ["borrow", 44.2, 52.3, <Borrow />], ["dusk", 52.3, 69.0, <Dusk />], ["finn", 69.0, 80.4, <FinnFlat />],
  ["ch1", 80.4, 83.2, <FilmCard a={80.4} b={83.2} small="CHAPTER ONE" top="THE FIRST BILL" />], ["bill", 83.2, 107.0, <FirstBill />], ["int", 107.0, 123.5, <Interest />], ["who", 123.5, 134.2, <WhoGets />],
  ["ch2", 134.2, 136.4, <FilmCard a={134.2} b={136.4} small="CHAPTER TWO" top="THE STORM" />], ["sto", 136.4, 140.5, <StormOut />], ["sti", 140.5, 148.0, <StormIn />], ["noone", 148.0, 156.0, <NoOne />],
  ["fund", 156.0, 164.2, <NoFund />], ["whatif", 164.2, 172.2, <WhatIf />], ["poor", 172.2, 179.6, <HousePoor />],
  ["ch3", 179.6, 182.1, <FilmCard a={179.6} b={182.1} small="CHAPTER THREE" top="THE OTHER SIDE" />], ["heat", 182.1, 193.9, <FinnHeater />], ["inv", 193.9, 203.1, <Invest />], ["leave", 203.1, 216.3, <Leave />],
  ["ch4", 216.3, 219.0, <FilmCard a={216.3} b={219.0} small="CHAPTER FOUR" top="THE TRUTH" />], ["truth", 219.0, 234.5, <Truth />], ["rules", 234.5, 272.6, <Rules />],
  ["ch5", 272.6, 275.2, <FilmCard a={272.6} b={275.2} small="CHAPTER FIVE" top="THE MORNING" />], ["morn", 275.2, 285.3, <Morning />], ["slept", 285.3, 288.9, <Slept />], ["porch", 288.9, 298.6, <Porch />],
];
const CARDS: [number, number][] = [[15.3, 21.3], [80.35, 83.2], [134.15, 136.4], [179.55, 182.1], [216.25, 219.0], [272.55, 275.2]];
/** colour grade per time window */
const grade = (s: number): [string, number] => s < 15.4 ? ["#3a5aa8", 0.28] : s < 80.4 ? ["#c9a070", 0.18] : s < 179.6 ? ["#3a4a8a", 0.3] : s < 216.3 ? ["#7a9aa8", 0.15] : s < 272.6 ? ["#5a6a8a", 0.15] : ["#ffb070", 0.12];
const Grade: React.FC = () => { const { s } = useSec(); const [c, o] = grade(s); return <Tint c={c} o={o} />; };

export const RentVsBuy: React.FC = () => <MouthCtx.Provider value={MOUTH}>
  <AbsoluteFill style={{ background: "#000" }}>
    {S.map(([id, a, b, node]) => <Shot key={id} id={id} a={a} b={b} inTr="cut" outTr="cut">{node}</Shot>)}
    <Shot id="en" a={298.6} b={DURATION} inTr="cut"><BG c="#0b0e1c" /><EndCard tLike={w("f05", "like")} tSub={w("f05", "subscribe")} tEnd={END_CARD} rays={["#1c2340", "#232b4e"]} /></Shot>
    <Grade />
    <Vignette a={0.62} />
    <Captions WORDS={WORDS} LINES={LINES} hide={[...CARDS, [44.2, 52.3], [END_CARD - 0.1, 999]]} names={{ m: "MAYA", b: "BANKER", r: "REALTOR" }} />
    <Grain o={0.09} />
    <Letterbox h={54} />
    <FadeIn />
    <Audio src={staticFile("rent-vs-buy/mix.wav")} />
  </AbsoluteFill>
</MouthCtx.Provider>;
const FadeIn: React.FC = () => { const { s } = useSec(); const o = interpolate(s, [0, 1.2], [1, 0], clamp) + interpolate(s, [DURATION - 0.8, DURATION], [0, 1], clamp); return o > 0 ? <AbsoluteFill style={{ background: "#000", opacity: o }} /> : null; };
