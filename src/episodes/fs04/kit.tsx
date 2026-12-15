// FINN STICKS #4 "FREEDOM." – sets & props (all code-drawn)
import React from 'react';
import {OUT} from '../../finnsticks/characters';
import {Rain} from '../../finnsticks/kit';
import {SUB_FONT, TITLE_FONT} from '../../lib/theme';

export const GOLD = '#f2c14e';
const HAND = TITLE_FONT; // marker-style handwriting

/** Talking side character: a book with a face (Boss, HR, Nora, Manager). Feet at (x, y). */
export const BookPerson: React.FC<{
  x: number;
  y: number;
  s?: number;
  color: string;
  spine?: string;
  frame: number;
  talk?: number;
  mood?: 'neutral' | 'cold' | 'worried' | 'happy' | 'surprised';
  facing?: 1 | -1;
  tie?: string;
  glasses?: boolean;
  bun?: boolean;
  sitting?: boolean;
  arm?: number; // front arm angle (deg, 0 = down)
  look?: number; // -1..1 pupils
  w?: number; // body width factor
}> = ({x, y, s = 1, color, spine = '#f5efe0', frame, talk = 0, mood = 'neutral', facing = 1, tie, glasses, bun, sitting, arm = 10, look = 0, w = 1}) => {
  const bw = 150 * w;
  const bh = 280;
  const breath = Math.sin(frame / 22) * 3;
  const top = -bh - (sitting ? 20 : 110) + breath;
  const blink = frame % 150 > 145;
  const brow = {neutral: 0, cold: 8, worried: -10, happy: -4, surprised: -16}[mood];
  return (
    <g transform={`translate(${x} ${y}) scale(${s * facing} ${s})`}>
      <ellipse cx={0} cy={4} rx={bw * 0.6} ry={12} fill="#000" opacity={0.22} />
      {!sitting &&
        [-1, 1].map((sd) => <path key={sd} d={`M ${sd * bw * 0.2} -120 L ${sd * bw * 0.22} -8`} stroke={OUT} strokeWidth={16} strokeLinecap="round" />)}
      {!sitting && [-1, 1].map((sd) => <ellipse key={`f${sd}`} cx={sd * bw * 0.22 + sd * 10} cy={-6} rx={26} ry={12} fill="#2b2333" />)}
      {/* body */}
      <rect x={-bw / 2} y={top} width={bw} height={bh} rx={14} fill={color} stroke={OUT} strokeWidth={7} />
      <rect x={bw / 2 - 8} y={top + 6} width={16} height={bh - 12} fill={spine} stroke={OUT} strokeWidth={4} />
      <rect x={-bw / 2 + 8} y={top + 10} width={bw - 30} height={26} fill="#ffffff" opacity={0.12} rx={8} />
      {bun && <circle cx={-10} cy={top - 22} r={30} fill={color} stroke={OUT} strokeWidth={6} />}
      {/* face */}
      {[-1, 1].map((sd) => (
        <g key={sd}>
          {blink ? (
            <path d={`M ${sd * 30 - 12} ${top + 92} L ${sd * 30 + 12} ${top + 92}`} stroke={OUT} strokeWidth={5} />
          ) : (
            <ellipse cx={sd * 30 + look * 6} cy={top + 92} rx={10} ry={mood === 'surprised' ? 17 : 14} fill={OUT} />
          )}
          <path d={`M ${sd * 30 - 16} ${top + 66 + (sd > 0 ? brow : -brow) * 0.4 - (mood === 'worried' ? sd * 4 : 0)} L ${sd * 30 + 16} ${top + 66 - (sd > 0 ? brow : -brow) * 0.4 + (mood === 'worried' ? sd * 4 : 0)}`} stroke={OUT} strokeWidth={6} strokeLinecap="round" />
          {glasses && <circle cx={sd * 30} cy={top + 92} r={22} fill="none" stroke={OUT} strokeWidth={4} />}
        </g>
      ))}
      {glasses && <path d={`M -8 ${top + 92} L 8 ${top + 92}`} stroke={OUT} strokeWidth={4} />}
      {talk > 0.05 ? (
        <ellipse cx={0} cy={top + 140} rx={18} ry={4 + talk * 14} fill="#3a1d24" stroke={OUT} strokeWidth={4} />
      ) : mood === 'happy' ? (
        <path d={`M -22 ${top + 134} Q 0 ${top + 156} 22 ${top + 134}`} stroke={OUT} strokeWidth={6} fill="none" strokeLinecap="round" />
      ) : mood === 'worried' ? (
        <path d={`M -18 ${top + 146} Q 0 ${top + 134} 18 ${top + 146}`} stroke={OUT} strokeWidth={6} fill="none" strokeLinecap="round" />
      ) : (
        <path d={`M -18 ${top + 140} L 18 ${top + 140}`} stroke={OUT} strokeWidth={6} strokeLinecap="round" />
      )}
      {tie && (
        <g>
          <path d={`M -14 ${top + 176} L 14 ${top + 176} L 8 ${top + 192} L -8 ${top + 192} Z`} fill={tie} stroke={OUT} strokeWidth={3} />
          <path d={`M -8 ${top + 192} L 8 ${top + 192} L 16 ${top + 262} L 0 ${top + 280} L -16 ${top + 262} Z`} fill={tie} stroke={OUT} strokeWidth={3} />
        </g>
      )}
      {/* arms */}
      <g transform={`translate(${-bw / 2 + 4} ${top + 160}) rotate(${8})`}>
        <path d="M 0 0 L 0 100" stroke={OUT} strokeWidth={14} strokeLinecap="round" />
        <circle cx={0} cy={108} r={16} fill="#f4f1ea" stroke={OUT} strokeWidth={5} />
      </g>
      <g transform={`translate(${bw / 2 - 4} ${top + 160}) rotate(${-arm})`}>
        <path d="M 0 0 L 0 100" stroke={OUT} strokeWidth={14} strokeLinecap="round" />
        <circle cx={0} cy={108} r={16} fill="#f4f1ea" stroke={OUT} strokeWidth={5} />
      </g>
    </g>
  );
};

/** Gold birdcage. part 'back' = floor ring + back bars (dim); 'front' = front bars + dome, door can swing open. */
export const Cage: React.FC<{x: number; y: number; w?: number; h?: number; part: 'back' | 'front'; open?: number; glow?: number}> = ({x, y, w = 420, h = 640, part, open = 0, glow = 0}) => {
  const n = 9;
  const bars = Array.from({length: n}, (_, i) => -w / 2 + (i * w) / (n - 1));
  const domeTop = -h - w * 0.28;
  const doorL = -w * 0.18;
  const doorR = w * 0.18;
  return (
    <g transform={`translate(${x} ${y})`}>
      {part === 'back' ? (
        <g opacity={0.55}>
          {bars.map((bx, i) => (
            <path key={i} d={`M ${bx * 0.8} 0 L ${bx * 0.8} ${-h + 20} Q ${bx * 0.5} ${domeTop + 30} 0 ${domeTop + 20}`} stroke="#9a7a2a" strokeWidth={6} fill="none" />
          ))}
          <ellipse cx={0} cy={-4} rx={w * 0.55} ry={26} fill="#2a2418" stroke="#9a7a2a" strokeWidth={6} />
        </g>
      ) : (
        <g>
          {glow > 0 && <ellipse cx={0} cy={-h / 2} rx={w * 0.7} ry={h * 0.7} fill={GOLD} opacity={0.08 * glow} />}
          {bars.map((bx, i) =>
            bx > doorL - 1 && bx < doorR + 1 && open > 0 ? null : (
              <path key={i} d={`M ${bx} 0 L ${bx} ${-h} Q ${bx * 0.7} ${domeTop + 10} 0 ${domeTop}`} stroke={GOLD} strokeWidth={9} fill="none" strokeLinecap="round" />
            ),
          )}
          {[-h * 0.33, -h * 0.66, -h].map((yy, i) => (
            <path key={i} d={`M ${-w / 2} ${yy} L ${w / 2} ${yy}`} stroke={GOLD} strokeWidth={7} opacity={0.9} />
          ))}
          <ellipse cx={0} cy={0} rx={w * 0.56} ry={22} fill="none" stroke={GOLD} strokeWidth={10} />
          <circle cx={0} cy={domeTop - 18} r={22} fill="none" stroke={GOLD} strokeWidth={8} />
          {/* door: swings outward (towards camera, to the right) */}
          {open > 0 && (
            <g transform={`translate(${doorR} 0) scale(${Math.cos(open * 1.4)} 1)`}>
              {[0, 1, 2].map((i) => (
                <path key={i} d={`M ${-(i * (doorR - doorL)) / 2} 0 L ${-(i * (doorR - doorL)) / 2} ${-h}`} stroke={GOLD} strokeWidth={9} strokeLinecap="round" />
              ))}
              <path d={`M 0 ${-h * 0.5} L ${-(doorR - doorL)} ${-h * 0.5} M 0 ${-h} L ${-(doorR - doorL)} ${-h}`} stroke={GOLD} strokeWidth={7} />
            </g>
          )}
          {/* stroke outline for readability */}
          <ellipse cx={0} cy={0} rx={w * 0.56} ry={22} fill="none" stroke={OUT} strokeWidth={2} opacity={0.6} />
        </g>
      )}
    </g>
  );
};

/** Office desk with monitor (inside a cage). Desk top at y-260. */
export const CageDesk: React.FC<{x: number; y: number; s?: number; screen?: string; frame: number}> = ({x, y, s = 1, screen = '#3a6fd8', frame}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-170} y={-270} width={340} height={22} rx={6} fill="#6b5a48" stroke={OUT} strokeWidth={5} />
    <rect x={-160} y={-248} width={16} height={248} fill="#4a3d31" />
    <rect x={144} y={-248} width={16} height={248} fill="#4a3d31" />
    <rect x={-20} y={-420} width={170} height={120} rx={8} fill="#1d2333" stroke={OUT} strokeWidth={5} />
    <rect x={-10} y={-410} width={150} height={100} fill={screen} opacity={0.85} />
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={2} y={-398 + i * 22} width={40 + ((i * 37 + Math.floor(frame / 6) * 13) % 90)} height={8} fill="#d8e4ff" opacity={0.8} />
    ))}
    <rect x={56} y={-300} width={24} height={30} fill={OUT} />
  </g>
);

/** The golden-cage office: everyone works inside a birdcage. Finn's cage is at x=960 (front row). */
export const CageOffice: React.FC<{frame: number; red?: number; light?: number}> = ({frame, red = 0, light = 1}) => {
  const back = [220, 620, 1300, 1700];
  const colors = ['#7aa6c2', '#c98a8a', '#9bb27a', '#b59ad0'];
  return (
    <g>
      <defs>
        <linearGradient id="co-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2c3440" />
          <stop offset="1" stopColor="#465061" />
        </linearGradient>
      </defs>
      <rect x={-800} y={-400} width={3600} height={1400} fill="url(#co-wall)" />
      {/* big windows: grey city */}
      {Array.from({length: 6}).map((_, i) => (
        <g key={i}>
          <rect x={-300 + i * 460} y={60} width={380} height={330} fill="#7d8796" stroke="#252a33" strokeWidth={10} />
          {[0, 1, 2].map((j) => (
            <rect key={j} x={-280 + i * 460 + j * 120} y={210 - ((i + j) % 3) * 50} width={90} height={200} fill="#5c6572" />
          ))}
        </g>
      ))}
      {/* fluorescent strips */}
      {Array.from({length: 5}).map((_, i) => (
        <rect key={i} x={-100 + i * 480} y={-10} width={300} height={16} rx={8} fill="#e8f4ff" opacity={(0.7 + 0.3 * Math.sin(frame / (3 + i))) * light} />
      ))}
      <rect x={-800} y={890} width={3600} height={400} fill="#3b3f48" />
      <rect x={-800} y={890} width={3600} height={8} fill="#22252c" />
      {/* back row of caged coworkers */}
      {back.map((bx, i) => (
        <g key={bx} transform={`translate(${bx} 760) scale(0.62)`}>
          <Cage x={0} y={0} part="back" w={400} h={600} />
          <CageDesk x={40} y={0} frame={frame + i * 17} />
          <BookPerson x={-60} y={0} s={0.95} color={colors[i]} frame={frame + i * 31} sitting look={0.8} arm={60 + Math.sin(frame / 3 + i) * 10} />
          <Cage x={0} y={0} part="front" w={400} h={600} />
        </g>
      ))}
      {red > 0 && <rect x={-800} y={-400} width={3600} height={1400} fill="#c00018" opacity={0.25 * red} />}
    </g>
  );
};

/** Gold chain from Finn's wrist to the desk leg, with a "PAYCHECK" tag. */
export const PayChain: React.FC<{x1: number; y1: number; x2: number; y2: number; broken?: number; frame: number}> = ({x1, y1, x2, y2, broken = 0, frame}) => {
  const n = 12;
  const sag = 70;
  const links = Array.from({length: n + 1}, (_, i) => {
    const t = i / n;
    const fall = broken * Math.max(0, t - 0.0) * 400;
    return {x: x1 + (x2 - x1) * t, y: Math.min(y2 + 10, y1 + (y2 - y1) * t + Math.sin(Math.PI * t) * sag + fall)};
  });
  const mid = links[Math.floor(n / 2)];
  return (
    <g>
      {links.map((l, i) => (
        <ellipse key={i} cx={l.x} cy={l.y} rx={13} ry={8} fill="none" stroke={GOLD} strokeWidth={5} transform={`rotate(${i % 2 ? 90 : 0} ${l.x} ${l.y})`} />
      ))}
      <g transform={`translate(${mid.x} ${mid.y + 26}) rotate(${Math.sin(frame / 20) * 6})`}>
        <rect x={-70} y={0} width={140} height={44} rx={8} fill="#f6e7b8" stroke={OUT} strokeWidth={4} />
        <text x={0} y={32} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={32} fill="#5a3a06">PAYCHECK</text>
      </g>
    </g>
  );
};

/** HR glass meeting room, 10:00. Table top at y=700, wall clock. */
export const GlassRoom: React.FC<{frame: number; red?: number; clock?: string}> = ({frame, red = 0, clock = '10:00'}) => (
  <g>
    <rect x={-800} y={-400} width={3600} height={1400} fill="#cfd7df" />
    <rect x={-800} y={-400} width={3600} height={1400} fill="#c00018" opacity={0.55 * red} />
    {/* glass panels */}
    {Array.from({length: 7}).map((_, i) => (
      <g key={i}>
        <rect x={-200 + i * 360} y={-200} width={340} height={1100} fill="#e6f1f8" opacity={0.35} stroke="#9fb0bd" strokeWidth={6} />
        <path d={`M ${-160 + i * 360} -100 L ${-60 + i * 360} -200`} stroke="#ffffff" strokeWidth={14} opacity={0.4} />
      </g>
    ))}
    <rect x={-800} y={890} width={3600} height={400} fill="#8a939e" />
    {/* clock */}
    <g transform="translate(1520 220)">
      <circle r={70} fill="#f8f8f4" stroke={OUT} strokeWidth={7} />
      <path d="M 0 0 L 0 -50" stroke={OUT} strokeWidth={7} strokeLinecap="round" />
      <path d={`M 0 0 L ${36 * Math.sin(((frame % 60) / 60) * 0.2 - 1.05)} ${-36 * Math.cos(-1.05)}`} stroke={OUT} strokeWidth={8} strokeLinecap="round" />
      <path d={`M 0 0 L ${56 * Math.sin((frame / 30) * (Math.PI / 30))} ${-56 * Math.cos((frame / 30) * (Math.PI / 30))}`} stroke="#d1001c" strokeWidth={3} />
      <text x={0} y={110} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={40} fill="#4a525c">{clock}</text>
    </g>
    {/* table */}
    <rect x={560} y={690} width={820} height={30} rx={10} fill="#f0f2f4" stroke={OUT} strokeWidth={6} />
    <rect x={940} y={720} width={40} height={180} fill="#9aa3ad" stroke={OUT} strokeWidth={4} />
  </g>
);

/** Laundromat at night: washers with spinning drums, a rainy window, buzzing tube light. */
export const Laundromat: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <rect x={-800} y={-400} width={3600} height={1400} fill="#1d2a33" />
    <rect x={-800} y={-400} width={3600} height={560} fill="#25343f" />
    <g>
      <rect x={1300} y={90} width={520} height={330} fill="#0c1220" stroke="#0a0d12" strokeWidth={12} />
      <Rain x={1300} y={90} w={520} h={330} frame={frame} n={30} color="#7d9cc4" />
      <rect x={1300} y={90} width={520} height={330} fill="none" stroke="#3a4a58" strokeWidth={10} />
      <text x={1560} y={150} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={56} fill="#ff4a8a" opacity={0.65 + 0.35 * Math.sin(frame / 4)} transform="scale(-1 1) translate(-3120 0)">
        OPEN 24H
      </text>
    </g>
    <rect x={200} y={-20} width={700} height={18} rx={9} fill="#dff6ff" opacity={frame % 97 < 3 ? 0.2 : 0.85} />
    <rect x={-800} y={890} width={3600} height={400} fill="#4b5a63" />
    {Array.from({length: 22}).map((_, i) => (
      <rect key={i} x={-800 + i * 170} y={890} width={170} height={400} fill={i % 2 ? '#56656e' : '#4b5a63'} />
    ))}
    {[-160, 220, 600].map((wx, i) => (
      <g key={wx} transform={`translate(${wx} 470)`}>
        <rect x={0} y={0} width={340} height={420} rx={16} fill="#e9edf0" stroke={OUT} strokeWidth={7} />
        <rect x={0} y={0} width={340} height={70} rx={12} fill="#cfd6dc" stroke={OUT} strokeWidth={5} />
        <circle cx={260} cy={36} r={12} fill={i === 1 ? '#5ad15a' : '#d14a4a'} />
        <circle cx={170} cy={240} r={120} fill="#2a3a48" stroke={OUT} strokeWidth={8} />
        <g transform={`translate(170 240) rotate(${(frame * (6 + i * 2)) % 360})`}>
          <path d="M -80 0 Q -40 -60 0 -20 Q 40 30 80 0 Q 40 70 0 40 Q -50 20 -80 0" fill={['#d36a8a', '#6aa3d3', '#d3b36a'][i]} opacity={0.85} />
        </g>
        <circle cx={170} cy={240} r={120} fill="#bfe6ff" opacity={0.18} />
        <path d="M 100 170 Q 130 150 160 150" stroke="#fff" strokeWidth={8} opacity={0.5} fill="none" />
      </g>
    ))}
    {/* folding table + bench */}
    <rect x={1080} y={700} width={560} height={26} rx={8} fill="#c9b79a" stroke={OUT} strokeWidth={6} />
    <rect x={1100} y={726} width={16} height={170} fill="#6d6152" />
    <rect x={1604} y={726} width={16} height={170} fill="#6d6152" />
  </g>
);

/** Napkin with the maths (insert). stage 0 list, 1 + division, 2 + key & motto. */
export const Napkin: React.FC<{x: number; y: number; s?: number; write: number; stage: number; costs?: number}> = ({x, y, s = 1, write, stage, costs = 2000}) => {
  const rows: [string, string][] = [
    ['RENT', '$900'],
    ['FOOD', '$350'],
    ['BUS', '$100'],
    ['PHONE', '$50'],
    ['OTHER', '$600'],
  ];
  const shown = Math.floor(write * (rows.length + 1.01));
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(-3)`}>
      <rect x={-420} y={-360} width={840} height={760} fill="#fbf8f1" stroke="#cfc6b4" strokeWidth={4} />
      {Array.from({length: 8}).map((_, i) => (
        <path key={i} d={`M -420 ${-360 + i * 100} L 420 ${-360 + i * 100}`} stroke="#efe8da" strokeWidth={3} />
      ))}
      <text x={-360} y={-280} fontFamily={HAND} fontSize={60} fill="#2a3a7a">
        WHAT I NEED / MONTH
      </text>
      {rows.slice(0, shown).map(([k, v], i) => (
        <g key={k}>
          <text x={-360} y={-200 + i * 62} fontFamily={HAND} fontSize={48} fill="#2a3a7a">{k}</text>
          <text x={60} y={-200 + i * 62} fontFamily={HAND} fontSize={48} fill="#2a3a7a" textAnchor="end">{v}</text>
        </g>
      ))}
      {shown > rows.length && (
        <g>
          <path d="M -360 115 L 80 115" stroke="#2a3a7a" strokeWidth={4} />
          <text x={60} y={170} fontFamily={HAND} fontSize={56} fill="#2a3a7a" textAnchor="end" fontWeight={700}>${costs.toLocaleString('en-US')}</text>
        </g>
      )}
      {stage >= 1 && (
        <g>
          <text x={130} y={-200} fontFamily={HAND} fontSize={50} fill="#b0182a">$6,000</text>
          <text x={130} y={-140} fontFamily={HAND} fontSize={50} fill="#b0182a">÷ $2,000</text>
          <path d="M 130 -118 L 370 -118" stroke="#b0182a" strokeWidth={4} />
          <text x={130} y={-58} fontFamily={HAND} fontSize={64} fill="#b0182a">= 3 MONTHS</text>
          <ellipse cx={250} cy={-78} rx={150} ry={50} fill="none" stroke="#b0182a" strokeWidth={4} />
        </g>
      )}
      {stage >= 2 && (
        <g>
          <g transform="translate(-200 280) scale(0.55)">
            <FreedomKey x={0} y={0} s={1} glow={0} sketch />
          </g>
          <text x={-40} y={262} fontFamily={HAND} fontSize={50} fill="#2a3a7a">FREEDOM =</text>
          <text x={-40} y={318} fontFamily={HAND} fontSize={50} fill="#2a3a7a">MONTHS I CAN SAY NO</text>
        </g>
      )}
    </g>
  );
};

/** The freedom key. size 0..1 grows the bow+blade, glow 0..1. sketch = line drawing. */
export const FreedomKey: React.FC<{x: number; y: number; s?: number; glow?: number; rot?: number; sketch?: boolean; heat?: number}> = ({x, y, s = 1, glow = 0, rot = 0, sketch, heat = 0}) => {
  const fill = sketch ? 'none' : heat > 0 ? `rgb(${255} ${Math.round(193 - heat * 90)} ${Math.round(78 - heat * 60)})` : GOLD;
  const stroke = sketch ? '#2a3a7a' : OUT;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {glow > 0 && <circle cx={0} cy={0} r={260} fill={GOLD} opacity={0.18 * glow} />}
      {glow > 0 && <circle cx={0} cy={0} r={160} fill="#fff3c4" opacity={0.25 * glow} />}
      <circle cx={-150} cy={0} r={80} fill={fill} stroke={stroke} strokeWidth={10} />
      <circle cx={-150} cy={0} r={34} fill={sketch ? 'none' : '#1a1208'} stroke={stroke} strokeWidth={8} />
      <rect x={-75} y={-20} width={260} height={40} rx={10} fill={fill} stroke={stroke} strokeWidth={10} />
      <path d="M 120 20 L 120 80 L 150 80 L 150 50 L 175 50 L 175 20" fill={fill} stroke={stroke} strokeWidth={10} strokeLinejoin="round" />
      {!sketch && <rect x={-60} y={-12} width={200} height={8} rx={4} fill="#fff6d6" opacity={0.6} />}
    </g>
  );
};

/** Dream forge: dark stone cave, glowing furnace, anvil (anvil top at y=640, centred at x). */
export const Forge: React.FC<{frame: number; heat?: number; x?: number}> = ({frame, heat = 0.6, x = 960}) => (
  <g>
    <defs>
      <radialGradient id="fg-fire" cx="0.5" cy="0.6" r="0.6">
        <stop offset="0" stopColor="#fff1a8" />
        <stop offset="0.4" stopColor="#ff9a2a" />
        <stop offset="1" stopColor="#a01a08" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect x={-800} y={-400} width={3600} height={1400} fill="#120c0c" />
    {Array.from({length: 30}).map((_, i) => (
      <rect key={i} x={-600 + (i % 10) * 330 + (Math.floor(i / 10) % 2) * 160} y={-100 + Math.floor(i / 10) * 220} width={310} height={200} rx={20} fill="#1f1616" stroke="#0a0606" strokeWidth={8} />
    ))}
    {/* furnace */}
    <g transform="translate(1550 900)">
      <path d="M -260 0 L -220 -560 Q 0 -660 220 -560 L 260 0 Z" fill="#2e2222" stroke={OUT} strokeWidth={10} />
      <path d="M -130 0 L -130 -260 Q 0 -360 130 -260 L 130 0 Z" fill="#050202" />
      <ellipse cx={0} cy={-120} rx={140 + Math.sin(frame / 3) * 8} ry={150} fill="url(#fg-fire)" opacity={0.6 + heat * 0.4} />
      {[0, 1, 2, 3, 4].map((i) => (
        <circle key={i} cx={Math.sin(frame / 7 + i * 2) * 60} cy={-200 - ((frame * 3 + i * 47) % 300)} r={5} fill="#ffcf5a" opacity={0.8} />
      ))}
    </g>
    <circle cx={1550} cy={760} r={700} fill="#ff7a1a" opacity={0.08 + heat * 0.06} />
    <rect x={-800} y={900} width={3600} height={400} fill="#1a1212" />
    {/* anvil */}
    <g transform={`translate(${x} 900)`}>
      <path d="M -70 0 L -50 -150 L 50 -150 L 70 0 Z" fill="#2b2b33" stroke={OUT} strokeWidth={8} />
      <path d="M -240 -260 L 200 -260 Q 300 -250 330 -220 L 170 -200 L 120 -150 L -120 -150 L -170 -210 L -240 -210 Z" fill="#3c3c46" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />
      <path d="M -230 -252 L 190 -252" stroke="#7a7a88" strokeWidth={6} />
    </g>
  </g>
);

/** Screen-space gauge: "FREEDOM  ▮▮▮▯▯▯▯▯▯▯  3 MONTHS". */
export const MonthsGauge: React.FC<{months: number; max?: number; o?: number; label?: string}> = ({months, max = 10, o = 1, label = 'FREEDOM'}) => (
  <div style={{position: 'absolute', left: 90, top: 70, opacity: o, display: 'flex', alignItems: 'center', gap: 22}}>
    <div style={{fontFamily: TITLE_FONT, fontSize: 58, color: GOLD, letterSpacing: 6, textShadow: '0 3px 14px rgba(0,0,0,0.7)'}}>{label}</div>
    <div style={{display: 'flex', gap: 8}}>
      {Array.from({length: max}).map((_, i) => (
        <div key={i} style={{width: 26, height: 46, borderRadius: 5, border: '3px solid #f2c14e', background: i < Math.round(months) ? '#f2c14e' : 'rgba(0,0,0,0.35)', boxShadow: i < Math.round(months) ? '0 0 14px rgba(242,193,78,0.7)' : 'none'}} />
      ))}
    </div>
    <div style={{fontFamily: TITLE_FONT, fontSize: 58, color: '#ffffff', letterSpacing: 4, textShadow: '0 3px 14px rgba(0,0,0,0.7)'}}>{Math.round(months)} {Math.round(months) === 1 ? 'MONTH' : 'MONTHS'}</div>
  </div>
);

/** Small new flat: moving boxes, a tiny stove, warm lamp. */
export const SmallFlat: React.FC<{frame: number; boxes?: number}> = ({frame, boxes = 1}) => (
  <g>
    <rect x={-800} y={-400} width={3600} height={1400} fill="#e7d3b0" />
    {Array.from({length: 30}).map((_, i) => (
      <rect key={i} x={-800 + i * 120} y={-400} width={60} height={1300} fill="#dcc59c" opacity={0.5} />
    ))}
    <rect x={-800} y={890} width={3600} height={400} fill="#a9774a" />
    {Array.from({length: 18}).map((_, i) => (
      <rect key={i} x={-800 + i * 200} y={890} width={4} height={400} fill="#8a5d36" />
    ))}
    {/* window, evening */}
    <rect x={280} y={160} width={320} height={300} fill="#ffb27a" stroke="#6b4a2e" strokeWidth={12} />
    <rect x={280} y={300} width={320} height={10} fill="#6b4a2e" />
    <circle cx={500} cy={260} r={40} fill="#ffe1a0" />
    {/* stove + pot */}
    <g transform="translate(1440 900)">
      <rect x={-180} y={-380} width={360} height={380} rx={12} fill="#f1efe9" stroke={OUT} strokeWidth={7} />
      <rect x={-160} y={-260} width={320} height={200} rx={8} fill="#2b2b33" />
      <rect x={-180} y={-400} width={360} height={30} rx={8} fill="#d9d6ce" stroke={OUT} strokeWidth={5} />
      <path d="M -110 -400 L -110 -470 Q -110 -490 -90 -490 L 70 -490 Q 90 -490 90 -470 L 90 -400 Z" fill="#9aa7b4" stroke={OUT} strokeWidth={6} />
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M ${-40 + i * 40} -500 Q ${-60 + i * 40 + Math.sin(frame / 10 + i) * 14} -560 ${-40 + i * 40} -620`} stroke="#ffffff" strokeWidth={8} fill="none" opacity={0.5} strokeLinecap="round" />
      ))}
    </g>
    {/* boxes */}
    {boxes > 0 && (
      <g opacity={boxes}>
        {[
          [520, 900, 220, 170],
          [560, 730, 170, 140],
          [180, 900, 200, 150],
        ].map(([bx, by, bw, bh], i) => (
          <g key={i}>
            <rect x={bx - bw / 2} y={by - bh} width={bw} height={bh} fill="#c9935a" stroke={OUT} strokeWidth={6} />
            <path d={`M ${bx - bw / 2} ${by - bh + 30} L ${bx + bw / 2} ${by - bh + 30}`} stroke="#a8763f" strokeWidth={6} />
            <rect x={bx - 14} y={by - bh} width={28} height={bh} fill="#e2c28a" opacity={0.6} />
          </g>
        ))}
        <text x={520} y={820} textAnchor="middle" fontFamily={HAND} fontSize={34} fill="#3a2410">KITCHEN</text>
      </g>
    )}
  </g>
);

/** A bright, friendly office (new job): plants, big windows, warm wood. */
export const KindOffice: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <rect x={-800} y={-400} width={3600} height={1400} fill="#f3eadb" />
    {Array.from({length: 5}).map((_, i) => (
      <g key={i}>
        <rect x={-260 + i * 560} y={40} width={440} height={520} fill="#bfe6ff" stroke="#9c7a54" strokeWidth={14} />
        <ellipse cx={-120 + i * 560} cy={440} rx={130} ry={60} fill="#9ad08a" />
        <circle cx={-20 + i * 560 + Math.sin(frame / 50 + i) * 10} cy={140} r={36} fill="#ffffff" opacity={0.8} />
      </g>
    ))}
    <rect x={-800} y={890} width={3600} height={400} fill="#c99c6a" />
    {[300, 1660].map((px) => (
      <g key={px} transform={`translate(${px} 900)`}>
        <path d="M -60 0 L -50 -110 L 50 -110 L 60 0 Z" fill="#d8714a" stroke={OUT} strokeWidth={6} />
        {[-50, -15, 20, 50].map((a, i) => (
          <ellipse key={i} cx={a} cy={-190 - (i % 2) * 40} rx={30} ry={80} fill="#4f9d56" stroke={OUT} strokeWidth={5} transform={`rotate(${a * 0.6 + Math.sin(frame / 30 + i) * 3} ${a} -120)`} />
        ))}
      </g>
    ))}
  </g>
);

/** Dusk window desk where Finn writes his book. */
export const DuskDesk: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <defs>
      <linearGradient id="dd-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#5b4a8a" />
        <stop offset="0.6" stopColor="#ff9a6a" />
        <stop offset="1" stopColor="#ffd38a" />
      </linearGradient>
    </defs>
    <rect x={-800} y={-400} width={3600} height={1400} fill="#3a2e3e" />
    <rect x={560} y={80} width={800} height={520} fill="url(#dd-sky)" stroke="#20161f" strokeWidth={16} />
    <rect x={952} y={80} width={16} height={520} fill="#20161f" />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <rect key={i} x={580 + i * 130} y={460 - (i % 3) * 60} width={100} height={140 + (i % 3) * 60} fill="#2a2036" />
    ))}
    <circle cx={1180} cy={420} r={60} fill="#ffe4a0" opacity={0.9} />
    <rect x={-800} y={890} width={3600} height={400} fill="#2b2028" />
    {/* desk */}
    <rect x={420} y={660} width={1080} height={34} rx={8} fill="#8a5a36" stroke={OUT} strokeWidth={6} />
    <rect x={460} y={694} width={22} height={210} fill="#5e3c22" />
    <rect x={1440} y={694} width={22} height={210} fill="#5e3c22" />
    {/* lamp */}
    <g transform="translate(1380 660)">
      <path d="M 0 0 L -10 -170 L -90 -230" stroke={OUT} strokeWidth={10} fill="none" />
      <path d="M -140 -250 L -40 -250 L -70 -200 L -110 -200 Z" fill="#f2c14e" stroke={OUT} strokeWidth={5} />
      <ellipse cx={-90} cy={-40} rx={140} ry={34} fill="#ffe6a0" opacity={0.35 + 0.03 * Math.sin(frame / 9)} />
    </g>
  </g>
);

/** Finn's book (insert): cover, then pages with chapter titles. page 0 = cover, 1..4 = chapters. */
export const FinnsBook: React.FC<{x: number; y: number; s?: number; page: number; write: number}> = ({x, y, s = 1, page, write}) => {
  const chapters = ['DEBT.', 'PANIC.', 'CRYPTO.', 'FREEDOM.'];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-560} y={-380} width={1120} height={760} rx={16} fill="#7a1a22" stroke={OUT} strokeWidth={10} />
      <rect x={-540} y={-362} width={1080} height={724} rx={8} fill="#fbf6ea" stroke="#d9cdb4" strokeWidth={4} />
      <path d="M 0 -362 L 0 362" stroke="#d9cdb4" strokeWidth={6} />
      {page === 0 ? (
        <g>
          <text x={-270} y={-60} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={110} fill="#7a1a22" opacity={write}>FINN'S</text>
          <text x={-270} y={60} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={110} fill="#7a1a22" opacity={write}>BOOK</text>
          <text x={270} y={0} textAnchor="middle" fontFamily={HAND} fontSize={40} fill="#6a5a4a" opacity={write}>for anyone who</text>
          <text x={270} y={54} textAnchor="middle" fontFamily={HAND} fontSize={40} fill="#6a5a4a" opacity={write}>is still in the cage</text>
        </g>
      ) : (
        <g>
          <text x={-270} y={-200} textAnchor="middle" fontFamily={HAND} fontSize={44} fill="#6a5a4a">Chapter {page}</text>
          <text x={-270} y={-100} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={120} fill="#2a1a1a">{chapters[page - 1]}</text>
          {Array.from({length: 7}).map((_, i) => (
            <path key={i} d={`M ${-480} ${20 + i * 50} L ${-480 + 420 * Math.min(1, Math.max(0, write * 7 - i))} ${20 + i * 50}`} stroke="#4a4a6a" strokeWidth={6} strokeLinecap="round" opacity={0.6} />
          ))}
          {Array.from({length: 11}).map((_, i) => (
            <path key={`r${i}`} d={`M 60 ${-300 + i * 56} L ${60 + 420 * (page > 1 ? 1 : 0)} ${-300 + i * 56}`} stroke="#4a4a6a" strokeWidth={6} strokeLinecap="round" opacity={0.35} />
          ))}
        </g>
      )}
    </g>
  );
};

/** Office tower with revolving door, for the street exit. Door centred at x, ground y=900. */
export const Tower: React.FC<{x: number; frame: number}> = ({x, frame}) => (
  <g transform={`translate(${x} 900)`}>
    <rect x={-420} y={-1400} width={840} height={1400} fill="#5d6876" stroke={OUT} strokeWidth={8} />
    {Array.from({length: 40}).map((_, i) => (
      <rect key={i} x={-380 + (i % 5) * 160} y={-1360 + Math.floor(i / 5) * 140} width={120} height={100} fill="#8fa3b8" opacity={0.7} />
    ))}
    <rect x={-200} y={-300} width={400} height={300} fill="#2a3440" stroke={OUT} strokeWidth={8} />
    <g transform={`scale(${Math.cos(frame / 12)} 1)`}>
      <rect x={-6} y={-290} width={12} height={290} fill="#c9d6e2" />
      <rect x={-150} y={-290} width={300} height={290} fill="#a9c4dc" opacity={0.25} />
    </g>
    <text x={0} y={-330} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={60} fill="#e8edf2" letterSpacing={8}>
      GREYSTONE CORP
    </text>
  </g>
);

export const SubtleText: React.FC<{x: number; y: number; text: string; size?: number; color?: string}> = ({x, y, text, size = 30, color = '#ffffff'}) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={600} fontSize={size} fill={color}>
    {text}
  </text>
);
