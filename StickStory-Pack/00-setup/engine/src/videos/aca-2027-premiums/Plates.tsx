// "Linda & Tom's Bakery" plates. Rendered ONCE to PNG (render_plates.sh). Canvas 2400x1400; world = px - 240 / py - 160.
// Layers: Street (far, through the window) · Wall (window hole, sign, corkboard, calendar frame, lamps) · Back (shelves with bread,
// coffee machine) · Counter (front counter, glass pastry window, register, props) · Fg (out-of-focus bread basket + plant).
import React from "react";
import { AbsoluteFill, random } from "remotion";
const OX = 240, OY = 160;
const W = (children: React.ReactNode) => <AbsoluteFill><svg width={2400} height={1400}><g transform={`translate(${OX},${OY})`}>{children}</g></svg></AbsoluteFill>;
const INK = "#2a1a12";
const r = (k: string) => random(k);
export const WIN = { x: 60, y: 110, w: 500, h: 430 };

// ---------- far: morning street seen through the window ----------
export const PlateStreet: React.FC = () => W(<>
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#9cc8ef" /><stop offset="60%" stopColor="#d9e6f2" /><stop offset="100%" stopColor="#f6dcc0" /></linearGradient>
    <radialGradient id="sun" cx="0.2" cy="0.1" r="0.6"><stop offset="0%" stopColor="#fff6dc" stopOpacity="0.95" /><stop offset="100%" stopColor="#fff6dc" stopOpacity="0" /></radialGradient>
    <filter id="brick" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.05 0.2" numOctaves="2" seed="3" /><feColorMatrix type="matrix" values="0 0 0 0 0.3  0 0 0 0 0.12  0 0 0 0 0.08  0 0 0 0.5 0" /><feComposite in2="SourceGraphic" operator="in" /></filter>
    <filter id="soft"><feGaussianBlur stdDeviation="2.2" /></filter><filter id="soft6"><feGaussianBlur stdDeviation="6" /></filter>
  </defs>
  <rect x={-OX} y={-OY} width={2400} height={1400} fill="url(#sky)" />
  <rect x={-OX} y={-OY} width={1400} height={900} fill="url(#sun)" />
  {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={-100 + i * 260 + r(`cl${i}`) * 80} cy={20 + r(`cy${i}`) * 90} rx={110 + r(`cr${i}`) * 60} ry={26} fill="#fff" opacity={0.7} filter="url(#soft6)" />)}
  <g filter="url(#soft)">
    {/* far skyline */}
    {Array.from({ length: 14 }, (_, i) => { const x = -220 + i * 92, h = 160 + r(`fs${i}`) * 180; return <rect key={i} x={x} y={330 - h} width={86} height={h + 300} fill={i % 2 ? "#9fb0c4" : "#a9b8ca"} />; })}
    {/* opposite street: brick houses with shop fronts */}
    {Array.from({ length: 6 }, (_, i) => { const x = -230 + i * 230, top = 150 + r(`bh${i}`) * 70; const col = ["#b5573f", "#c98a56", "#8d5a4a", "#d0a47a", "#a8493a", "#7f6a5c"][i];
      return <g key={i}><rect x={x} y={top} width={222} height={700} fill={col} /><rect x={x} y={top} width={222} height={700} fill="#fff" filter="url(#brick)" />
        <rect x={x - 4} y={top - 14} width={230} height={18} fill="#3b2a22" />
        {[0, 1].map((row) => [0, 1, 2].map((c) => <g key={`${row}${c}`}><rect x={x + 22 + c * 66} y={top + 36 + row * 92} width={44} height={62} fill={r(`wl${i}${row}${c}`) > 0.6 ? "#ffe3a3" : "#40566e"} stroke="#f3eadc" strokeWidth={5} /><rect x={x + 22 + c * 66} y={top + 36 + row * 92} width={44} height={18} fill="#fff" opacity={0.18} /></g>))}
        <rect x={x + 14} y={top + 240} width={194} height={120} fill="#2d3c4c" /><path d={`M${x + 6},${top + 232} L${x + 216},${top + 232} L${x + 226},${top + 268} L${x - 4},${top + 268}Z`} fill={["#2f7d5a", "#c0392b", "#2c5d8a", "#d68a2b", "#3d7a8a", "#8a3d6b"][i]} />
        {Array.from({ length: 7 }, (_, j) => <path key={j} d={`M${x - 4 + j * 33},${top + 268} l16,10 l16,-10`} fill="#fff" opacity={0.25} />)}</g>; })}
    {/* sidewalk, street, lamp, tree */}
    <rect x={-OX} y={590} width={2400} height={60} fill="#b9b2a8" /><rect x={-OX} y={650} width={2400} height={500} fill="#5d5f66" />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-200 + i * 180} y={700} width={90} height={8} fill="#e8e2c8" opacity={0.7} />)}
    <g transform="translate(330,0)"><rect x={-5} y={300} width={10} height={300} fill="#22303d" /><path d="M-30,300 L30,300 L18,270 L-18,270Z" fill="#22303d" /><circle cx={0} cy={288} r={9} fill="#fff4c4" /></g>
    <g transform="translate(120,0)"><rect x={-9} y={420} width={18} height={180} fill="#5a3d2b" /><circle cx={0} cy={400} r={70} fill="#5f8f4e" /><circle cx={-40} cy={430} r={50} fill="#6fa35a" /><circle cx={44} cy={428} r={52} fill="#557f45" /></g>
  </g>
</>);

// ---------- wall: plaster + tile wainscot, window hole, painted sign, pendant lamps, corkboard, calendar frame ----------
export const PlateWall: React.FC = () => W(<>
  <defs>
    <filter id="plaster" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" seed="7" /><feColorMatrix type="saturate" values="0" /><feComponentTransfer><feFuncA type="table" tableValues="0 0.13" /></feComponentTransfer><feComposite in2="SourceGraphic" operator="in" /></filter>
    <filter id="cork" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.35" numOctaves="3" seed="2" /><feColorMatrix type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.28  0 0 0 0 0.12  0 0 0 0.9 0" /><feComposite in2="SourceGraphic" operator="in" /></filter>
    <radialGradient id="wallg" cx="38%" cy="30%" r="80%"><stop offset="0%" stopColor="#fbe7c8" /><stop offset="55%" stopColor="#efcf9f" /><stop offset="100%" stopColor="#b88a58" /></radialGradient>
    <linearGradient id="tile" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#9fc2a6" /><stop offset="100%" stopColor="#6f957a" /></linearGradient>
    <linearGradient id="wood" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#8a5a35" /><stop offset="100%" stopColor="#4e2f1a" /></linearGradient>
    <mask id="win"><rect x={-OX} y={-OY} width={2400} height={1400} fill="#fff" /><rect x={WIN.x} y={WIN.y} width={WIN.w} height={WIN.h} rx={6} fill="#000" /></mask>
    <filter id="b6"><feGaussianBlur stdDeviation="6" /></filter><filter id="b18"><feGaussianBlur stdDeviation="18" /></filter>
    <radialGradient id="ao" cx="50%" cy="45%" r="72%"><stop offset="62%" stopColor="#000" stopOpacity="0" /><stop offset="100%" stopColor="#2a1206" stopOpacity="0.5" /></radialGradient>
  </defs>
  <g mask="url(#win)">
    <rect x={-OX} y={-OY} width={2400} height={1400} fill="url(#wallg)" />
    <rect x={-OX} y={-OY} width={2400} height={1400} fill="#fff" filter="url(#plaster)" />
    {/* tile wainscot */}
    <rect x={-OX} y={560} width={2400} height={700} fill="url(#tile)" />
    {Array.from({ length: 9 }, (_, row) => Array.from({ length: 30 }, (_, c) => <rect key={`${row}-${c}`} x={-OX + c * 84 + (row % 2) * 42} y={566 + row * 40} width={80} height={36} rx={4} fill="#fff" opacity={0.07 + r(`t${row}${c}`) * 0.06} stroke="#56785f" strokeWidth={2} />))}
    <rect x={-OX} y={548} width={2400} height={16} fill="#6b4a2e" stroke={INK} strokeWidth={3} />
    {/* painted sign */}
    <g transform="translate(960,92)">
      <path d="M-330,40 Q0,-40 330,40" id="arc" fill="none" />
      <text fontFamily="Kalam" fontWeight={700} fontSize={64} fill="#7a3b1e" textAnchor="middle" letterSpacing={2}><textPath href="#arc" startOffset="50%">Linda &amp; Tom's</textPath></text>
      <text x={0} y={92} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={26} letterSpacing={9} fill="#a0562d">BAKERY · EST. 1998</text>
      <path d="M-160,112 L-24,112 M24,112 L160,112" stroke="#a0562d" strokeWidth={4} /><circle cx={0} cy={112} r={6} fill="#a0562d" />
    </g>
    {/* corkboard */}
    <g transform="translate(1380,170)">
      <rect x={-14} y={-14} width={368} height={328} rx={8} fill="url(#wood)" stroke={INK} strokeWidth={5} />
      <rect x={0} y={0} width={340} height={300} fill="#c49a62" /><rect x={0} y={0} width={340} height={300} fill="#fff" filter="url(#cork)" />
      <g transform="rotate(-6 40 60)"><rect x={14} y={24} width={110} height={130} fill="#fff" stroke="#00000022" /><rect x={22} y={32} width={94} height={88} fill="#7fb4d8" /><circle cx={50} cy={60} r={14} fill="#f2c18a" /><circle cx={86} cy={64} r={14} fill="#e8b07a" /><path d="M30,120 Q50,86 70,120 M66,120 Q86,88 106,120" fill="#c0392b" /><circle cx={69} cy={28} r={6} fill="#e74c3c" /></g>
      <g transform="rotate(5 280 250)"><rect x={232} y={196} width={96} height={84} fill="#fff59a" /><path d="M244,220 h70 M244,236 h60 M244,252 h66" stroke="#9a8a40" strokeWidth={4} /><circle cx={280} cy={200} r={6} fill="#2e86de" /></g>
      <g transform="rotate(3 290 60)"><rect x={244} y={18} width={86} height={110} fill="#fdfdfd" /><text x={287} y={50} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={16} fill="#555">RYE</text><path d="M256,64 h62 M256,78 h50 M256,92 h58 M256,106 h40" stroke="#bbb" strokeWidth={3} /><circle cx={287} cy={22} r={6} fill="#27ae60" /></g>
    </g>
    {/* calendar backing + nail */}
    <g transform="translate(1770,184)"><rect x={6} y={10} width={196} height={260} fill="#000" opacity={0.25} filter="url(#b6)" /><circle cx={98} cy={-6} r={5} fill="#555" /><path d="M98,-6 L40,22 M98,-6 L156,22" stroke="#444" strokeWidth={2} /></g>
    {/* window frame, sill + herbs */}
    <rect x={WIN.x - 18} y={WIN.y - 18} width={WIN.w + 36} height={WIN.h + 36} rx={10} fill="none" stroke="url(#wood)" strokeWidth={36} />
    <line x1={WIN.x + WIN.w / 2} y1={WIN.y} x2={WIN.x + WIN.w / 2} y2={WIN.y + WIN.h} stroke="url(#wood)" strokeWidth={16} />
    <line x1={WIN.x} y1={WIN.y + WIN.h * 0.45} x2={WIN.x + WIN.w} y2={WIN.y + WIN.h * 0.45} stroke="url(#wood)" strokeWidth={14} />
    <rect x={WIN.x - 40} y={WIN.y + WIN.h + 8} width={WIN.w + 80} height={26} rx={5} fill="#7a4e2c" stroke={INK} strokeWidth={4} />
    {[0, 1, 2].map((i) => <g key={i} transform={`translate(${WIN.x + 70 + i * 160},${WIN.y + WIN.h + 8})`}><path d="M-26,0 L-20,-44 L20,-44 L26,0Z" fill={["#c96f45", "#d9a066", "#b35c3c"][i]} stroke={INK} strokeWidth={3} />{Array.from({ length: 7 }, (_, j) => <ellipse key={j} cx={-18 + j * 6} cy={-56 - (j % 3) * 10} rx={7} ry={15} fill={["#4f9a52", "#3d8445", "#66b06a"][j % 3]} transform={`rotate(${-30 + j * 10} ${-18 + j * 6} ${-56})`} />)}</g>)}
    {/* painted window lettering shadow on wall + AO */}
    <rect x={-OX} y={-OY} width={2400} height={1400} fill="url(#ao)" />
  </g>
  <rect x={WIN.x} y={WIN.y} width={WIN.w} height={WIN.h} fill="#fff" opacity={0.06} />
  <path d={`M${WIN.x},${WIN.y} L${WIN.x + 170},${WIN.y} L${WIN.x},${WIN.y + 200}Z`} fill="#fff" opacity={0.1} />
  {/* pendant lamps (cords from the top) */}
  {[560, 1330].map((x) => <g key={x}><line x1={x} y1={-OY} x2={x} y2={170} stroke="#2b2b2b" strokeWidth={4} /><path d={`M${x - 70},236 Q${x - 60},170 ${x},168 Q${x + 60},170 ${x + 70},236 Z`} fill="#2f4b3c" stroke={INK} strokeWidth={5} /><path d={`M${x - 52},220 Q${x - 40},182 ${x - 10},176`} stroke="#5f8a72" strokeWidth={6} fill="none" strokeLinecap="round" /><ellipse cx={x} cy={238} rx={58} ry={10} fill="#ffe6a8" /></g>)}
</>);

// ---------- back: shelf unit with bread behind the counter, coffee machine ----------
export const PlateBack: React.FC = () => W(<>
  <defs>
    <linearGradient id="sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8a5a35" /><stop offset="100%" stopColor="#5a3820" /></linearGradient>
    <radialGradient id="loaf" cx="40%" cy="30%" r="80%"><stop offset="0%" stopColor="#f0b866" /><stop offset="60%" stopColor="#c47a32" /><stop offset="100%" stopColor="#7d4516" /></radialGradient>
    <linearGradient id="chrome" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#6f7680" /><stop offset="40%" stopColor="#e8edf2" /><stop offset="100%" stopColor="#59606a" /></linearGradient>
    <filter id="b5"><feGaussianBlur stdDeviation="5" /></filter>
  </defs>
  {/* shelf unit */}
  <rect x={-OX} y={590} width={2400} height={140} fill="#4a2e1a" />
  {[600, 664].map((y) => <g key={y}><rect x={-OX} y={y} width={2400} height={12} fill="url(#sh)" stroke={INK} strokeWidth={3} /><rect x={-OX} y={y + 12} width={2400} height={8} fill="#000" opacity={0.3} filter="url(#b5)" /></g>)}
  {/* baskets with bread on the upper shelf */}
  {Array.from({ length: 11 }, (_, i) => { const x = -180 + i * 210; const kind = i % 3;
    return <g key={i} transform={`translate(${x},600)`}>
      <path d="M-70,0 L70,0 L58,-34 L-58,-34Z" fill="#b07a45" stroke={INK} strokeWidth={3} />{[0, 1, 2, 3].map((j) => <path key={j} d={`M-62,${-8 - j * 7} L62,${-8 - j * 7}`} stroke="#8a5a30" strokeWidth={2} />)}
      {kind === 0 && [-34, 0, 34].map((dx) => <ellipse key={dx} cx={dx} cy={-44} rx={30} ry={22} fill="url(#loaf)" stroke={INK} strokeWidth={3} />)}
      {kind === 1 && [-20, 14].map((dx, j) => <g key={dx} transform={`translate(${dx},-60) rotate(${-60 + j * 18})`}><rect x={-12} y={-62} width={24} height={124} rx={12} fill="url(#loaf)" stroke={INK} strokeWidth={3} />{[-34, -10, 14, 38].map((yy) => <path key={yy} d={`M-8,${yy} l14,-10`} stroke="#fbe1a8" strokeWidth={3} />)}</g>)}
      {kind === 2 && [-36, 0, 36].map((dx) => <path key={dx} d={`M${dx - 30},-36 Q${dx},-80 ${dx + 30},-36 Q${dx},-46 ${dx - 30},-36Z`} fill="url(#loaf)" stroke={INK} strokeWidth={3} />)}
    </g>; })}
  {/* lower shelf: jars + cake boxes */}
  {Array.from({ length: 16 }, (_, i) => { const x = -200 + i * 150; return i % 2 ? <g key={i}><rect x={x - 26} y={624} width={52} height={40} rx={8} fill="#f4ead8" opacity={0.85} stroke={INK} strokeWidth={2.5} /><rect x={x - 26} y={618} width={52} height={10} rx={3} fill={["#c0392b", "#2e86de", "#27ae60"][i % 3]} /></g>
    : <g key={i}><rect x={x - 40} y={630} width={80} height={34} fill="#fff" stroke={INK} strokeWidth={2.5} /><path d={`M${x - 40},640 h80`} stroke="#e8a0b4" strokeWidth={6} /></g>; })}
  {/* coffee machine on the back counter (right) */}
  <g transform="translate(1560,600)">
    <rect x={-80} y={-150} width={160} height={150} rx={12} fill="url(#chrome)" stroke={INK} strokeWidth={5} />
    <rect x={-66} y={-136} width={132} height={40} rx={6} fill="#2a2f36" /><circle cx={-40} cy={-116} r={9} fill="#ff6b4a" /><circle cx={0} cy={-116} r={9} fill="#76d17a" /><circle cx={40} cy={-116} r={9} fill="#ffd166" />
    <rect x={-50} y={-86} width={30} height={30} rx={4} fill="#3b4048" /><rect x={20} y={-86} width={30} height={30} rx={4} fill="#3b4048" />
    <rect x={-44} y={-30} width={22} height={26} rx={3} fill="#fff" stroke={INK} strokeWidth={3} /><rect x={24} y={-30} width={22} height={26} rx={3} fill="#fff" stroke={INK} strokeWidth={3} />
  </g>
</>);

// ---------- front counter: wood top, plank front with glass pastry window, register, cake dome, tip jar ----------
export const PlateCounter: React.FC = () => W(<>
  <defs>
    <filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.006 0.12" numOctaves="4" seed="5" /><feColorMatrix type="matrix" values="0 0 0 0 0.3  0 0 0 0 0.17  0 0 0 0 0.08  0 0 0 1.4 -0.45" /><feComposite in2="SourceGraphic" operator="in" /></filter>
    <linearGradient id="ctop" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#d9a874" /><stop offset="100%" stopColor="#b07c4a" /></linearGradient>
    <linearGradient id="cfront" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#7a4a28" /><stop offset="100%" stopColor="#3b2112" /></linearGradient>
    <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#fff" stopOpacity="0.32" /><stop offset="30%" stopColor="#fff" stopOpacity="0.04" /><stop offset="55%" stopColor="#fff" stopOpacity="0.14" /><stop offset="65%" stopColor="#fff" stopOpacity="0.02" /></linearGradient>
    <linearGradient id="reg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#c9d2dc" /><stop offset="100%" stopColor="#6c7784" /></linearGradient>
    <radialGradient id="pastry" cx="40%" cy="30%" r="80%"><stop offset="0%" stopColor="#ffd58a" /><stop offset="70%" stopColor="#d08a3a" /><stop offset="100%" stopColor="#8a4d1a" /></radialGradient>
    <filter id="b4"><feGaussianBlur stdDeviation="4" /></filter>
  </defs>
  {/* top */}
  <path d={`M${-OX},712 L${2400 - OX},712 L${2400 - OX},744 L${-OX},744Z`} fill="url(#ctop)" stroke={INK} strokeWidth={5} />
  <path d={`M${-OX},712 L${2400 - OX},712 L${2400 - OX},744 L${-OX},744Z`} fill="#fff" filter="url(#grain)" opacity={0.6} />
  <rect x={-OX} y={714} width={2400} height={4} fill="#fff" opacity={0.35} />
  {/* front planks */}
  <rect x={-OX} y={744} width={2400} height={500} fill="url(#cfront)" stroke={INK} strokeWidth={5} />
  {Array.from({ length: 26 }, (_, i) => <g key={i}><line x1={-OX + i * 96} y1={744} x2={-OX + i * 96} y2={1244} stroke="#2a160a" strokeWidth={4} /><rect x={-OX + i * 96 + 4} y={744} width={10} height={500} fill="#fff" opacity={0.05} /></g>)}
  <rect x={-OX} y={744} width={2400} height={500} fill="#fff" filter="url(#grain)" opacity={0.25} />
  <rect x={-OX} y={744} width={2400} height={14} fill="#000" opacity={0.35} />
  {/* glass pastry window */}
  <g>
    <rect x={300} y={776} width={720} height={200} rx={10} fill="#2b1a10" stroke={INK} strokeWidth={6} />
    <rect x={312} y={788} width={696} height={176} rx={6} fill="#3e2617" />
    <rect x={312} y={872} width={696} height={8} fill="#c8c8c8" />
    {Array.from({ length: 9 }, (_, i) => <g key={`t${i}`} transform={`translate(${352 + i * 76},866)`}><path d="M-28,0 Q-30,-38 0,-40 Q30,-38 28,0Z" fill="url(#pastry)" stroke={INK} strokeWidth={3} /><path d="M-18,-12 Q0,-26 18,-12" stroke="#ffe7b0" strokeWidth={3} fill="none" /></g>)}
    {Array.from({ length: 8 }, (_, i) => <g key={`b${i}`} transform={`translate(${390 + i * 80},952)`}><circle r={26} fill={["#f6c6d4", "#fbe3a1", "#c7884a"][i % 3]} stroke={INK} strokeWidth={3} /><circle r={8} fill="#3e2617" opacity={i % 3 === 1 ? 0 : 0.5} /></g>)}
    <rect x={312} y={788} width={696} height={176} rx={6} fill="url(#glass)" />
    <rect x={312} y={788} width={696} height={10} fill="#ffe6a8" opacity={0.5} />
  </g>
  {/* chalk price board on the front, right */}
  <g transform="translate(1320,790)"><rect x={0} y={0} width={300} height={170} rx={8} fill="#2a2f2b" stroke="#6b4a2e" strokeWidth={12} /><text x={150} y={52} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={34} fill="#f4f1e8">FRESH TODAY</text><text x={30} y={100} fontFamily="Kalam" fontWeight={700} fontSize={26} fill="#f8d77a">Sourdough</text><text x={270} y={100} textAnchor="end" fontFamily="Kalam" fontWeight={700} fontSize={26} fill="#f4f1e8">$7</text><text x={30} y={140} fontFamily="Kalam" fontWeight={700} fontSize={26} fill="#f8d77a">Croissant</text><text x={270} y={140} textAnchor="end" fontFamily="Kalam" fontWeight={700} fontSize={26} fill="#f4f1e8">$4</text></g>
  {/* register (right) */}
  <g transform="translate(1540,712)">
    <rect x={-6} y={-6} width={200} height={10} fill="#000" opacity={0.35} filter="url(#b4)" />
    <path d="M0,0 L190,0 L176,-56 L14,-56Z" fill="url(#reg)" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={34 + (i % 4) * 32} y={-48 + Math.floor(i / 4) * 14} width={24} height={10} rx={2} fill="#eef2f6" stroke={INK} strokeWidth={1.5} />)}
    <rect x={40} y={-110} width={110} height={52} rx={6} fill="#4c5560" stroke={INK} strokeWidth={5} /><rect x={50} y={-100} width={90} height={32} rx={4} fill="#1d2a22" />
    <text x={95} y={-77} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={20} fill="#7dff9a">$11.00</text>
  </g>
  {/* cake dome (left) */}
  <g transform="translate(470,712)"><rect x={-70} y={-10} width={140} height={10} rx={4} fill="#e9e9e9" stroke={INK} strokeWidth={3} /><path d="M-56,-10 L-56,-50 Q-56,-62 -44,-62 L44,-62 Q56,-62 56,-50 L56,-10Z" fill="#f3d1dc" stroke={INK} strokeWidth={3} /><path d="M-56,-40 Q-40,-30 -28,-40 Q-14,-30 0,-40 Q14,-30 28,-40 Q42,-30 56,-40" stroke="#fff" strokeWidth={6} fill="none" /><circle cx={0} cy={-70} r={9} fill="#e74c3c" stroke={INK} strokeWidth={2} />
    <path d="M-66,-10 L-66,-90 Q-66,-130 0,-132 Q66,-130 66,-90 L66,-10" fill="#fff" opacity={0.18} stroke="#ffffff" strokeOpacity={0.6} strokeWidth={4} /><path d="M-46,-96 Q-40,-118 -14,-122" stroke="#fff" strokeWidth={6} opacity={0.7} fill="none" strokeLinecap="round" /></g>
  {/* tip jar (between them) */}
  <g transform="translate(975,712)"><path d="M-26,0 L-30,-62 L30,-62 L26,0Z" fill="#dff2ff" opacity={0.45} stroke={INK} strokeWidth={3} /><rect x={-22} y={-26} width={44} height={22} fill="#7bc47f" opacity={0.85} /><rect x={-34} y={-70} width={68} height={10} rx={3} fill="#b07a45" stroke={INK} strokeWidth={2} /><text x={0} y={-36} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={15} fill="#2a1a12">TIPS</text></g>
</>);

// ---------- foreground: out-of-focus bread basket (bottom-left) + hanging ivy (top-right) ----------
export const PlateFg: React.FC = () => W(<>
  <defs><filter id="fgb" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="11" /></filter><radialGradient id="fl" cx="40%" cy="30%" r="80%"><stop offset="0%" stopColor="#f0b866" /><stop offset="70%" stopColor="#b56c28" /><stop offset="100%" stopColor="#6d3a12" /></radialGradient></defs>
  <g filter="url(#fgb)">
    <path d="M-240,1240 L240,1240 L200,1060 L-200,1060Z" fill="#8a5a30" />
    <ellipse cx={-80} cy={1040} rx={120} ry={70} fill="url(#fl)" /><ellipse cx={110} cy={1030} rx={110} ry={64} fill="url(#fl)" />
  </g>
</>);
