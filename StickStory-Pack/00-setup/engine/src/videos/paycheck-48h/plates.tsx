// paycheck-48h painted plates: textured, hand-drawn look (wobbly displaced lines, hatching, paper/wood/plaster noise).
// Rendered ONCE to PNG (render_plates.sh, 1.6x). Canvas 2400x1400, world = px - (240,160). Windows are transparent holes
// so a live sky can sit behind them. Painted in neutral light; scenes add time-of-day grades and light pools.
import React from "react";
import { AbsoluteFill, random } from "remotion";

const OX = 240, OY = 160; const INK = "#2b2a2e";
const r = (k: string) => random(k);
const Defs: React.FC = () => <defs>
  <filter id="rough" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="2" seed="3" /><feDisplacementMap in="SourceGraphic" scale="6" /></filter>
  <filter id="grainF" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" seed="8" /><feColorMatrix type="saturate" values="0" /><feComponentTransfer><feFuncA type="table" tableValues="0 0.22" /></feComponentTransfer><feComposite in2="SourceGraphic" operator="in" /></filter>
  <filter id="woodF" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.003 0.07" numOctaves="4" seed="21" /><feColorMatrix type="matrix" values="0 0 0 0 0.25  0 0 0 0 0.15  0 0 0 0 0.08  0 0 0 1.5 -0.45" /><feComposite in2="SourceGraphic" operator="in" /></filter>
  <filter id="woodV" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.07 0.003" numOctaves="4" seed="22" /><feColorMatrix type="matrix" values="0 0 0 0 0.25  0 0 0 0 0.15  0 0 0 0 0.08  0 0 0 1.5 -0.45" /><feComposite in2="SourceGraphic" operator="in" /></filter>
  <filter id="b3"><feGaussianBlur stdDeviation="3" /></filter><filter id="b10"><feGaussianBlur stdDeviation="10" /></filter><filter id="b24" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="24" /></filter>
  <pattern id="hatch" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><line x1="0" y1="0" x2="0" y2="11" stroke={INK} strokeWidth="1.6" opacity="0.32" /></pattern>
  <pattern id="hatchL" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><line x1="0" y1="0" x2="0" y2="9" stroke="#fff" strokeWidth="1.4" opacity="0.18" /></pattern>
  <pattern id="tiles" width="120" height="60" patternUnits="userSpaceOnUse"><rect width="120" height="60" fill="#e9e6dc" /><path d="M0,0 H120 M0,0 V60" stroke="#c9c4b6" strokeWidth="4" /></pattern>
  <radialGradient id="ao" cx="50%" cy="45%" r="75%"><stop offset="55%" stopColor="#000" stopOpacity="0" /><stop offset="100%" stopColor="#000" stopOpacity="0.45" /></radialGradient>
</defs>;
const W = (children: React.ReactNode, mask?: React.ReactNode) => <AbsoluteFill><svg width={2400} height={1400}><Defs />{mask}
  <g transform={`translate(${OX},${OY})`} filter="url(#rough)">{children}</g></svg></AbsoluteFill>;
const Full: React.FC<{ fill: string; tex?: string; o?: number; mask?: string }> = ({ fill, tex = "grainF", o = 1, mask }) => <g mask={mask}><rect x={-OX} y={-OY} width={2400} height={1400} fill={fill} /><rect x={-OX} y={-OY} width={2400} height={1400} fill="#fff" filter={`url(#${tex})`} opacity={o} /></g>;
const Scratches: React.FC<{ x: number; y: number; w: number; h: number; n: number; seed: string; c?: string }> = ({ x, y, w, h, n, seed, c = "#fff" }) => <g stroke={c} strokeLinecap="round" fill="none">
  {Array.from({ length: n }, (_, i) => { const x0 = x + r(seed + "x" + i) * w, y0 = y + r(seed + "y" + i) * h, L = 20 + r(seed + "l" + i) * 90, a = (r(seed + "a" + i) - 0.5) * 0.9;
    return <path key={i} d={`M${x0},${y0} q${L / 2},${Math.sin(a) * L * 0.4 + 3} ${L},${Math.sin(a) * L}`} strokeWidth={1 + r(seed + "w" + i) * 1.6} opacity={0.18 + r(seed + "o" + i) * 0.25} />; })}</g>;
const Planks: React.FC<{ y: number; h: number; c: string; dir?: "h" | "v"; step?: number }> = ({ y, h, c, dir = "h", step = 70 }) => <g>
  <rect x={-OX} y={y} width={2400} height={h} fill={c} /><rect x={-OX} y={y} width={2400} height={h} fill="#fff" filter={`url(#${dir === "h" ? "woodF" : "woodV"})`} opacity={0.9} />
  {dir === "h" ? Array.from({ length: Math.ceil(h / step) + 1 }, (_, i) => <line key={i} x1={-OX} y1={y + i * step} x2={2400} y2={y + i * step} stroke={INK} strokeWidth={2.5} opacity={0.35} />)
    : Array.from({ length: 36 }, (_, i) => <line key={i} x1={-OX + i * step} y1={y} x2={-OX + i * step} y2={y + h} stroke={INK} strokeWidth={2.5} opacity={0.35} />)}</g>;
/** crooked floor lamp (base at bx,by), leaning by `lean` px at the top */
const Lamp: React.FC<{ bx: number; by: number; h: number; lean: number }> = ({ bx, by, h, lean }) => { const tx = bx + lean, ty = by - h;
  return <g><ellipse cx={bx} cy={by} rx={58} ry={14} fill="#2d2c30" stroke={INK} strokeWidth={4} />
    <path d={`M${bx},${by - 6} Q${bx + lean * 0.3},${by - h * 0.55} ${tx},${ty}`} stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />
    <g transform={`rotate(${lean > 0 ? 14 : -14} ${tx} ${ty})`}><path d={`M${tx - 70},${ty + 66} L${tx - 40},${ty - 8} L${tx + 40},${ty - 8} L${tx + 70},${ty + 66}Z`} fill="#e9d6a8" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M${tx - 70},${ty + 66} L${tx - 40},${ty - 8} L${tx - 18},${ty - 8} L${tx - 36},${ty + 66}Z`} fill="url(#hatch)" />
      <path d={`M${tx - 68},${ty + 66} L${tx + 68},${ty + 66}`} stroke="#c9a96a" strokeWidth={4} /></g></g>; };

// ---------- 1 nightstand, top-down ----------
export const PcNight: React.FC = () => W(<>
  <Planks y={-OY} h={1400} c="#3a3247" dir="v" step={150} />
  <rect x={1640} y={-OY} width={800} height={1400} fill="#5b6aa0" /><rect x={1640} y={-OY} width={800} height={1400} fill="#fff" filter="url(#grainF)" />
  {[[1700, -100, 1900, 500], [1760, 300, 2100, 1150], [1660, 700, 1820, 1240]].map(([a, b, c, d], i) => <path key={i} d={`M${a},${b} Q${(a + c) / 2 + 80},${(b + d) / 2} ${c},${d}`} stroke="#3c4778" strokeWidth={12} fill="none" opacity={0.55} />)}
  <rect x={226} y={52} width={1420} height={1010} rx={22} fill="#000" opacity={0.45} filter="url(#b24)" />
  <rect x={210} y={30} width={1410} height={1000} rx={20} fill="#8a6b52" stroke={INK} strokeWidth={6} />
  <rect x={210} y={30} width={1410} height={1000} rx={20} fill="#fff" filter="url(#woodF)" opacity={0.95} />
  <rect x={226} y={46} width={1378} height={968} rx={14} fill="none" stroke="#c49a76" strokeWidth={4} opacity={0.6} />
  <Scratches x={250} y={80} w={1320} h={900} n={70} seed="ns" />
  <circle cx={420} cy={250} r={62} fill="none" stroke="#5a412e" strokeWidth={5} opacity={0.35} />
  {/* coaster + water glass */}
  <circle cx={1400} cy={250} r={98} fill="#a98a62" stroke={INK} strokeWidth={4} /><circle cx={1400} cy={250} r={98} fill="url(#hatch)" opacity={0.4} />
  <circle cx={1408} cy={258} r={74} fill="#000" opacity={0.25} filter="url(#b10)" />
  <circle cx={1400} cy={250} r={72} fill="rgba(200,225,255,0.35)" stroke={INK} strokeWidth={5} /><circle cx={1400} cy={250} r={58} fill="rgba(140,180,230,0.35)" stroke="#e9f2ff" strokeWidth={2} />
  <path d="M1352,214 A60,60 0 0 1 1420,192" stroke="#fff" strokeWidth={6} fill="none" opacity={0.8} strokeLinecap="round" />
  {/* paperback */}
  <g transform="rotate(-9 520 900)"><rect x={300} y={790} width={430} height={300} rx={8} fill="#7a2f33" stroke={INK} strokeWidth={5} /><rect x={300} y={790} width={38} height={300} fill="#5c2026" stroke={INK} strokeWidth={4} />
    <rect x={380} y={840} width={260} height={18} rx={6} fill="#e8d3a6" /><rect x={380} y={872} width={180} height={12} rx={6} fill="#e8d3a6" opacity={0.7} /><rect x={300} y={790} width={430} height={300} fill="url(#hatch)" opacity={0.35} /></g>
  {/* charging cable to the phone */}
  <path d="M1080,1060 C1080,1000 1180,1010 1150,960 C1120,920 1020,960 1010,925" stroke="#e9e9ee" strokeWidth={9} fill="none" strokeLinecap="round" /><path d="M1080,1060 C1080,1000 1180,1010 1150,960 C1120,920 1020,960 1010,925" stroke={INK} strokeWidth={2} fill="none" opacity={0.5} />
  {/* moonlight from the window: soft band with mullion shadow */}
  <path d="M900,-160 L1700,-160 L1700,700 L1300,1240 L500,1240Z" fill="#cfe0ff" opacity={0.08} />
  <path d="M1250,-160 L1290,-160 L880,1240 L840,1240Z" fill="#000" opacity={0.08} />
  <rect x={-OX} y={-OY} width={2400} height={1400} fill="url(#ao)" />
</>);

// ---------- 2 bedroom, side view (window hole at 1220..1640 x 120..540) ----------
export const PcBed: React.FC = () => W(<>
  <Full fill="#8c95b2" mask="url(#winBed)" />
  <rect x={-OX} y={-OY} width={2400} height={1400} fill="url(#hatchL)" mask="url(#winBed)" opacity={0.6} />
  <Planks y={900} h={400} c="#6d5845" step={44} /><rect x={-OX} y={880} width={2400} height={24} fill="#d9d3c4" stroke={INK} strokeWidth={4} />
  {/* window frame + curtains */}
  <rect x={1210} y={110} width={440} height={440} rx={6} fill="none" stroke="#e6e0d0" strokeWidth={22} /><rect x={1210} y={110} width={440} height={440} rx={6} fill="none" stroke={INK} strokeWidth={4} />
  <line x1={1430} y1={115} x2={1430} y2={545} stroke="#e6e0d0" strokeWidth={14} /><line x1={1215} y1={330} x2={1645} y2={330} stroke="#e6e0d0" strokeWidth={14} />
  <rect x={1190} y={548} width={480} height={22} rx={4} fill="#e6e0d0" stroke={INK} strokeWidth={4} />
  <path d="M1130,80 Q1190,330 1150,600 L1060,600 Q1100,330 1060,80Z" fill="#4b5a8a" stroke={INK} strokeWidth={4} /><path d="M1730,80 Q1670,330 1710,600 L1800,600 Q1760,330 1800,80Z" fill="#4b5a8a" stroke={INK} strokeWidth={4} />
  <rect x={1030} y={66} width={800} height={16} rx={8} fill="#3a3540" />
  {/* crooked picture frame */}
  <g transform="rotate(4 870 280)"><rect x={760} y={190} width={220} height={170} fill="#efe8d6" stroke="#5b4636" strokeWidth={12} /><path d="M780,340 L840,270 L880,310 L920,250 L960,340Z" fill="#9fb3a0" stroke={INK} strokeWidth={3} /><circle cx={935} cy={225} r={12} fill="#f0d07a" /></g>
  {/* nightstand */}
  <rect x={60} y={636} width={250} height={22} rx={5} fill="#7a5a40" stroke={INK} strokeWidth={4} /><rect x={74} y={656} width={222} height={226} fill="#664a35" stroke={INK} strokeWidth={4} />
  <rect x={74} y={656} width={222} height={226} fill="#fff" filter="url(#woodF)" opacity={0.8} />
  <rect x={96} y={690} width={178} height={74} rx={4} fill="none" stroke={INK} strokeWidth={4} /><circle cx={185} cy={727} r={7} fill="#cfa86c" stroke={INK} strokeWidth={3} />
  <rect x={74} y={656} width={70} height={226} fill="url(#hatch)" />
  {/* headboard + bed */}
  <path d="M300,900 L300,470 Q300,420 350,420 L360,420 L360,900Z" fill="#6c4d36" stroke={INK} strokeWidth={5} /><rect x={300} y={420} width={60} height={480} fill="#fff" filter="url(#woodV)" opacity={0.7} />
  <rect x={350} y={664} width={1340} height={110} rx={14} fill="#e9e5dc" stroke={INK} strokeWidth={5} />
  <path d="M360,700 H1680" stroke="#c8c1b2" strokeWidth={3} strokeDasharray="10 10" />
  <rect x={340} y={772} width={1370} height={40} fill="#6c4d36" stroke={INK} strokeWidth={5} /><rect x={350} y={812} width={30} height={84} fill="#5a3f2b" stroke={INK} strokeWidth={4} /><rect x={1660} y={812} width={30} height={84} fill="#5a3f2b" stroke={INK} strokeWidth={4} />
  <rect x={340} y={812} width={1370} height={40} fill="#000" opacity={0.3} filter="url(#b10)" />
  <rect x={-OX} y={-OY} width={2400} height={1400} fill="url(#ao)" />
</>, <mask id="winBed"><rect x={-OX} y={-OY} width={2400} height={1400} fill="#fff" /><rect x={1220} y={120} width={420} height={420} fill="#000" /></mask>);

// ---------- 3 kitchen wide (window hole 780..1000 x 160..420) ----------
export const K = { fridge: [110, 190, 430, 880], stove: [470, 690], counterY: 590, micro: [790, 470, 990, 590], table: [1060, 660, 1640, 700], lamp: [1760, 900], wall: [1260, 300] };
export const PcKitchen: React.FC = () => W(<>
  <Full fill="#9aa5a0" mask="url(#winK)" />
  <rect x={-OX} y={-OY} width={2400} height={560} fill="url(#hatchL)" mask="url(#winK)" opacity={0.5} />
  <Planks y={880} h={420} c="#7a6450" step={46} /><rect x={-OX} y={866} width={2400} height={18} fill="#d8d2c2" stroke={INK} strokeWidth={3} />
  {/* window */}
  <rect x={770} y={150} width={240} height={280} rx={5} fill="none" stroke="#ece6d6" strokeWidth={18} /><rect x={770} y={150} width={240} height={280} rx={5} fill="none" stroke={INK} strokeWidth={4} />
  <line x1={890} y1={155} x2={890} y2={425} stroke="#ece6d6" strokeWidth={10} /><rect x={758} y={428} width={264} height={16} fill="#ece6d6" stroke={INK} strokeWidth={3} />
  {/* upper cabinets + hood */}
  <rect x={440} y={120} width={300} height={190} fill="#b9a57e" stroke={INK} strokeWidth={5} /><line x1={590} y1={120} x2={590} y2={310} stroke={INK} strokeWidth={4} />
  {[520, 660].map((x) => <rect key={x} x={x} y={270} width={34} height={8} rx={4} fill="#5a4a36" />)}<rect x={440} y={120} width={300} height={190} fill="#fff" filter="url(#woodV)" opacity={0.5} />
  <path d="M480,330 L680,330 L700,392 L460,392Z" fill="#8c8f96" stroke={INK} strokeWidth={5} strokeLinejoin="round" /><rect x={545} y={310} width={70} height={22} fill="#8c8f96" stroke={INK} strokeWidth={4} />
  {/* counter + stove + cabinets */}
  <rect x={420} y={590} width={600} height={30} fill="#d9d3c3" stroke={INK} strokeWidth={5} /><rect x={430} y={620} width={580} height={250} fill="#b9a57e" stroke={INK} strokeWidth={5} />
  <rect x={430} y={620} width={580} height={250} fill="#fff" filter="url(#woodV)" opacity={0.5} />
  <rect x={470} y={576} width={220} height={18} fill="#2f3035" stroke={INK} strokeWidth={4} />{[525, 635].map((x) => <ellipse key={x} cx={x} cy={584} rx={40} ry={7} fill="#1a1a1e" stroke="#55565c" strokeWidth={3} />)}
  <rect x={470} y={620} width={220} height={250} fill="#d7d8dc" stroke={INK} strokeWidth={5} /><rect x={492} y={680} width={176} height={110} rx={8} fill="#2f3035" stroke={INK} strokeWidth={4} /><rect x={500} y={650} width={160} height={10} rx={5} fill="#9a9ba1" />
  {[740, 880].map((x) => <g key={x}><rect x={x} y={650} width={120} height={190} fill="none" stroke={INK} strokeWidth={4} /><rect x={x + 50} y={670} width={20} height={6} rx={3} fill="#5a4a36" /></g>)}
  {/* microwave (clock display 905..975 x 505..535 left blank for live text) */}
  <rect x={790} y={470} width={200} height={120} rx={8} fill="#e8e6e0" stroke={INK} strokeWidth={5} /><rect x={804} y={484} width={92} height={92} rx={6} fill="#2f3035" stroke={INK} strokeWidth={3} />
  <rect x={902} y={500} width={78} height={40} rx={4} fill="#111" stroke={INK} strokeWidth={3} />{[0, 1, 2].map((i) => <rect key={i} x={910 + i * 22} y={552} width={16} height={10} rx={3} fill="#bdbab2" />)}
  {/* old fridge */}
  <rect x={124} y={206} width={320} height={690} rx={30} fill="#000" opacity={0.35} filter="url(#b24)" />
  <rect x={110} y={190} width={320} height={690} rx={30} fill="#e9e1c9" stroke={INK} strokeWidth={6} /><rect x={110} y={190} width={320} height={690} rx={30} fill="#fff" filter="url(#grainF)" />
  <line x1={114} y1={400} x2={426} y2={400} stroke={INK} strokeWidth={5} /><rect x={380} y={250} width={16} height={110} rx={8} fill="#b8b3a3" stroke={INK} strokeWidth={3} /><rect x={380} y={430} width={16} height={180} rx={8} fill="#b8b3a3" stroke={INK} strokeWidth={3} />
  <rect x={344} y={190} width={86} height={690} rx={0} fill="url(#hatch)" opacity={0.7} />
  <rect x={170} y={450} width={90} height={70} fill="#f7f3e6" stroke={INK} strokeWidth={3} transform="rotate(-5 215 485)" /><path d="M182,500 L200,470 L216,488 L230,466 L248,500Z" fill="#9fb3a0" transform="rotate(-5 215 485)" />
  {[[200, 560, "#e0483e"], [260, 600, "#3d7bf5"], [180, 640, "#f0c040"]].map(([x, y, c], i) => <circle key={i} cx={x as number} cy={y as number} r={12} fill={c as string} stroke={INK} strokeWidth={3} />)}
  {/* scratched kitchen table + chairs */}
  <g><path d="M1230,660 L1230,470 Q1330,440 1430,470 L1430,660" fill="#6f4f39" stroke={INK} strokeWidth={5} /><path d="M1260,500 L1400,500 M1260,540 L1400,540" stroke={INK} strokeWidth={4} /></g>
  <path d="M1060,700 L1640,700 L1600,660 L1100,660Z" fill="#a37a55" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  <path d="M1060,700 L1640,700 L1600,660 L1100,660Z" fill="#fff" filter="url(#woodF)" opacity={0.9} /><Scratches x={1120} y={664} w={460} h={32} n={18} seed="kt" />
  <rect x={1060} y={700} width={580} height={26} fill="#7d5a3f" stroke={INK} strokeWidth={5} />
  {[1080, 1600].map((x) => <rect key={x} x={x} y={724} width={24} height={150} fill="#6f4f39" stroke={INK} strokeWidth={4} />)}
  <rect x={1060} y={726} width={580} height={30} fill="#000" opacity={0.25} filter="url(#b10)" />
  <path d="M1690,880 L1690,700 L1790,700 L1790,880 M1680,700 L1800,700 L1800,560" fill="none" stroke="#6f4f39" strokeWidth={14} strokeLinejoin="round" />
  {/* crooked lamp + couch arm peeking in (studio geography) */}
  <Lamp bx={1850} by={880} h={560} lean={-70} />
  <path d="M2050,880 L2050,640 Q2050,600 2100,600 L2400,600 L2400,880Z" fill="#5f7a78" stroke={INK} strokeWidth={5} />
  <rect x={-OX} y={-OY} width={2400} height={1400} fill="url(#ao)" />
</>, <mask id="winK"><rect x={-OX} y={-OY} width={2400} height={1400} fill="#fff" /><rect x={780} y={160} width={220} height={260} fill="#000" /></mask>);

// ---------- 4 living room (window hole 1340..1640 x 170..470) ----------
export const PcLiving: React.FC = () => W(<>
  <Full fill="#9aa5a0" mask="url(#winL)" /><rect x={-OX} y={-OY} width={2400} height={1060} fill="url(#hatchL)" mask="url(#winL)" opacity={0.5} />
  <Planks y={880} h={420} c="#7a6450" step={46} /><rect x={-OX} y={866} width={2400} height={18} fill="#d8d2c2" stroke={INK} strokeWidth={3} />
  <ellipse cx={960} cy={960} rx={720} ry={70} fill="#8a4f45" stroke={INK} strokeWidth={4} /><ellipse cx={960} cy={960} rx={640} ry={52} fill="none" stroke="#c98d6a" strokeWidth={6} strokeDasharray="20 14" />
  <rect x={1330} y={160} width={320} height={320} rx={5} fill="none" stroke="#ece6d6" strokeWidth={20} /><rect x={1330} y={160} width={320} height={320} rx={5} fill="none" stroke={INK} strokeWidth={4} /><line x1={1490} y1={165} x2={1490} y2={475} stroke="#ece6d6" strokeWidth={12} />
  <g transform="rotate(-6 900 270)"><rect x={800} y={200} width={200} height={140} fill="#efe8d6" stroke="#5b4636" strokeWidth={12} /><circle cx={900} cy={270} r={34} fill="#e0a05a" /><path d="M820,320 Q900,290 980,320" stroke="#5f7a78" strokeWidth={8} fill="none" /></g>
  {/* secondhand couch */}
  <rect x={540} y={850} width={840} height={36} rx={10} fill="#000" opacity={0.35} filter="url(#b10)" />
  <path d="M600,640 L600,500 Q600,460 650,460 L1270,460 Q1320,460 1320,500 L1320,640Z" fill="#5f7a78" stroke={INK} strokeWidth={6} />
  <path d="M640,620 L640,520 Q640,494 670,494 L950,494 Q965,494 965,520 L965,620Z M985,620 L985,520 Q985,494 1010,494 L1260,494 Q1285,494 1285,520 L1285,620Z" fill="#6b8886" stroke={INK} strokeWidth={4} />
  <path d="M600,640 L1320,640 L1330,740 L590,740Z" fill="#6b8886" stroke={INK} strokeWidth={6} strokeLinejoin="round" /><path d="M930,642 Q960,664 990,642" stroke={INK} strokeWidth={4} fill="none" />
  <path d="M590,740 L1330,740 L1330,840 L590,840Z" fill="#54706e" stroke={INK} strokeWidth={6} /><rect x={590} y={740} width={740} height={100} fill="url(#hatch)" opacity={0.5} />
  {[[530, 600], [1310, 600]].map(([x], i) => <path key={i} d={`M${x},850 L${x},560 Q${x},520 ${x + 45},520 Q${x + 90},520 ${x + 90},560 L${x + 90},850Z`} fill="#5f7a78" stroke={INK} strokeWidth={6} />)}
  <rect x={1060} y={520} width={120} height={80} rx={10} fill="#9a7b5a" stroke={INK} strokeWidth={4} transform="rotate(8 1120 560)" /><path d="M1070,540 L1170,580 M1075,580 L1165,545" stroke="#d9cbb0" strokeWidth={10} transform="rotate(8 1120 560)" opacity={0.8} />
  {[620, 1290].map((x) => <rect key={x} x={x} y={840} width={18} height={30} fill="#3a2a1e" />)}
  <rect x={1420} y={700} width={140} height={14} rx={4} fill="#7d5a3f" stroke={INK} strokeWidth={4} /><rect x={1440} y={712} width={100} height={160} fill="#6f4f39" stroke={INK} strokeWidth={4} />
  <path d="M1470,700 L1462,640 L1518,640 L1510,700Z" fill="#c9773d" stroke={INK} strokeWidth={4} /><path d="M1490,640 Q1460,580 1480,550 Q1494,600 1490,640 M1490,640 Q1520,590 1512,560 Q1504,606 1490,640" fill="#3f8e55" stroke={INK} strokeWidth={3} />
  <Lamp bx={420} by={880} h={560} lean={80} />
  <path d="M-240,700 L60,700 L60,730 L-240,730Z" fill="#a37a55" stroke={INK} strokeWidth={5} /><rect x={30} y={730} width={24} height={150} fill="#6f4f39" stroke={INK} strokeWidth={4} />
  <rect x={-OX} y={-OY} width={2400} height={1400} fill="url(#ao)" />
</>, <mask id="winL"><rect x={-OX} y={-OY} width={2400} height={1400} fill="#fff" /><rect x={1340} y={170} width={300} height={300} fill="#000" /></mask>);

// ---------- 5 transit gate close-up ----------
export const PcGate: React.FC = () => W(<>
  <rect x={-OX} y={-OY} width={2400} height={1400} fill="url(#tiles)" /><rect x={-OX} y={-OY} width={2400} height={1400} fill="#fff" filter="url(#grainF)" />
  <rect x={-OX} y={120} width={2400} height={90} fill="#2f6f8f" stroke={INK} strokeWidth={5} /><rect x={-OX} y={210} width={2400} height={14} fill="#f0c040" />
  {[[200, 150], [1600, 150]].map(([x, y], i) => <path key={i} d={`M${x},${y + 20} h60 l-14,-14 m14,14 l-14,14`} stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" />)}
  <path d="M-240,1240 L-240,560 L560,360 L1500,360 L2400,560 L2400,1240Z" fill="#9ba3ad" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  <path d="M-240,560 L560,360 L1500,360 L2400,560" stroke="#dfe4ea" strokeWidth={10} fill="none" />
  <rect x={-OX} y={560} width={2400} height={700} fill="url(#hatch)" opacity={0.25} />
  <path d="M760,330 L1160,330 L1240,700 L680,700Z" fill="#26292f" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  <path d="M790,356 L1130,356 L1196,672 L724,672Z" fill="#f0c040" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
  <g transform="translate(960,520)" stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round">{[40, 75, 110].map((rr) => <path key={rr} d={`M${rr * 0.6},${-rr * 0.8} A${rr},${rr} 0 0 1 ${rr * 0.6},${rr * 0.8}`} />)}<circle r={12} fill={INK} /></g>
  <rect x={1300} y={300} width={360} height={260} rx={18} fill="#1d2026" stroke={INK} strokeWidth={6} />
</>);

// ---------- 6 office desk (washed-out daylight) ----------
export const PcOffice: React.FC = () => W(<>
  <Full fill="#d8d6cf" /><rect x={-OX} y={-OY} width={2400} height={120} fill="#f3f3ee" />{[-100, 500, 1100, 1700].map((x) => <rect key={x} x={x} y={-150} width={380} height={40} rx={8} fill="#fffef6" stroke="#c8c6bd" strokeWidth={3} />)}
  <rect x={-OX} y={140} width={2400} height={520} fill="#b9b6ab" stroke={INK} strokeWidth={5} /><rect x={-OX} y={140} width={2400} height={520} fill="#fff" filter="url(#grainF)" />
  <rect x={-OX} y={140} width={2400} height={24} fill="#8f8c82" stroke={INK} strokeWidth={4} />
  {[[1240, 230, -4, "#fff7b0"], [1400, 260, 5, "#cfe8ff"], [1560, 220, -2, "#ffd6d0"]].map(([x, y, a, c], i) => <g key={i} transform={`rotate(${a} ${x} ${y})`}><rect x={x as number} y={y as number} width={120} height={120} fill={c as string} stroke={INK} strokeWidth={3} />{[0, 1, 2].map((j) => <line key={j} x1={(x as number) + 16} y1={(y as number) + 30 + j * 26} x2={(x as number) + 100 - j * 18} y2={(y as number) + 30 + j * 26} stroke="#8a8a8a" strokeWidth={4} />)}<circle cx={(x as number) + 60} cy={(y as number) + 10} r={7} fill="#e0483e" /></g>)}
  <rect x={300} y={250} width={480} height={330} rx={16} fill="#2b2d33" stroke={INK} strokeWidth={6} /><rect x={322} y={272} width={436} height={270} rx={6} fill="#cfe1ee" /><rect x={322} y={272} width={436} height={40} fill="#9fb9cc" />
  {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={350} y={336 + i * 38} width={300 - (i % 3) * 60} height={14} rx={7} fill="#9fb3c2" />)}
  <rect x={510} y={580} width={60} height={70} fill="#4a4c53" stroke={INK} strokeWidth={4} /><path d="M450,660 L630,660 L610,640 L470,640Z" fill="#4a4c53" stroke={INK} strokeWidth={4} />
  <path d="M-240,640 L2400,640 L2400,1240 L-240,1240Z" fill="#e7e2d6" stroke={INK} strokeWidth={6} /><rect x={-OX} y={640} width={2400} height={600} fill="#fff" filter="url(#grainF)" />
  <path d="M-240,780 L2400,780" stroke={INK} strokeWidth={5} /><rect x={-OX} y={780} width={2400} height={500} fill="#cfc8b8" /><rect x={-OX} y={780} width={2400} height={500} fill="url(#hatch)" opacity={0.4} />
  <path d="M260,700 L700,700 L716,742 L244,742Z" fill="#3a3c43" stroke={INK} strokeWidth={4} />{Array.from({ length: 24 }, (_, i) => <rect key={i} x={262 + (i % 12) * 36} y={706 + Math.floor(i / 12) * 16} width={28} height={11} rx={2} fill="#5b5e66" />)}
  <g transform="translate(1660,560)"><path d="M0,90 L-8,20 L80,20 L72,90Z" fill="#c9773d" stroke={INK} strokeWidth={4} /><path d="M36,20 Q-10,-60 10,-110 Q36,-50 36,20 M36,20 Q40,-90 76,-120 Q80,-50 36,20 M36,20 Q90,-30 120,-50 Q90,0 36,20" fill="#6aa06a" stroke={INK} strokeWidth={3} /></g>
  <g transform="translate(160,600)"><rect x={0} y={0} width={70} height={84} rx={8} fill="#f4f4f4" stroke={INK} strokeWidth={4} /><path d="M70,18 Q98,20 96,44 Q94,64 70,62" stroke={INK} strokeWidth={6} fill="none" /></g>
</>);

// ---------- 7 grocery checkout ----------
export const PcStore: React.FC = () => W(<>
  <Full fill="#e3e0d6" />{[-200, 360, 920, 1480, 2040].map((x, i) => <g key={x} opacity={0.55}><rect x={x} y={60} width={500} height={460} fill="#c9c3b2" stroke={INK} strokeWidth={4} />
    {[0, 1, 2].map((rw) => <g key={rw}><rect x={x} y={160 + rw * 130} width={500} height={10} fill="#8f8a7c" />{Array.from({ length: 9 }, (_, j) => <rect key={j} x={x + 10 + j * 54} y={100 + rw * 130} width={42} height={60} rx={4} fill={["#e0483e", "#f0c040", "#3d7bf5", "#2fae5f", "#e9e9ee", "#d9a23a"][(i + j + rw) % 6]} />)}</g>)}</g>)}
  <rect x={-OX} y={-OY} width={2400} height={180} fill="#f4f4ef" /><rect x={-OX} y={-OY} width={2400} height={1400} fill="#fff" opacity={0.25} />
  <path d="M-240,620 L2400,620 L2400,1240 L-240,1240Z" fill="#b8bcc3" stroke={INK} strokeWidth={6} /><rect x={-OX} y={620} width={2400} height={620} fill="url(#hatch)" opacity={0.25} />
  <path d="M-240,640 L860,640 L860,780 L-240,780Z" fill="#2a2b30" stroke={INK} strokeWidth={5} />
  <path d="M880,640 L1200,640 L1200,780 L880,780Z" fill="#3c4048" stroke={INK} strokeWidth={5} /><rect x={910} y={668} width={260} height={84} rx={8} fill="#5a1d20" stroke={INK} strokeWidth={4} />
  <path d="M1220,640 L2400,640 L2400,780 L1220,780Z" fill="#cfd3d9" stroke={INK} strokeWidth={5} />
  <rect x={1420} y={260} width={22} height={380} fill="#55585f" stroke={INK} strokeWidth={4} /><rect x={1320} y={180} width={260} height={170} rx={12} fill="#2b2d33" stroke={INK} strokeWidth={6} /><rect x={1338} y={198} width={224} height={134} rx={6} fill="#1d3a2b" />
</>);

// ---------- 8 restaurant booth (amber) ----------
export const PcRest: React.FC = () => W(<>
  <Full fill="#8a5a3c" /><rect x={-OX} y={420} width={2400} height={500} fill="#5f3a26" /><rect x={-OX} y={420} width={2400} height={500} fill="#fff" filter="url(#woodV)" opacity={0.6} />
  <rect x={-OX} y={410} width={2400} height={18} fill="#c79a62" stroke={INK} strokeWidth={4} />
  <rect x={160} y={90} width={300} height={240} rx={4} fill="none" stroke="#e8d6b0" strokeWidth={16} /><rect x={176} y={106} width={268} height={208} fill="#20243a" /><rect x={1460} y={100} width={260} height={200} fill="#e8d6b0" stroke="#5b4636" strokeWidth={12} />
  <path d="M1500,270 Q1560,200 1600,240 Q1640,180 1690,260Z" fill="#c98d6a" opacity={0.7} />
  {[640, 1280].map((x) => <g key={x}><line x1={x} y1={-160} x2={x} y2={90} stroke={INK} strokeWidth={4} /><path d={`M${x - 70},150 L${x - 40},90 L${x + 40},90 L${x + 70},150Z`} fill="#c9773d" stroke={INK} strokeWidth={5} /><ellipse cx={x} cy={150} rx={70} ry={10} fill="#ffd28a" stroke={INK} strokeWidth={3} /></g>)}
  {/* booth back (tufted) */}
  <path d="M140,860 L140,420 Q140,370 200,370 L1720,370 Q1780,370 1780,420 L1780,860Z" fill="#7a2626" stroke={INK} strokeWidth={6} />
  {Array.from({ length: 4 }, (_, row) => Array.from({ length: 10 }, (_, i) => <circle key={`${row}${i}`} cx={250 + i * 150 + (row % 2) * 75} cy={430 + row * 95} r={6} fill="#4a1414" />))}
  <path d="M140,600 L1780,600" stroke="#5c1a1a" strokeWidth={4} opacity={0.6} /><rect x={140} y={370} width={1640} height={490} fill="url(#hatch)" opacity={0.25} />
  {/* table */}
  <path d="M120,780 L1800,780 L1880,880 L40,880Z" fill="#7a4e30" stroke={INK} strokeWidth={6} strokeLinejoin="round" /><path d="M120,780 L1800,780 L1880,880 L40,880Z" fill="#fff" filter="url(#woodF)" opacity={0.85} />
  <rect x={40} y={880} width={1840} height={40} fill="#5a3620" stroke={INK} strokeWidth={6} /><rect x={-OX} y={920} width={2400} height={400} fill="#2a1a12" />
  {[[620, 830], [1300, 830]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y} rx={150} ry={34} fill="#f3eee2" stroke={INK} strokeWidth={5} /><ellipse cx={x} cy={y - 4} rx={96} ry={20} fill="#e6dcc6" /><path d={`M${x - 60},${y - 8} q30,-22 60,-4 q30,-20 54,2`} stroke="#d98a3a" strokeWidth={14} fill="none" strokeLinecap="round" /></g>)}
  <g transform="translate(960,800)"><path d="M-70,20 L-56,-24 L56,-24 L70,20Z" fill="#b58a52" stroke={INK} strokeWidth={4} />{[-30, 0, 30].map((x) => <ellipse key={x} cx={x} cy={-28} rx={24} ry={14} fill="#e7b66e" stroke={INK} strokeWidth={3} />)}</g>
</>);

// ---------- 9 rainy street at night ----------
export const PcStreet: React.FC = () => W(<>
  <Full fill="#3d4466" />
  {[[-240, 60, 520], [300, -60, 460], [780, 120, 420], [1220, -20, 520], [1760, 80, 640]].map(([x, y, w], i) => <g key={i}><rect x={x} y={y} width={w} height={800} fill={["#2d3350", "#353b5c", "#2a2f4a", "#30365a", "#272c45"][i]} stroke={INK} strokeWidth={5} />
    {Array.from({ length: 12 }, (_, j) => { const on = r(`sw${i}${j}`) > 0.45; return <rect key={j} x={x + 40 + (j % 3) * (w - 80) / 3} y={y + 60 + Math.floor(j / 3) * 130} width={(w - 80) / 3 - 30} height={80} fill={on ? "#f3c56b" : "#1f2338"} stroke={INK} strokeWidth={3} opacity={on ? 0.85 : 1} />; })}</g>)}
  {/* restaurant door with warm spill (left) */}
  <rect x={120} y={430} width={300} height={400} fill="#f6c27a" stroke={INK} strokeWidth={6} /><rect x={150} y={460} width={110} height={200} fill="#ffe2a8" /><rect x={290} y={460} width={110} height={200} fill="#ffe2a8" />
  <path d="M90,420 L450,420 L480,370 L60,370Z" fill="#7a2626" stroke={INK} strokeWidth={5} />{Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${60 + i * 60},370 L${90 + i * 60},420`} stroke="#c94a3a" strokeWidth={14} />)}
  <rect x={-OX} y={820} width={2400} height={30} fill="#6a6f86" stroke={INK} strokeWidth={5} />
  <rect x={-OX} y={850} width={2400} height={450} fill="#4a5070" /><rect x={-OX} y={850} width={2400} height={450} fill="#fff" filter="url(#grainF)" />
  {Array.from({ length: 14 }, (_, i) => <line key={i} x1={-OX + i * 200} y1={850} x2={-OX + i * 200 - 120} y2={1300} stroke={INK} strokeWidth={3} opacity={0.4} />)}
  <path d="M120,850 L420,850 L520,1240 L20,1240Z" fill="#f6c27a" opacity={0.16} />
  {/* street lamp */}
  <rect x={1490} y={120} width={20} height={720} fill="#22253a" stroke={INK} strokeWidth={4} /><path d="M1500,130 Q1540,90 1600,110" stroke="#22253a" strokeWidth={14} fill="none" /><path d="M1570,110 L1640,110 L1625,140 L1585,140Z" fill="#ffe2a8" stroke={INK} strokeWidth={4} />
  {Array.from({ length: 9 }, (_, i) => <rect key={i} x={1560 + (i % 3) * 10 - 20} y={900 + i * 34} width={60} height={6} rx={3} fill="#ffe2a8" opacity={0.25 - i * 0.02} />)}
</>);

// ---------- 10 car interior (window hole 150..1250 x 120..640) ----------
export const PcCar: React.FC = () => W(<>
  <g mask="url(#winC)"><rect x={-OX} y={-OY} width={2400} height={1400} fill="#272a36" /><rect x={-OX} y={-OY} width={2400} height={1400} fill="#fff" filter="url(#grainF)" opacity={0.7} /></g>
  <path d="M150,640 L150,220 Q150,120 260,120 L1080,120 Q1180,120 1250,220 L1250,640Z" fill="none" stroke="#14151c" strokeWidth={34} strokeLinejoin="round" />
  <path d="M150,640 L150,220 Q150,120 260,120 L1080,120 Q1180,120 1250,220 L1250,640Z" fill="none" stroke={INK} strokeWidth={5} />
  <path d="M-240,640 L1500,640 L1600,1240 L-240,1240Z" fill="#3a3d4a" stroke={INK} strokeWidth={6} /><rect x={-OX} y={640} width={1840} height={600} fill="url(#hatch)" opacity={0.4} />
  <path d="M120,760 L1200,760 Q1240,760 1240,800 L1240,820 L120,820Z" fill="#4a4e5c" stroke={INK} strokeWidth={5} /><rect x={980} y={700} width={140} height={26} rx={13} fill="#22242c" stroke="#5d6170" strokeWidth={3} />
  <path d="M1380,1240 L1380,380 Q1380,300 1470,300 L1760,300 Q1840,300 1850,380 L1900,1240Z" fill="#2f3240" stroke={INK} strokeWidth={6} /><path d="M1450,300 L1450,220 Q1450,180 1500,180 L1700,180 Q1750,180 1750,220 L1750,300" fill="#2f3240" stroke={INK} strokeWidth={6} />
  {[1520, 1650].map((x) => <line key={x} x1={x} y1={450} x2={x} y2={1240} stroke="#232633" strokeWidth={5} />)}
</>, <mask id="winC"><rect x={-OX} y={-OY} width={2400} height={1400} fill="#fff" /><path d="M150,640 L150,220 Q150,120 260,120 L1080,120 Q1180,120 1250,220 L1250,640Z" fill="#000" /></mask>);

// ---------- 11 kitchen table top-down ----------
export const PcTable: React.FC = () => W(<>
  <Planks y={-OY} h={1400} c="#9c7452" step={170} />
  <Scratches x={-200} y={-120} w={2300} h={1300} n={160} seed="tt" /><Scratches x={-200} y={-120} w={2300} h={1300} n={40} seed="td" c="#3a2618" />
  {[[1640, 160, 70], [260, 880, 62]].map(([x, y, rr], i) => <circle key={i} cx={x} cy={y} r={rr} fill="none" stroke="#5a3b26" strokeWidth={6} opacity={0.3} />)}
  {[[700, 120], [1500, 960], [380, 300]].map(([x, y], i) => <g key={i} fill="#d9b88a" opacity={0.8}><circle cx={x} cy={y} r={4} /><circle cx={x + 14} cy={y + 8} r={3} /></g>)}
  <rect x={-OX} y={-OY} width={2400} height={1400} fill="url(#ao)" />
</>);

// ---------- 12 open fridge interior, front view ----------
export const PcFridgeIn: React.FC = () => W(<>
  <Full fill="#7a8494" /><Planks y={900} h={400} c="#6a5644" step={46} />
  <rect x={300} y={-60} width={980} height={1010} rx={30} fill="#e9e1c9" stroke={INK} strokeWidth={8} />
  <rect x={340} y={-20} width={900} height={930} rx={16} fill="#f4f8fb" stroke={INK} strokeWidth={5} /><rect x={340} y={-20} width={900} height={930} rx={16} fill="#fff" filter="url(#grainF)" />
  <path d="M340,-20 L420,40 L420,860 L340,910Z M1240,-20 L1160,40 L1160,860 L1240,910Z" fill="#dde6ee" stroke={INK} strokeWidth={4} />
  <rect x={680} y={10} width={220} height={22} rx={11} fill="#fffbe0" stroke={INK} strokeWidth={3} />
  {[380, 690].map((y) => <g key={y}><path d={`M420,${y} L1160,${y} L1240,${y + 26} L340,${y + 26}Z`} fill="rgba(200,230,250,0.55)" stroke={INK} strokeWidth={4} /><path d={`M346,${y + 26} L1234,${y + 26}`} stroke="#fff" strokeWidth={3} /></g>)}
  <rect x={420} y={860} width={740} height={50} fill="#d4dde6" stroke={INK} strokeWidth={4} />
  {/* condiments on top shelf */}
  {[[480, 380, 50, 120, "#e0483e"], [550, 380, 44, 100, "#f0c040"], [640, 380, 60, 140, "#2fae5f"]].map(([x, y, w, h, c], i) => <g key={i}><rect x={x as number} y={(y as number) - (h as number)} width={w as number} height={h as number} rx={10} fill={c as string} stroke={INK} strokeWidth={4} /><rect x={(x as number) + 8} y={(y as number) - (h as number) - 18} width={(w as number) - 16} height={20} rx={4} fill="#eee" stroke={INK} strokeWidth={3} /></g>)}
  {/* open door at left (inside of the door, shelves with bottles) */}
  <path d="M-200,-80 L290,-40 L290,960 L-200,1040Z" fill="#e9e1c9" stroke={INK} strokeWidth={6} /><path d="M-160,-30 L250,0 L250,920 L-160,980Z" fill="#f2efe4" stroke={INK} strokeWidth={4} />
  {[260, 560, 820].map((y) => <path key={y} d={`M-160,${y + 30} L250,${y} L250,${y + 50} L-160,${y + 84}Z`} fill="#d8e2ea" stroke={INK} strokeWidth={4} />)}
  {[[-60, 250, "#cfe8ff"], [40, 245, "#fff2b0"], [140, 238, "#ffd6d0"]].map(([x, y, c], i) => <rect key={i} x={x as number} y={(y as number) - 120} width={60} height={130} rx={14} fill={c as string} stroke={INK} strokeWidth={4} />)}
</>);

// ---------- paper grain (overlay texture) ----------
export const PcGrain: React.FC = () => <AbsoluteFill style={{ background: "#fff" }}><svg width={2400} height={1400}>
  <filter id="g1" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="5" /><feColorMatrix type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.42  0 0 0 0 0.38  0 0 0 0.55 0" /></filter>
  <filter id="g2" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.02" numOctaves="3" seed="9" /><feColorMatrix type="matrix" values="0 0 0 0 0.5  0 0 0 0 0.46  0 0 0 0 0.4  0 0 0 0.35 0" /></filter>
  <rect width={2400} height={1400} filter="url(#g1)" /><rect width={2400} height={1400} filter="url(#g2)" />
  {Array.from({ length: 260 }, (_, i) => { const x = r(`fx${i}`) * 2400, y = r(`fy${i}`) * 1400, a = r(`fa${i}`) * 6.28, L = 6 + r(`fl${i}`) * 22;
    return <line key={i} x1={x} y1={y} x2={x + Math.cos(a) * L} y2={y + Math.sin(a) * L} stroke="#8a8172" strokeWidth={0.8} opacity={0.35} />; })}
</svg></AbsoluteFill>;
