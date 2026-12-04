// "Why Rich People Drive Cheap Cars" (Finn Sticks, original 2D money explainer, ~2:58). Voice is the clock (w(line, word)).
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, staticFile } from "remotion";
import { Cam, clamp, K as CK, prog, Shot, useSec } from "../../styles/stickstory/core";
import { FINN, JULES, Look } from "../paycheck-48h/finn";
import { At, BLUE, Bill, Coin, CostTag, CREAM, FlyAway, GOLD, GREEN, INK, Jar, MoneyRain, Pop, pp, PriceTag, Rays, RED, Room, Shadow, Stamp, SVG, UI } from "../millionaire-50/props";
import { Arrow, BigMoney, Captions, CardBox, EndCard, Guy, makeW, MouthCtx, P, SectionHUD, Sparkle, walk } from "../finnkit/kit";
import { LINES, MOUTH, WORDS } from "./data";
import { Auto, Balloon, Bubbles, Bucket, Bunting, GasPump, House, Lamp, Moth, Scale, Shield, Sponge, Tire, Tree, Wallet, Wrench } from "./props";

export const DURATION = 178; const END_CARD = 174.0;
const w = makeW(WORDS);
const cam = (k: [number, number, number, number][]): CK[] => k.map(([t, x, y, z]) => ({ t, x, y, z }));
const PEM: Look = { head: "#f1d1b0", headShade: "#d4ae8a", top: "#8a6f9e", topD: "#6a5480", topL: "#a58bb8", outfit: "sweater", tall: 1.02 };
const PEMACC = { glasses: true, stache: true, whiteHair: true };
const JUL = JULES; const BEIGE = "#d9c9a3", SPORT = "#e23b3b", FINNCAR = "#6fbf73";
const Sky: React.FC<{ c?: [string, string]; ground?: string; gy?: number }> = ({ c = ["#7cc8ff", "#d6f0ff"], ground = "#8fcf6a", gy = 860 }) => <>
  <defs><linearGradient id={`sky${c[0].slice(1)}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c[0]} /><stop offset="1" stopColor={c[1]} /></linearGradient></defs>
  <rect x={-400} y={-300} width={2720} height={gy + 300} fill={`url(#sky${c[0].slice(1)})`} /><rect x={-400} y={gy} width={2720} height={700} fill={ground} /></>;
const Road: React.FC<{ y?: number; move?: number }> = ({ y = 860, move = 0 }) => <g><rect x={-400} y={y} width={2720} height={300} fill="#4e5566" /><rect x={-400} y={y - 16} width={2720} height={20} fill="#c9ccd6" stroke={INK} strokeWidth={4} />
  {Array.from({ length: 12 }, (_, i) => <rect key={i} x={((i * 260 - move) % 3120 + 3120) % 3120 - 400} y={y + 110} width={140} height={14} fill="#fff" />)}</g>;
const Tag: React.FC<{ v: string; c?: string; rot?: number }> = ({ v, c = GOLD, rot = -6 }) => <g transform={`rotate(${rot})`}><rect x={-120} y={-38} width={240} height={76} rx={14} fill={c} stroke={INK} strokeWidth={5} />
  <text y={16} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={46} fill="#fff" stroke={INK} strokeWidth={5} paintOrder="stroke">{v}</text></g>;
const money = (v: number) => `$${Math.round(v).toLocaleString("en-US")}`;

// ================= HOOK =================
const Hook: React.FC = () => {
  const { s } = useSec(); const tMeanwhile = w("f02", "meanwhile"); const tMil = w("f01", "millionaire"); const tAfford = w("f02", "afford"); const tSo = w("f02", "so");
  if (s < tMeanwhile - 0.2) return <>
    <Cam keys={cam([[0, 960, 540, 1.0], [tMil, 1000, 560, 1.12]])}>
      <SVG><Sky /><g transform="translate(470,860)"><House c="#ffd27a" roof="#c75b3a" /></g><g transform="translate(1860,860)"><Tree s={1.1} /></g>
        <rect x={-400} y={860} width={2720} height={40} fill="#c9ccd6" /><rect x={700} y={860} width={900} height={220} fill="#b9bcc6" />
        <g transform="translate(1240,900)"><Auto kind="hatch" c={BEIGE} dent /></g><Bubbles x={1000} y={780} />
        <g transform="translate(1690,900)"><Bucket /></g>
        <Shadow x={820} y={900} rx={90} />
        <Guy id="pm" x={820} y={718} k={1.2} L={PEM} {...PEMACC} p={P({ ra: 70, re: -40 + Math.sin(s * 9) * 22, la: 14, eyes: "happy", mouth: "smile", lookX: 1 })} rProp={<Sponge />} />
        {s > w("f01", "dent") && <ellipse cx={1176} cy={780} rx={70} ry={46} fill="none" stroke={RED} strokeWidth={8} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - prog(s, w("f01", "dent"), 0.4)} />}
        <Shadow x={200} y={900} rx={80} /><Guy id="fw" x={200} y={718} k={1.2} p={P({ lookX: 1, eyes: s > tMil ? "wide" : "open", mouth: s > tMil ? "o" : "soft", by: s > tMil ? 8 : 0 })} />
      </SVG>
    </Cam>
    <Pop t={w("f01", "fifteen")} x={1180} y={330} text="15 YEARS OLD" size={70} rot={-3} t2={tMil - 0.2} />
    <Stamp t={tMil} x={1420} y={230} text="MILLIONAIRE" size={96} c={GREEN} rot={-8} />
    <CardBox x={700} y={420} w={500} t={tMil + 0.4} r={3}><div style={{ fontSize: 28, fontWeight: 800, color: "#8a8f9c" }}>MR. PEMBERTON · NET WORTH</div><div style={{ fontSize: 76, fontWeight: 900, color: GREEN }}>$1,000,000+</div></CardBox>
  </>;
  return <>
    <Cam keys={cam([[tMeanwhile, 960, 540, 1.0], [tAfford, 820, 560, 1.18], [tSo, 960, 540, 1.0]])}>
      <SVG><Rays c1="#5b3fa8" c2="#6a4cb8" cy={300} speed={3} /><rect x={-400} y={860} width={2720} height={400} fill="#3a2a6e" /><ellipse cx={1150} cy={880} rx={420} ry={50} fill="#fff" opacity={0.12} />
        <g transform="translate(1200,900)"><Auto kind="sport" c={SPORT} shine /></g><Sparkle x={1200} y={720} t={tMeanwhile + 0.4} c="#fff" n={10} r={240} />
        <Shadow x={640} y={900} rx={90} />
        <Guy id="jf" x={640} y={718} k={1.25} L={JUL} shades chain p={s < tAfford ? P({ la: 40, le: -130, ra: 150, re: -10, eyes: "happy", mouth: "grin", lean: -4 }) : P({ ra: 40, re: -110, eyes: "half", mouth: "frown", lookY: 1, lookX: 0.5, by: -4 })}
          rProp={s > tAfford - 0.2 ? <g transform="translate(10,-20) scale(0.55)"><Wallet open={prog(s, tAfford, 0.4)} /></g> : undefined} />
        <g transform="translate(700,560)"><Moth t={w("f02", "lunch")} /></g>
        {s > tSo - 0.1 && <><Shadow x={interpolate(s, [tSo - 0.1, tSo + 0.4], [2100, 1640], clamp)} y={900} rx={90} /><Guy id="fq" x={interpolate(s, [tSo - 0.1, tSo + 0.4], [2100, 1640], clamp)} y={718} k={1.25} p={P({ la: 110, le: -70, ra: 110, re: -70, eyes: "half", mouth: "tight", ht: 8 })} />
          <text x={1640} y={440} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={110} fill="#fff" stroke={INK} strokeWidth={8} paintOrder="stroke">???</text></>}
      </SVG>
    </Cam>
    <Pop t={w("f02", "sixty")} x={1150} y={330} text="$60,000" size={120} c={GOLD} rot={4} t2={tAfford - 0.1} />
    {s > w("f02", "lunch") && s < tSo && <At x={1180} y={360} sc={pp(s, w("f02", "lunch"))}><div style={{ position: "absolute", transform: "translate(-50%,-50%) rotate(-4deg)", background: "#fff", border: `7px solid ${INK}`, borderRadius: 22, boxShadow: `0 12px 0 ${INK}`, padding: "14px 30px", fontFamily: UI, fontWeight: 900, fontSize: 54, color: INK, whiteSpace: "nowrap" }}>LUNCH: <span style={{ color: RED }}>$12</span> · BALANCE: <span style={{ color: RED }}>$4</span></div></At>}
  </>;
};
const Title: React.FC<{ a: number }> = ({ a }) => { const { s } = useSec(); const x = interpolate(s, [a, a + 1.4], [-400, 640], { ...clamp, easing: Easing.out(Easing.cubic) });
  return <>
    <SVG><Rays c1="#1d2350" c2="#252d66" cy={420} speed={4} /><Road y={900} move={s * 300} />
      <g transform={`translate(${x},960) scale(0.6)`}><Auto kind="hatch" c={BEIGE} dent spin={s * 300} driver={<Guy id="tdrv" x={-30} y={-46} k={0.55} L={PEM} {...PEMACC} p={P({ eyes: "happy", mouth: "smile" })} />} /></g>
      <MoneyRain t={a + 0.8} t2={a + 3} n={18} bills seed="tc" /></SVG>
    <Pop t={a + 0.05} x={960} y={250} text="WHY RICH PEOPLE" size={110} />
    <Pop t={a + 0.4} x={960} y={420} text="DRIVE CHEAP CARS" size={150} c={GOLD} rot={-2} />
  </>; };

// ================= REASON 1: value drop =================
const R1: React.FC = () => {
  const { s } = useSec(); const t0 = 20.3; const tDrive = w("f03", "drive"); const tFifth = w("f03", "fifth"); const tThat = w("f04", "that's"); const tGone = w("f04", "gone"); const tAfter = w("f04", "after");
  const tP1 = w("p01", "that's"); const tMr = w("f05", "mr"); const tSix = w("f05", "six"); const tFour = w("f05", "four"); const tBarely = w("f05", "barely"); const tSo = w("f14", "so");
  const tThirty = w("f14", "thirty"); const tTwo = w("f14", "two"); const tPem = w("f14", "mr");
  if (s < tThat - 0.1) { const cx = interpolate(s, [tDrive, tDrive + 1.3], [760, 1420], { ...clamp, easing: Easing.inOut(Easing.quad) }); const val = interpolate(s, [tFifth, tFifth + 0.8], [60000, 48000], { ...clamp, easing: Easing.out(Easing.cubic) });
    return <><Cam keys={cam([[t0, 960, 540, 1.0], [tFifth, 1250, 560, 1.12]])}>
      <SVG><Sky c={["#8fd3ff", "#e6f6ff"]} ground="#9aa0ad" gy={820} />
        <rect x={160} y={240} width={980} height={580} fill="#f3f0ea" stroke={INK} strokeWidth={6} /><rect x={200} y={360} width={900} height={460} fill="#cfe9ff" stroke={INK} strokeWidth={5} opacity={0.8} /><g transform="translate(420,800) scale(0.5)"><Auto kind="sport" c="#3d7bf5" shine /></g><g transform="translate(860,800) scale(0.5)"><Auto kind="hatch" c="#f2b134" shine /></g>
        <rect x={260} y={180} width={780} height={110} rx={18} fill={RED} stroke={INK} strokeWidth={6} /><text x={650} y={258} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={64} fill="#fff" stroke={INK} strokeWidth={6} paintOrder="stroke">PRIME MOTORS</text>
        <Bunting x1={-100} x2={1900} y={120} />{[[1250, RED, 0], [1330, BLUE, 1], [1410, GOLD, 2]].map(([x, c, i]) => <g key={i as number} transform={`translate(${x},600)`}><Balloon c={c as string} t={i as number} /></g>)}
        <g transform={`translate(${cx},900)`}><Auto kind="sport" c={SPORT} shine spin={(cx - 760) * 0.6} driver={<Guy id="jd" x={30} y={-36} k={0.55} L={JUL} shades p={P({ eyes: "happy", mouth: "grin" })} />} />
          <g transform="translate(0,-340)"><Tag v={money(val)} c={s > tFifth ? RED : GREEN} rot={s > tFifth ? 4 : -4} /></g></g>
      </SVG></Cam>
      <Pop t={tFifth} x={1260} y={320} text="-20%" size={120} c={RED} rot={-6} sub="IN YEAR ONE" />
    </>; }
  if (s < tP1 - 0.1) return <>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #4a3a8e, #231b4f)" }} />
    <SVG><FlyAway t={tGone - 0.5} x={960} y={420} n={20} /></SVG>
    <BigMoney t={tThat} x={960} y={360} from={0} to={-12000} c={RED} size={190} />
    <Stamp t={tGone} x={1500} y={220} text="GONE." size={90} rot={12} />
    <Pop t={w("f04", "owning")} x={960} y={560} text="JUST FOR OWNING IT" size={64} />
    {s > tAfter && <CardBox x={960} y={770} w={900} t={tAfter} r={-2}><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 50, fontWeight: 900 }}><span>AFTER 5 YEARS</span><span style={{ color: RED }}>{money(interpolate(s, [w("f04", "half"), w("f04", "half") + 0.8], [60000, 30000], clamp))}</span></div></CardBox>}
  </>;
  if (s < tMr - 0.1) return <Cam keys={cam([[tP1, 900, 520, 1.35], [tMr, 880, 520, 1.42]])}>
    <SVG><Sky /><g transform="translate(470,860)"><House c="#ffd27a" roof="#c75b3a" /></g><rect x={-400} y={860} width={2720} height={40} fill="#c9ccd6" />
      <g transform="translate(1320,900)"><Auto kind="hatch" c={BEIGE} dent /></g><Shadow x={820} y={900} rx={90} />
      <Guy id="pm2" x={820} y={718} k={1.2} L={PEM} {...PEMACC} talkAs="p" p={P({ ra: 60, re: 20, la: 40, le: -120, eyes: "happy", mouth: "smile", lean: 3, lookX: 0.3 })} /></SVG></Cam>;
  if (s < tSo - 0.1) return <>
    <Cam keys={cam([[tMr, 960, 560, 1.0], [tSo, 960, 540, 1.06]])}>
      <SVG><Sky c={["#ffd59e", "#fff0d8"]} ground="#b9bcc6" /><g transform="translate(960,900) scale(0.85)"><Auto kind="hatch" c={BEIGE} dent /></g></SVG></Cam>
    <CardBox x={480} y={300} w={560} t={tSix - 0.2} r={-3}><div style={{ fontSize: 30, fontWeight: 800, color: "#8a8f9c" }}>BOUGHT USED · 10 YEARS AGO</div><div style={{ fontSize: 84, fontWeight: 900 }}>$6,000</div></CardBox>
    <CardBox x={1440} y={300} w={560} t={tFour - 0.2} r={3}><div style={{ fontSize: 30, fontWeight: 800, color: "#8a8f9c" }}>WORTH TODAY</div><div style={{ fontSize: 84, fontWeight: 900, color: GREEN }}>$4,000</div></CardBox>
    <SVG><Arrow x1={780} y1={300} x2={1130} y2={300} t={tFour - 0.4} c={INK} /></SVG>
    <Stamp t={tBarely} x={960} y={150} text="BARELY DROPS" size={70} c={BLUE} rot={-4} />
  </>;
  // value chart, same 5 years
  const X0 = 300, X1 = 1500, Y0 = 860, Y1 = 260; const xs = (yr: number) => X0 + (X1 - X0) * yr / 5; const ys = (v: number) => Y0 - (Y0 - Y1) * v / 60000;
  const jl = [60000, 48000, 41000, 36000, 33000, 30000], pl = [4000, 3600, 3200, 2800, 2400, 2000];
  const path = (a: number[]) => a.map((v, i) => `${i ? "L" : "M"}${xs(i)},${ys(v)}`).join(" ");
  const pj = prog(s, w("f14", "jules's"), 1.4, Easing.linear), pp2 = prog(s, tPem, 1.4, Easing.linear);
  return <>
    <AbsoluteFill style={{ background: "#fff7e6" }} />
    <SVG>{[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><line x1={xs(i)} x2={xs(i)} y1={Y1} y2={Y0} stroke="#e8dcc4" strokeWidth={3} /><text x={xs(i)} y={Y0 + 50} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={32} fill={INK}>YR {i}</text></g>)}
      {[0, 20000, 40000, 60000].map((v) => <g key={v}><line x1={X0} x2={X1} y1={ys(v)} y2={ys(v)} stroke="#e8dcc4" strokeWidth={3} /><text x={X0 - 20} y={ys(v) + 12} textAnchor="end" fontFamily={UI} fontWeight={900} fontSize={30} fill="#8a8f9c">${v / 1000}K</text></g>)}
      <path d={`M${X0},${Y1 - 20} L${X0},${Y0} L${X1 + 30},${Y0}`} stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
      <path d={path(jl)} stroke={RED} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - pj} />
      <path d={path(pl)} stroke="#8a7a5a" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - pp2} />
      {pj > 0 && <g transform={`translate(${xs(0) - 10},${ys(60000) - 70}) scale(0.2)`}><Auto kind="sport" c={SPORT} /></g>}
      {pp2 > 0 && <g transform={`translate(${xs(0) + 40},${ys(4000) - 30}) scale(0.18)`}><Auto kind="hatch" c={BEIGE} dent /></g>}
    </SVG>
    <BigMoney t={tThirty} x={1400} y={330} to={-30000} c={RED} size={110} />
    <BigMoney t={tTwo} x={1400} y={680} to={-2000} c="#c9b98f" size={110} />
    <Pop t={tSo} x={900} y={150} text="SAME 5 YEARS" size={70} c={GOLD} />
  </>;
};

// ================= REASON 2: monthly trap =================
const R2: React.FC = () => {
  const { s } = useSec(); const tOne = w("f06", "one"); const tSix = w("f06", "six"); const tJ = w("j01", "it's"); const tAdd = w("f07", "add"); const tAlmost = w("f07", "almost"); const tIns = w("f07", "insurance"); const tGas = w("f07", "premium");
  if (s < tAdd - 0.1) { const filled = Math.floor(interpolate(s, [tOne, tSix + 0.6], [0, 72], clamp));
    return <>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 40% 40%, #c9b6ff, #8f74d9)" }} />
      <CardBox x={720} y={560} w={1100} t={59.6} r={-1} pad="20px 24px">
        <div style={{ fontWeight: 900, fontSize: 40, marginBottom: 12, display: "flex", justifyContent: "space-between" }}><span>CAR LOAN</span><span style={{ color: RED }}>{filled} / 72 MONTHS</span></div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(12, 1fr)", gap: 8 }}>{Array.from({ length: 72 }, (_, i) => <div key={i} style={{ height: 56, borderRadius: 8, border: `3px solid ${INK}`, background: i < filled ? "#ff8a7a" : "#f1eee6", fontSize: 13, fontWeight: 900, textAlign: "center", lineHeight: "50px", color: i < filled ? "#fff" : "#b9b4a6" }}>$1,023</div>)}</div>
      </CardBox>
      <Pop t={w("f06", "monthly")} x={720} y={150} text="THE MONTHLY PAYMENT" size={70} c={GOLD} />
      <SVG><Shadow x={1600} y={958} rx={100} /><Guy id="j2" x={1600} y={775} k={1.25} L={JUL} shades chain talkAs={s > tJ - 0.1 ? "j" : undefined} p={s < tJ ? P({ eyes: "happy", mouth: "smile", lookX: -1 }) : P({ ra: 150, re: -20, eyes: "happy", mouth: "grin", lookX: -1 })} /></SVG>
      <Pop t={tOne} x={1600} y={330} text="$1,023/MO" size={84} c={RED} rot={4} />
    </>; }
  return <>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #4a3a8e, #231b4f)" }} />
    <Pop t={tAdd} x={960} y={160} text="$1,023 × 72 + INTEREST =" size={64} />
    <BigMoney t={tAdd + 0.3} x={960} y={360} to={73656} d={2.6} c={RED} size={180} />
    <Pop t={tAlmost} x={960} y={520} text="ALMOST $74,000" size={70} c={GOLD} />
    <SVG>{s > tIns && <g transform={`translate(560,820) scale(${pp(s, tIns)})`}><Shield /></g>}{s > tGas && <g transform={`translate(1330,880) scale(${pp(s, tGas)})`}><GasPump /></g>}</SVG>
    <Pop t={tIns + 0.1} x={560} y={680} text="+ INSURANCE" size={56} c="#9fd0ff" />
    <Pop t={tGas + 0.1} x={1360} y={640} text="+ PREMIUM GAS" size={56} c="#ff9f8f" />
  </>;
};

// ================= REASON 3: invest the difference =================
const R3: React.FC = () => {
  const { s } = useSec(); const tInv = w("f08", "invested"); const tSix = w("f08", "six"); const tEighty = w("f08", "eighty"); const tGrow = w("f09", "growing"); const tShrink = w("f09", "shrinking"); const tQ = w("p02", "a");
  if (s < tQ - 0.2) { const val = interpolate(s, [tSix, tEighty], [60000, 24000], clamp); const carSc = interpolate(s, [tShrink - 0.4, tShrink + 0.6], [1, 0.45], { ...clamp, easing: Easing.inOut(Easing.cubic) });
    const fill = interpolate(s, [tSix, tEighty + 0.8], [0.05, 0.75], clamp) + interpolate(s, [tGrow, tGrow + 1], [0, 0.2], clamp); const jarSc = 1 + interpolate(s, [tGrow, tGrow + 1], [0, 0.25], { ...clamp, easing: Easing.out(Easing.back(1.5)) });
    return <>
      <div style={{ position: "absolute", left: 0, top: 0, width: 960, height: 1080, background: "linear-gradient(180deg,#ffd7d0,#ffb3a6)" }} />
      <div style={{ position: "absolute", left: 960, top: 0, width: 960, height: 1080, background: "linear-gradient(180deg,#d4f5dc,#9fe0b0)", borderLeft: `10px solid ${INK}` }} />
      <SVG><g transform={`translate(480,800) scale(${carSc * 0.9})`}><Auto kind="sport" c={SPORT} /></g>
        <g transform={`translate(1440,860) scale(${jarSc * 1.3})`}><Jar fill={Math.min(0.95, fill)} label="INVEST" /></g>
        <Arrow x1={760} y1={330} x2={1180} y2={500} t={tInv - 0.2} c={GREEN} label="$1,023" bend={80} />
        {s > tGrow && <MoneyRain t={tGrow} t2={tGrow + 1.4} n={14} seed="r3" />}
      </SVG>
      <Pop t={81.9} x={480} y={160} text="THE CAR" size={70} c="#fff" bg={RED} />
      <Pop t={82.2} x={1440} y={160} text="INVESTED" size={70} c="#fff" bg={GREEN} />
      {s > tSix && <At x={480} y={420} sc={1}><div style={{ position: "absolute", transform: "translate(-50%,-50%)", fontFamily: UI, fontWeight: 900, fontSize: 110, color: RED, WebkitTextStroke: `10px ${INK}`, paintOrder: "stroke fill", whiteSpace: "nowrap" }}>{money(val)}</div></At>}
      <BigMoney t={tEighty - 0.4} x={1440} y={330} from={0} to={89000} d={1.4} c={GOLD} size={120} />
      <Pop t={w("f08", "seven")} x={1440} y={470} text="6 YEARS · ~7%" size={46} />
    </>; }
  return <><AbsoluteFill style={{ background: "#2e3a7a" }} /><Cam keys={cam([[tQ, 960, 540, 1.0], [101.5, 960, 540, 1.06]])}>
    <SVG><circle cx={520} cy={560} r={300} fill="#3d4a9a" /><Guy id="pq" x={520} y={700} k={1.5} L={PEM} {...PEMACC} talkAs="p" p={P({ eyes: "happy", mouth: "smile", ra: 60, re: -110, la: 14 })} /></SVG>
    <CardBox x={1260} y={480} w={900} t={tQ - 0.1} r={2} bg={CREAM} pad="34px 44px">
      <div style={{ fontFamily: "Georgia, serif", fontSize: 120, lineHeight: 0.6, color: GOLD }}>“</div>
      <div style={{ fontSize: 64, fontWeight: 900, lineHeight: 1.15 }}>A car takes you places.</div>
      <div style={{ fontSize: 64, fontWeight: 900, lineHeight: 1.15, color: GREEN, opacity: s > w("p02", "money") ? 1 : 0 }}>Money takes you further.</div>
      <div style={{ fontSize: 30, fontWeight: 800, color: "#8a8f9c", marginTop: 16 }}>— MR. PEMBERTON</div></CardBox>
  </Cam></>;
};

// ================= REASON 4: cost to own =================
const Garage: React.FC<{ children: React.ReactNode; id: string }> = ({ children, id }) => <><Room id={id} wall={["#dfe3ea", "#c3c9d4"]} floor={["#9aa0ad", "#7d8390"]} fy={880} />
  {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={120 + i * 360} y={120} width={300} height={40} rx={8} fill="#fff7c2" stroke={INK} strokeWidth={4} />)}
  <rect x={1560} y={360} width={260} height={360} fill="#b9bcc6" stroke={INK} strokeWidth={5} />{[0, 1, 2].map((i) => <rect key={i} x={1580} y={390 + i * 110} width={220} height={80} fill="#d9dce4" stroke={INK} strokeWidth={4} />)}{children}</>;
const R4: React.FC = () => {
  const { s } = useSec(); const tPark = w("f15", "parked"); const tIns = w("f15", "insurance"); const tRep = w("f15", "repairs"); const tTires = w("f15", "tires"); const tJT = w("f15", "jules's"); const tNine = w("f15", "nine");
  const tJ3 = w("j03", "nine"); const tPem = w("f16", "mr"); const tThree = w("f16", "three");
  if (s < tJT - 0.1) return <>
    <Cam keys={cam([[101.5, 960, 540, 1.0], [tJT, 960, 520, 1.08]])}>
      <SVG><Garage id="g1"><g transform="translate(900,920)"><Auto kind="sport" c={SPORT} shine /></g>
        {[[440, 420, tIns, <Shield key="a" />], [900, 340, tRep, <Wrench key="b" />], [1360, 420, tTires, <g key="c" transform="scale(0.8)"><Tire /></g>]].map(([x, y, t, el], i) => s > (t as number) ? <g key={i} transform={`translate(${x},${y}) scale(${pp(s, t as number)})`}>{el as React.ReactNode}<g transform="translate(70,90)"><PriceTag v="$$$" c={RED} rot={6} /></g></g> : null)}
      </Garage></SVG></Cam>
    <Pop t={tPark} x={900} y={560} text="EVEN WHEN IT'S PARKED" size={64} t2={tIns - 0.2} />
  </>;
  if (s < tPem - 0.1) return <>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, #ff9e8a, #d9533f)" }} />
    <SVG><g transform={`translate(640,520) rotate(${s * 40}) scale(${1.6 * pp(s, tJT - 0.1)})`}><Tire /></g>
      <Shadow x={1480} y={958} rx={100} /><Guy id="j4" x={1480} y={775} k={1.3} L={JUL} talkAs={s > tJ3 - 0.1 ? "j" : undefined} p={s < tJ3 ? P({ eyes: "half", mouth: "tight", lookX: -1 }) : P({ la: 160, le: -10, ra: 160, re: -10, eyes: "wide", mouth: "o", by: 10 })} /></SVG>
    {s > tNine && <At x={640} y={800} sc={pp(s, tNine)}><div style={{ position: "absolute", transform: "translate(-50%,-50%) rotate(-5deg)" }}><svg width={1} height={1} style={{ overflow: "visible" }}><g transform="scale(2.2)"><PriceTag v="$900" c={GOLD} /></g></svg></div></At>}
  </>;
  return <Cam keys={cam([[tPem, 960, 540, 1.0], [121.9, 940, 540, 1.08]])}>
    <SVG><Garage id="g2"><g transform="translate(1150,920)"><Auto kind="hatch" c={BEIGE} dent /></g><Shadow x={560} y={920} rx={90} />
      <Guy id="p4" x={560} y={738} k={1.25} L={PEM} {...PEMACC} p={P({ ra: 40, re: -100, eyes: "happy", mouth: "smile", lookX: 1 })} rProp={<g transform="translate(20,-10) scale(0.45)"><Tire /></g>} />
      {s > tThree && <g transform={`translate(760,420) scale(${2 * pp(s, tThree)})`}><PriceTag v="$300" c={GREEN} /></g>}</Garage></SVG>
  </Cam>;
};

// ================= TWIST: look rich vs be rich =================
const Twist: React.FC = () => {
  const { s } = useSec(); const tLook = w("f10", "look"); const tRich = w("f10", "rich", 1); const tBank = w("f10", "bank"); const tPeople = w("f10", "people", 1); const tSpend = w("f10", "spend"); const tQ = w("p03", "quietest"); const tLoud = w("p03", "loudest");
  if (s < tQ - 0.2) { const tilt = interpolate(s, [tBank, tBank + 1.2], [-8, 14], { ...clamp, easing: Easing.out(Easing.back(1.4)) });
    return <>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 35%, #fff1c9, #f2c86a)" }} />
      <SVG><g transform="translate(960,1000)"><Scale tilt={tilt}
        left={<g><Guy id="tj" x={-10} y={-125} k={0.7} L={JUL} shades chain p={P({ eyes: "happy", mouth: "grin", ra: 150, re: -20 })} /><g transform="translate(80,0) scale(0.17)"><Auto kind="sport" c={SPORT} shine /></g></g>}
        right={<g><Guy id="tp" x={0} y={-125} k={0.7} L={PEM} {...PEMACC} p={P({ eyes: "happy", mouth: "smile" })} /></g>} /></g>
        {s > tSpend && Array.from({ length: 8 }, (_, i) => { const u = s - tSpend - i * 0.12; if (u < 0 || u > 1) return null; return <g key={i} transform={`translate(${520 + u * 200},${560 - u * 260 + u * u * 200})`}><Bill w={90} /></g>; })}
      </SVG>
      <Pop t={tLook} x={520} y={160} text="LOOKS RICH" size={80} c="#ff9f8f" />
      <Pop t={tRich} x={1400} y={160} text="IS RICH" size={80} c={GREEN} />
      {s > tBank && <><CostTag t={tBank} x={540} y={300} v="$212" label="BANK" c={RED} /><CostTag t={tBank + 0.3} x={1400} y={300} v="$1M+" label="BANK" c={GREEN} /></>}
      <Pop t={tPeople} x={960} y={760} text="SPENDING TO LOOK RICH" size={60} c="#ff9f8f" bg="rgba(43,35,51,0.9)" />
      <Pop t={tSpend} x={960} y={860} text="= MONEY THAT WOULD MAKE YOU RICH" size={44} bg="rgba(43,35,51,0.9)" />
    </>; }
  return <Cam keys={cam([[tQ, 960, 540, 1.0], [138.9, 1020, 560, 1.12]])}>
    <SVG><Sky c={["#0b1235", "#2a3478"]} ground="#2b2f45" />{Array.from({ length: 30 }, (_, i) => <circle key={i} cx={(i * 137) % 1920} cy={(i * 71) % 420 + 30} r={2.5} fill="#fff" opacity={0.7} />)}
      <g transform="translate(560,860)"><House c="#6a5480" roof="#3a2a5a" door="#4a3020" /></g><rect x={-400} y={860} width={2720} height={40} fill="#4a4f62" />
      <rect x={316} y={600} width={140} height={120} fill="#ffd27a" opacity={0.95} /><rect x={664} y={600} width={140} height={120} fill="#ffd27a" opacity={0.95} />
      {s > tLoud && <g transform={`translate(734,706) scale(${0.45 * pp(s, tLoud)})`}><Jar fill={0.85} label="$$$" /></g>}
      <g transform="translate(1340,900)"><Auto kind="hatch" c={BEIGE} dent /></g><g transform="translate(1700,900)"><Lamp /></g>
      <ellipse cx={1765} cy={880} rx={160} ry={26} fill="#fff3b0" opacity={0.2} />
      {s > tLoud && <Sparkle x={734} y={640} t={tLoud} n={12} r={160} />}
    </SVG>
  </Cam>;
};

// ================= SIX YEARS LATER =================
const Later: React.FC = () => {
  const { s } = useSec(); const t0 = 138.9; const tTw = w("f17", "twenty"); const tIf = w("f17", "if"); const tE = w("f17", "eighty"); const tStill = w("f17", "still");
  return <>
    <div style={{ position: "absolute", left: 0, top: 0, width: 960, height: 1080, background: "linear-gradient(180deg,#e9dfcf,#cbbba0)" }} />
    <div style={{ position: "absolute", left: 960, top: 0, width: 960, height: 1080, background: s > tIf ? "linear-gradient(180deg,#d4f5dc,#9fe0b0)" : "#d9dbe2", borderLeft: `10px solid ${INK}` }} />
    <SVG><g transform="translate(600,860) scale(0.72)"><Auto kind="sport" c="#b5534a" dust={0.9} /></g><Shadow x={150} y={870} rx={70} />
      <Guy id="j6" x={150} y={700} k={1.1} L={JUL} p={P({ eyes: "half", mouth: "flat", la: 30, le: -120, ra: 30, re: -120 })} />
      {s > tIf && <g opacity={pp(s, tIf)}><g transform="translate(1260,860) scale(0.62)"><Auto kind="hatch" c={BEIGE} /></g><g transform="translate(1680,880) scale(0.9)"><Jar fill={Math.min(0.9, prog(s, tE - 0.5, 1.2) * 0.9)} label="INVEST" /></g></g>}
    </SVG>
    <Stamp t={t0 + 0.4} x={480} y={150} text="6 YEARS LATER" size={70} c={BLUE} rot={-6} />
    {s > tTw && <CostTag t={tTw} x={560} y={400} v="~$24,000" label="CAR WORTH" c={RED} />}
    <Pop t={tIf} x={1440} y={150} text="WHAT IF..." size={70} c={GOLD} />
    <Pop t={tIf + 0.4} x={1440} y={270} text="CHEAP CAR + INVEST" size={52} />
    <BigMoney t={tE - 0.4} x={1440} y={430} to={89000} d={1.4} c={GOLD} size={120} />
    <Pop t={tStill} x={1440} y={600} text="+ A CAR ✓" size={64} c={GREEN} />
  </>;
};

// ================= RULE =================
const Rule: React.FC = () => {
  const { s } = useSec(); const ts = [w("f11", "reliable"), w("f11", "pay"), w("f11", "keep")]; const tShow = w("f11", "showing");
  return <Cam keys={cam([[155.2, 960, 540, 1.0], [164.8, 1000, 540, 1.06]])}>
    <SVG><Sky c={["#8fd3ff", "#e6f6ff"]} ground="#8fcf6a" /><Road y={880} />
      <g transform="translate(1430,940)"><Auto kind="small" c={FINNCAR} shine /></g><Shadow x={1780} y={940} rx={80} />
      <Guy id="fr" x={1780} y={760} k={1.15} talkAs="f" p={s < tShow ? P({ eyes: "happy", mouth: "smile", la: 40, le: -100, lookX: -1 }) : P({ ra: 150, re: -20, eyes: "happy", mouth: "grin", lookX: -1 })} />
      {s > tShow && <g transform={`translate(1780,420) scale(${1.4 * pp(s, tShow)})`}><Coin r={60} /><g transform="translate(0,-4) scale(1.3)"><path d="M-32,-12 L-2,-12 L-5,6 Q-18,12 -29,4Z M2,-12 L32,-12 L29,4 Q18,12 5,6Z" fill="#14151b" stroke={INK} strokeWidth={3} /></g></g>}
      <Sparkle x={1780} y={420} t={tShow + 0.1} n={10} r={160} />
    </SVG>
    <CardBox x={620} y={480} w={860} t={w("f11", "rule") - 0.1} r={-2} pad="26px 40px">
      <div style={{ fontWeight: 900, fontSize: 46, marginBottom: 10 }}>THE CHEAP CAR RULE</div>
      {["Buy reliable", "Pay for it (no huge loan)", "Keep it a long time"].map((t, i) => <div key={i} style={{ display: "flex", gap: 18, alignItems: "center", fontWeight: 900, fontSize: 48, height: 92, opacity: s > ts[i] ? 1 : 0.12 }}>
        <div style={{ width: 54, height: 54, border: `6px solid ${INK}`, borderRadius: 10, background: s > ts[i] + 0.3 ? GREEN : "#fff", color: "#fff", textAlign: "center", lineHeight: "44px", fontSize: 40 }}>{s > ts[i] + 0.3 ? "✓" : ""}</div>{t}</div>)}
    </CardBox>
  </Cam>;
};

// ================= JOKE =================
const Joke: React.FC = () => {
  const { s } = useSec(); const tJ = w("j02", "so"); const tSure = w("f12", "sure"); const tWhile = w("f12", "while");
  const cx = interpolate(s, [tWhile + 0.9, 170.6], [1150, 2400], { ...clamp, easing: Easing.in(Easing.quad) }); const val = interpolate(s, [tWhile, 170.3], [60000, 59200], clamp) - (s > tWhile ? Math.floor((s - tWhile) * 30) % 7 : 0);
  const inCar = s > tWhile + 0.5;
  return <Cam keys={cam([[164.8, 960, 540, 1.0], [170.3, 1000, 540, 1.08]])}>
    <SVG><Sky c={["#ff9e6b", "#ffd6a8"]} ground="#7a4f8f" /><Road y={880} move={cx > 1150 ? (cx - 1150) * 2 : 0} />
      <g transform={`translate(${cx},940)`}><Auto kind="sport" c={SPORT} shine spin={(cx - 1150)}
        driver={<g><Guy id="jdr" x={60} y={-36} k={0.55} L={JUL} shades talkAs="j" p={P({ eyes: "happy", mouth: "smile" })} />{inCar && <Guy id="fdr" x={-50} y={-36} k={0.55} p={P({ eyes: "half", mouth: "smile" })} />}</g>} />
        <g transform="translate(0,-340)"><Tag v={money(val)} c={s > tWhile ? RED : GREEN} rot={4} /></g></g>
      {!inCar && <><Shadow x={560} y={940} rx={90} /><Guy id="fj" x={interpolate(s, [tSure, tWhile + 0.5], [560, 900], clamp)} y={758} k={1.2} talkAs="f" p={s < tSure ? P({ eyes: "open", mouth: "soft", lookX: 1 }) : walk(P({ eyes: "happy", mouth: "smile" }), s, s < tWhile + 0.5)} /></>}
    </SVG>
  </Cam>;
};

const SECS: [number, string, string, string][] = [[20.3, "REASON 1", "CARS LOSE VALUE FAST", "#e85d4a"], [59.5, "REASON 2", "THE MONTHLY TRAP", "#9b6bff"], [81.5, "REASON 3", "INVEST THE DIFFERENCE", "#2fbf6a"],
  [101.5, "REASON 4", "THE COST TO OWN", "#2bb3c0"], [121.9, "THE TWIST", "LOOK RICH VS BE RICH", "#f2b134"]];

export const CheapCars: React.FC = () => <MouthCtx.Provider value={MOUTH}>
  <AbsoluteFill style={{ background: "#000" }}>
    <Shot id="hk" a={0} b={17.3}><Hook /></Shot>
    <Shot id="tt" a={17.3} b={20.3} inTr="zoom"><Title a={17.3} /></Shot>
    <Shot id="r1" a={20.3} b={59.5} inTr="whip" outTr="whip"><R1 /></Shot>
    <Shot id="r2" a={59.5} b={81.5} inTr="whip" outTr="whip"><R2 /></Shot>
    <Shot id="r3" a={81.5} b={101.5} inTr="whip" outTr="whip"><R3 /></Shot>
    <Shot id="r4" a={101.5} b={121.9} inTr="whip" outTr="whip"><R4 /></Shot>
    <Shot id="tw" a={121.9} b={138.9} inTr="whip" outTr="whip"><Twist /></Shot>
    <Shot id="lt" a={138.9} b={155.2} inTr="whip" outTr="whip"><Later /></Shot>
    <Shot id="ru" a={155.2} b={164.8} inTr="whip" outTr="whip"><Rule /></Shot>
    <Shot id="jk" a={164.8} b={170.3} inTr="whip" outTr="whip"><Joke /></Shot>
    <Shot id="en" a={170.3} b={DURATION} inTr="whip"><EndCard tLike={w("f13", "like")} tSub={w("f13", "subscribe")} tEnd={END_CARD} rays={["#5fbf8a", "#6fcf98"]} /></Shot>
    <SectionHUD secs={SECS} from={20.3} to={138.9} />
    <Captions WORDS={WORDS} LINES={LINES} hide={[[17.2, 20.3], [END_CARD - 0.1, 999]]} names={{ j: "JULES", p: "MR. PEMBERTON" }} />
    <AbsoluteFill style={{ pointerEvents: "none", background: "radial-gradient(ellipse 80% 75% at 50% 50%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.28) 100%)" }} />
    <Audio src={staticFile("cheap-cars/mix.wav")} />
  </AbsoluteFill>
</MouthCtx.Provider>;
