// sci01 kit – harbour pier, cargo ship, glass water tank, morphing clay, toy passengers, bus & ferry,
// and the Science View (blueprint) pieces. All world-space SVG unless noted.
import React from 'react';
import {interpolate, random} from 'remotion';
import {Parallax} from '../../stage/Stage';
import {Cloud, Sky} from '../../sets/sets';
import {FONT, INK} from '../../lib/theme';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const X0 = -1600;
const X1 = 3520;

// ═══════════ LAYOUT (world coords) ═══════════
export const TABLE = {x0: 560, x1: 1460, top: 650};
/** tank: bottom-centre on the table */
export const TANK = {x: 880, y: 646, w: 400, h: 250, water: 150};
export const BOARD = {x: 1270, y: 646};
export const SEA_Y = 600;
export const CLAY = '#e3734a';
export const CLAY_DARK = '#b5502e';
export const CLAY_LIGHT = '#f39a72';

// ═══════════ SEA, SHIP, PIER ═══════════
export const Sea: React.FC<{frame: number; y?: number; color?: string}> = ({frame, y = SEA_Y, color = '#3d9bd6'}) => (
  <g>
    <defs>
      <linearGradient id="sea-g" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={color} />
        <stop offset="1" stopColor="#1f6fa8" />
      </linearGradient>
    </defs>
    <rect x={X0} y={y} width={X1 - X0} height={1600} fill="url(#sea-g)" />
    <rect x={X0} y={y} width={X1 - X0} height={6} fill="#bfe6ff" opacity={0.7} />
    {Array.from({length: 46}).map((_, i) => {
      const wx = X0 + ((i * 211 + frame * (0.4 + (i % 3) * 0.2)) % (X1 - X0));
      const wy = y + 22 + (i % 7) * 26;
      return <path key={i} d={`M ${wx} ${wy} q 14 -8 28 0 q 14 8 28 0`} stroke="#d9f1ff" strokeWidth={3.5} fill="none" opacity={0.55} strokeLinecap="round" />;
    })}
  </g>
);

/** Big cargo ship. (x,y) = bow end at the waterline. Length ~1250 px, sails left→right. */
export const CargoShip: React.FC<{x: number; y: number; frame: number; s?: number}> = ({x, y, frame, s = 1}) => {
  const bob = Math.sin(frame / 40) * 3;
  const cont = ['#e8553e', '#4f9dde', '#f6c945', '#4caf7a', '#e86a8f', '#7b5ea7', '#f2a65a'];
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${s})`}>
      {/* containers */}
      {Array.from({length: 3}).map((_, row) =>
        Array.from({length: 9}).map((__, c) => (
          <rect key={`${row}-${c}`} x={90 + c * 92} y={-118 - row * 46} width={88} height={44} rx={3} fill={cont[Math.floor(random(`ct${row}${c}`) * cont.length)]} stroke={INK} strokeWidth={4} />
        )),
      )}
      {/* bridge */}
      <rect x={960} y={-290} width={170} height={210} rx={8} fill="#f7f3ea" stroke={INK} strokeWidth={5} />
      {[0, 1, 2].map((r) => (
        <rect key={r} x={975} y={-275 + r * 56} width={140} height={26} rx={5} fill="#5fb6e6" stroke={INK} strokeWidth={3} />
      ))}
      <rect x={1060} y={-350} width={36} height={64} fill="#e8553e" stroke={INK} strokeWidth={4} />
      <rect x={1060} y={-350} width={36} height={14} fill={INK} />
      {/* hull */}
      <path d="M -40 -80 L 1250 -80 L 1215 70 Q 1200 90 1170 90 L 40 90 Q 10 90 0 60 Z" fill="#2f4a7a" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M -26 -24 L 1236 -24 L 1229 6 L -8 6 Z" fill="#e8553e" />
      <path d="M -40 -80 L 1250 -80" stroke="#fff" strokeWidth={6} />
      <text x={220} y={-36} fontFamily={FONT} fontWeight={700} fontSize={34} fill="#fff" letterSpacing={4}>
        MEGA MARU
      </text>
      {/* anchor */}
      <circle cx={70} cy={-50} r={10} fill="none" stroke="#fff" strokeWidth={4} />
    </g>
  );
};

export const Ferry: React.FC<{x: number; y: number; frame: number; s?: number}> = ({x, y, frame, s = 1}) => (
  <g transform={`translate(${x} ${y + Math.sin(frame / 34) * 3}) scale(${s})`}>
    <rect x={120} y={-230} width={420} height={90} rx={14} fill="#fff" stroke={INK} strokeWidth={5} />
    {Array.from({length: 7}).map((_, i) => (
      <rect key={i} x={140 + i * 56} y={-215} width={40} height={36} rx={8} fill="#7cc8f5" stroke={INK} strokeWidth={3} />
    ))}
    <rect x={60} y={-150} width={560} height={80} rx={10} fill="#fff" stroke={INK} strokeWidth={5} />
    {Array.from({length: 9}).map((_, i) => (
      <circle key={i} cx={100 + i * 60} cy={-110} r={18} fill="#7cc8f5" stroke={INK} strokeWidth={3} />
    ))}
    <path d="M 0 -70 L 690 -70 L 650 40 L 40 40 Z" fill="#e8553e" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <rect x={10} y={-70} width={670} height={16} fill="#fff" opacity={0.9} />
    <text x={345} y={10} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={50} fill="#fff" letterSpacing={6}>
      FERRY
    </text>
    <rect x={430} y={-300} width={40} height={72} fill="#f6c945" stroke={INK} strokeWidth={4} />
  </g>
);

/** The harbour pier the experiment happens on (sea, far shore, ship, railing, wooden deck). */
export const HarbourSet: React.FC<{frame: number; time?: 'day' | 'sunset'; shipX?: number}> = ({frame, time = 'day', shipX = 1180}) => (
  <g>
    <Sky time={time} frame={frame} id="hb" clouds={6} />
    <Parallax depth={0.55}>
      {/* far shore with tiny town */}
      <path d={`M ${X0} ${SEA_Y} L ${X0} 560 Q -400 520 200 548 Q 700 510 1100 552 Q 1700 520 2300 556 Q 2900 520 ${X1} 550 L ${X1} ${SEA_Y} Z`} fill={time === 'sunset' ? '#9b7aa0' : '#7fae8a'} />
      {Array.from({length: 22}).map((_, i) => {
        const bx = X0 + 200 + i * 230 + random(`tw${i}`) * 80;
        const h = 18 + random(`th${i}`) * 26;
        return <rect key={i} x={bx} y={552 - h} width={28} height={h} fill={['#f2a65a', '#e86a8f', '#f7f3ea', '#7fb3d5'][i % 4]} opacity={0.8} />;
      })}
    </Parallax>
    <Sea frame={frame} />
    <CargoShip x={shipX} y={668} frame={frame} s={0.95} />
    {/* pier deck */}
    <rect x={X0} y={760} width={X1 - X0} height={1500} fill="#b98556" />
    {Array.from({length: 26}).map((_, i) => (
      <line key={i} x1={X0} y1={782 + i * 34 + i * i * 2} x2={X1} y2={782 + i * 34 + i * i * 2} stroke="#8f6238" strokeWidth={4} opacity={0.6} />
    ))}
    <rect x={X0} y={756} width={X1 - X0} height={14} fill="#8f6238" />
    {/* railing */}
    {Array.from({length: 40}).map((_, i) => (
      <rect key={i} x={X0 + i * 140} y={690} width={14} height={70} fill="#f7f3ea" stroke={INK} strokeWidth={3} />
    ))}
    <rect x={X0} y={684} width={X1 - X0} height={14} rx={7} fill="#f7f3ea" stroke={INK} strokeWidth={3} />
    {/* bollard + rope */}
    <g transform="translate(140 800)">
      <rect x={-26} y={-46} width={52} height={50} rx={10} fill="#3a3f55" stroke={INK} strokeWidth={4} />
      <ellipse cx={0} cy={-46} rx={34} ry={10} fill="#4b5170" stroke={INK} strokeWidth={4} />
    </g>
    {/* life ring on the railing */}
    <g transform="translate(1760 700)">
      <circle r={42} fill="none" stroke={INK} strokeWidth={30} />
      <circle r={42} fill="none" stroke="#ff7a1a" strokeWidth={22} strokeDasharray="33 33" />
      <circle r={42} fill="none" stroke="#fff" strokeWidth={22} strokeDasharray="33 33" strokeDashoffset={33} />
    </g>
  </g>
);

/** Workbench on the pier. */
export const Workbench: React.FC = () => (
  <g>
    <ellipse cx={(TABLE.x0 + TABLE.x1) / 2} cy={905} rx={500} ry={22} fill="#000" opacity={0.15} />
    {[TABLE.x0 + 40, TABLE.x1 - 70].map((lx) => (
      <rect key={lx} x={lx} y={TABLE.top + 20} width={30} height={232} fill="#7a5233" stroke={INK} strokeWidth={4} />
    ))}
    <rect x={TABLE.x0 + 60} y={800} width={TABLE.x1 - TABLE.x0 - 120} height={16} fill="#7a5233" stroke={INK} strokeWidth={3} />
    <rect x={TABLE.x0} y={TABLE.top} width={TABLE.x1 - TABLE.x0} height={30} rx={6} fill="#d9a066" stroke={INK} strokeWidth={5} />
    <rect x={TABLE.x0 + 8} y={TABLE.top + 4} width={TABLE.x1 - TABLE.x0 - 16} height={6} rx={3} fill="#fff" opacity={0.25} />
    {/* cutting board */}
    <rect x={BOARD.x - 120} y={BOARD.y - 10} width={240} height={14} rx={5} fill="#f0c98e" stroke={INK} strokeWidth={4} />
  </g>
);

// ═══════════ WATER TANK ═══════════
/**
 * Glass tank. (x,y) = bottom-centre. Children are drawn INSIDE, in tank-local coords
 * (x: -w/2..w/2, y: -h..0, water surface at -water - rise). Submerged parts get tinted automatically.
 */
export const Tank: React.FC<{frame: number; rise?: number; ripples?: {x: number; t: number}[]; children?: React.ReactNode; over?: React.ReactNode}> = ({frame, rise = 0, ripples = [], children, over}) => {
  const {x, y, w, h} = TANK;
  const sy = -TANK.water - rise;
  const hw = w / 2;
  let wave = `M ${-hw} ${sy}`;
  for (let i = 0; i <= 20; i++) {
    const wx = -hw + (i / 20) * w;
    let wy = sy + Math.sin(frame / 9 + i * 0.9) * 1.6;
    for (const r of ripples) if (r.t >= 0 && r.t < 60) wy += Math.sin((wx - r.x) / 14 - r.t / 3) * 7 * Math.exp(-r.t / 22) * Math.exp(-Math.abs(wx - r.x) / 120);
    wave += ` L ${wx} ${wy}`;
  }
  const body = `${wave} L ${hw} 0 L ${-hw} 0 Z`;
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={0} cy={4} rx={hw + 30} ry={10} fill="#000" opacity={0.15} />
      {/* back glass */}
      <rect x={-hw} y={-h} width={w} height={h} fill="#e8f7ff" opacity={0.5} />
      <path d={body} fill="#5bbcf0" opacity={0.75} />
      {/* pebbles */}
      {Array.from({length: 18}).map((_, i) => (
        <ellipse key={i} cx={-hw + 14 + i * 21.5} cy={-6} rx={11} ry={7} fill={['#cbb99a', '#a8957a', '#e0d2b8'][i % 3]} stroke={INK} strokeWidth={2} />
      ))}
      {children}
      {/* water front tint (makes anything below the surface look underwater) */}
      <path d={body} fill="#1e7fc4" opacity={0.28} />
      <path d={wave} stroke="#e9f8ff" strokeWidth={4} fill="none" opacity={0.9} />
      {/* light caustics */}
      {Array.from({length: 5}).map((_, i) => (
        <path key={i} d={`M ${-hw + 40 + i * 80 + Math.sin(frame / 20 + i) * 10} ${sy + 30} q 20 8 40 0`} stroke="#fff" strokeWidth={3} opacity={0.25} fill="none" />
      ))}
      {ripples.map((r, i) =>
        r.t >= 0 && r.t < 40 ? (
          <ellipse key={i} cx={r.x} cy={sy} rx={10 + r.t * 3} ry={3 + r.t * 0.5} fill="none" stroke="#fff" strokeWidth={3} opacity={interpolate(r.t, [0, 40], [0.9, 0], clamp)} />
        ) : null,
      )}
      {over}
      {/* glass frame + shine */}
      <rect x={-hw} y={-h} width={w} height={h} fill="none" stroke={INK} strokeWidth={6} rx={4} />
      <rect x={-hw - 6} y={-h - 8} width={w + 12} height={12} rx={5} fill="#c9d3dc" stroke={INK} strokeWidth={4} />
      <rect x={-hw - 8} y={-10} width={w + 16} height={14} rx={5} fill="#7d8a99" stroke={INK} strokeWidth={4} />
      <path d={`M ${-hw + 22} ${-h + 18} L ${-hw + 22} ${-30}`} stroke="#fff" strokeWidth={8} opacity={0.45} strokeLinecap="round" />
      <path d={`M ${-hw + 40} ${-h + 18} L ${-hw + 40} ${-h + 90}`} stroke="#fff" strokeWidth={4} opacity={0.35} strokeLinecap="round" />
      {/* level marks on the glass */}
      {[0, 1, 2, 3, 4].map((i) => (
        <line key={i} x1={hw - 26} x2={hw - 10} y1={-TANK.water + 20 - i * 10} y2={-TANK.water + 20 - i * 10} stroke={INK} strokeWidth={2.5} opacity={0.6} />
      ))}
    </g>
  );
};

/** Water surface y in tank-local coords. */
export const surfaceY = (rise = 0) => -TANK.water - rise;

/** Falling-then-sinking motion. Returns tank-local y of the object's centre. */
export function sinkY(t: number, y0: number, r: number, rise = 0, speed = 1) {
  const sy = surfaceY(rise);
  const bottom = -12 - r;
  if (t <= 0) return y0;
  // free fall to the surface
  const g = 1.4;
  const tHit = Math.sqrt((2 * Math.max(0, sy - y0)) / g);
  if (t < tHit) return y0 + 0.5 * g * t * t;
  // under water: slows, then sinks steadily, eases onto the bottom
  const k = t - tHit;
  const v0 = g * tHit;
  const yy = sy + v0 * 6 * (1 - Math.exp(-k / 6)) * 0.6 + k * 2.2 * speed;
  return Math.min(bottom, yy);
}

/** Bubbles trailing up from a sinking object (tank-local). */
export const Bubbles: React.FC<{x: number; y: number; t: number; n?: number; seed?: string; rise?: number}> = ({x, y, t, n = 7, seed = 'bb', rise = 0}) => {
  if (t < 0 || t > 90) return null;
  return (
    <g>
      {Array.from({length: n}).map((_, i) => {
        const tt = t - i * 4;
        if (tt < 0) return null;
        const by = y - tt * 2.6;
        if (by < surfaceY(rise) + 4) return null;
        const bx = x + Math.sin(tt / 5 + i) * 6 + (random(`${seed}${i}`) - 0.5) * 16;
        return <circle key={i} cx={bx} cy={by} r={2.5 + random(`${seed}r${i}`) * 4} fill="#e9f8ff" stroke="#fff" strokeWidth={1.5} opacity={0.85} />;
      })}
    </g>
  );
};

/** Splash droplets at the surface. */
export const Splash: React.FC<{x: number; t: number; rise?: number; n?: number}> = ({x, t, rise = 0, n = 8}) => {
  if (t < 0 || t > 22) return null;
  const sy = surfaceY(rise);
  return (
    <g>
      {Array.from({length: n}).map((_, i) => {
        const a = (i / (n - 1) - 0.5) * 2.2;
        const v = 5 + random(`spl${i}`) * 4;
        const dx = Math.sin(a) * v * t;
        const dy = -Math.cos(a) * v * t + 0.55 * t * t;
        return <circle key={i} cx={x + dx} cy={sy + dy} r={4 + random(`spr${i}`) * 3} fill="#bfe8ff" stroke={INK} strokeWidth={2} opacity={interpolate(t, [14, 22], [1, 0], clamp)} />;
      })}
    </g>
  );
};

// ═══════════ CLAY ═══════════
/**
 * One lump of clay that can morph. m: 0 = ball (radius r), 1 = flat pancake, 2 = boat.
 * Origin = bottom-centre of the shape. `water` 0..1 fills the boat (when it is sinking).
 */
export const Clay: React.FC<{m?: number; r?: number; squish?: number; water?: number; children?: React.ReactNode; tilt?: number}> = ({m = 0, r = 24, squish = 0, water = 0, children, tilt = 0}) => {
  const grad = (
    <defs>
      <radialGradient id="clay-g" cx="35%" cy="30%" r="75%">
        <stop offset="0" stopColor={CLAY_LIGHT} />
        <stop offset="0.6" stopColor={CLAY} />
        <stop offset="1" stopColor={CLAY_DARK} />
      </radialGradient>
    </defs>
  );
  if (m < 1) {
    // ball → pancake (squash keeps it reading as the same lump)
    const k = m * m * (3 - 2 * m);
    const rx = lerp(r, 72, k) * (1 + squish * 0.25);
    const ry = lerp(r, 10, k) * (1 - squish * 0.25);
    return (
      <g transform={`rotate(${tilt})`}>
        {grad}
        <ellipse cx={0} cy={-ry} rx={rx} ry={ry} fill="url(#clay-g)" stroke={INK} strokeWidth={4} />
        {/* thumbprints */}
        {r > 10 && <path d={`M ${-rx * 0.3} ${-ry * 1.3} q ${rx * 0.15} ${-ry * 0.15} ${rx * 0.3} 0`} stroke={CLAY_DARK} strokeWidth={2.5} fill="none" opacity={0.6} />}
        {children}
      </g>
    );
  }
  const c = Math.min(1, m - 1);
  const w = lerp(72, 74, c);
  const rimY = -lerp(20, 40, c); // top of the hull
  const open = lerp(10, 11, c); // opening ellipse half-height
  const hull = `M ${-w} ${rimY} Q ${-w * 1.02} ${lerp(-6, 0, c)} 0 0 Q ${w * 1.02} ${lerp(-6, 0, c)} ${w} ${rimY} Z`;
  const inner = c > 0.15 ? CLAY_DARK : CLAY_LIGHT;
  const wl = rimY + open * 2 - water * (open * 2 - 2);
  return (
    <g transform={`rotate(${tilt})`}>
      {grad}
      <path d={hull} fill="url(#clay-g)" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {/* the opening (dark inside = hollow) */}
      <ellipse cx={0} cy={rimY} rx={w - 2} ry={open} fill={inner} stroke={INK} strokeWidth={4} />
      {c > 0.15 && <ellipse cx={0} cy={rimY + 2} rx={w - 14} ry={open - 4} fill="#8f3c22" opacity={0.6} />}
      {water > 0 && (
        <clipPath id="clay-open">
          <ellipse cx={0} cy={rimY} rx={w - 4} ry={open - 1} />
        </clipPath>
      )}
      {water > 0 && <rect x={-w} y={wl - open} width={w * 2} height={open * 3} fill="#5bbcf0" opacity={0.85} clipPath="url(#clay-open)" />}
      {children}
      {/* front lip over the passengers */}
      <path d={`M ${-w + 2} ${rimY} Q 0 ${rimY + open * 2.05} ${w - 2} ${rimY}`} stroke={INK} strokeWidth={4} fill="none" />
      <path d={`M ${-w + 6} ${rimY + 3} Q 0 ${rimY + open * 2 - 1} ${w - 6} ${rimY + 3}`} stroke={CLAY} strokeWidth={5} fill="none" />
      {/* shine */}
      <path d={`M ${-w * 0.6} ${rimY + 16} Q ${-w * 0.3} ${rimY + 26} 0 ${rimY + 28}`} stroke="#fff" strokeWidth={4} opacity={0.3} fill="none" strokeLinecap="round" />
    </g>
  );
};
/** Height of the boat hull (bottom → rim), for spill maths. */
export const BOAT_H = 40;

// ═══════════ TOY PASSENGERS (origin = bottom-centre, ~30 px tall) ═══════════
export const Duck: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <ellipse cx={0} cy={-11} rx={17} ry={11} fill="#ffd93b" stroke={INK} strokeWidth={3} />
    <path d="M -17 -14 l -6 -8 l 8 3 z" fill="#ffd93b" stroke={INK} strokeWidth={2.5} />
    <circle cx={8} cy={-27} r={10} fill="#ffd93b" stroke={INK} strokeWidth={3} />
    <path d="M 16 -27 l 9 2 l -9 4 z" fill="#ff8a1a" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
    <circle cx={11} cy={-30} r={2.2} fill={INK} />
    <path d="M -8 -13 q 6 4 12 0" stroke="#e8b400" strokeWidth={2.5} fill="none" />
  </g>
);
export const Dino: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d="M -20 -8 Q -26 -4 -32 -2 Q -22 -2 -16 -4" fill="#5cc46a" stroke={INK} strokeWidth={2.5} />
    <ellipse cx={-4} cy={-13} rx={16} ry={10} fill="#5cc46a" stroke={INK} strokeWidth={3} />
    <path d="M 6 -18 Q 12 -34 18 -36" stroke={INK} strokeWidth={12} strokeLinecap="round" fill="none" />
    <path d="M 6 -18 Q 12 -34 18 -36" stroke="#5cc46a" strokeWidth={6} strokeLinecap="round" fill="none" />
    <ellipse cx={21} cy={-37} rx={9} ry={6} fill="#5cc46a" stroke={INK} strokeWidth={3} />
    <circle cx={24} cy={-39} r={1.8} fill={INK} />
    {[-14, -6, 2].map((x) => (
      <path key={x} d={`M ${x - 3} -22 l 3 -7 l 3 7 z`} fill="#f6c945" stroke={INK} strokeWidth={2} />
    ))}
    <rect x={-14} y={-6} width={6} height={7} rx={2} fill="#5cc46a" stroke={INK} strokeWidth={2} />
    <rect x={2} y={-6} width={6} height={7} rx={2} fill="#5cc46a" stroke={INK} strokeWidth={2} />
  </g>
);
export const Astronaut: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <rect x={-10} y={-22} width={20} height={22} rx={6} fill="#f4f4f4" stroke={INK} strokeWidth={3} />
    <rect x={-15} y={-20} width={6} height={13} rx={3} fill="#f4f4f4" stroke={INK} strokeWidth={2.5} />
    <rect x={9} y={-20} width={6} height={13} rx={3} fill="#f4f4f4" stroke={INK} strokeWidth={2.5} />
    <rect x={-4} y={-17} width={8} height={5} fill="#e8553e" />
    <circle cx={0} cy={-31} r={11} fill="#f4f4f4" stroke={INK} strokeWidth={3} />
    <rect x={-7} y={-36} width={14} height={9} rx={4} fill="#3d6fd6" stroke={INK} strokeWidth={2} />
    <rect x={-4} y={-35} width={4} height={3} rx={1} fill="#fff" opacity={0.8} />
  </g>
);
export const Marble: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <circle cx={0} cy={-9} r={9} fill="#4f9dde" stroke={INK} strokeWidth={3} />
    <path d="M -6 -6 Q 0 -16 6 -8" stroke="#bfe8ff" strokeWidth={3} fill="none" />
    <circle cx={-3} cy={-13} r={2.5} fill="#fff" />
  </g>
);

// ═══════════ HANDS (close-ups) ═══════════
/** Tess's hand coming into frame: a sleeve from `from` to the mitten at (x,y). */
export const Hand: React.FC<{x: number; y: number; from: {x: number; y: number}; rot?: number; skin?: string; sleeve?: string; grip?: boolean; s?: number}> = ({x, y, from, rot = 0, skin = '#a86b45', sleeve = '#ff8a5c', grip, s = 1}) => (
  <g>
    <path d={`M ${from.x} ${from.y} L ${x} ${y}`} stroke={INK} strokeWidth={46 * s} strokeLinecap="round" />
    <path d={`M ${from.x} ${from.y} L ${x} ${y}`} stroke={skin} strokeWidth={38 * s} strokeLinecap="round" />
    {/* sleeve stops well before the hand */}
    <path d={`M ${from.x} ${from.y} L ${lerp(from.x, x, 0.55)} ${lerp(from.y, y, 0.55)}`} stroke={INK} strokeWidth={60 * s} strokeLinecap="round" />
    <path d={`M ${from.x} ${from.y} L ${lerp(from.x, x, 0.55)} ${lerp(from.y, y, 0.55)}`} stroke={sleeve} strokeWidth={52 * s} strokeLinecap="round" />
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <ellipse cx={0} cy={0} rx={30} ry={24} fill={skin} stroke={INK} strokeWidth={4} />
      <ellipse cx={grip ? -14 : -24} cy={grip ? 14 : -10} rx={10} ry={15} fill={skin} stroke={INK} strokeWidth={4} transform={`rotate(${grip ? -20 : -40} ${grip ? -14 : -24} ${grip ? 14 : -10})`} />
      <path d="M 8 -12 q 8 6 0 14" stroke={INK} strokeWidth={2.5} fill="none" opacity={0.4} />
    </g>
  </g>
);

// ═══════════ ELEPHANT (for the "20,000 elephants" gag) ═══════════
export const Elephant: React.FC<{x: number; y: number; s?: number; color?: string}> = ({x, y, s = 1, color = '#a9b4c2'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={-34} rx={36} ry={24} fill={color} stroke={INK} strokeWidth={4} />
    {[-24, -10, 10, 24].map((lx) => (
      <rect key={lx} x={lx - 6} y={-18} width={12} height={18} rx={4} fill={color} stroke={INK} strokeWidth={3.5} />
    ))}
    <circle cx={34} cy={-46} r={18} fill={color} stroke={INK} strokeWidth={4} />
    <path d="M 48 -40 Q 58 -20 50 -6" stroke={INK} strokeWidth={12} fill="none" strokeLinecap="round" />
    <path d="M 48 -40 Q 58 -20 50 -6" stroke={color} strokeWidth={6} fill="none" strokeLinecap="round" />
    <ellipse cx={24} cy={-46} rx={10} ry={14} fill="#c6ced8" stroke={INK} strokeWidth={3} />
    <circle cx={40} cy={-52} r={2.6} fill={INK} />
    <path d="M -36 -36 q -8 4 -6 12" stroke={INK} strokeWidth={3} fill="none" />
  </g>
);

// ═══════════ STREET (ending) ═══════════
export const Bus: React.FC<{x: number; y: number; frame: number; door?: number; roll?: number; children?: React.ReactNode}> = ({x, y, frame, door = 0, roll = 0, children}) => {
  const rot = (roll / 46) * (180 / Math.PI);
  const wheel = (wx: number) => (
    <g transform={`translate(${wx} -46) rotate(${rot})`}>
      <circle r={46} fill="#2b2333" />
      <circle r={20} fill="#c9d3dc" stroke={INK} strokeWidth={4} />
      <line x1={-20} y1={0} x2={20} y2={0} stroke={INK} strokeWidth={4} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={0} cy={4} rx={470} ry={18} fill="#000" opacity={0.2} />
      <rect x={-450} y={-400} width={900} height={330} rx={46} fill="#ffb627" stroke={INK} strokeWidth={6} />
      <rect x={-450} y={-150} width={900} height={22} fill="#e8553e" />
      {/* windows (children drawn behind glass, e.g. a passenger) */}
      {[-370, -230, -90, 50].map((wx) => (
        <rect key={wx} x={wx} y={-370} width={120} height={120} rx={16} fill="#bfe6ff" stroke={INK} strokeWidth={4} />
      ))}
      {children}
      {[-370, -230, -90, 50].map((wx) => (
        <path key={`s${wx}`} d={`M ${wx + 16} ${-354} L ${wx + 50} ${-354}`} stroke="#fff" strokeWidth={6} opacity={0.6} strokeLinecap="round" />
      ))}
      {/* door (front, right side) */}
      <rect x={210} y={-370} width={150} height={290} rx={10} fill="#3a3f55" stroke={INK} strokeWidth={4} />
      <rect x={210 + door * 70} y={-370} width={75 - door * 35} height={290} fill="#bfe6ff" stroke={INK} strokeWidth={4} />
      <rect x={285} y={-370} width={75 - door * 35} height={290} fill="#bfe6ff" stroke={INK} strokeWidth={4} />
      {/* front */}
      <rect x={380} y={-300} width={60} height={110} rx={10} fill="#bfe6ff" stroke={INK} strokeWidth={4} />
      <circle cx={438} cy={-120} r={14} fill="#fff6c2" stroke={INK} strokeWidth={4} />
      <rect x={-300} y={-440} width={300} height={44} rx={10} fill="#2b2333" />
      <text x={-150} y={-408} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={30} fill="#ffcf3a">
        42 · DRY LAND
      </text>
      {wheel(-280)}
      {wheel(280)}
    </g>
  );
};

export const BusStop: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-7} y={-360} width={14} height={360} fill="#8d99a6" stroke={INK} strokeWidth={4} />
    <circle cx={0} cy={-370} r={52} fill="#3d6fd6" stroke={INK} strokeWidth={5} />
    <text x={0} y={-356} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={40} fill="#fff">
      BUS
    </text>
  </g>
);

/** Harbour-side street for the ending. */
export const HarbourStreet: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <Sky time="sunset" frame={frame} id="st" clouds={5} />
    <Sea frame={frame} y={640} color="#e98f7a" />
    <Ferry x={-120} y={720} frame={frame} s={0.9} />
    <g opacity={0.9}>
      <CargoShip x={1500} y={700} frame={frame} s={0.45} />
    </g>
    {/* sea wall */}
    <rect x={X0} y={740} width={X1 - X0} height={60} fill="#c9b79a" stroke={INK} strokeWidth={4} />
    {Array.from({length: 40}).map((_, i) => (
      <line key={i} x1={X0 + i * 130} y1={740} x2={X0 + i * 130} y2={800} stroke={INK} strokeWidth={2.5} opacity={0.35} />
    ))}
    {/* pavement + road */}
    <rect x={X0} y={800} width={X1 - X0} height={60} fill="#e2d6c4" />
    <rect x={X0} y={856} width={X1 - X0} height={10} fill="#b9ab96" />
    <rect x={X0} y={866} width={X1 - X0} height={1600} fill="#6b6d78" />
    {Array.from({length: 30}).map((_, i) => (
      <rect key={i} x={X0 + i * 220} y={1010} width={120} height={14} rx={6} fill="#f2f2e8" />
    ))}
  </g>
);

// ═══════════ SCIENCE VIEW (blueprint) ═══════════
export const Blueprint: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <rect x={X0} y={-1400} width={X1 - X0} height={7000} fill="#1d4f8f" />
    {Array.from({length: 120}).map((_, i) => (
      <line key={`v${i}`} x1={X0 + i * 48} y1={-1400} x2={X0 + i * 48} y2={5600} stroke="#fff" strokeWidth={i % 4 === 0 ? 2 : 1} opacity={i % 4 === 0 ? 0.16 : 0.07} />
    ))}
    {Array.from({length: 146}).map((_, i) => (
      <line key={`h${i}`} x1={X0} y1={-1400 + i * 48} x2={X1} y2={-1400 + i * 48} stroke="#fff" strokeWidth={i % 4 === 0 ? 2 : 1} opacity={i % 4 === 0 ? 0.16 : 0.07} />
    ))}
    {Array.from({length: 6}).map((_, i) => (
      <Cloud key={i} x={-300 + i * 520 + ((frame * 0.2) % 520)} y={-200} s={0.5} night />
    ))}
  </g>
);

/** Fat cartoon force arrow. dir 1 = down, -1 = up. len in px. */
export const ForceArrow: React.FC<{x: number; y: number; len: number; dir: 1 | -1; color: string; label?: string; labelSide?: 1 | -1; w?: number; grow?: number}> = ({x, y, len, dir, color, label, labelSide = 1, w = 26, grow = 1}) => {
  const L = Math.max(0, len * grow);
  if (L < 4) return null;
  const head = Math.min(36, L * 0.5);
  const shaft = L - head;
  return (
    <g transform={`translate(${x} ${y}) scale(1 ${dir})`}>
      <path d={`M ${-w / 2} 0 L ${w / 2} 0 L ${w / 2} ${shaft} L ${w} ${shaft} L 0 ${L} L ${-w} ${shaft} L ${-w / 2} ${shaft} Z`} fill={color} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {label && (
        <text x={labelSide * (w + 14)} y={L * 0.5} textAnchor={labelSide > 0 ? 'start' : 'end'} transform={`scale(1 ${dir})`} dy={dir < 0 ? -L + 8 : 8} fontFamily={FONT} fontWeight={700} fontSize={28} fill="#fff" stroke={INK} strokeWidth={6} paintOrder="stroke">
          {label}
        </text>
      )}
    </g>
  );
};

/** White rounded label for the blueprint. */
export const Tag: React.FC<{x: number; y: number; text: string; size?: number; color?: string; op?: number}> = ({x, y, text, size = 34, color = '#fff', op = 1}) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={size} fill={color} stroke="#0f2f5c" strokeWidth={8} paintOrder="stroke" opacity={op}>
    {text}
  </text>
);
