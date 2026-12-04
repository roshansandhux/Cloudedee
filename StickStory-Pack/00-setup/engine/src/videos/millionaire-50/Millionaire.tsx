// "I Tried Living Like a Millionaire for 7 Days on $50" (Finn Sticks, original 2D money explainer, ~3:02).
// Voice is the clock: every beat is anchored to an aligned word via w(line, word).
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, random, staticFile } from "remotion";
import { Cam, clamp, eio, Flash, K as CK, prog, Shot, useSec } from "../../styles/stickstory/core";
import { BASE, FINN, JULES, Look, Pose, poseAt, PK, Stick } from "../paycheck-48h/finn";
import { Phone } from "../paycheck-48h/kit";
import { LINES, MOUTH, WORDS } from "./data";
import {
  AlarmClock, At, Bed, Bill, BLUE, Book, Car, Card, Cart, Caviar, Champagne, Coin, CostTag, Couch, CREAM, Desk, FlyAway, GOLD, GREEN, GroceryBag, HAND,
  Headphones, INK, Jar, Lunchbox, Monocle, MoneyRain, Notebook, Pan, Plant, Pop, PriceTag, Rays, RED, roll, Room, Sandwich, Shadow, Shelf, Stamp, SVG, Table,
  TopHat, UI, usePop, pp, w, WallClock, Waves, Window, Yacht,
} from "./props";

export const DURATION = 185;
const END_CARD = 181.0;
const cam = (k: [number, number, number, number][]): CK[] => k.map(([t, x, y, z]) => ({ t, x, y, z }));
const P = (p: Partial<Pose>): Pose => ({ ...BASE, ...p });
const pz = (s: number, k: PK[], base: Pose = BASE) => poseAt(k, s, base);
const walk = (p: Pose, s: number, on: boolean, sp = 1.9): Pose => { if (!on) return p; const a = Math.sin(s * sp * Math.PI * 2);
  return { ...p, ll: 8 + 26 * a, rl: 8 - 26 * a, lk: Math.max(0, -28 * a), rk: Math.max(0, 28 * a), la: 14 - 18 * a, ra: 14 + 18 * a, dy: -Math.abs(Math.cos(s * sp * Math.PI * 2)) * 7 }; };
const MOUTHS: Pose["mouth"][] = ["soft", "o", "grin", "laugh"];
const talk = (p: Pose, f: number, who: "f" | "j", on = true): Pose => { if (!on) return p; const d = +(MOUTH[who][f] ?? "0"); return d > 0 ? { ...p, mouth: MOUTHS[d] } : p; };

/** Finn / Jules with accessories in the same transform space as the rig */
const Guy: React.FC<{ x: number; y: number; k?: number; p: Pose; id: string; L?: Look; hat?: boolean; mono?: boolean; rProp?: React.ReactNode; lProp?: React.ReactNode; flip?: boolean; talkAs?: "f" | "j"; only?: "head"; glow?: string; clipY?: number }> =
  ({ x, y, k = 1.2, p, id, L = FINN, hat, mono, rProp, lProp, flip, talkAs, only, glow, clipY }) => {
    const { f } = useSec(); const pp = talkAs ? talk(p, f, talkAs) : p; const T = L.tall ?? 1;
    return <g>
      <Stick x={x} y={y} k={k} p={pp} id={id} L={L} rProp={rProp} lProp={lProp} flip={flip} only={only} faceLight={glow} clipY={clipY} />
      {(hat || mono) && <g transform={`translate(${x},${y + pp.dy * k}) scale(${flip ? -k : k},${k}) rotate(${only ? 0 : pp.lean}) translate(${pp.hx},${-118 * T + pp.sh - 50 + pp.hy}) rotate(${pp.ht})`}>
        {mono && <Monocle />}{hat && <TopHat />}</g>}
    </g>;
  };
const PhoneProp: React.FC<{ glow?: boolean }> = ({ glow }) => <g transform="translate(0,-26)">{glow && <circle r={70} fill="rgba(140,200,255,0.35)" />}<rect x={-20} y={-36} width={40} height={72} rx={8} fill="#1b1c22" stroke={INK} strokeWidth={3} /><rect x={-15} y={-29} width={30} height={56} rx={4} fill={glow ? "#bfe3ff" : "#7fa8d8"} /></g>;
const Sparkle: React.FC<{ x: number; y: number; t: number; c?: string; n?: number; r?: number }> = ({ x, y, t, c = GOLD, n = 8, r = 120 }) => {
  const { s } = useSec(); const u = s - t; if (u < 0 || u > 0.9) return null; const e = Easing.out(Easing.cubic)(Math.min(1, u / 0.6));
  return <g>{Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 + 0.3; const d = r * e; const sz = 16 * (1 - u / 0.9);
    return <path key={i} transform={`translate(${x + Math.cos(a) * d},${y + Math.sin(a) * d}) rotate(${u * 200})`} d={`M0,${-sz} L${sz * 0.3},${-sz * 0.3} L${sz},0 L${sz * 0.3},${sz * 0.3} L0,${sz} L${-sz * 0.3},${sz * 0.3} L${-sz},0 L${-sz * 0.3},${-sz * 0.3}Z`} fill={c} stroke={INK} strokeWidth={2} />; })}</g>;
};
const Zzz: React.FC<{ x: number; y: number }> = ({ x, y }) => { const { s } = useSec();
  return <g>{[0, 1, 2].map((i) => { const u = ((s * 0.6 + i / 3) % 1); return <text key={i} x={x + u * 70 + i * 6} y={y - u * 140} fontFamily={UI} fontWeight={900} fontSize={34 + u * 30} fill="#fff" stroke={INK} strokeWidth={3} paintOrder="stroke" opacity={Math.sin(u * Math.PI)}>Z</text>; })}</g>; };
const Arrow: React.FC<{ x1: number; y1: number; x2: number; y2: number; t: number; c?: string; label?: string; bend?: number }> = ({ x1, y1, x2, y2, t, c = INK, label, bend = 0 }) => {
  const { s } = useSec(); const p = prog(s, t, 0.6, eio); if (p <= 0) return null; const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 - bend; const ang = Math.atan2(y2 - my, x2 - mx) * 180 / Math.PI;
  return <g><path d={`M${x1},${y1} Q${mx},${my} ${x2},${y2}`} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} stroke={c} strokeWidth={12} fill="none" strokeLinecap="round" />
    {p > 0.95 && <path transform={`translate(${x2},${y2}) rotate(${ang})`} d="M-34,-22 L4,0 L-34,22Z" fill={c} stroke={c} strokeWidth={4} strokeLinejoin="round" />}
    {label && p > 0.5 && <g transform={`translate(${mx},${my + bend * 0.5 - 10})`}><rect x={-44} y={-30} width={88} height={52} rx={14} fill={c} stroke={INK} strokeWidth={4} /><text y={10} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={30} fill="#fff">{label}</text></g>}</g>;
};
const Box: React.FC<{ x: number; y: number; w: number; h: number; c: string; label: string; t: number; sub?: string }> = ({ x, y, w: W, h, c, label, t, sub }) => {
  const p = usePop(t); if (p <= 0) return null;
  return <g transform={`translate(${x},${y}) scale(${p})`}><rect x={-W / 2} y={-h / 2 + 8} width={W} height={h} rx={20} fill={INK} /><rect x={-W / 2} y={-h / 2} width={W} height={h} rx={20} fill={c} stroke={INK} strokeWidth={5} />
    <text y={sub ? -2 : 14} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={42} fill="#fff" stroke={INK} strokeWidth={5} paintOrder="stroke">{label}</text>
    {sub && <text y={38} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={26} fill="#fff" opacity={0.9}>{sub}</text>}</g>;
};

// ================= HOOK =================
const Hook: React.FC = () => {
  const { s, f } = useSec(); const tSo = w("f01", "so"); const tMy = w("f01", "my");
  const listT = [w("f01", "seven"), w("f01", "daily"), w("f01", "habits")];
  return <>
    {s < tSo - 0.05 && <>
      <Cam keys={cam([[0, 960, 540, 1], [tSo, 1010, 520, 1.16]])}>
        <SVG><Room id="liv" wall={["#f8c99e", "#eda77b"]} floor={["#a8714c", "#87573a"]} boards />
          <Window id="liv" x={150} y={170} w={360} h={400} sky={["#5b6bc7", "#f6a26b"]} sun="#ffd27a" city="#3a3f7a55" />
          <g transform="translate(1620,820)"><Plant /></g>
          <g transform="translate(1000,760)"><Couch /></g>
          <Guy id="fh" x={1000} y={690} k={1.15} p={P({ seat: 1, ll: 4, rl: 4, la: 15, le: -165, ra: 15, re: -165, lookY: 1, eyes: s > 3.0 ? "wide" : "open", mouth: s > 3.0 ? "o" : "soft", by: s > 3.0 ? 6 : 0 })} rProp={<PhoneProp glow />} />
          <g transform="translate(1000,760)"><rect x={-370} y={-62} width={740} height={122} rx={30} fill="#4f6fc4" stroke={INK} strokeWidth={5} /><path d="M-300,-56 L300,-56" stroke="#fff" opacity={0.18} strokeWidth={6} /><rect x={-350} y={60} width={24} height={40} fill={INK} /><rect x={326} y={60} width={24} height={40} fill={INK} /></g>
        </SVG>
      </Cam>
      <At x={1460} y={420} r={3} sc={pp(s, 0.9)}><div style={{ position: "absolute", left: -230, top: -200, width: 460, padding: "26px 30px", background: "#fff", border: `6px solid ${INK}`, borderRadius: 24, boxShadow: `0 12px 0 ${INK}`, fontFamily: UI }}>
        <div style={{ fontSize: 22, fontWeight: 800, color: "#8a8f9c" }}>ARTICLE · 2 MIN READ</div>
        <div style={{ fontSize: 44, fontWeight: 900, color: INK, lineHeight: 1.05, marginTop: 8 }}>7 HABITS OF <span style={{ color: "#d99a17" }}>MILLIONAIRES</span></div>
        {[0, 1, 2].map((i) => <div key={i} style={{ display: "flex", gap: 12, alignItems: "center", marginTop: 14, opacity: s > listT[i] ? 1 : 0.15 }}><div style={{ width: 36, height: 36, borderRadius: 18, background: GOLD, border: `4px solid ${INK}`, fontWeight: 900, fontSize: 20, textAlign: "center", lineHeight: "30px" }}>{i + 1}</div><div style={{ height: 14, flex: 1, borderRadius: 7, background: "#e3e6ee" }} /></div>)}
      </div></At>
    </>}
    {s >= tSo - 0.05 && s < tMy - 0.15 && <>
      <Cam keys={cam([[tSo, 960, 560, 1.05], [tMy, 980, 520, 1.12]])} shake={[{ t: tSo, amp: 16 }]}>
        <SVG><Rays c1="#ffcf4a" c2="#ffe07e" cy={420} /><Waves y={820} c="#4fb4ff" /><Waves y={850} c="#2f8fe8" amp={10} sp={2} k={0.018} />
          <g transform="translate(900,800) scale(0.85)"><Yacht /></g>
          <Guy id="fy" x={980} y={530} k={1.05} hat mono p={P({ ra: 120, re: -40, la: 40, le: 60, eyes: "happy", mouth: "grin", ht: -6, lean: -3 })} rProp={<Champagne />} />
          <MoneyRain t={tSo} t2={tMy} n={30} bills />
          <Sparkle x={1140} y={340} t={tSo + 0.2} /><Sparkle x={780} y={420} t={tSo + 0.7} c="#fff" />
        </SVG>
      </Cam>
      <Pop t={w("f01", "millionaire") - 0.1} x={960} y={150} text="MILLIONAIRE MODE" size={96} c={GOLD} rot={-3} />
    </>}
    {s >= tMy - 0.15 && <>
      <Cam keys={cam([[tMy, 960, 540, 1.0], [w("f01", "fifty"), 960, 540, 1.0], [w("f01", "fifty") + 0.25, 960, 520, 1.18]])}>
        <SVG><rect x={-400} y={-300} width={2720} height={1700} fill="#c9ced8" /><rect x={-400} y={830} width={2720} height={600} fill="#aab1be" />
          <Shadow x={960} y={835} rx={110} />
          <Guy id="fb" x={960} y={652} k={1.25} hat p={P({ ra: 40, re: -110, la: 12, eyes: "half", mouth: "flat", by: -3 })} rProp={<g transform="translate(-6,-24)"><Bill v="$50" w={150} /></g>} />
          {(() => { const u = s - tMy - 0.1; const y0 = 652 - 171 * 1.25; return u < 0 ? <g transform={`translate(960,${y0}) scale(1.25)`}><Monocle /></g>
            : <g transform={`translate(${960 + 20 * 1.25},${y0 + Math.min(235 * 1.25, 900 * u * u + 40 * u)}) rotate(${u * 300})`}><circle r={15} fill="rgba(200,230,255,0.3)" stroke={GOLD} strokeWidth={5} /></g>; })()}
        </SVG>
      </Cam>
      <Pop t={w("f01", "budget")} x={480} y={330} text="BUDGET:" size={80} />
      <Pop t={w("f01", "fifty")} x={1460} y={330} text="$50" size={190} c={GREEN} rot={6} />
    </>}
    <Flash t={tSo} d={0.25} max={0.7} />
  </>;
};
const Title: React.FC<{ a: number }> = ({ a }) => {
  const { s } = useSec();
  return <>
    <SVG><Rays c1="#1d2350" c2="#252d66" cy={500} speed={4} /><MoneyRain t={a} t2={a + 3} n={22} seed="tt" /></SVG>
    <Pop t={a + 0.05} x={960} y={250} text="I LIVED LIKE A" size={92} />
    <Pop t={a + 0.3} x={960} y={420} text="MILLIONAIRE" size={200} c={GOLD} rot={-2} />
    <Pop t={a + 0.6} x={960} y={590} text="FOR 7 DAYS" size={92} />
    <Stamp t={a + 1.0} x={1420} y={690} text="ON $50" size={110} rot={-12} />
    <SVG><Guy id="ft" x={420} y={1000 - Math.max(0, 1 - prog(s, a + 1.2, 0.5)) * 300} k={1.4} hat p={P({ ra: 165, re: -20 + Math.sin(s * 9) * 18, eyes: "happy", mouth: "grin" })} /></SVG>
  </>;
};
const Picture: React.FC = () => {
  const { s } = useSec(); const t0 = w("f02", "spoiler"); const tLet = w("f02", "let's");
  const rub = s > tLet ? Math.sin(s * 16) * 10 : 0;
  return <>
    <div style={{ position: "absolute", left: 0, top: 0, width: 960, height: 1080, overflow: "hidden" }}><SVG>
      <Rays c1="#ffcf4a" c2="#ffe07e" cx={480} cy={480} /><Waves y={830} c="#4fb4ff" />
      <g transform={`translate(480,820) scale(0.6)`}><Yacht /></g>
      {s > w("f02", "caviar") && <g transform={`translate(700,960) scale(${pp(s, w("f02", "caviar"))})`}><Caviar /></g>}
    </SVG><Pop t={t0} x={480} y={140} text="WHAT I PICTURED" size={58} c={GOLD} /></div>
    <div style={{ position: "absolute", left: 960, top: 0, width: 960, height: 1080, overflow: "hidden", borderLeft: `10px solid ${INK}` }}><SVG>
      <rect width={960} height={1080} fill="#7d8aa6" /><rect y={830} width={960} height={300} fill="#5d6884" /><Shadow x={480} y={835} rx={110} />
      <Guy id="fr" x={480} y={652} k={1.25} p={s < tLet ? P({ la: 110, le: -70, ra: 110, re: -70, ht: 8, eyes: "half", mouth: "tight", by: 4 }) : P({ la: 30, le: -150 + rub, ra: 30, re: -150 - rub, eyes: "happy", mouth: "grin", bl: -14, br: -14 })} />
      {s < tLet && <text x={480} y={330} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={120} fill="#fff" stroke={INK} strokeWidth={8} paintOrder="stroke">???</text>}
    </SVG><Pop t={t0 + 0.3} x={480} y={140} text="WHAT IT REALLY IS" size={58} /></div>
    <Pop t={w("f02", "costs") - 0.2} x={960} y={470} text="LET'S FIND OUT" size={88} c="#fff" bg={RED} rot={-4} />
  </>;
};

// ================= DAY 1: wake up at 5 =================
const Bedroom: React.FC<{ id: string; children: React.ReactNode }> = ({ id, children }) => <>
  <Room id={id} wall={["#2f3a78", "#202a5a"]} floor={["#3c3460", "#2b2546"]} />
  <Window id={id} x={1200} y={140} w={340} h={330} sky={["#0b1235", "#1d2a63"]} sun="#fff2c2" city="#0a0f2a" />
  {children}
</>;
const Day1: React.FC = () => {
  const { s, f } = useSec(); const t5 = w("f03", "five"); const tUp = t5 + 0.35; const tBy = w("f04", "by"); const tLesson = w("f04", "lesson"); const tReal = w("f04", "the");
  const scrollClock = (() => { const m = roll(s, tLesson + 0.6, 3.2, 0, 107); return `${5 + Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`; })();
  return <>
    {s < tBy - 0.1 && <Cam keys={cam([[19.4, 960, 560, 1.0], [t5, 900, 560, 1.12], [tUp, 900, 540, 1.0]])} shake={[{ t: t5, amp: 10, dur: 0.8 }]}>
      <SVG><Bedroom id="br1">
        <g transform="translate(1440,820)"><rect x={-110} y={-150} width={220} height={150} rx={10} fill="#6b4a3a" stroke={INK} strokeWidth={5} /></g>
        <g transform="translate(1440,620)"><AlarmClock time={s < t5 ? "4:59" : "5:00"} ring={s > t5 && s < t5 + 1.4} red={s > t5} /></g>
        <g transform="translate(860,640)"><Bed /></g>
        {s < tUp ? <Guy id="b1" x={640} y={660 + 168 * 1.1} k={1.1} only="head" p={P({ ht: -72, eyes: "closed", mouth: "soft" })} />
          : <Guy id="b1" x={640} y={640} k={1.1} p={pz(s, [{ t: tUp, p: { dy: 90, la: 20, ra: 20, eyes: "wide", mouth: "o" } }, { t: tUp + 0.01, p: { dy: 0, seat: 1, la: 160, le: -10, ra: 160, re: -10, eyes: "wide", mouth: "grin", bl: -10, br: -10 }, d: 0.35, e: "back" }])} />}
        <g transform="translate(860,640)"><path d="M-340,40 Q100,14 430,40 L430,150 L-340,150Z" fill="#e5677a" stroke={INK} strokeWidth={5} strokeLinejoin="round" /><path d="M-280,82 Q120,66 410,84" stroke="#fff" strokeWidth={4} opacity={0.3} fill="none" /></g>
        {s < t5 && <Zzz x={700} y={560} />}
        <Sparkle x={640} y={420} t={tUp + 0.2} n={10} r={170} />
      </Bedroom></SVG>
    </Cam>}
    {s < tBy - 0.1 && <><Pop t={t5} x={1440} y={420} text="5:00 AM" size={84} c={GOLD} rot={4} /><CostTag t={w("f03", "cost")} x={560} y={200} v="$0" /></>}
    {s >= tBy - 0.1 && s < tLesson - 0.1 && <>
      <Cam keys={cam([[tBy, 960, 540, 1.05], [tLesson, 900, 560, 1.2]])}>
        <SVG><Room id="off" wall={["#e4edf5", "#cbd9e7"]} floor={["#9aa6b5", "#7d8a99"]} />
          <Window id="off" x={160} y={150} w={420} h={360} sky={["#8fd0ff", "#d8f0ff"]} sun="#fff6c8" />
          <g transform="translate(1600,220)"><WallClock h={2} m={0} /></g><text x={1600} y={320} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={30} fill={INK}>2:00 PM</text>
          <Guy id="o1" x={820} y={700} k={1.2} p={P({ hy: 46 + Math.sin(s * 2) * 3, ht: 12, la: 80, le: 30, ra: 80, re: 30, eyes: "closed", mouth: "o" })} />
          <g transform="translate(1080,590)"><Desk kx={-260} screen={<text x={-170} y={-200} fontFamily={UI} fontWeight={800} fontSize={30} fill="#3a4a70">{"zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz".slice(0, Math.floor((s - tBy) * 9) + 1)}</text>} /></g>
          <Zzz x={850} y={470} />
        </SVG>
      </Cam>
      <Pop t={w("f04", "two")} x={960} y={150} text="2:00 PM" size={110} rot={-3} />
    </>}
    {s >= tLesson - 0.1 && s < tReal - 0.1 && <>
      <Cam keys={cam([[tLesson, 760, 560, 1.25], [tReal, 760, 540, 1.32]])}>
        <SVG><Bedroom id="br2">
          <g transform="translate(1440,820)"><rect x={-110} y={-150} width={220} height={150} rx={10} fill="#6b4a3a" stroke={INK} strokeWidth={5} /></g>
          <g transform="translate(1440,620)"><AlarmClock time={scrollClock} red /></g>
          <g transform="translate(860,640)"><Bed /></g>
          <Guy id="b2" x={640} y={640} k={1.1} glow="#a9d4ff" p={P({ seat: 1, la: 15, le: -165, ra: 15, re: -165, lookY: 1, eyes: "half", mouth: "flat", hy: 6 })} rProp={<PhoneProp glow />} />
          <g transform="translate(860,640)"><path d="M-340,40 Q100,14 430,40 L430,150 L-340,150Z" fill="#e5677a" stroke={INK} strokeWidth={5} strokeLinejoin="round" /></g>
        </Bedroom></SVG>
      </Cam>
      {[0, 1, 2, 3, 4, 5].map((i) => { const y = 1000 - ((s - tLesson) * 380 + i * 170) % 1020; return <At key={i} x={300} y={y}><div style={{ position: "absolute", left: -130, top: -60, width: 260, height: 120, borderRadius: 18, background: "#fff", border: `5px solid ${INK}`, opacity: 0.92 }}>
        <div style={{ position: "absolute", left: 14, top: 14, width: 44, height: 44, borderRadius: 22, background: ["#ef7fb0", "#3d7bf5", "#f2b134"][i % 3] }} /><div style={{ position: "absolute", left: 70, top: 20, width: 150, height: 12, borderRadius: 6, background: "#d5d9e3" }} /><div style={{ position: "absolute", left: 14, top: 72, width: 220, height: 30, borderRadius: 8, background: "#eef0f5" }} /></div></At>; })}
      <Pop t={w("f04", "waking")} x={1180} y={170} text="5 AM + SCROLLING" size={72} />
      <Stamp t={w("f04", "useless")} x={1180} y={330} text="USELESS" size={96} />
    </>}
    {s >= tReal - 0.1 && <>
      <Cam keys={cam([[tReal, 900, 540, 1.0], [41.3, 880, 540, 1.08]])}>
        <SVG><Room id="kt" wall={["#ffe4b8", "#f8c48c"]} floor={["#b77c52", "#93603e"]} boards />
          <Window id="kt" x={130} y={150} w={420} h={380} sky={["#ffb36b", "#ffe8a8"]} sun="#fff3b0" />
          <Guy id="k1" x={880} y={690} k={1.2} p={P({ seat: 1, la: 20, le: -130, ra: 30, re: -120 + Math.sin(s * 14) * 8, lookY: 1, eyes: "down", mouth: s > w("f04", "planned") ? "smile" : "soft" })} />
          <g transform="translate(880,640)"><Table w={760} /></g>
          <g transform="translate(880,630) scale(1.2,0.32) rotate(90)"><Notebook /></g>
          <g transform="translate(560,600)"><rect x={-32} y={-60} width={64} height={70} rx={10} fill="#fff" stroke={INK} strokeWidth={4} /><path d="M32,-40 q26,0 26,20 q0,20 -26,20" stroke={INK} strokeWidth={4} fill="none" /></g>
        </SVG>
      </Cam>
      <Pop t={w("f04", "first")} x={760} y={150} text="FIRST HOUR = YOURS" size={84} c={GOLD} />
      <At x={1500} y={520} r={3} sc={pp(s, w("f04", "so", 0) + 0.0)}><div style={{ position: "absolute", left: -230, top: -190, width: 460, padding: "24px 28px", background: CREAM, border: `6px solid ${INK}`, borderRadius: 20, boxShadow: `0 12px 0 ${INK}`, fontFamily: HAND, fontWeight: 700, fontSize: 44, color: INK }}>
        <div style={{ fontFamily: UI, fontWeight: 900, fontSize: 30, marginBottom: 6 }}>TODAY'S PLAN</div>
        {["Top 3 tasks", "20 min walk", "Read 30 min"].map((txt, i) => { const tt = w("f04", "planned") + i * 0.45; return <div key={i} style={{ display: "flex", gap: 14, alignItems: "center", opacity: s > tt ? 1 : 0 }}>
          <div style={{ width: 40, height: 40, border: `5px solid ${INK}`, borderRadius: 8, background: "#fff", fontFamily: UI, fontWeight: 900, fontSize: 34, color: GREEN, lineHeight: "36px", textAlign: "center" }}>{s > tt + 0.35 ? "✓" : ""}</div>{txt}</div>; })}
      </div></At>
      <CostTag t={w("f04", "ten")} x={1500} y={850} v="10 MIN" label="TIME" c={BLUE} />
    </>}
  </>;
};

// ================= DAY 2: read =================
const Day2: React.FC = () => {
  const { s } = useSec(); const t0 = 41.3; const tExp = w("f05", "expensive"); const tWrong = w("f05", "wrong"); const tCard = w("f05", "library"); const tThree = w("f05", "three");
  const fx = interpolate(s, [t0 + 0.1, t0 + 2.3], [-150, 900], { ...clamp, easing: Easing.out(Easing.quad) }); const walking = s < t0 + 2.3;
  const books = [["#e85d4a", "MONEY 101"], ["#3d7bf5", "RICH HABITS"], ["#2fbf6a", "BUDGET BOSS"]] as const;
  return <>
    <Cam keys={cam([[t0, 960, 540, 1.0], [tWrong, 960, 540, 1.0], [tCard, 900, 560, 1.12], [51.8, 880, 560, 1.16]])}>
      <SVG><Room id="lib" wall={["#f4dfc3", "#e6c9a4"]} floor={["#9c5d3c", "#7c452a"]} boards />
        <Shelf x={60} y={120} w={560} seed="la" /><Shelf x={1300} y={120} w={560} seed="lb" />
        <rect x={760} y={150} width={400} height={64} rx={14} fill={INK} /><text x={960} y={196} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={38} fill="#fff">PUBLIC LIBRARY</text>
        <Shadow x={fx} y={838} rx={90} />
        <Guy id="l1" x={fx} y={652} k={1.25} p={walking ? walk(P({ mouth: "soft" }), s, true) : s < tCard ? P({ la: 14, ra: 14, eyes: s > tWrong ? "wide" : "open", mouth: s > tWrong ? "o" : "soft", lookY: -1, lookX: -0.5 }) : P({ ra: 150, re: -10, la: 20, le: -120, eyes: "happy", mouth: "grin" })}
          rProp={s > tCard ? <g transform="translate(0,-40) rotate(-10) scale(0.55)"><Card label="LIBRARY" /></g> : undefined} />
        {s > tExp && s < tCard && books.map(([c, t], i) => { const p = pp(s, tExp + i * 0.15); return <g key={i} transform={`translate(${620 + i * 340},${380 + (i % 2) * 40}) scale(${p}) rotate(${-6 + i * 6})`}><Book c={c} title={t} w={230} /><g transform="translate(40,-80)"><PriceTag v={["$25", "$30", "$18"][i]} /></g>
          {s > tWrong && <path d="M-20,-120 L100,-40 M100,-120 L-20,-40" stroke={RED} strokeWidth={14} strokeLinecap="round" />}</g>; })}
        {books.map(([c, t], i) => { const tt = tThree + i * 0.35; if (s < tt) return null; const y = interpolate(s, [tt, tt + 0.3], [-200, 0], { ...clamp, easing: Easing.bounce }); return <g key={`st${i}`} transform={`translate(${1310},${770 - i * 66 + y}) rotate(${(i - 1) * 4})`}><Book c={c} title={t} w={260} /></g>; })}
        {s > tThree && <g transform="translate(1310,800)"><rect x={-170} y={0} width={340} height={30} rx={6} fill="#c98b55" stroke={INK} strokeWidth={5} /><rect x={-150} y={30} width={22} height={50} fill="#8a5a35" /><rect x={128} y={30} width={22} height={50} fill="#8a5a35" /></g>}
      </SVG>
    </Cam>
    <Stamp t={tWrong} x={960} y={250} text="WRONG" size={110} t2={tCard} />
    <Stamp t={w("f05", "free")} x={560} y={300} text="FREE" c={GREEN} size={100} rot={8} />
    <CostTag t={w("f05", "zero")} x={1310} y={540} v="$0" />
  </>;
};

// ================= DAY 3: track every dollar =================
type Row = { n: string; a: string; c: string; hi?: number };
const Day3: React.FC = () => {
  const { s, f } = useSec(); const tLine = w("f06", "line"); const t64 = w("f06", "sixty-four"); const tGym = w("f06", "gym"); const tStr = w("f06", "streaming"); const tCloud = w("f06", "cloud");
  const tThat = w("f07", "that's"); const tGone = w("f07", "gone"); const tCancel = w("f07", "canceled"); const tNote = w("f07", "three");
  const rows: Row[] = [
    { n: "Coffee Spot", a: "-4.50", c: "#b5651d" }, { n: "Fresh Mart", a: "-38.20", c: GREEN }, { n: "Gas & Go", a: "-40.00", c: "#f08a3a" }, { n: "Pizza Pal", a: "-18.00", c: RED },
    { n: "Book Nook", a: "-12.00", c: "#9b6bff" }, { n: "Bus Pass", a: "-42.00", c: BLUE }, { n: "Fresh Mart", a: "-22.10", c: GREEN }, { n: "Taco Town", a: "-9.80", c: "#f2b134" },
    { n: "IronPump Gym", a: "-29.00", c: "#e85d4a", hi: tGym }, { n: "StreamFlix", a: "-13.00", c: "#d62f4a", hi: tStr }, { n: "WatchBox+", a: "-11.00", c: "#2bb3c0", hi: tStr + 0.35 }, { n: "SkyCloud 200GB", a: "-11.00", c: "#3d7bf5", hi: tCloud },
  ];
  const scroll = interpolate(s, [tLine - 0.3, t64 - 0.2], [0, 8 * 78], { ...clamp, easing: eio });
  return <>
    {s < tThat - 0.1 && <>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 40% 45%, #2fc3b8, #138a8a)" }} />
      <SVG><Rays c1="#00000000" c2="#ffffff10" cx={720} cy={520} /></SVG>
      <At x={700} y={520} sc={1.18} r={-2}><Phone glow="rgba(140,255,230,0.4)"><div style={{ position: "absolute", inset: 0, background: "#f6f7fb", fontFamily: UI }}>
        <div style={{ position: "absolute", top: 48, left: 22, fontWeight: 900, fontSize: 30, color: INK }}>Transactions</div>
        <div style={{ position: "absolute", top: 100, left: 0, right: 0, bottom: 0, overflow: "hidden" }}><div style={{ position: "absolute", top: -scroll, left: 0, right: 0 }}>
          {rows.map((r, i) => { const hot = r.hi !== undefined && s > r.hi; return <div key={i} style={{ position: "absolute", top: i * 78, left: 12, right: 12, height: 68, borderRadius: 16, background: hot ? "#ffe2df" : "#fff", border: hot ? `4px solid ${RED}` : "4px solid transparent", display: "flex", alignItems: "center", gap: 12, padding: "0 12px", boxSizing: "border-box" }}>
            <div style={{ width: 42, height: 42, borderRadius: 12, background: r.c, color: "#fff", fontWeight: 900, fontSize: 22, textAlign: "center", lineHeight: "42px" }}>{r.n[0]}</div>
            <div style={{ flex: 1, fontWeight: 800, fontSize: 19, color: INK, whiteSpace: "nowrap", overflow: "hidden" }}>{r.n}{r.hi !== undefined && <div style={{ fontSize: 13, color: hot ? RED : "#9aa0ad", fontWeight: 800 }}>MONTHLY</div>}</div>
            <div style={{ fontWeight: 900, fontSize: 21, color: INK }}>{r.a}</div></div>; })}
        </div></div></div></Phone></At>
      <SVG><Shadow x={1520} y={958} rx={100} o={0.25} />
        <Guy id="t3" x={1520} y={780} k={1.2} p={s < t64 ? P({ ra: 40, re: -110, la: 14, lookX: -1, eyes: "half", mouth: "soft" }) : s < tCloud + 0.6 ? P({ la: 150, le: -60, ra: 150, re: -60, eyes: "wide", mouth: "o", by: 8, lookX: -1 }) : P({ ra: 160, re: -150, la: 14, eyes: "closed", mouth: "frown", ht: 8 })} />
        {s > w("f06", "photos") && [0, 1, 2].map((i) => { const p = pp(s, w("f06", "photos") + i * 0.18); return <g key={i} transform={`translate(${1060 + i * 120},${300 + (i % 2) * 50}) rotate(${-10 + i * 10}) scale(${p * 0.8})`}><rect x={-60} y={-60} width={120} height={120} rx={10} fill="#fff" stroke={INK} strokeWidth={5} /><g transform="translate(0,10) scale(0.5)"><Sandwich /></g></g>; })}
      </SVG>
      <Pop t={t64} x={1380} y={250} text="$64 / MONTH" size={100} c={RED} rot={-3} sub="I FORGOT I WAS PAYING" />
    </>}
    {s >= tThat - 0.1 && <>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #4a3a8e, #231b4f)" }} />
      <SVG><FlyAway t={tGone - 0.6} x={960} y={360} n={18} /></SVG>
      <Pop t={tThat} x={960} y={190} text="$64 × 12 =" size={90} />
      <At x={960} y={370} sc={pp(s, w("f07", "hundred"))}><div style={{ position: "absolute", transform: "translate(-50%,-50%)", fontFamily: UI, fontWeight: 900, fontSize: 200, color: RED, WebkitTextStroke: `18px ${INK}`, paintOrder: "stroke fill", whiteSpace: "nowrap", textShadow: `0 14px 0 ${INK}` }}>${roll(s, w("f07", "hundred"), 1.4, 0, 768)}<span style={{ fontSize: 80 }}>/YEAR</span></div></At>
      <Stamp t={tGone} x={1500} y={250} text="GONE." size={90} rot={12} />
      {["IronPump Gym", "StreamFlix", "WatchBox+", "SkyCloud"].map((n, i) => { const tt = tCancel + i * 0.25; return <React.Fragment key={i}>
        <At x={330 + i * 420} y={700} sc={pp(s, tCancel - 0.4 + i * 0.08)} r={-3 + i * 2}><div style={{ position: "absolute", left: -180, top: -80, width: 360, height: 160, borderRadius: 22, background: "#fff", border: `6px solid ${INK}`, boxShadow: `0 10px 0 ${INK}`, fontFamily: UI, fontWeight: 900, fontSize: 36, color: INK, display: "flex", alignItems: "center", justifyContent: "center" }}>{n}</div></At>
        <Stamp t={tt} x={330 + i * 420} y={700} text="CANCELED" size={54} rot={-14} /></React.Fragment>; })}
      <SVG>{s > tNote && <g transform={`translate(960,930) scale(${pp(s, tNote)})`}><g transform="rotate(-8)"><Notebook w={110} /></g><g transform="translate(140,-30)"><PriceTag v="$3" c={GOLD} /></g></g>}</SVG>
    </>}
  </>;
};

// ================= DAY 4: cook at home =================
const Kitchen: React.FC<{ id: string; children: React.ReactNode }> = ({ id, children }) => <>
  <Room id={id} wall={["#c8f0d4", "#a3dbb4"]} floor={["#efe7d6", "#d6ccb6"]} fy={860} />
  {Array.from({ length: 10 }, (_, i) => <rect key={i} x={-200 + i * 260} y={300} width={250} height={160} fill="#ffffff" opacity={0.25} stroke="#ffffff" strokeWidth={4} />)}
  <rect x={180} y={120} width={300} height={170} rx={10} fill="#f6f1e6" stroke={INK} strokeWidth={5} /><rect x={1440} y={120} width={300} height={170} rx={10} fill="#f6f1e6" stroke={INK} strokeWidth={5} />
  {children}
</>;
const Counter: React.FC = () => <g><rect x={100} y={640} width={1720} height={36} rx={8} fill="#f3f0ea" stroke={INK} strokeWidth={5} /><rect x={120} y={676} width={1680} height={190} fill="#4caf8a" stroke={INK} strokeWidth={5} />
  {[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><rect x={150 + i * 275} y={700} width={240} height={140} rx={10} fill="#5fc09a" stroke={INK} strokeWidth={4} /><rect x={250 + i * 275} y={760} width={40} height={10} rx={5} fill={INK} /></g>)}</g>;
const Day4: React.FC = () => {
  const { s } = useSec(); const t15 = w("f08", "fifteen"); const tSo = w("f08", "so"); const t22 = w("f08", "twenty-two"); const t5 = w("f08", "five"); const t440 = w("f08", "four");
  const tThat = w("f09", "that's"); const tYear = w("f09", "year"); const tTwo = w("f09", "two");
  return <>
    {s < tSo - 0.1 && <Cam keys={cam([[76.9, 960, 540, 1.0], [tSo, 1000, 520, 1.15]])}>
      <SVG><Kitchen id="k4a"><Counter />
        <Guy id="c4" x={980} y={560} k={1.2} p={s < t15 ? P({ eyes: "open", mouth: "soft", ra: 20 }) : P({ ra: 40, re: -110, eyes: "half", mouth: "frown", lookX: 0.8, lookY: 0.4, ht: 6 })} rProp={s > t15 - 0.6 ? <g transform="translate(10,-20) scale(0.55)"><Sandwich /></g> : undefined} />
        <Counter />
        {s > t15 && <g transform={`translate(1240,360) scale(${pp(s, t15)})`}><PriceTag v="$15" c={RED} rot={8} /></g>}
      </Kitchen></SVG>
    </Cam>}
    {s < tSo - 0.1 && <Pop t={w("f08", "cook")} x={1420} y={330} text="COOK AT HOME" size={100} c={GOLD} />}
    {s >= tSo - 0.1 && s < tThat - 0.1 && <Cam keys={cam([[tSo, 960, 540, 1.05], [tThat, 960, 560, 1.0]])}>
      <SVG><Kitchen id="k4b">
        <Guy id="c5" x={600} y={560} k={1.2} p={P({ ra: 70, re: -30 + Math.sin(s * 10) * 10, la: 30, le: -60, eyes: "happy", mouth: "smile", lookX: 1 })} />
        <Counter />
        <g transform="translate(470,640)"><rect x={-130} y={-24} width={260} height={24} rx={6} fill="#3b3f4c" stroke={INK} strokeWidth={4} /></g>
        <g transform={`translate(${720 + Math.sin(s * 10) * 6},612)`}><Pan /></g>
        {s > t22 - 0.2 && <g transform={`translate(1700,${interpolate(s, [t22 - 0.2, t22 + 0.1], [200, 545], { ...clamp, easing: Easing.in(Easing.quad) })})`}><GroceryBag /><g transform="translate(-30,-200)"><PriceTag v="$22" /></g></g>}
        {[0, 1, 2, 3, 4].map((i) => { const p = pp(s, t5 + i * 0.12); return p > 0 ? <g key={`lb${i}`} transform={`translate(${880 + i * 165},${600}) scale(${p * 0.95})`}><Lunchbox c={["#7fd3ff", "#ffb3c9", "#ffe07e", "#a8f0b6", "#c9b6ff"][i]} /></g> : null; })}
      </Kitchen></SVG>
    </Cam>}
    {s >= tSo - 0.1 && s < tThat - 0.1 && <Pop t={t440} x={1210} y={330} text="$4.40 EACH" size={92} c={GREEN} rot={-4} />}
    {s >= tThat - 0.1 && <>
      <AbsoluteFill style={{ background: "#fff1c9" }} />
      <SVG>
        {[[560, 15, RED, "LUNCH OUT"], [900, 4.4, GREEN, "HOME"]].map(([x, v, c, l], i) => { const h = (v as number) * 32 * prog(s, tThat + i * 0.2, 0.6); return <g key={i} transform={`translate(${x},820)`}>
          <rect x={-110} y={-h} width={220} height={h} rx={12} fill={c as string} stroke={INK} strokeWidth={6} /><text y={50} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={36} fill={INK}>{l}</text>
          <text y={-h - 24} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={64} fill={INK}>${(v as number).toFixed(2)}</text></g>; })}
        <line x1={380} x2={1080} y1={820} y2={820} stroke={INK} strokeWidth={8} strokeLinecap="round" />
        <Shadow x={1720} y={838} rx={90} />
        <Guy id="c6" x={1720} y={652} k={1.25} p={s < tYear ? P({ ra: 100, re: -20, la: 14, eyes: "happy", mouth: "smile", lookX: -1 }) : P({ la: 160, le: -10, ra: 160, re: -10, eyes: "wide", mouth: "laugh" })} />
        <MoneyRain t={tTwo} t2={tTwo + 1.6} n={26} />
      </SVG>
      <Pop t={w("f09", "ten")} x={730} y={160} text="SAVE $10.60 / DAY" size={84} c={GREEN} />
      {s > tYear - 0.2 && <At x={1160} y={500} sc={pp(s, tYear - 0.2)} r={-4}><div style={{ position: "absolute", transform: "translate(-50%,-50%)", background: GOLD, border: `8px solid ${INK}`, borderRadius: 30, boxShadow: `0 14px 0 ${INK}`, padding: "16px 40px", fontFamily: UI, fontWeight: 900, fontSize: 130, color: "#fff", WebkitTextStroke: `12px ${INK}`, paintOrder: "stroke fill", whiteSpace: "nowrap" }}>${roll(s, tTwo, 1.5, 0, 2544).toLocaleString("en-US")}<span style={{ fontSize: 60 }}>/YEAR</span></div></At>}
    </>}
  </>;
};

// ================= DAY 5: 30-day rule =================
const Day5: React.FC = () => {
  const { s } = useSec(); const t300 = w("f10", "three"); const tRich = w("f10", "rich"); const tWant = w("f10", "want"); const tNeed = w("f10", "need"); const tSo = w("f10", "so"); const tCart = w("f10", "cart"); const tWalk = w("f10", "walked");
  const tDay = w("f11", "day"); const tForgot = w("f11", "forgot");
  const Store: React.FC<{ fx: number; p: Pose; flip?: boolean }> = ({ fx, p, flip }) => <>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 40% 40%, #ffd6e5, #f7a8c4)" }} />
    <At x={700} y={500} sc={1} r={-2}><div style={{ position: "absolute", left: -330, top: -380, width: 660, height: 740, borderRadius: 34, background: "#fff", border: `7px solid ${INK}`, boxShadow: `0 16px 0 ${INK}`, fontFamily: UI }}>
      <div style={{ height: 70, borderBottom: "4px solid #eee", display: "flex", alignItems: "center", padding: "0 26px", gap: 12, fontWeight: 900, fontSize: 30, color: INK }}><div style={{ width: 22, height: 22, borderRadius: 11, background: RED }} />SHOPZONE</div>
      <div style={{ position: "absolute", left: 26, right: 26, top: 96, height: 360, borderRadius: 24, background: "#f4f0ff" }} />
      <div style={{ position: "absolute", left: 30, top: 480, fontWeight: 900, fontSize: 46, color: INK }}>BassMax Pro</div>
      <div style={{ position: "absolute", left: 30, top: 540, fontWeight: 900, fontSize: 64, color: RED }}>{s > t300 ? "$300" : ""}</div>
      <div style={{ position: "absolute", left: 30, right: 30, top: 630, height: 80, borderRadius: 20, background: s > tCart ? GREEN : "#ffc23d", border: `5px solid ${INK}`, fontWeight: 900, fontSize: 36, color: INK, textAlign: "center", lineHeight: "72px", transform: `scale(${s > tCart && s < tCart + 0.2 ? 0.94 : 1})` }}>{s > tCart ? "✓ IN CART" : "ADD TO CART"}</div>
    </div></At>
    <SVG><g transform="translate(700,390)"><Headphones k={1.3} /></g><Shadow x={fx} y={958} rx={100} />
      <Guy id="s5" x={fx} y={775} k={1.25} p={p} flip={flip} />
      {s > tCart && <g transform="translate(1720,180) scale(0.8)"><Cart full={prog(s, tCart, 0.4)} /></g>}</SVG>
  </>;
  const fxw = interpolate(s, [tWalk, tWalk + 1.6], [1420, 2200], clamp);
  return <>
    {s < tRich - 0.1 && <><Store fx={1420} p={s < t300 ? P({ lookX: -1, eyes: "wide", mouth: "o", la: 14, ra: 30 }) : P({ lookX: -1, eyes: "wide", mouth: "laugh", la: 150, le: -40, ra: 150, re: -40, bl: -10, br: -10 })} />
      <Pop t={w("f10", "thirty")} x={1420} y={330} text="THE 30-DAY RULE" size={84} c={GOLD} rot={3} /></>}
    {s >= tRich - 0.1 && s < tSo - 0.1 && <>
      <AbsoluteFill style={{ background: "#fdf3e3" }} />
      <At x={720} y={520} sc={pp(s, tRich - 0.1)}><div style={{ position: "absolute", left: -380, top: -370, width: 760, padding: 28, background: "#fff", border: `7px solid ${INK}`, borderRadius: 30, boxShadow: `0 14px 0 ${INK}`, fontFamily: UI }}>
        <div style={{ fontWeight: 900, fontSize: 48, color: INK, textAlign: "center", marginBottom: 14 }}>WAIT <span style={{ color: RED }}>30 DAYS</span></div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 10 }}>{Array.from({ length: 30 }, (_, i) => { const x = s > w("f10", "thirty", 1) + i * 0.05; return <div key={i} style={{ height: 70, borderRadius: 12, background: i === 29 ? GREEN : "#f1eee6", border: `4px solid ${INK}`, fontWeight: 900, fontSize: 26, color: INK, textAlign: "center", lineHeight: "62px", position: "relative" }}>{i + 1}
          {x && i < 29 && <div style={{ position: "absolute", inset: 6, fontSize: 52, color: RED, lineHeight: "50px" }}>×</div>}</div>; })}</div></div></At>
      <Pop t={tWant} x={1510} y={380} text="WANT" size={120} c="#ff7fb0" rot={-6} />
      <Pop t={tNeed - 0.15} x={1510} y={560} text="≠" size={110} />
      <Pop t={tNeed} x={1510} y={740} text="NEED" size={120} c="#6fb6ff" rot={5} />
    </>}
    {s >= tSo - 0.1 && s < tDay - 0.1 && <>
      <Store fx={fxw} flip={s > tWalk} p={s < tWalk ? P({ ra: 95, re: -5, lookX: -1, eyes: "open", mouth: "tight" }) : walk(P({ mouth: "smile", eyes: "half" }), s, true, 2.2)} />
      <Pop t={tWalk} x={1250} y={300} text="...AND WALK AWAY" size={80} />
    </>}
    {s >= tDay - 0.1 && <>
      <Cam keys={cam([[tDay, 960, 540, 1.0], [116.3, 960, 520, 1.1]])}>
        <SVG><Room id="d5" wall={["#cfe0f7", "#aec6ea"]} floor={["#8d7bb0", "#6d5c90"]} />
          <g transform="translate(330,820)"><Plant /></g><Shadow x={960} y={838} rx={100} />
          <Guy id="s6" x={960} y={652} k={1.25} p={P({ ra: 150, re: -150 + Math.sin(s * 12) * 12, la: 14, eyes: "half", mouth: "tight", lookX: 0.6, lookY: -1, ht: -6 })} />
          <g transform="translate(1340,330)"><ellipse rx={250} ry={170} fill="#fff" stroke={INK} strokeWidth={6} /><circle cx={-200} cy={190} r={26} fill="#fff" stroke={INK} strokeWidth={5} /><circle cx={-260} cy={250} r={15} fill="#fff" stroke={INK} strokeWidth={4} />
            <g transform="translate(-30,20) scale(0.95)"><Headphones c={["#ef4a7a", "#3d7bf5", "#2fbf6a", "#f2b134", "#9b6bff"][Math.floor(s * 3) % 5]} /></g>
            <text x={150} y={-40} fontFamily={UI} fontWeight={900} fontSize={110} fill={INK}>?</text></g>
        </SVG>
      </Cam>
      <Stamp t={tDay + 0.1} x={520} y={240} text="DAY 5 / 30" size={80} c={BLUE} rot={-8} />
    </>}
  </>;
};

// ================= DAY 6: pay yourself first =================
const Day6: React.FC = () => {
  const { s } = useSec(); const tFirst = w("f12", "first"); const tBefore = w("f12", "before"); const tSav = w("f12", "savings"); const tAuto = w("f12", "automatically"); const tTen = w("f12", "ten");
  const tSmall = w("f12", "small"); const tEvery = w("f12", "every"); const fill = s < tTen ? 0.05 : s < tEvery ? 0.18 : 0.18 + 0.6 * prog(s, tEvery, 2.0, Easing.linear);
  const auto = s > tAuto + 0.2;
  return <>
    <AbsoluteFill style={{ background: "#e7f1ff", backgroundImage: "linear-gradient(#c9dcf7 2px, transparent 2px), linear-gradient(90deg, #c9dcf7 2px, transparent 2px)", backgroundSize: "60px 60px" }} />
    <SVG>
      <Box x={330} y={420} w={330} h={150} c={GREEN} label="PAYCHECK" sub="$$$" t={116.4} />
      <Arrow x1={500} y1={440} x2={830} y2={560} t={tFirst - 0.2} c={GOLD} label="1st" bend={60} />
      <g transform="translate(960,860)"><Jar fill={fill} /></g>
      {[["RENT", 220, "#e85d4a"], ["BILLS", 420, "#9b6bff"], ["FUN", 620, "#2bb3c0"]].map(([l, y, c], i) => <React.Fragment key={i}>
        <Arrow x1={500} y1={400} x2={1360} y2={(y as number)} t={tBefore + 0.4 + i * 0.15} c="#7a8091" label={i === 1 ? "2nd" : undefined} bend={i === 0 ? 120 : 0} />
        <Box x={1560} y={y as number} w={300} h={130} c={c as string} label={l as string} t={tBefore + 0.4 + i * 0.15} /></React.Fragment>)}
      {s > tTen && s < tTen + 1.2 && (() => { const u = (s - tTen) / 0.9; return <g transform={`translate(${interpolate(u, [0, 1], [330, 960], clamp)},${interpolate(u, [0, 0.5, 1], [420, 300, 640], clamp)})`}><Coin r={40} /></g>; })()}
      <Shadow x={330} y={958} rx={90} />
      <Guy id="p6" x={330} y={775} k={1.2} p={s < tSmall ? P({ ra: 70, re: 10, la: 14, eyes: "open", mouth: "smile", lookX: 1 }) : P({ ra: 150, re: -60, la: 14, eyes: "happy", mouth: "grin", lookX: 1 })} />
      {s > tTen && <g transform={`translate(1160,700) scale(${pp(s, tTen)})`}><PriceTag v="$10" c={GREEN} /></g>}
    </SVG>
    <At x={960} y={150} sc={pp(s, tAuto - 0.2)}><div style={{ position: "absolute", transform: "translate(-50%,-50%)", display: "flex", alignItems: "center", gap: 20, background: "#fff", border: `6px solid ${INK}`, borderRadius: 60, padding: "12px 28px", boxShadow: `0 10px 0 ${INK}`, fontFamily: UI, fontWeight: 900, fontSize: 46, color: INK, whiteSpace: "nowrap" }}>
      AUTO-SAVE <div style={{ width: 120, height: 64, borderRadius: 32, background: auto ? GREEN : "#c9ccd6", border: `5px solid ${INK}`, position: "relative" }}><div style={{ position: "absolute", top: 4, left: auto ? 60 : 4, width: 46, height: 46, borderRadius: 23, background: "#fff", border: `4px solid ${INK}` }} /></div></div></At>
    <Pop t={tFirst} x={330} y={290} text="PAY YOU FIRST" size={64} c={GOLD} />
    {s > tEvery && <At x={1210} y={880} sc={pp(s, tEvery)}><div style={{ position: "absolute", transform: "translate(-50%,-50%)", background: "#fff", border: `6px solid ${INK}`, borderRadius: 18, fontFamily: UI, fontWeight: 900, fontSize: 34, color: INK, padding: "8px 22px", whiteSpace: "nowrap" }}>PAYDAY #{1 + Math.min(4, Math.floor(prog(s, tEvery, 2.0, Easing.linear) * 5))}</div></At>}
  </>;
};

// ================= DAY 7: good people =================
const Day7: React.FC = () => {
  const { s } = useSec(); const t0 = 131.8; const tBetter = w("f13", "better"); const tInstead = w("f13", "instead"); const tOut = w("f13", "out"); const tPot = w("f13", "potluck"); const tDish = w("f13", "dish"); const t8 = w("f13", "eight");
  const tWait = w("j01", "wait"); const tYes = w("f14", "yes"); const tMil = w("f14", "millionaire"); const tSpi = w("f14", "spiritually");
  const fxA = interpolate(s, [t0 + 0.2, tBetter - 0.3], [-100, 860], clamp), fxB = interpolate(s, [t0 + 0.2, tBetter - 0.3], [2020, 1060], clamp); const walking = s < tBetter - 0.3;
  return <>
    {s < tInstead - 0.1 && <Cam keys={cam([[t0, 960, 540, 1.0], [tInstead, 960, 560, 1.1]])}>
      <SVG><Rays c1="#ff9e6b" c2="#ffb684" cy={760} speed={3} /><circle cx={960} cy={760} r={170} fill="#ffe08a" />
        <rect x={-400} y={820} width={2720} height={600} fill="#7a4f8f" /><rect x={-400} y={820} width={2720} height={14} fill="#5e3a72" />
        {[[-60, 340, 280], [260, 300, 220], [1500, 360, 260], [1760, 280, 240]].map(([x, h, ww], i) => <rect key={i} x={x} y={820 - h} width={ww} height={h} fill="#5e3a72" stroke={INK} strokeWidth={4} />)}
        <Shadow x={fxA} y={838} rx={90} /><Shadow x={fxB} y={838} rx={90} />
        <Guy id="a7" x={fxA} y={652} k={1.25} p={walking ? walk(P({ mouth: "smile" }), s, true) : P({ ra: 150, re: -20, eyes: "happy", mouth: "grin" })} />
        <Guy id="j7" x={fxB} y={652} k={1.25} L={JULES} flip p={walking ? walk(P({ mouth: "smile" }), s + 0.3, true) : P({ ra: 150, re: -20, eyes: "happy", mouth: "grin" })} />
        <Sparkle x={960} y={330} t={tBetter} n={10} r={150} c="#fff" />
      </SVG>
    </Cam>}
    {s < tInstead - 0.1 && <Pop t={tBetter} x={960} y={150} text="GOOD PEOPLE" size={96} c={GOLD} />}
    {s >= tInstead - 0.1 && s < tDish - 0.3 && <>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, #8c2f3b, #4a1420)" }} />
      <At x={700} y={540} r={-4} sc={pp(s, tInstead)}><div style={{ position: "absolute", left: -230, top: -360, width: 460, height: 720, background: "#fffdf6", border: `6px solid ${INK}`, borderRadius: 10, fontFamily: UI, padding: 30, boxSizing: "border-box", color: INK }}>
        <div style={{ fontWeight: 900, fontSize: 40, textAlign: "center" }}>BISTRO FANCY</div><div style={{ borderTop: "4px dashed #bbb", margin: "16px 0" }} />
        {[["Steak", "32.00"], ["Pasta", "24.00"], ["Drinks", "14.00"], ["Tip", "10.00"]].map(([a, b]) => <div key={a} style={{ display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: 30, marginBottom: 14 }}><span>{a}</span><span>{b}</span></div>)}
        <div style={{ borderTop: "4px dashed #bbb", margin: "16px 0" }} /><div style={{ display: "flex", justifyContent: "space-between", fontWeight: 900, fontSize: 52 }}><span>TOTAL</span><span>$80</span></div></div></At>
      <SVG>{s > tOut && <path d={`M420,${200} L980,${880}`} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - prog(s, tOut, 0.25)} stroke={RED} strokeWidth={26} strokeLinecap="round" />}</SVG>
      <Pop t={tPot} x={1400} y={540} text="POTLUCK!" size={130} c={GOLD} rot={6} sub="EVERYONE BRINGS ONE DISH" />
    </>}
    {s >= tDish - 0.3 && <>
      <Cam keys={cam([[tDish, 960, 540, 1.0], [tWait, 820, 520, 1.12], [tYes, 1100, 520, 1.12], [tMil, 1100, 480, 1.25], [149.6, 1100, 480, 1.28]])}>
        <SVG><Room id="jl" wall={["#ffcf9e", "#f2a76f"]} floor={["#8a5a3a", "#6d452b"]} boards />
          <Window id="jl" x={820} y={120} w={300} h={300} sky={["#1d2a63", "#3a3f88"]} sun="#fff2c2" city="#141a3a" />
          <path d="M-100,90 Q480,190 960,100 Q1440,190 2020,90" stroke={INK} strokeWidth={3} fill="none" />
          {Array.from({ length: 14 }, (_, i) => { const x = i * 150 - 60; const y = 90 + Math.sin((i / 13) * Math.PI * 2) * 40 + 50; return <circle key={i} cx={x} cy={y} r={11} fill={["#ffd27a", "#ff8aa8", "#9fe3ff"][i % 3]} stroke={INK} strokeWidth={3} />; })}
          <Guy id="j8" x={640} y={640} k={1.25} L={JULES} talkAs={s > tWait - 0.1 && s < tYes ? "j" : undefined}
            p={s < tWait ? P({ eyes: "happy", mouth: "smile", lookX: 1 }) : s < tYes ? P({ ra: 90, re: -10, eyes: "wide", lookX: 1, bl: 8, br: -6 }) : s < tSpi ? P({ eyes: "half", mouth: "flat", lookX: 1, la: 160, le: -150 }) : P({ eyes: "happy", mouth: "laugh", la: 30, le: -120, ra: 30, re: -120 })} />
          <Guy id="f8" x={1280} y={640} k={1.25} hat={s > tMil} mono={s > tMil} talkAs={s > tYes - 0.1 ? "f" : undefined}
            p={s < tWait ? P({ ra: 40, re: -100, lookX: -1, eyes: "happy", mouth: "smile" }) : s < tYes ? P({ la: 40, le: -120, lookX: -1, eyes: "half", mouth: "tight" }) : P({ la: 40, le: -120, ra: s > tMil ? 150 : 20, re: s > tMil ? -40 : -10, lookX: -1, eyes: s > tMil ? "happy" : "half", bl: s > tMil ? -8 : 0 })}
            lProp={s > tWait - 0.3 ? <g transform="translate(0,-26) scale(0.5) rotate(-12)"><Notebook /></g> : undefined} />
          <g transform="translate(960,640)"><Table w={900} c="#c76a4a" /></g>
          <g transform="translate(720,620)"><ellipse rx={70} ry={20} fill="#fff" stroke={INK} strokeWidth={4} /><circle cx={-20} cy={-14} r={18} fill="#e85d4a" /><circle cx={18} cy={-12} r={16} fill="#6fcf5b" /></g>
          <g transform="translate(1200,620)"><ellipse rx={60} ry={18} fill="#fff" stroke={INK} strokeWidth={4} /><rect x={-36} y={-30} width={72} height={24} rx={8} fill="#f2b134" /></g>
          <g transform={`translate(960,${interpolate(s, [tDish - 0.3, tDish + 0.1], [430, 620], { ...clamp, easing: Easing.out(Easing.bounce) })})`}><path d="M-110,-30 L110,-30 Q100,30 0,34 Q-100,30 -110,-30Z" fill="#fff" stroke={INK} strokeWidth={5} />
            {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-80 + i * 14},-34 q10,-30 22,-6`} stroke="#f4c45a" strokeWidth={8} fill="none" strokeLinecap="round" />)}<circle cx={-20} cy={-48} r={10} fill="#e85d4a" /><circle cx={24} cy={-44} r={9} fill="#e85d4a" /></g>
          {s > t8 && <g transform={`translate(1060,480) scale(${pp(s, t8)})`}><PriceTag v="$8" c={GREEN} /></g>}
          <Sparkle x={1280} y={380} t={tMil} n={10} r={150} /><Sparkle x={1280} y={380} t={tSpi} n={12} r={200} c="#fff" />
        </SVG>
      </Cam>
      <Pop t={tSpi} x={1280} y={180} text="SPIRITUALLY." size={90} c={GOLD} rot={-4} />
    </>}
  </>;
};

// ================= RESULTS =================
const Results: React.FC = () => {
  const { s } = useSec(); const tBill = w("f15", "bill"); const tBud = w("f15", "budget"); const tSpent = w("f15", "thirty-three"); const tTen = w("f15", "ten"); const tSav = w("f15", "savings");
  const tCrazy = w("f16", "but"); const tFree = w("f16", "free"); const tThree = w("f16", "three"); const tBeing = w("f16", "being"); const tYacht = w("f16", "yacht"); const tBoring = w("f16", "boring"); const tFree2 = w("f16", "free", 1);
  const items: [string, string, string?][] = [["Wake up + plan", "$0"], ["Library card", "$0"], ["Notebook", "$3"], ["Groceries", "$22"], ["30-day rule", "$0"], ["Potluck dish", "$8"]];
  return <>
    {s < tCrazy - 0.1 && <>
      <SVG><Rays c1="#2fbf6a" c2="#3ccb78" cx={700} cy={500} speed={4} /></SVG>
      <At x={720} y={600} r={-2} sc={1.15 * pp(s, tBill - 0.3)}><div style={{ position: "absolute", left: -320, top: -470, width: 640, background: "#fffdf6", border: `7px solid ${INK}`, borderRadius: 12, boxShadow: `0 16px 0 ${INK}`, fontFamily: UI, padding: "26px 36px", boxSizing: "border-box", color: INK }}>
        <div style={{ fontWeight: 900, fontSize: 44, textAlign: "center" }}>MILLIONAIRE WEEK</div><div style={{ borderTop: "5px dashed #bbb", margin: "12px 0" }} />
        {items.map(([a, b], i) => <div key={a} style={{ display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: 32, marginBottom: 6, opacity: s > tBill + 0.3 + i * 0.25 ? 1 : 0 }}><span>{a}</span><span>{b}</span></div>)}
        <div style={{ borderTop: "5px dashed #bbb", margin: "12px 0" }} />
        {[["BUDGET", "$50", INK, tBud], ["SPENT", "$33", RED, tSpent], ["SAVED", "+$10", GREEN, tTen], ["LEFT OVER", "$7", INK, tSav]].map(([a, b, c, t]) => <div key={a as string} style={{ display: "flex", justifyContent: "space-between", fontWeight: 900, fontSize: 46, color: c as string, opacity: s > (t as number) ? 1 : 0, transform: `scale(${s > (t as number) && s < (t as number) + 0.2 ? 1.08 : 1})` }}><span>{a}</span><span>{b}</span></div>)}
      </div></At>
      <SVG><Shadow x={1500} y={958} rx={100} /><Guy id="r1" x={1500} y={775} k={1.25} talkAs="f" p={P({ la: 95, le: -10, lookX: -1, eyes: "open", mouth: "soft" })} /></SVG>
    </>}
    {s >= tCrazy - 0.1 && s < tBeing - 0.1 && <>
      <SVG><Rays c1="#1d2350" c2="#252d66" cy={420} speed={5} /><MoneyRain t={tThree} t2={tThree + 1.8} n={36} bills seed="r2" />
        <Shadow x={1560} y={958} rx={100} /><Guy id="r2" x={1560} y={775} k={1.25} p={s < tThree ? P({ eyes: "wide", mouth: "o", la: 30, ra: 30 }) : P({ la: 165, le: -10, ra: 165, re: -10, eyes: "happy", mouth: "laugh" })} /></SVG>
      <Pop t={tCrazy} x={700} y={150} text="THE CRAZY PART" size={70} c={GOLD} />
      <Pop t={tFree} x={700} y={320} text="$768" size={110} sub="FORGOTTEN SUBSCRIPTIONS" />
      <Pop t={tFree + 0.4} x={700} y={500} text="+ $2,544" size={110} sub="HOME LUNCHES" />
      {s > tThree - 0.1 && <At x={700} y={760} sc={pp(s, tThree - 0.1)} r={-3}><div style={{ position: "absolute", transform: "translate(-50%,-50%)", background: GOLD, border: `8px solid ${INK}`, borderRadius: 30, boxShadow: `0 14px 0 ${INK}`, padding: "14px 40px", fontFamily: UI, fontWeight: 900, fontSize: 140, color: "#fff", WebkitTextStroke: `12px ${INK}`, paintOrder: "stroke fill", whiteSpace: "nowrap" }}>${roll(s, tThree, 1.3, 0, 3312).toLocaleString("en-US")}<span style={{ fontSize: 60 }}>/YEAR</span></div></At>}
    </>}
    {s >= tBeing - 0.1 && <>
      <AbsoluteFill style={{ background: "#fdf3e3" }} />
      <SVG>{s < tYacht + 0.1 ? <g transform={`translate(560,420) scale(${0.5 + 0.5 * pp(s, tBeing - 0.1)})`}><ellipse rx={380} ry={250} fill="#ffe08a" stroke={INK} strokeWidth={7} /><g transform="translate(0,60) scale(0.55)"><Yacht /></g></g>
        : <Sparkle x={560} y={420} t={tYacht + 0.1} n={14} r={300} c="#ffe08a" />}
        <Shadow x={1620} y={958} rx={100} /><Guy id="r3" x={1620} y={775} k={1.2} hat talkAs="f" p={P({ eyes: "happy", mouth: "smile", la: 14, ra: 14, ht: Math.sin(s * 5) * 4 })} />
      </SVG>
      {s > tYacht + 0.1 && s < tBoring && <Pop t={tYacht + 0.1} x={560} y={420} text="POP!" size={150} c={GOLD} />}
      {s > tBoring - 0.2 && <At x={760} y={540} sc={pp(s, tBoring - 0.2)}><div style={{ position: "absolute", left: -420, top: -420, width: 840, background: "#fff", border: `7px solid ${INK}`, borderRadius: 26, boxShadow: `0 14px 0 ${INK}`, padding: "22px 34px", boxSizing: "border-box", fontFamily: UI, color: INK }}>
        {["Wake up early, with a plan", "Read every day", "Track every dollar", "Cook at home", "Wait 30 days", "Pay yourself first", "Pick good people"].map((h, i) => { const tt = tBoring + i * 0.22; return <div key={h} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontWeight: 900, fontSize: 38, height: 104, borderBottom: i < 6 ? "3px solid #eee" : undefined, opacity: s > tt ? 1 : 0.15 }}>
          <span>{i + 1}. {h}</span><span style={{ background: GREEN, color: "#fff", borderRadius: 14, padding: "4px 16px", fontSize: 30, border: `4px solid ${INK}`, transform: `scale(${s > tt + 0.1 ? 1 : 0})` }}>FREE</span></div>; })}</div></At>}
      <Stamp t={tFree2} x={1300} y={200} text="MOSTLY FREE" c={GREEN} size={80} rot={8} />
    </>}
  </>;
};

// ================= OUTRO =================
const LikeBtn: React.FC<{ t: number; tp: number; s: number }> = ({ t, tp, s }) => { const p = pp(s, t); if (p <= 0) return null; const on = s > tp; const press = s > tp && s < tp + 0.15 ? 0.9 : 1;
  return <At x={1180} y={400} sc={1.35 * p * press}><div style={{ position: "absolute", transform: "translate(-50%,-50%)", display: "flex", alignItems: "center", gap: 18, background: on ? BLUE : "#fff", border: `7px solid ${INK}`, borderRadius: 80, padding: "14px 44px", boxShadow: `0 12px 0 ${INK}`, fontFamily: UI, fontWeight: 900, fontSize: 64, color: on ? "#fff" : INK, whiteSpace: "nowrap" }}>
    <svg width={70} height={70} viewBox="-35 -35 70 70"><path d="M-26,-2 L-12,-2 L-12,28 L-26,28Z M-8,-2 L4,-26 Q14,-30 14,-16 L10,-4 L24,-4 Q32,-2 30,8 L24,24 Q22,30 14,30 L-8,30Z" fill={on ? "#fff" : GOLD} stroke={INK} strokeWidth={4} strokeLinejoin="round" /></svg>LIKE</div></At>; };
const SubBtn: React.FC<{ t: number; tp: number; s: number }> = ({ t, tp, s }) => { const p = pp(s, t); if (p <= 0) return null; const on = s > tp; const press = s > tp && s < tp + 0.15 ? 0.9 : 1; const ring = s > tp + 0.25 && s < tp + 1.3 ? Math.sin(s * 40) * 18 : 0;
  return <At x={1180} y={660} sc={1.35 * p * press}><div style={{ position: "absolute", transform: "translate(-50%,-50%)", display: "flex", alignItems: "center", gap: 18, whiteSpace: "nowrap" }}>
    <div style={{ background: on ? "#9aa0ad" : RED, border: `7px solid ${INK}`, borderRadius: 24, padding: "16px 44px", boxShadow: `0 12px 0 ${INK}`, fontFamily: UI, fontWeight: 900, fontSize: 64, color: "#fff" }}>{on ? "SUBSCRIBED ✓" : "SUBSCRIBE"}</div>
    <svg width={110} height={110} viewBox="-55 -55 110 110" style={{ transform: `rotate(${ring}deg)`, opacity: s > tp + 0.2 ? 1 : 0 }}><path d="M-30,20 Q-30,-34 0,-36 Q30,-34 30,20 L38,28 L-38,28Z" fill={GOLD} stroke={INK} strokeWidth={6} strokeLinejoin="round" /><circle cx={0} cy={36} r={9} fill={GOLD} stroke={INK} strokeWidth={5} /></svg></div></At>; };
/** end card: like + subscribe, then the next topic as a statement, then the wordmark */
const Outro: React.FC = () => {
  const { s } = useSec(); const tLike = w("f17", "like"); const tSub = w("f17", "subscribe"); const tNext = w("f17", "next"); const tWhy = w("f17", "why"); const tCheap = w("f17", "cheap"); const tEnd = END_CARD;
  if (s >= tEnd) return <>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, #2e3a7a, #121736)" }} />
    <SVG><Guy id="wm" x={960} y={420 + 168 * 1.6} k={1.6} only="head" p={P({ eyes: "happy", mouth: "grin" })} hat /></SVG>
    <Pop t={tEnd + 0.1} x={960} y={660} text="FINN STICKS" size={150} c={GOLD} />
    <Pop t={tEnd + 0.5} x={960} y={790} text="money, explained with sticks" size={48} />
  </>;
  if (s < tNext - 0.15) return <>
    <SVG><Rays c1="#ff8a5c" c2="#ff9d72" cx={1180} cy={520} speed={5} /><Shadow x={480} y={958} rx={100} />
      <Guy id="ls" x={480} y={775} k={1.3} hat talkAs="f" p={s < tLike ? P({ eyes: "happy", mouth: "smile", ra: 60, re: -20 }) : P({ ra: 95, re: -5, eyes: "happy", mouth: "smile", lookX: 1 })} />
      <Sparkle x={1180} y={420} t={tLike + 0.3} c="#fff" /><Sparkle x={1180} y={640} t={tSub + 0.3} />
    </SVG>
    <LikeBtn t={tLike - 0.1} tp={tLike + 0.3} s={s} /><SubBtn t={tSub - 0.1} tp={tSub + 0.35} s={s} />
  </>;
  return <>
    <SVG><rect x={-400} y={-300} width={2720} height={1700} fill="#8fd3ff" /><circle cx={1600} cy={200} r={90} fill="#fff3b0" />
      <rect x={-400} y={760} width={2720} height={700} fill="#4e5566" /><rect x={-400} y={740} width={2720} height={26} fill="#c9ccd6" stroke={INK} strokeWidth={4} />
      {Array.from({ length: 10 }, (_, i) => <rect key={i} x={((i * 260 - s * 400) % 2600 + 2600) % 2600 - 300} y={900} width={140} height={16} fill="#fff" />)}
      <Guy id="o1" x={560} y={820} k={0.85} hat clipY={800} p={P({ ra: 160, re: -20 + Math.sin(s * 10) * 20, eyes: "happy", mouth: "grin" })} />
      <g transform="translate(560,860)"><Car /></g><g transform="translate(1380,860)"><Car fancy /></g>
      <g transform="translate(330,700)"><PriceTag v="$4K" c={GREEN} rot={-6} /></g><g transform="translate(1380,680)"><PriceTag v="$60K" c={RED} rot={6} /></g>
    </SVG>
    <Pop t={tNext} x={960} y={150} text="NEXT WEEK" size={70} c="#fff" bg={RED} />
    <Pop t={tWhy} x={960} y={330} text="WHY RICH PEOPLE" size={90} />
    <Pop t={tCheap} x={960} y={470} text="DRIVE CHEAP CARS" size={110} c={GOLD} />
  </>;
};

// ================= HUD + captions =================
const DAYS: [number, string, string][] = [[19.4, "WAKE UP AT 5 AM", "#ffb259"], [41.3, "READ EVERY DAY", "#3d7bf5"], [51.8, "TRACK EVERY DOLLAR", "#2bb3c0"], [76.9, "COOK AT HOME", "#2fbf6a"],
  [96.5, "THE 30-DAY RULE", "#ef7fb0"], [116.3, "PAY YOURSELF FIRST", "#9b6bff"], [131.8, "GOOD PEOPLE", "#ff7a59"]];
const SPEND: [number, number, string][] = [[0, -3, "NOTEBOOK"], [0, -22, "GROCERIES"], [0, -10, "→ SAVINGS"], [0, -8, "POTLUCK"]];
const spendTimes = () => [w("f07", "three"), w("f08", "twenty-two"), w("f12", "ten"), w("f13", "eight")];
const HUD: React.FC = () => {
  const { s } = useSec(); if (s < 19.4 || s > 149.6) return null; const st = spendTimes();
  const di = DAYS.filter((d) => s >= d[0]).length - 1; const [t0, title, c] = DAYS[di];
  let bal = 50; st.forEach((t, i) => { if (s > t) bal += SPEND[i][1]; });
  const ban = interpolate(s, [t0, t0 + 0.35, t0 + 2.4, t0 + 2.8], [0, 1, 1, 0], clamp); const pill = interpolate(s, [t0 + 2.4, t0 + 2.8], [0, 1], clamp);
  const fade = interpolate(s, [149.2, 149.6], [1, 0], clamp);
  return <AbsoluteFill style={{ pointerEvents: "none", opacity: fade }}>
    {ban > 0 && <div style={{ position: "absolute", left: 960, top: 120, transform: `translate(-50%,0) translateX(${(1 - ban) * -1400}px) rotate(-2deg)`, display: "flex", alignItems: "stretch", border: `7px solid ${INK}`, borderRadius: 24, overflow: "hidden", boxShadow: `0 12px 0 ${INK}`, fontFamily: UI, fontWeight: 900, whiteSpace: "nowrap" }}>
      <div style={{ background: INK, color: "#fff", fontSize: 76, padding: "6px 30px" }}>DAY {di + 1}</div><div style={{ background: c, color: "#fff", fontSize: 60, padding: "16px 34px", WebkitTextStroke: `6px ${INK}`, paintOrder: "stroke fill" }}>{title}</div></div>}
    <div style={{ position: "absolute", left: 40, top: 40, opacity: pill, display: "flex", border: `5px solid ${INK}`, borderRadius: 16, overflow: "hidden", fontFamily: UI, fontWeight: 900, fontSize: 30, boxShadow: `0 6px 0 ${INK}` }}>
      <div style={{ background: INK, color: "#fff", padding: "6px 14px" }}>DAY {di + 1}/7</div><div style={{ background: c, color: "#fff", padding: "6px 16px", WebkitTextStroke: `3px ${INK}`, paintOrder: "stroke fill" }}>{title}</div></div>
    <div style={{ position: "absolute", right: 40, top: 36, display: "flex", alignItems: "center", gap: 12, background: "#fff", border: `5px solid ${INK}`, borderRadius: 18, padding: "6px 18px", boxShadow: `0 6px 0 ${INK}`, fontFamily: UI, fontWeight: 900 }}>
      <svg width={54} height={40}><rect x={2} y={4} width={50} height={34} rx={8} fill="#8a5a35" stroke={INK} strokeWidth={3} /><rect x={30} y={14} width={22} height={14} rx={4} fill="#c98b55" stroke={INK} strokeWidth={3} /></svg>
      <div style={{ fontSize: 20, color: "#7a7f8c" }}>BUDGET</div><div style={{ fontSize: 46, color: bal < 15 ? RED : INK }}>${bal}</div></div>
    {st.map((t, i) => { const u = s - t; if (u < 0 || u > 1.6) return null; return <div key={i} style={{ position: "absolute", right: 60, top: 120 + u * 40, opacity: interpolate(u, [0, 0.1, 1.2, 1.6], [0, 1, 1, 0]), fontFamily: UI, fontWeight: 900, fontSize: 40, color: SPEND[i][2].includes("SAV") ? GREEN : RED, WebkitTextStroke: `5px ${INK}`, paintOrder: "stroke fill", textAlign: "right", whiteSpace: "nowrap" }}>{SPEND[i][1] < 0 ? "-" : "+"}${Math.abs(SPEND[i][1])} <span style={{ fontSize: 26 }}>{SPEND[i][2]}</span></div>; })}
  </AbsoluteFill>;
};
/** word-synced captions: chunks of <=5 words (break on punctuation), current word highlighted */
const CHUNKS = (() => { const out: { l: string; ws: typeof WORDS }[] = []; let cur: typeof WORDS = []; let l = "";
  const raw = Object.fromEntries(LINES.map((x) => [x.id, x.text.split(/\s+/)]));
  const idx: Record<string, number> = {};
  for (const wd of WORDS) { if (wd.l !== l && cur.length) { out.push({ l, ws: cur }); cur = []; } l = wd.l; cur.push(wd); const i = idx[l] = (idx[l] ?? -1) + 1; const tok = raw[l][i] ?? "";
    if (cur.length >= 5 || /[.,?:!]$/.test(tok) && cur.length >= 2) { out.push({ l, ws: cur }); cur = []; } }
  if (cur.length) out.push({ l, ws: cur }); return out; })();
const Captions: React.FC = () => {
  const { s } = useSec(); if ((s > 10.3 && s < 13.75) || s > END_CARD - 0.1) return null;
  const i = CHUNKS.findIndex((c, k) => s >= c.ws[0].s - 0.05 && (k === CHUNKS.length - 1 || s < CHUNKS[k + 1].ws[0].s - 0.05) && s < c.ws[c.ws.length - 1].e + 0.6);
  if (i < 0) return null; const c = CHUNKS[i]; const jules = c.l.startsWith("j");
  return <div style={{ position: "absolute", left: 0, right: 0, bottom: 64, textAlign: "center", pointerEvents: "none" }}>
    <span style={{ display: "inline-block", fontFamily: UI, fontWeight: 900, fontSize: 54, letterSpacing: 0.5, padding: "6px 22px", borderRadius: 16, background: "rgba(20,18,26,0.55)" }}>
      {jules && <span style={{ color: "#ffd27a", fontSize: 34, marginRight: 12, verticalAlign: "middle" }}>JULES:</span>}
      {c.ws.map((x, k) => <span key={k} style={{ color: s >= x.s && s < (c.ws[k + 1]?.s ?? x.e + 0.5) ? GOLD : "#fff", marginRight: 14, WebkitTextStroke: `7px ${INK}`, paintOrder: "stroke fill" }}>{x.w.toUpperCase()}</span>)}</span></div>;
};

export const Millionaire: React.FC = () => {
  return <AbsoluteFill style={{ background: "#000" }}>
    <Shot id="hk" a={0} b={10.45}><Hook /></Shot>
    <Shot id="tt" a={10.45} b={13.75} inTr="zoom"><Title a={10.45} /></Shot>
    <Shot id="pc" a={13.75} b={19.4} inTr="whip"><Picture /></Shot>
    <Shot id="d1" a={19.4} b={41.3} inTr="whip" outTr="whip"><Day1 /></Shot>
    <Shot id="d2" a={41.3} b={51.8} inTr="whip" outTr="whip"><Day2 /></Shot>
    <Shot id="d3" a={51.8} b={76.9} inTr="whip" outTr="whip"><Day3 /></Shot>
    <Shot id="d4" a={76.9} b={96.5} inTr="whip" outTr="whip"><Day4 /></Shot>
    <Shot id="d5" a={96.5} b={116.3} inTr="whip" outTr="whip"><Day5 /></Shot>
    <Shot id="d6" a={116.3} b={131.8} inTr="whip" outTr="whip"><Day6 /></Shot>
    <Shot id="d7" a={131.8} b={149.6} inTr="whip" outTr="zoom"><Day7 /></Shot>
    <Shot id="rs" a={149.6} b={174.3} inTr="zoom" outTr="whip"><Results /></Shot>
    <Shot id="ou" a={174.3} b={DURATION} inTr="whip"><Outro /></Shot>
    <HUD />
    <Captions />
    <AbsoluteFill style={{ pointerEvents: "none", background: "radial-gradient(ellipse 80% 75% at 50% 50%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.28) 100%)" }} />
    <Audio src={staticFile("millionaire-50/mix.wav")} />
  </AbsoluteFill>;
};
