// EP02 kit – Lakeside Park at night, Mama Mozza's food truck, Bandit the raccoon and small props.
import React from 'react';
import {random} from 'remotion';
import {Hills, Sky} from '../../sets/sets';
import {Parallax} from '../../stage/Stage';
import {StreetLamp, Tree, Bush} from '../../props/props';
import {FONT, INK} from '../../lib/theme';

const sw = 4;
const X0 = -1600;
const X1 = 3520;

export type ParkTime = 'night' | 'dawn';

/** Background lake strip (behind the grass) with a wobbling moon/sun reflection. */
const FarLake: React.FC<{frame: number; time: ParkTime}> = ({frame, time}) => (
  <Parallax depth={0.25}>
    <rect x={X0} y={770} width={X1 - X0} height={100} fill={time === 'night' ? '#1f2f66' : '#f0a98a'} />
    {Array.from({length: 9}).map((_, i) => (
      <rect key={i} x={(time === 'night' ? 1540 : 400) - 40 + Math.sin(frame / 14 + i) * 18 - i * 3} y={780 + i * 9} width={80 + i * 6} height={4} rx={2} fill={time === 'night' ? '#e8e6c0' : '#fff0b0'} opacity={0.6 - i * 0.05} />
    ))}
    <rect x={X0} y={770} width={X1 - X0} height={6} fill={time === 'night' ? '#3b4f8f' : '#ffd0a8'} />
  </Parallax>
);

/** Lakeside Park. view: 'truck' (food truck spot), 'picnic' (stakeout table), 'shore' (water in the foreground right). */
export const LakesidePark: React.FC<{frame: number; time?: ParkTime; seed?: string}> = ({frame, time = 'night', seed = 'p'}) => {
  const night = time === 'night';
  return (
    <>
      <Sky time={night ? 'night' : 'sunset'} frame={frame} id={`sky-${seed}`} clouds={night ? 3 : 5} />
      {!night && (
        <Parallax depth={0.9}>
          <circle cx={380} cy={720} r={150} fill="#ffe7a0" opacity={0.9} />
        </Parallax>
      )}
      <Hills time={night ? 'night' : 'sunset'} colors={night ? ['#24305e', '#1d2852'] : ['#b88a9a', '#9d7a8c']} />
      <FarLake frame={frame} time={time} />
      {/* distant tree line */}
      <Parallax depth={0.15}>
        {Array.from({length: 26}).map((_, i) => {
          const x = X0 + i * 200 + random(`${seed}t${i}`) * 80;
          const h = 90 + random(`${seed}h${i}`) * 70;
          return <ellipse key={i} cx={x} cy={772 - h / 2} rx={70} ry={h / 2 + 10} fill={night ? '#17224a' : '#7d6a80'} />;
        })}
      </Parallax>
      {/* grass */}
      <rect x={X0} y={860} width={X1 - X0} height={1800} fill={night ? '#2f5a3e' : '#7fae6e'} />
      <rect x={X0} y={860} width={X1 - X0} height={10} fill={night ? '#24482f' : '#6a9a5c'} />
      {Array.from({length: 60}).map((_, i) => (
        <path key={i} d={`M ${X0 + i * 90 + random(`${seed}g${i}`) * 50} ${920 + random(`${seed}gy${i}`) * 300} l 6 -18 l 6 18`} stroke={night ? '#24482f' : '#5f8f52'} strokeWidth={4} fill="none" strokeLinecap="round" />
      ))}
      {/* footpath */}
      <path d={`M ${X0} 990 Q 900 940 ${X1} 1000 L ${X1} 1060 Q 900 1000 ${X0} 1050 Z`} fill={night ? '#5b5a6e' : '#d8c3a0'} opacity={0.6} />
    </>
  );
};

/** Foreground lake for the shore view: water from x onwards. Draw it in Stage `front` so it covers a swimmer's legs. */
export const ShoreWater: React.FC<{x: number; frame: number; time?: ParkTime}> = ({x, frame, time = 'night'}) => {
  const night = time === 'night';
  let d = `M ${x} 870`;
  for (let i = 0; i <= 40; i++) d += ` L ${x + 40 + i * 60} ${872 + Math.sin(frame / 8 + i) * 5}`;
  d += ` L ${X1} 2600 L ${x + 120} 2600 Z`;
  return (
    <g>
      <path d={d} fill={night ? '#26407a' : '#6fa6d6'} opacity={0.93} stroke={INK} strokeWidth={sw} />
      {Array.from({length: 8}).map((_, i) => (
        <rect key={i} x={x + 160 + ((i * 230 + frame * 1.2) % 1600)} y={910 + (i % 4) * 45} width={90} height={5} rx={3} fill="#cfe0ff" opacity={0.35} />
      ))}
      {/* reeds */}
      {[x - 10, x + 30, x + 70].map((rx, i) => (
        <g key={i} stroke={INK} strokeWidth={3}>
          <path d={`M ${rx} 900 Q ${rx + 4} 820 ${rx + Math.sin(frame / 20 + i) * 6} 760`} stroke="#3f6b3a" strokeWidth={6} fill="none" />
          <rect x={rx - 7 + Math.sin(frame / 20 + i) * 6} y={740} width={14} height={40} rx={7} fill="#7a4a2a" />
        </g>
      ))}
    </g>
  );
};

/** String lights between two points (they gently twinkle). */
export const StringLights: React.FC<{x0: number; x1: number; y: number; sag?: number; frame: number; on?: number}> = ({x0, x1, y, sag = 60, frame, on = 1}) => {
  const n = Math.round((x1 - x0) / 60);
  const cols = ['#ffd95a', '#ff8a5c', '#7fd8ff', '#ff6fa1', '#a3e36b'];
  return (
    <g>
      <path d={`M ${x0} ${y} Q ${(x0 + x1) / 2} ${y + sag * 2} ${x1} ${y}`} stroke={INK} strokeWidth={3} fill="none" />
      {Array.from({length: n + 1}).map((_, i) => {
        const t = i / n;
        const bx = x0 + (x1 - x0) * t;
        const by = y + sag * 4 * t * (1 - t) + 10;
        const tw = 0.7 + 0.3 * Math.sin(frame / 7 + i * 1.7);
        return (
          <g key={i}>
            {on > 0 && <circle cx={bx} cy={by} r={22} fill={cols[i % 5]} opacity={0.25 * tw * on} />}
            <ellipse cx={bx} cy={by} rx={7} ry={10} fill={on > 0 ? cols[i % 5] : '#555'} stroke={INK} strokeWidth={2} opacity={on > 0 ? 0.6 + 0.4 * tw : 1} />
          </g>
        );
      })}
    </g>
  );
};

/** Mama Mozza's food truck. (x, base) = centre bottom. Serving side faces the camera. */
export const FoodTruck: React.FC<{x: number; y?: number; frame: number; lights?: number; hatch?: number}> = ({x, y = 880, frame, lights = 1, hatch = 1}) => {
  const glow = 0.85 + 0.15 * Math.sin(frame / 9);
  return (
    <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={sw} strokeLinejoin="round">
      <ellipse cx={0} cy={6} rx={480} ry={40} fill="rgba(10,5,20,0.35)" stroke="none" />
      {/* body */}
      <path d="M -440 -90 L -440 -470 Q -440 -500 -410 -500 L 300 -500 Q 330 -500 340 -470 L 340 -90 Z" fill="#fff3dc" />
      {/* cab */}
      <path d="M 340 -90 L 340 -400 L 420 -400 Q 450 -400 466 -360 L 500 -230 L 500 -90 Z" fill="#d6463a" />
      <path d="M 360 -380 L 418 -380 Q 434 -380 444 -352 L 470 -250 L 360 -250 Z" fill="#9fd3f0" />
      <rect x={-440} y={-150} width={940} height={60} fill="#d6463a" />
      <rect x={-440} y={-500} width={780} height={40} fill="#d6463a" />
      {/* checker stripe */}
      {Array.from({length: 26}).map((_, i) => (
        <rect key={i} x={-440 + i * 30} y={-180} width={30} height={30} fill={i % 2 ? '#fff3dc' : '#2f8a4a'} strokeWidth={2} />
      ))}
      {/* serving window */}
      <rect x={-300} y={-420} width={420} height={210} rx={10} fill={lights > 0 ? '#ffd98a' : '#3a3150'} />
      <rect x={-300} y={-420} width={420} height={210} rx={10} fill="url(#truckInside)" stroke="none" opacity={0.5} />
      <defs>
        <linearGradient id="truckInside" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff9a4a" />
          <stop offset="1" stopColor="#fff3c0" />
        </linearGradient>
      </defs>
      {/* oven glow inside */}
      <rect x={-150} y={-380} width={120} height={80} rx={8} fill="#3a2a2a" />
      <rect x={-140} y={-350} width={100} height={42} rx={6} fill="#ff7a2a" opacity={glow} strokeWidth={2} />
      <rect x={20} y={-400} width={70} height={14} fill="#c98f5e" strokeWidth={2} />
      {/* awning (hatch) */}
      <path d={`M -320 -430 L 140 -430 L ${140 + 30 * hatch} ${-430 - 120 * hatch} L ${-320 - 30 * hatch} ${-430 - 120 * hatch} Z`} fill="#d6463a" />
      {Array.from({length: 8}).map((_, i) => (
        <path key={i} d={`M ${-320 + i * 57.5} -430 l 57.5 0 l -4 30 q -24 14 -50 0 Z`} fill={i % 2 ? '#fff3dc' : '#d6463a'} />
      ))}
      {/* fold-out counter */}
      <rect x={-320} y={-212} width={460} height={20} rx={6} fill="#c98f5e" />
      <path d="M -300 -192 L -260 -150 M 120 -192 L 80 -150" stroke={INK} strokeWidth={6} />
      {/* sign on roof */}
      <g transform="translate(-60 -560)">
        <rect x={-260} y={-50} width={520} height={90} rx={20} fill="#2f8a4a" />
        <text x={0} y={12} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={50} fill="#fff3dc" stroke="none">
          MAMA MOZZA&apos;S
        </text>
        <text x={0} y={36} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize={20} fill="#ffd95a" stroke="none">
          ON WHEELS · NO SOURDOUGH (PROMISE)
        </text>
      </g>
      {/* pizza slice mascot */}
      <g transform="translate(240 -585) rotate(12)">
        <path d="M 0 -70 L 50 60 Q 0 78 -50 60 Z" fill="#f6c945" />
        <path d="M -50 60 Q 0 78 50 60 L 54 72 Q 0 92 -54 72 Z" fill="#d9954a" />
        <circle cx={-8} cy={10} r={10} fill="#c0392b" />
        <circle cx={14} cy={40} r={10} fill="#c0392b" />
        <circle cx={-18} cy={46} r={8} fill="#c0392b" />
      </g>
      {/* wheels */}
      {[-300, 380].map((wx) => (
        <g key={wx}>
          <circle cx={wx} cy={-40} r={60} fill="#2b2333" />
          <circle cx={wx} cy={-40} r={26} fill="#b9bac2" />
        </g>
      ))}
      {/* headlight */}
      <circle cx={490} cy={-180} r={14} fill={lights > 0 ? '#fff6c2' : '#888'} />
      <text x={-400} y={-240} fontFamily={FONT} fontWeight={700} fontSize={22} fill="#d6463a" stroke="none">
        OPEN LATE
      </text>
    </g>
  );
};

/** A whole pizza on a board, seen slightly from above. bitten = slices missing (0..8). */
export const Pizza: React.FC<{x: number; y: number; s?: number; missing?: number; steam?: number; frame?: number}> = ({x, y, s = 1, missing = 0, steam = 0, frame = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={3}>
    <ellipse cx={0} cy={0} rx={96} ry={30} fill="#c98f5e" />
    <ellipse cx={0} cy={-6} rx={84} ry={25} fill="#d9954a" />
    <ellipse cx={0} cy={-8} rx={72} ry={20} fill="#f6c945" />
    {[[-36, -10], [10, -16], [40, -4], [-10, 0], [22, 4]].map(([cx, cy], i) => (
      <ellipse key={i} cx={cx} cy={cy - 6} rx={10} ry={5} fill="#c0392b" strokeWidth={2} />
    ))}
    {missing > 0 && <path d={`M 0 -8 L 84 -8 A 84 25 0 0 1 ${84 * Math.cos((missing / 8) * Math.PI * 2)} ${-8 + 25 * Math.sin((missing / 8) * Math.PI * 2)} Z`} fill="#c98f5e" />}
    {steam > 0 &&
      [-30, 0, 30].map((sx, i) => (
        <path key={i} d={`M ${sx} -30 q 12 -20 0 -40 q -12 -20 0 -40`} stroke="#fff" strokeWidth={5} fill="none" opacity={steam * (0.4 + 0.3 * Math.sin(frame / 8 + i))} strokeLinecap="round" transform={`translate(0 ${-((frame + i * 10) % 30)})`} />
      ))}
  </g>
);

/** Single slice (for paws). */
export const Slice: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`} stroke={INK} strokeWidth={3}>
    <path d="M 0 -50 L 34 40 Q 0 52 -34 40 Z" fill="#f6c945" />
    <path d="M -34 40 Q 0 52 34 40 L 37 50 Q 0 64 -37 50 Z" fill="#d9954a" />
    <circle cx={-4} cy={8} r={7} fill="#c0392b" />
    <circle cx={10} cy={28} r={7} fill="#c0392b" />
  </g>
);

/** Closed pizza box (for the getaway). */
export const BoxCarry: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`} stroke={INK} strokeWidth={3} strokeLinejoin="round">
    <path d="M -60 -50 L 60 -50 L 60 0 L -60 0 Z" fill="#e7d3a8" />
    <path d="M -60 -50 L -40 -64 L 80 -64 L 60 -50 Z" fill="#f2e2bd" />
    <path d="M 60 0 L 80 -14 L 80 -64 L 60 -50 Z" fill="#c9b07e" />
    <text x={0} y={-18} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={16} fill="#c0392b" stroke="none">MOZZA</text>
  </g>
);

export const PicnicTable: React.FC<{x: number; y?: number}> = ({x, y = 900}) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={sw}>
    <ellipse cx={0} cy={4} rx={230} ry={26} fill="rgba(10,5,20,0.3)" stroke="none" />
    <path d="M -150 0 L -90 -200 M 150 0 L 90 -200 M -110 0 L -150 -200 M 110 0 L 150 -200" stroke="#6a4630" strokeWidth={16} strokeLinecap="round" />
    <path d="M -150 0 L -90 -200 M 150 0 L 90 -200 M -110 0 L -150 -200 M 110 0 L 150 -200" stroke="#8a5a3c" strokeWidth={9} strokeLinecap="round" />
    <rect x={-220} y={-220} width={440} height={26} rx={6} fill="#a8724a" />
    <rect x={-250} y={-100} width={500} height={20} rx={6} fill="#8a5a3c" />
  </g>
);

/** Cardboard box with eye-holes (Milo's stealth hideout). peek 0..1 = eyes visible, lift raises it. */
export const HideBox: React.FC<{x: number; y?: number; peek?: number; lift?: number; frame: number; shiver?: number}> = ({x, y = 900, peek = 1, lift = 0, frame, shiver = 0}) => {
  const jx = shiver * Math.sin(frame * 2.3) * 3;
  return (
    <g transform={`translate(${x + jx} ${y - lift})`} stroke={INK} strokeWidth={sw} strokeLinejoin="round">
      <ellipse cx={0} cy={4 + lift} rx={150} ry={20} fill="rgba(10,5,20,0.3)" stroke="none" />
      <path d="M -130 0 L -130 -250 L 130 -250 L 130 0 Z" fill="#c8955a" />
      <path d="M -130 -250 L -100 -280 L 160 -280 L 130 -250 Z" fill="#dcae72" />
      <path d="M 130 0 L 160 -30 L 160 -280 L 130 -250 Z" fill="#a8763f" />
      <path d="M -20 -250 L -20 -150" stroke="#8a5a2c" strokeWidth={3} />
      <rect x={-70} y={-120} width={100} height={36} fill="#e7d3a8" strokeWidth={2} />
      <text x={-20} y={-96} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={18} fill="#8a5a2c" stroke="none">
        NOT MILO
      </text>
      <rect x={-80} y={-200} width={120} height={40} rx={10} fill="#1a1322" />
      {peek > 0 && (
        <g stroke="none">
          <circle cx={-50} cy={-180} r={11} fill="#fff" opacity={peek} />
          <circle cx={10} cy={-180} r={11} fill="#fff" opacity={peek} />
          <circle cx={-46} cy={-180} r={5} fill="#1a1322" />
          <circle cx={14} cy={-180} r={5} fill="#1a1322" />
        </g>
      )}
    </g>
  );
};

/** Flashlight prop for a hand. */
export const Flashlight: React.FC<{on?: boolean}> = ({on}) => (
  <g stroke={INK} strokeWidth={3}>
    <rect x={-10} y={-50} width={20} height={60} rx={5} fill="#3e4a5c" />
    <path d="M -16 -50 L 16 -50 L 12 -66 L -12 -66 Z" fill={on ? '#fff6c2' : '#b9bac2'} />
  </g>
);

export const Towel: React.FC = () => (
  <path d="M -70 -10 Q 0 30 70 -10 L 60 60 Q 0 80 -60 60 Z" fill="#7fd8ff" stroke={INK} strokeWidth={3} />
);

/**
 * BANDIT the raccoon. (x, y) = feet. facing 1 = right.
 * pose: 'walk' (on all fours) | 'stand' (hind legs, paws free) | 'salute'.
 * eyesOnly: just two glowing eyes in the dark.
 */
export const Raccoon: React.FC<{
  x: number;
  y: number;
  frame: number;
  facing?: 1 | -1;
  pose?: 'walk' | 'stand' | 'salute';
  moving?: boolean;
  speed?: number;
  holding?: 'slice' | 'box' | 'puffs' | null;
  hat?: boolean;
  eyesOnly?: boolean;
  glow?: number;
  chew?: number;
  s?: number;
  hot?: number;
  blink?: boolean;
}> = ({x, y, frame, facing = 1, pose = 'walk', moving, speed = 1, holding, hat, eyesOnly, glow = 0, chew = 0, s = 1, hot = 0, blink}) => {
  const ph = (frame * 0.45 * speed) % (Math.PI * 2);
  const bob = moving ? Math.abs(Math.sin(ph)) * 10 : Math.sin(frame / 12) * 2;
  const fur = hot > 0 ? `rgb(${130 + hot * 110},${130 - hot * 40},${140 - hot * 70})` : '#8d8a96';
  const dark = '#3a3644';
  const eye = (ex: number, ey: number) => (
    <g>
      <circle cx={ex} cy={ey} r={9} fill={glow > 0 ? '#fffbd0' : '#fff'} stroke="none" />
      {!blink && <circle cx={ex + 3} cy={ey} r={4.5} fill="#1a1322" stroke="none" />}
      {blink && <path d={`M ${ex - 8} ${ey} L ${ex + 8} ${ey}`} stroke={INK} strokeWidth={3} />}
    </g>
  );
  if (eyesOnly) {
    return (
      <g transform={`translate(${x} ${y}) scale(${facing * s} ${s})`}>
        {[-14, 14].map((ex) => (
          <g key={ex}>
            <circle cx={60 + ex} cy={-95} r={22} fill="#fffbd0" opacity={0.35 * glow} />
            <ellipse cx={60 + ex} cy={-95} rx={9} ry={blink ? 1 : 8} fill="#fffbd0" opacity={glow} />
          </g>
        ))}
      </g>
    );
  }
  const Tail = ({tx, ty, rot}: {tx: number; ty: number; rot: number}) => (
    <g transform={`translate(${tx} ${ty}) rotate(${rot + Math.sin(frame / 8) * 6})`}>
      <path d="M 0 0 Q -60 -10 -90 -60 Q -100 -90 -80 -100 Q -50 -60 0 -30 Z" fill={fur} stroke={INK} strokeWidth={sw} />
      {[0.3, 0.55, 0.8].map((t, i) => (
        <path key={i} d={`M ${-30 - t * 60} ${-5 - t * 60} l ${18 + i * 2} ${-18}`} stroke={dark} strokeWidth={12} strokeLinecap="round" />
      ))}
    </g>
  );
  const Head = ({hx, hy}: {hx: number; hy: number}) => (
    <g transform={`translate(${hx} ${hy})`} stroke={INK} strokeWidth={sw}>
      <path d="M -30 -30 L -40 -68 L -10 -42 Z" fill={fur} strokeLinejoin="round" />
      <path d="M 14 -40 L 22 -74 L 38 -36 Z" fill={fur} strokeLinejoin="round" />
      <ellipse cx={0} cy={0} rx={44} ry={38} fill={fur} />
      <path d="M 30 -8 Q 72 2 76 14 Q 60 30 28 22 Z" fill="#e6e1ea" />
      <circle cx={76} cy={12} r={8} fill={INK} />
      {/* the mask */}
      <path d="M -40 -8 Q -20 -26 0 -14 Q 22 -28 46 -10 Q 30 8 6 2 Q -18 10 -40 -8 Z" fill={dark} />
      {eye(-14, -10)}
      {eye(22, -12)}
      <path d={`M 34 24 Q 46 ${30 + chew * 8} 58 24`} stroke={INK} strokeWidth={3} fill="none" />
      {hat && (
        <g transform="translate(-4 -38) rotate(-8)">
          <path d="M -36 4 Q 0 -44 36 4 Z" fill="#d6463a" />
          <path d="M 20 2 L 66 6 L 62 14 L 16 10 Z" fill="#b8362c" />
          <circle cx={0} cy={-14} r={9} fill="#f6c945" strokeWidth={2} />
        </g>
      )}
    </g>
  );
  const held = holding === 'slice' ? <Slice s={0.7} /> : holding === 'box' ? <BoxCarry s={0.75} /> : holding === 'puffs' ? <g transform="scale(0.36)"><PuffsMini /></g> : null;
  return (
    <g transform={`translate(${x} ${y}) scale(${facing * s} ${s})`}>
      <ellipse cx={0} cy={3} rx={70} ry={10} fill="rgba(10,5,20,0.3)" />
      {pose === 'walk' ? (
        <g transform={`translate(0 ${-bob})`}>
          <Tail tx={-62} ty={-60} rot={-10} />
          {[[-40, 0], [-20, 1.5], [30, 3], [48, 4.5]].map(([lx, o], i) => {
            const a = moving ? Math.sin(ph + o) * 22 : 0;
            return <path key={i} d={`M ${lx} -50 L ${lx + a * 0.6} ${-4 + bob}`} stroke={i % 2 ? dark : '#4a4654'} strokeWidth={16} strokeLinecap="round" />;
          })}
          <ellipse cx={0} cy={-70} rx={78} ry={42} fill={fur} stroke={INK} strokeWidth={sw} />
          <path d="M -50 -60 Q 0 -40 50 -60" stroke="#bdb8c6" strokeWidth={8} fill="none" opacity={0.7} />
          <Head hx={78} hy={-100} />
          {held && <g transform="translate(150 -78) rotate(-8)">{held}</g>}
        </g>
      ) : (
        <g transform={`translate(0 ${-bob})`}>
          <Tail tx={-24} ty={-30} rot={20} />
          <path d="M -18 -40 L -22 0 M 18 -40 L 22 0" stroke={dark} strokeWidth={18} strokeLinecap="round" />
          <ellipse cx={0} cy={-90} rx={46} ry={66} fill={fur} stroke={INK} strokeWidth={sw} />
          <ellipse cx={4} cy={-80} rx={26} ry={42} fill="#bdb8c6" opacity={0.8} />
          <Head hx={8} hy={-180} />
          {/* arms */}
          {pose === 'salute' ? (
            <path d="M 30 -120 Q 70 -150 48 -200" stroke={dark} strokeWidth={15} strokeLinecap="round" fill="none" />
          ) : (
            <path d="M 30 -120 Q 64 -110 70 -90" stroke={dark} strokeWidth={15} strokeLinecap="round" fill="none" />
          )}
          <path d="M -26 -120 Q -10 -96 20 -96" stroke={dark} strokeWidth={15} strokeLinecap="round" fill="none" />
          {held && <g transform="translate(64 -96)">{held}</g>}
        </g>
      )}
      {hot > 0.2 && (
        <g transform={`translate(${pose === 'walk' ? 150 : 80} ${pose === 'walk' ? -90 : -168})`} opacity={hot}>
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M 0 0 q ${30 + i * 10} ${-10 + i * 10} ${60 + ((frame * 6 + i * 20) % 50)} ${-6 + i * 8}`} stroke={['#ff4a1a', '#ff9a2a', '#ffd95a'][i]} strokeWidth={14 - i * 3} strokeLinecap="round" fill="none" />
          ))}
        </g>
      )}
    </g>
  );
};

/** Small cheese puff bag for the raccoon (same design as ep01's, fewer details). */
const PuffsMini: React.FC = () => (
  <g stroke={INK} strokeWidth={5}>
    <path d="M -50 -150 L 50 -150 L 56 0 L -56 0 Z" fill="#ff7a1a" strokeLinejoin="round" />
    <text x={0} y={-80} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={30} fill="#fff6c2" stroke="none">
      HOT
    </text>
  </g>
);

/** Fireflies drifting about. */
export const Fireflies: React.FC<{frame: number; n?: number; seed?: string; x0?: number; x1?: number}> = ({frame, n = 14, seed = 'ff', x0 = -200, x1 = 2200}) => (
  <g>
    {Array.from({length: n}).map((_, i) => {
      const bx = x0 + random(`${seed}x${i}`) * (x1 - x0);
      const by = 500 + random(`${seed}y${i}`) * 350;
      const a = 0.5 + 0.5 * Math.sin(frame / (8 + i) + i);
      return <circle key={i} cx={bx + Math.sin(frame / 40 + i) * 40} cy={by + Math.cos(frame / 33 + i) * 25} r={5} fill="#e9ff8a" opacity={a} />;
    })}
  </g>
);

export {StreetLamp, Tree, Bush};
