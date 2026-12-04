// "Why Lottery Winners Go Broke" (Finn Sticks, original 2D money explainer, ~2:32). Voice is the clock (w(line, word)).
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, staticFile } from "remotion";
import { Cam, clamp, K as CK, Shot, useSec } from "../../styles/stickstory/core";
import { FINN, Look } from "../paycheck-48h/finn";
import { At, Bill, Coin, FlyAway, GOLD, GREEN, GroceryBag, INK, Jar, MoneyRain, Pop, pp, Rays, RED, Room, Shadow, Stamp, SVG, UI } from "../millionaire-50/props";
import { BigMoney, Captions, CardBox, EndCard, Guy, makeW, MouthCtx, P, SectionHUD, Sparkle, walk } from "../finnkit/kit";
import { Auto, Moth, Tree } from "../cheap-cars/props";
import { LINES, MOUTH, WORDS } from "./data";
import { Bill2, Boat, CardboardBox, Clock, Confetti, GiantCheck, JetSki, Llama, Mansion, Mortarboard, Phone, Pie, Ticket } from "./props";

export const DURATION = 152; const END_CARD = 148.0;
const w = makeW(WORDS);
const cam = (k: [number, number, number, number][]): CK[] => k.map(([t, x, y, z]) => ({ t, x, y, z }));
const LARRY: Look = { head: "#f0c9a0", headShade: "#d0a47c", top: "#2bb3c0", topD: "#1d8a95", topL: "#5fd0db", outfit: "hoodie", tall: 0.98 };
const LCAP = "#e85d4a";
const COUS1: Look = { head: "#e3b98f", headShade: "#c39670", top: "#e85d4a", topD: "#b5423a", topL: "#f08070", outfit: "sweater" };
const COUS2: Look = { head: "#c98e62", headShade: "#a8714a", top: "#9b6bff", topD: "#7450d0", topL: "#b796ff", outfit: "hoodie", tall: 1.06 };
const FRIEND: Look = { head: "#f3dcc0", headShade: "#d6bb9a", top: "#2fbf6a", topD: "#22914f", topL: "#5ad48c", outfit: "sweater", tall: 0.94 };
const LGUY: Look = { head: "#e8c49a", headShade: "#c9a278", top: "#c58a3a", topD: "#9a6a28", topL: "#dca560", outfit: "uniform", tall: 1.02 };
const Sky: React.FC<{ c?: [string, string]; ground?: string; gy?: number }> = ({ c = ["#7cc8ff", "#d6f0ff"], ground = "#8fcf6a", gy = 880 }) => <>
  <defs><linearGradient id={`lsky${c[0].slice(1)}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c[0]} /><stop offset="1" stopColor={c[1]} /></linearGradient></defs>
  <rect x={-400} y={-300} width={2720} height={gy + 300} fill={`url(#lsky${c[0].slice(1)})`} /><rect x={-400} y={gy} width={2720} height={700} fill={ground} /><line x1={-400} x2={2320} y1={gy} y2={gy} stroke={INK} strokeWidth={4} opacity={0.5} /></>;
const BG: React.FC<{ c: string }> = ({ c }) => <AbsoluteFill style={{ background: c }} />;
const feet = (fy: number, k: number) => fy - 146 * k;
const Tag2: React.FC<{ x: number; y: number; t: number; text: string; c?: string }> = ({ x, y, t, text, c = INK }) => { const { s } = useSec(); const p = pp(s, t); if (p <= 0) return null;
  return <At x={x} y={y} sc={p}><div style={{ position: "absolute", transform: "translate(-50%,-50%) rotate(-3deg)", background: "#fff", border: `5px solid ${INK}`, borderRadius: 14, padding: "6px 16px", fontFamily: UI, fontWeight: 900, fontSize: 30, color: c, whiteSpace: "nowrap", boxShadow: `0 6px 0 ${INK}` }}>{text}</div></At>; };

// ================= HOOK =================
const Hook: React.FC = () => {
  const { s } = useSec(); const tTen = w("f01", "ten"); const tJack = w("f01", "jackpot"); const tRich = w("l01", "rich"); const tTwo = w("f02", "two");
  if (s < tTwo - 0.2) {
    const jump = s > tRich - 0.1 && s < 7.6 ? -Math.abs(Math.sin((s - tRich) * Math.PI * 2.4)) * 60 : 0;
    return <><BG c="#3a2a6e" /><Cam keys={cam([[0, 960, 540, 1.12], [tTen, 960, 540, 1.0], [7.9, 900, 520, 1.08]])}>
      <SVG><Rays c1="#4b3590" c2="#5a42a6" cy={420} speed={3} />
        <rect x={-400} y={880} width={2720} height={400} fill="#2a1f52" /><ellipse cx={760} cy={900} rx={520} ry={60} fill="#fff6c8" opacity={0.18} />
        <path d="M560,-100 L380,900 L1140,900 L960,-100Z" fill="#fff6c8" opacity={0.08} />
        <Shadow x={520} y={900} rx={90} />
        <Guy id="lh" x={520} y={feet(900, 1.25) + jump} k={1.25} L={LARRY} cap={LCAP} talkAs="l"
          p={s < tRich - 0.1 ? P({ eyes: s > tTen ? "wide" : "open", mouth: s > tTen ? "o" : "soft", lookX: 1, la: 30, le: -20, ra: 30, re: -20 }) : P({ la: 160, le: -10, ra: 160, re: -10, eyes: "happy", mouth: "laugh" })} />
        {s > tTen && <g transform={`translate(1220,470) scale(${pp(s, tTen)}) rotate(${-4 + Math.sin(s * 2) * 1.5})`}><GiantCheck id="hk" amount="$10,000,000" W={840} /></g>}
        <Confetti t={tJack} seed="hk" d={3.5} />
        <Sparkle x={1220} y={470} t={tTen + 0.2} n={12} r={420} />
      </SVG></Cam>
      <Pop t={0.8} x={520} y={230} text="LARRY" size={84} c={GOLD} t2={tTen + 0.4} />
    </>;
  }
  const tSell = w("f02", "selling"); const tLose = w("f02", "lose"); const tFast = w("f02", "fast"); const tHon = w("l02", "honestly");
  return <><BG c="#cfd3dc" /><Cam keys={cam([[tTwo, 960, 540, 1.0], [tLose, 1060, 560, 1.12], [16.9, 1000, 540, 1.04]])}>
    <SVG><Room wall={["#c9ccd6", "#b6bac6"]} floor={["#9a8f84", "#867b70"]} fy={860} boards id="hkb" />
      <rect x={330} y={300} width={260} height={200} fill="#e3e6ee" stroke={INK} strokeWidth={5} opacity={0.7} /><path d="M330,300 L590,500 M590,300 L330,500" stroke="#a9adb9" strokeWidth={3} />
      <g transform="translate(260,870)"><CardboardBox w={240} label="STUFF" /></g><g transform="translate(1560,870)"><CardboardBox w={200} /></g><g transform="translate(1680,870)"><CardboardBox w={160} label="MORE STUFF" /></g>
      <path d="M940,0 L940,120" stroke={INK} strokeWidth={4} /><circle cx={940} cy={138} r={18} fill="#fff9d0" stroke={INK} strokeWidth={4} />
      <Shadow x={760} y={870} rx={90} />
      <Guy id="lh2" x={760} y={feet(870, 1.2)} k={1.2} L={LARRY} cap={LCAP} talkAs="l"
        p={s < tHon ? P({ eyes: "half", mouth: "frown", lookX: 1, lookY: 1, ra: 70, re: -110, ht: 6 }) : P({ eyes: "happy", mouth: "smile", la: 100, le: -60, ra: 100, re: -60, ht: -6 })}
        rProp={s < tHon ? <g transform="translate(6,-10) scale(0.22)"><Phone /></g> : undefined} />
    </SVG></Cam>
    <Pop t={tTwo} x={330} y={170} text="2 YEARS LATER" size={74} c="#7ab8ff" rot={-5} />
    {s > tSell && <At x={1330} y={470} sc={pp(s, tSell)} r={4}><svg style={{ position: "absolute", left: -200, top: -400, overflow: "visible" }} width={400} height={800}>
      <g transform="translate(200,400) scale(1.25)"><Phone w={300}>
        <rect x={-130} y={-250} width={260} height={50} fill="#3d7bf5" /><text x={0} y={-216} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={26} fill="#fff">MARKETPLACE</text>
        <rect x={-120} y={-180} width={240} height={170} rx={10} fill="#d6f0ff" /><g transform="translate(0,-40) scale(0.5)"><JetSki /></g>
        <text x={-120} y={30} fontFamily={UI} fontWeight={900} fontSize={30} fill={INK}>JET SKI</text><text x={-120} y={66} fontFamily={UI} fontWeight={700} fontSize={22} fill="#777">barely used. no lowballs</text>
        <text x={-120} y={120} fontFamily={UI} fontWeight={900} fontSize={44} fill={GREEN}>$4,000</text>
        <rect x={-120} y={160} width={240} height={56} rx={12} fill={RED} /><text x={0} y={198} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={28} fill="#fff">FOR SALE</text>
      </Phone></g></svg></At>}
    {s > tLose && <BigMoney t={tLose + 0.3} x={1030} y={190} from={10000000} to={0} d={2} c={RED} size={92} bg="#fff" />}
    <Stamp t={tFast} x={1080} y={330} text="GONE" size={84} rot={10} />
  </>;
};
const Title: React.FC<{ a: number }> = ({ a }) => { const { s } = useSec(); const x = interpolate(s, [a, a + 2.8], [-200, 2100], clamp);
  return <>
    <SVG><Rays c1="#1d2350" c2="#252d66" cy={420} speed={4} /><MoneyRain t={a + 0.5} t2={a + 2.6} n={20} bills seed="ltt" />
      <g transform={`translate(${x},820) rotate(${s * 220})`}><Ticket w={240} /></g></SVG>
    <Pop t={a + 0.05} x={960} y={300} text="WHY LOTTERY WINNERS" size={110} />
    <Pop t={a + 0.4} x={960} y={480} text="GO BROKE" size={190} c={RED} rot={-3} />
  </>; };

// ================= REASON 1: the jackpot shrinks =================
const R1: React.FC = () => {
  const { s } = useSec(); const tHalf = w("f03", "half"); const tFive = w("f03", "five"); const tTax = w("f04", "taxes"); const tBite = w("f04", "bite"); const tThree = w("f04", "three");
  const tSpent = w("f04", "spent"); const tWait = w("l03", "wait"); const tAll = w("f03", "all");
  const cut = interpolate(s, [tHalf, tHalf + 0.9], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const bite = interpolate(s, [tBite - 0.1, tBite + 0.35], [0, 1], clamp);
  const amount = s < tFive - 0.1 ? "$10,000,000" : s < tThree - 0.1 ? "$5,000,000" : "~$3,000,000";
  const ck = s < tFive - 0.1 ? <GiantCheck id="r1a" amount={amount} W={900} cut={cut} /> : <g transform={`scale(${0.6 + 0.4 * pp(s, tFive - 0.1)})`}><GiantCheck id="r1b" amount={amount} W={900} bite={s < tThree - 0.1 ? bite : 1} /></g>;
  const larryP = s < tHalf ? P({ eyes: "happy", mouth: "grin", lookX: 1, ra: 60, re: -100 }) : s < tSpent ? P({ eyes: "wide", mouth: "o", lookX: 1, la: 20, le: -10, ra: 20, re: -10 })
    : s < tWait - 0.1 ? P({ eyes: "happy", mouth: "grin", lookX: 1, ra: 40, re: -30, la: 40, le: -30 }) : P({ la: 150, le: -120, ra: 150, re: -120, eyes: "wide", mouth: "o", lookX: 1 });
  return <><BG c="#fff2cc" /><Cam keys={cam([[19.9, 960, 540, 1.0], [tHalf, 1040, 520, 1.06], [tTax, 1000, 540, 1.0], [40.4, 980, 540, 1.05]])}>
    <SVG><rect x={-400} y={-300} width={2720} height={1180} fill="#fff2cc" /><circle cx={1150} cy={430} r={520} fill="#ffe7a3" /><rect x={-400} y={880} width={2720} height={400} fill="#f2c86a" />
      <line x1={-400} x2={2320} y1={880} y2={880} stroke={INK} strokeWidth={4} opacity={0.5} />
      <g transform={`translate(1150,430) rotate(-3)`}>{ck}</g>
      {s > tBite - 0.1 && s < tBite + 0.6 && <g transform={`translate(1560,240) scale(${pp(s, tBite - 0.1)})`}>
        <path d="M-90,-20 L90,-20 L70,10 L50,-14 L30,10 L10,-14 L-10,10 L-30,-14 L-50,10 L-70,-14Z" fill="#fff" stroke={INK} strokeWidth={5} strokeLinejoin="round" transform={`translate(0,${-30 + Math.min(1, (s - tBite + 0.1) * 4) * 30})`} />
        <path d="M-90,20 L90,20 L70,-10 L50,14 L30,-10 L10,14 L-10,-10 L-30,14 L-50,-10 L-70,14Z" fill="#fff" stroke={INK} strokeWidth={5} strokeLinejoin="round" transform={`translate(0,${30 - Math.min(1, (s - tBite + 0.1) * 4) * 30})`} /></g>}
      <Shadow x={360} y={880} rx={90} />
      <Guy id="l1" x={360} y={feet(880, 1.2)} k={1.2} L={LARRY} cap={LCAP} talkAs="l" p={larryP}
        rProp={s > tSpent && s < tWait - 0.1 ? <g transform="translate(0,30) scale(0.45)"><GroceryBag /></g> : undefined}
        lProp={s > tSpent + 0.3 && s < tWait - 0.1 ? <g transform="translate(0,30) scale(0.4)"><GroceryBag /></g> : undefined} />
      {s > tWait && [0, 1, 2].map((i) => <text key={i} x={300 + i * 70} y={interpolate(s, [tWait + i * 0.2, tWait + i * 0.2 + 0.4], [560, 500], clamp)} fontFamily={UI} fontWeight={900} fontSize={70} fill={RED} stroke={INK} strokeWidth={5} paintOrder="stroke" opacity={s > tWait + i * 0.2 ? 1 : 0}>?</text>)}
    </SVG></Cam>
    <Pop t={tAll} x={1150} y={140} text="TAKE IT ALL AT ONCE?" size={64} t2={tHalf - 0.1} />
    <Pop t={tHalf} x={1150} y={140} text="LUMP SUM ≈ HALF" size={78} c={GOLD} t2={tTax - 0.1} />
    <Stamp t={tTax} x={1150} y={140} text="TAXES" size={90} rot={-6} />
    <CardBox x={1150} y={790} w={760} t={tWait} r={-2} pad="14px 26px"><div style={{ fontWeight: 900, fontSize: 52, textAlign: "center" }}>$10M <span style={{ color: RED }}>→</span> $5M <span style={{ color: RED }}>→</span> <span style={{ color: RED }}>~$3M</span></div></CardBox>
  </>;
};

// ================= REASON 2: lifestyle =================
const R2: React.FC = () => {
  const { s } = useSec(); const tHouse = w("f05", "house"); const tCars = w("f05", "cars"); const tBoat = w("f05", "boat"); const tTag = w("f05", "price");
  const tBig = w("f06", "big"); const tProp = w("f06", "property"); const tIns = w("f06", "insurance"); const tRep = w("f06", "repairs"); const tPool = w("f06", "pool");
  const tTw = w("f06", "twenty"); const tHis = w("f07", "his"); const tEvery = w("f07", "every"); const tOnce = w("f07", "once"); const tJack = w("f07", "jackpot");
  if (s < tBig - 0.25) return <Cam keys={cam([[40.4, 960, 560, 1.12], [tHouse, 960, 540, 1.0], [tTag, 960, 560, 1.06]])}>
    <SVG><Sky c={["#8fd3ff", "#eaf7ff"]} ground="#8fcf6a" />
      <g transform="translate(-120,880)"><Tree s={1.2} /></g><g transform="translate(2040,880)"><Tree s={1.3} /></g>
      {s > tHouse && <g transform={`translate(960,880) scale(${pp(s, tHouse)})`}><Mansion /></g>}
      {s > tCars && <g transform={`translate(330,960) scale(${0.62 * pp(s, tCars)})`}><Auto kind="sport" c="#e23b3b" shine /></g>}
      {s > tCars + 0.25 && <g transform={`translate(640,1000) scale(${0.62 * pp(s, tCars + 0.25)})`}><Auto kind="sport" c="#f2b134" shine /></g>}
      {s > tBoat && <g transform={`translate(1560,900) scale(${1.1 * pp(s, tBoat)})`}><rect x={-200} y={70} width={400} height={20} fill="#555" stroke={INK} strokeWidth={4} /><circle cx={-120} cy={100} r={22} fill="#2b2a2e" stroke={INK} strokeWidth={4} /><circle cx={120} cy={100} r={22} fill="#2b2a2e" stroke={INK} strokeWidth={4} /><Boat /></g>}
      <Shadow x={1100} y={1010} rx={80} />
      <Guy id="l2" x={1100} y={feet(1010, 1.0)} k={1.0} L={LARRY} cap={LCAP} shades chain talkAs="l" p={P({ eyes: "happy", mouth: "grin", ra: 150, re: -20, la: 40, le: -100 })} />
      <Sparkle x={960} y={600} t={tHouse + 0.1} n={10} r={420} /><Sparkle x={1560} y={850} t={tBoat + 0.1} n={8} r={200} />
    </SVG>
    <Pop t={tTag} x={960} y={150} text="THE PRICE TAG IS JUST THE START" size={66} c="#ff9f8f" />
  </Cam>;
  if (s < tHis - 0.25) {
    const bills: [number, string, string, string][] = [[tProp, "PROPERTY TAX", "$38K/yr", RED], [tIns, "INSURANCE", "$26K/yr", "#3d7bf5"], [tRep, "REPAIRS", "$45K/yr", "#9b6bff"], [tPool, "POOL GUY", "$14K/yr", "#2bb3c0"]];
    return <><BG c="#ffe1d6" /><Cam keys={cam([[tBig, 960, 540, 1.0], [tTw, 960, 600, 1.05]])}>
      <SVG><rect x={-400} y={-300} width={2720} height={1700} fill="#ffe1d6" />{Array.from({ length: 9 }, (_, i) => <rect key={i} x={-400 + i * 320} y={-300} width={160} height={1700} fill="#fff" opacity={0.18} />)}
        {bills.map(([t, l, a, c], i) => s > t ? <g key={i} transform={`translate(${330 + i * 420},${interpolate(s, [t, t + 0.45], [-300, 420], { ...clamp, easing: Easing.out(Easing.back(1.3)) })}) rotate(${[-6, 4, -3, 7][i]})`}><Bill2 label={l} amt={a} c={c} w={330} /></g> : null)}
        <g transform="translate(1840,1000) scale(0.7)"><Mansion /></g>
      </SVG></Cam>
      <Pop t={tBig} x={960} y={100} text="BIG HOUSE = BIG BILLS" size={66} />
      {s > tTw && <><CardBox x={960} y={780} w={920} t={tTw - 0.1} r={-1} pad="10px 26px"><div style={{ fontWeight: 900, fontSize: 40, textAlign: "center", color: "#555" }}>LARRY'S YEARLY BILLS</div><div style={{ height: 110 }} /></CardBox>
        <BigMoney t={tTw} x={960} y={820} from={20000} to={200000} d={2.2} c={RED} size={110} suffix="+" /></>}
    </>;
  }
  const yrs = Math.max(0, Math.floor((s - tEvery + 0.3) * 2.6)); const cnt = Math.min(9, yrs);
  return <><BG c="#e9e4ff" /><Cam keys={cam([[tHis, 960, 540, 1.0], [67.8, 960, 540, 1.05]])}>
    <SVG><rect x={-400} y={-300} width={2720} height={1700} fill="#e9e4ff" /><rect x={958} y={-300} width={6} height={1700} fill={INK} opacity={0.3} />
      {Array.from({ length: cnt }, (_, i) => <g key={i} transform={`translate(${280 + (i % 3) * 200},${330 + Math.floor(i / 3) * 190}) scale(${pp(s, tEvery - 0.3 + i / 2.6)})`}>
        <rect x={-80} y={-70} width={160} height={150} rx={12} fill="#fff" stroke={INK} strokeWidth={5} /><rect x={-80} y={-70} width={160} height={40} rx={10} fill={RED} stroke={INK} strokeWidth={5} />
        <text y={-40} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={24} fill="#fff">{`YEAR ${i + 1}`}</text><text y={42} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={36} fill={RED}>-$200K</text></g>)}
      {s > tJack && <g transform={`translate(1440,520) scale(${0.55 * pp(s, tJack)}) rotate(-4)`}><GiantCheck id="r2c" amount="$3,000,000" W={760} /></g>}
    </SVG></Cam>
    <Pop t={tHis} x={480} y={150} text="SPENDING: EVERY YEAR" size={58} c="#ff9f8f" />
    <Pop t={tJack} x={1440} y={150} text="JACKPOT: ONCE" size={58} c={GREEN} />
    <Stamp t={tOnce} x={1440} y={800} text="×1" size={110} c={INK} rot={-8} />
  </>;
};

// ================= REASON 3: everyone wants some =================
const R3: React.FC = () => {
  const { s } = useSec(); const tCous = w("f08", "cousins"); const tOld = w("f08", "old"); const tGuy = w("f08", "guy"); const tLlama = w("f08", "llama"); const tHelp = w("f08", "help");
  const tHe = w("l04", "he"); const tYes = w("f09", "yes"); const tHund = w("f09", "hundred"); const tFifty = w("f09", "fifty"); const tNo = w("f09", "no");
  const crowd: [number, Look, string, string, number][] = [[tCous, COUS1, "COUSIN?", "c1", 820], [tCous + 0.4, COUS2, "COUSIN??", "c2", 1030], [tOld, FRIEND, "OLD FRIEND", "c3", 1240], [tGuy, LGUY, "LLAMA GUY", "c4", 1450]];
  const giving = s > tYes - 0.2;
  return <Cam keys={cam([[67.8, 900, 560, 1.06], [tCous, 960, 540, 1.0], [88.0, 960, 540, 1.03]])}>
    <SVG><Sky c={["#ffd59e", "#fff0d6"]} ground="#9ad17a" gy={900} />
      <g transform="translate(60,900) scale(0.75)"><Mansion /></g>
      <rect x={-400} y={900} width={2720} height={30} fill="#d9cdb4" />
      <Shadow x={440} y={910} rx={90} />
      <Guy id="l3" x={440} y={feet(910, 1.15)} k={1.15} L={LARRY} cap={LCAP} talkAs="l"
        p={s < tCous ? P({ eyes: "open", mouth: "smile", lookX: 1 }) : s < tHe - 0.1 ? P({ eyes: "wide", mouth: "o", lookX: 1, ra: 20, re: -10 }) : s < tNo ? P({ eyes: "happy", mouth: "grin", lookX: 1, ra: 150, re: -20 })
          : giving ? P({ eyes: "half", mouth: "smile", lookX: 1, ra: 90, re: -10 }) : P({ eyes: "half", mouth: "tight", lookX: 1, la: 40, le: -90, ht: 6 })} />
      {crowd.map(([t, L, , id, x], i) => { if (s < t) return null; const xx = interpolate(s, [t, t + 0.9], [x + 900, x], { ...clamp, easing: Easing.out(Easing.quad) }); const moving = s < t + 0.9;
        return <g key={id}><Shadow x={xx} y={910} rx={70} /><Guy id={id} x={xx} y={feet(910, 1.0)} k={1.0} L={L} flip cap={i === 3 ? "#2b6b3a" : undefined}
          p={walk(giving ? P({ eyes: "happy", mouth: "grin", lookX: -1, ra: 110, re: -40 }) : P({ eyes: "happy", mouth: "smile", lookX: -1, ra: 100, re: -60 }), s, moving)} /></g>; })}
      {s > tLlama && <g transform={`translate(${interpolate(s, [tLlama - 0.3, tLlama + 0.5], [2400, 1700], clamp)},910) scale(${0.95})`}><Llama /></g>}
      {s > tHe && <Sparkle x={1700} y={560} t={tHe + 0.4} n={10} r={180} />}
      {s > tHund && <FlyAway t={tHund} x={520} y={640} n={14} />}{s > tFifty && <FlyAway t={tFifty} x={520} y={640} n={10} />}
    </SVG>
    {crowd.map(([t, , label, id, x]) => <Tag2 key={id} x={x} y={500} t={t + 0.9} text={label} />)}
    <Pop t={tHelp - 0.3} x={960} y={140} text={"\"JUST A LITTLE HELP?\""} size={64} t2={tHe - 0.1} />
    <Pop t={tHe} x={1640} y={300} text="THE FUTURE!" size={64} c={GOLD} rot={4} t2={tNo - 0.2} />
    {s > tHund && <BigMoney t={tHund} x={760} y={170} to={-100000} d={0.6} c={RED} size={84} bg="#fff" />}
    {s > tFifty && <BigMoney t={tFifty} x={1300} y={300} to={-50000} d={0.5} c={RED} size={72} bg="#fff" r={4} />}
  </Cam>;
};

// ================= REASON 4: no plan =================
const R4: React.FC = () => {
  const { s } = useSec(); const tNob = w("f10", "nobody"); const tHand = w("f10", "handle"); const tRes = w("f10", "researchers"); const tWild = w("f10", "wild");
  const tBig = w("f11", "big"); const tLikely = w("f11", "likely"); const tSmall = w("f11", "small"); const tMoney = w("f11", "money"); const tDel = w("f11", "delayed");
  if (s < tBig - 0.25) {
    const items: [string, boolean, number][] = [["MATH", true, tNob], ["SCIENCE", true, tNob + 0.4], ["HISTORY", true, tNob + 0.8], ["WHAT TO DO WITH $10 MILLION", false, tHand]];
    return <><BG c="#e8dccb" /><Cam keys={cam([[88.0, 960, 540, 1.0], [tHand, 900, 500, 1.08], [tRes, 960, 540, 1.0]])}>
      <SVG><Room wall={["#f0e6d6", "#e2d4bf"]} floor={["#b98d5e", "#a67b4f"]} fy={880} boards id="r4" />
        <rect x={180} y={140} width={1160} height={560} rx={14} fill="#2f5d46" stroke="#8a5a35" strokeWidth={22} />
        {items.map(([t, ok, ti], i) => s > ti ? <g key={i} opacity={Math.min(1, (s - ti) * 3)}><text x={240} y={240 + i * 110} fontFamily={UI} fontWeight={800} fontSize={i === 3 ? 52 : 60} fill="#f4f1e6">{t}</text>
          <text x={1270} y={240 + i * 110} textAnchor="end" fontFamily={UI} fontWeight={900} fontSize={70} fill={ok ? "#9ef0b0" : "#ff8f80"}>{ok ? "✓" : "✗"}</text></g> : null)}
        <Shadow x={1610} y={880} rx={80} />
        <Guy id="f4" x={1610} y={feet(880, 1.15)} k={1.15} talkAs="f" p={s < tHand ? P({ eyes: "open", mouth: "smile", lookX: -1, la: 120, le: -20 }) : P({ eyes: "half", mouth: "flat", lookX: -1, ra: 110, re: -70, la: 110, le: -70 })} />
        {s > tRes && <g transform={`translate(1610,${feet(880, 1.15) - 258}) scale(0.9)`}><Mortarboard /></g>}
      </SVG></Cam>
      <CardBox x={760} y={810} w={840} t={tRes} r={-2} pad="14px 28px"><div style={{ fontWeight: 900, fontSize: 44, textAlign: "center" }}>STUDY: <span style={{ color: "#2bb3c0" }}>FLORIDA LOTTERY WINNERS</span></div></CardBox>
      <Stamp t={tWild} x={1250} y={680} text="WILD" size={80} c="#9b6bff" rot={8} />
    </>;
  }
  const g1 = interpolate(s, [tLikely, tLikely + 0.9], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) }); const g2 = interpolate(s, [tSmall, tSmall + 0.9], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const bar = (x: number, g: number, c: string, label: string, sub: string) => <g transform={`translate(${x},800)`}><rect x={-120} y={-420 * g} width={240} height={420 * g} fill={c} stroke={INK} strokeWidth={6} />
    <text y={60} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={44} fill={INK}>{label}</text><text y={104} textAnchor="middle" fontFamily={UI} fontWeight={800} fontSize={28} fill="#666">{sub}</text>
    {g > 0.95 && <text y={-440} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={56} fill={c} stroke={INK} strokeWidth={5} paintOrder="stroke">SAME</text>}</g>;
  return <><BG c="#eaf4ff" /><Cam keys={cam([[tBig, 960, 540, 1.0], [tMoney, 900, 540, 1.04], [108.6, 900, 540, 1.04]])}>
    <SVG><rect x={-400} y={-300} width={2720} height={1700} fill="#eaf4ff" />{Array.from({ length: 6 }, (_, i) => <line key={i} x1={200} x2={1200} y1={800 - i * 90} y2={800 - i * 90} stroke="#c9d6e6" strokeWidth={3} />)}
      <line x1={200} x2={1200} y1={800} y2={800} stroke={INK} strokeWidth={6} />
      {bar(480, g1, RED, "BIG WINS", "$50K – $150K")}{bar(920, g2, "#f2b134", "SMALL WINS", "under $1K")}
      {s > tSmall + 0.6 && <text x={700} y={560} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={110} fill={INK} opacity={pp(s, tSmall + 0.6)}>=</text>}
      {s > tDel - 0.4 && <g transform={`translate(1560,420) scale(${1.4 * pp(s, tDel - 0.4)})`}><Clock a={(s - tDel) * 1200} /></g>}
    </SVG></Cam>
    <Pop t={tBig} x={700} y={130} text="WENT BANKRUPT A FEW YEARS LATER" size={56} />
    <Stamp t={tDel + 0.2} x={1560} y={720} text="DELAYED, NOT FIXED" size={58} rot={-6} />
    <div style={{ position: "absolute", right: 40, top: 30, fontFamily: UI, fontWeight: 700, fontSize: 22, color: "#667", opacity: s > tBig ? 0.9 : 0 }}>Hankins, Hoekstra & Skiba (2011), Florida Lottery study</div>
  </>;
};

// ================= TWIST: raises =================
const Twist: React.FC = () => {
  const { s } = useSec(); const tTw = w("f12", "twist"); const tPay = w("f12", "pay"); const tEarn = w("f12", "earn"); const tSpend = w("f12", "spend"); const tStill = w("f12", "still"); const tFan = w("f12", "fancier");
  const steps = [[260, 880], [640, 780], [1020, 680], [1400, 580]] as const; const lab = ["$40K", "$55K", "$75K", "$100K"]; const toys = ["PHONE", "NEW CAR", "BIG RENT", "BOAT??"];
  const st = Math.min(3, Math.max(0, Math.floor((s - tPay + 0.2) / 0.45))); const [sx, sy] = steps[st];
  return <><BG c="#ffeacc" /><Cam keys={cam([[108.6, 960, 540, 1.0], [tPay, 980, 520, 1.0], [tStill, 1100, 520, 1.06], [121.0, 1110, 520, 1.08]])}>
    <SVG><rect x={-400} y={-300} width={2720} height={1700} fill="#ffeacc" /><Rays c1="#ffeacc" c2="#ffe0b0" cy={300} speed={2} />
      {steps.map(([x, y], i) => <g key={i}><rect x={x - 190} y={y} width={380} height={1100 - y} fill={["#b8e0c4", "#9fd8b2", "#86cfa0", "#6cc68e"][i]} stroke={INK} strokeWidth={6} />
        <text x={x - 170} y={y + 60} fontFamily={UI} fontWeight={900} fontSize={46} fill="#fff" stroke={INK} strokeWidth={5} paintOrder="stroke">{lab[i]}</text>
        {s > tEarn + i * 0.25 && <g transform={`translate(${x + 110},${y - 60}) scale(${pp(s, tEarn + i * 0.25)})`}><rect x={-90} y={-30} width={180} height={60} rx={14} fill={RED} stroke={INK} strokeWidth={5} /><text y={13} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={28} fill="#fff">{toys[i]}</text></g>}</g>)}
      <Shadow x={sx - 40} y={sy} rx={70} />
      <Guy id="ft" x={sx - 40} y={feet(sy, 1.0)} k={1.0} talkAs="f" hat={s > tFan} mono={s > tFan}
        p={s < tPay ? P({ eyes: "open", mouth: "smile", la: 40, le: -100 }) : s < tStill ? walk(P({ eyes: "happy", mouth: "grin" }), s, s < tPay + 1.4) : P({ eyes: "half", mouth: "frown", ra: 70, re: -110, lookY: 1 })}
        rProp={s > tStill - 0.1 ? <g transform="translate(6,-12) scale(0.4)"><g transform="scale(1)"><rect x={-90} y={-50} width={180} height={100} rx={14} fill="#6b4a3a" stroke={INK} strokeWidth={5} /></g></g> : undefined} />
      {s > tStill && <g transform={`translate(${sx},${sy - 220})`}><Moth t={tStill + 0.1} /></g>}
    </SVG></Cam>
    <Pop t={tTw} x={960} y={150} text="IT'S NOT JUST LOTTERY WINNERS" size={64} t2={tPay - 0.2} />
    <Pop t={tPay} x={600} y={150} text="EVERY PAY RAISE" size={74} c={GOLD} t2={tStill - 0.2} />
    <Stamp t={tStill} x={620} y={300} text="STILL BROKE" size={84} rot={-8} />
    <Pop t={tFan} x={640} y={450} text="...JUST FANCIER" size={78} c="#ffd27a" bg="rgba(43,35,51,0.9)" />
  </>;
};

// ================= SMART WINNERS =================
const Smart: React.FC = () => {
  const { s } = useSec(); const ts = [w("f14", "quiet"), w("f14", "wait"), w("f14", "planner"), w("f14", "debt"), w("f14", "invest")]; const tSlice = w("f14", "slice"); const tDo = w("f15", "do");
  const tLife = w("f15", "lifetime");
  if (s < tDo - 0.2) return <><BG c="#e4f6ea" /><Cam keys={cam([[121.0, 960, 540, 1.0], [tDo, 990, 540, 1.04]])}>
    <SVG><rect x={-400} y={-300} width={2720} height={1700} fill="#e4f6ea" />{Array.from({ length: 30 }, (_, i) => <circle key={i} cx={(i * 211) % 1920} cy={(i * 97) % 1080} r={6} fill="#bfe6cb" />)}
      {s > ts[4] && <g transform={`translate(1460,520) scale(${pp(s, ts[4])})`}><Pie r={230} frac={0.9} p={interpolate(s, [ts[4], ts[4] + 1], [0, 1], clamp)} />
        <text x={-20} y={40} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={64} fill="#fff" stroke={INK} strokeWidth={6} paintOrder="stroke">INVEST</text>
        {s > tSlice && <g transform={`translate(-150,-150) scale(${pp(s, tSlice)})`}><text textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={44} fill={GOLD} stroke={INK} strokeWidth={5} paintOrder="stroke">FUN</text></g>}</g>}
      {s > tSlice && <Sparkle x={1310} y={370} t={tSlice} n={8} r={100} />}
    </SVG></Cam>
    <CardBox x={560} y={520} w={820} t={w("f14", "smart") - 0.2} r={-2} pad="26px 40px">
      <div style={{ fontWeight: 900, fontSize: 44, marginBottom: 10 }}>WHAT SMART WINNERS DO</div>
      {["Stay quiet", "Wait before spending", "Get a real planner", "Pay off debt", "Invest most of it"].map((t, i) => <div key={i} style={{ display: "flex", gap: 18, alignItems: "center", fontWeight: 900, fontSize: 46, height: 80, opacity: s > ts[i] ? 1 : 0.12 }}>
        <div style={{ width: 52, height: 52, border: `6px solid ${INK}`, borderRadius: 10, background: s > ts[i] + 0.3 ? GREEN : "#fff", color: "#fff", textAlign: "center", lineHeight: "42px", fontSize: 38 }}>{s > ts[i] + 0.3 ? "✓" : ""}</div>{t}</div>)}
    </CardBox>
  </>;
  return <Cam keys={cam([[tDo, 960, 560, 1.08], [137.5, 960, 540, 1.0]])}>
    <SVG><Sky c={["#ff9e6b", "#ffd6a8"]} ground="#9ad17a" gy={900} /><circle cx={1500} cy={560} r={150} fill="#fff1b0" opacity={0.85} />
      <g transform="translate(260,900)"><Tree s={1.3} /></g>
      <Shadow x={840} y={910} rx={90} />
      <Guy id="lo" x={840} y={feet(910, 1.15)} k={1.15} L={LARRY} whiteHair glasses p={P({ eyes: "happy", mouth: "smile", lookX: 1, la: 40, le: -100 })} />
      <g transform={`translate(1130,910) scale(${0.75 * pp(s, tDo)})`}><Jar fill={0.85} label="INVESTED" /></g>
      {s > tLife && <Sparkle x={1130} y={700} t={tLife} n={12} r={200} />}
    </SVG>
    <Pop t={w("f15", "ten")} x={960} y={190} text="$10M THAT LASTS A LIFETIME" size={72} c={GREEN} />
  </Cam>;
};

// ================= JOKE =================
const Joke: React.FC = () => {
  const { s } = useSec(); const tSo = w("l05", "so"); const tTick = w("l05", "ticket"); const tPass = w("f16", "pass"); const tEnds = w("f16", "ends");
  const fx = interpolate(s, [tEnds + 0.2, 144.4], [1300, 2200], clamp); const walking = s > tEnds + 0.2;
  return <Cam keys={cam([[137.5, 960, 560, 1.06], [tPass, 1000, 540, 1.0], [144.1, 1000, 540, 1.03]])}>
    <SVG><Room wall={["#ffe9b8", "#f7d68a"]} floor={["#8fa0b0", "#7d8c9c"]} fy={880} id="jk" />
      <rect x={120} y={160} width={520} height={130} rx={16} fill={RED} stroke={INK} strokeWidth={6} /><text x={380} y={250} textAnchor="middle" fontFamily={UI} fontWeight={900} fontSize={76} fill="#fff" stroke={INK} strokeWidth={5} paintOrder="stroke">LOTTO</text>
      <rect x={120} y={560} width={900} height={320} fill="#d9b07a" stroke={INK} strokeWidth={6} /><rect x={120} y={540} width={900} height={30} fill="#c08a4f" stroke={INK} strokeWidth={6} />
      {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${200 + i * 90},500)`}><Ticket w={90} /></g>)}
      <Shadow x={760} y={900} rx={90} />
      <Guy id="lj" x={760} y={feet(900, 1.2)} k={1.2} L={LARRY} cap={LCAP} talkAs="l" p={P({ eyes: "happy", mouth: "grin", lookX: 1, ra: 120, re: -40 })} rProp={<g transform="translate(0,-14) scale(0.55)"><Ticket w={200} /></g>} />
      <Shadow x={fx} y={900} rx={90} />
      <Guy id="fj" x={fx} y={feet(900, 1.2)} k={1.2} talkAs="f" flip={walking}
        p={walking ? walk(P({ eyes: "happy", mouth: "smile" }), s, true) : s < tPass ? P({ eyes: "half", mouth: "flat", lookX: -1 }) : P({ eyes: "closed", mouth: "smile", lookX: -1, la: 100, le: -100 })} />
    </SVG>
    <Pop t={tTick} x={760} y={330} text="GO HALVES?" size={58} c={GOLD} t2={tPass - 0.1} />
    <Pop t={tPass} x={1300} y={330} text="NOPE." size={84} c="#ff9f8f" />
  </Cam>;
};

const SECS: [number, string, string, string][] = [[19.9, "REASON 1", "THE JACKPOT SHRINKS", "#e85d4a"], [40.4, "REASON 2", "LIFESTYLE JUMPS", "#9b6bff"], [67.8, "REASON 3", "EVERYONE WANTS SOME", "#f2b134"],
  [88.0, "REASON 4", "NO MONEY PLAN", "#2bb3c0"], [108.6, "THE TWIST", "IT'S NOT JUST THE LOTTERY", "#2fbf6a"]];

export const LotteryBroke: React.FC = () => <MouthCtx.Provider value={MOUTH}>
  <AbsoluteFill style={{ background: "#000" }}>
    <Shot id="hk" a={0} b={16.9}><Hook /></Shot>
    <Shot id="tt" a={16.9} b={19.9} inTr="zoom"><Title a={16.9} /></Shot>
    <Shot id="r1" a={19.9} b={40.4} inTr="whip" outTr="whip"><R1 /></Shot>
    <Shot id="r2" a={40.4} b={67.8} inTr="whip" outTr="whip"><R2 /></Shot>
    <Shot id="r3" a={67.8} b={88.0} inTr="whip" outTr="whip"><R3 /></Shot>
    <Shot id="r4" a={88.0} b={108.6} inTr="whip" outTr="whip"><R4 /></Shot>
    <Shot id="tw" a={108.6} b={121.0} inTr="whip" outTr="whip"><Twist /></Shot>
    <Shot id="sm" a={121.0} b={137.5} inTr="whip" outTr="whip"><Smart /></Shot>
    <Shot id="jk" a={137.5} b={144.1} inTr="whip" outTr="whip"><Joke /></Shot>
    <Shot id="en" a={144.1} b={DURATION} inTr="whip"><EndCard tLike={w("f13", "like")} tSub={w("f13", "subscribe")} tEnd={END_CARD} rays={["#f2b134", "#f5c04f"]} /></Shot>
    <SectionHUD secs={SECS} from={19.9} to={121.0} />
    <Captions WORDS={WORDS} LINES={LINES} hide={[[16.8, 19.9], [END_CARD - 0.1, 999]]} names={{ l: "LARRY" }} />
    <AbsoluteFill style={{ pointerEvents: "none", background: "radial-gradient(ellipse 80% 75% at 50% 50%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.28) 100%)" }} />
    <Audio src={staticFile("lottery-broke/mix.wav")} />
  </AbsoluteFill>
</MouthCtx.Provider>;
