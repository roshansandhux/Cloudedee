// FINN STICKS – permanent characters, drawn entirely in code.
// Finn: cream notebook, red scarf, brown backpack + bedroll, white gloves, brown boots, thick black outlines.
// Shadow Finn: his corrupted twin – black notebook, glowing crimson eyes, torn scarf + cloak, long claws, red aura.
// Both: origin = between the feet, ~480 px tall at s=1. Arm angles in degrees: 0 = hanging down, 90 = straight out, 180 = up.
import React from 'react';

export const OUT = '#16111a';
const SW = 7; // outline width

export type FinnMood = 'neutral' | 'happy' | 'determined' | 'scared' | 'sad' | 'surprised' | 'confused' | 'worried' | 'tired' | 'smile'
  // fs07 expression pack
  | 'crying' | 'laugh' | 'gritted' | 'hopeful' | 'hurt' | 'blank' | 'pleading';

const mixHex = (a: string, b: string, t: number) => {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const A = p(a);
  const B = p(b);
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, t))).toString(16).padStart(2, '0')).join('');
};

// body geometry (front cover)
const BX0 = -96;
const BX1 = 96;
const BY0 = -478;
const BY1 = -128;
const DEPTH = {x: 18, y: -12};

/** Blink: closed for 4 frames every ~3.5 s (offset per character). */
export const blinkAt = (frame: number, seed = 0) => {
  const p = (frame + seed * 37) % 105;
  return p < 4;
};

type ArmSpec = {a: number; len?: number; bend?: number};

const Arm: React.FC<{side: -1 | 1; spec: ArmSpec; color: string; glove: string; claw?: boolean; children?: React.ReactNode}> = ({side, spec, color, glove, claw, children}) => {
  const len = spec.len ?? 72;
  const a = ((spec.a * side) * Math.PI) / 180; // mirror for left arm
  const sx = side * 90;
  const sy = -232;
  const bend = (spec.bend ?? 0) * side;
  // direction: 0° = down
  const ex = sx + Math.sin(a) * len;
  const ey = sy + Math.cos(a) * len;
  const mx = (sx + ex) / 2 + Math.cos(a) * bend;
  const my = (sy + ey) / 2 - Math.sin(a) * bend;
  const deg = (Math.atan2(ey - my, ex - mx) * 180) / Math.PI;
  return (
    <g>
      <path d={`M ${sx} ${sy} Q ${mx} ${my} ${ex} ${ey}`} stroke={claw ? '#ff2b2b' : OUT} strokeWidth={claw ? 15 : 30} fill="none" strokeLinecap="round" />
      <path d={`M ${sx} ${sy} Q ${mx} ${my} ${ex} ${ey}`} stroke={color} strokeWidth={claw ? 10 : 17} fill="none" strokeLinecap="round" />
      <g transform={`translate(${ex} ${ey}) rotate(${deg - 90})`}>
        {claw ? (
          // long sharp fingers
          <g>
            {[-30, -10, 10, 30].map((o, i) => (
              <path key={i} d={`M ${o * 0.4 - 5} 0 Q ${o * 1.0} ${40} ${o * 1.45} ${92 + (i % 3) * 10} L ${o * 1.45 + 4} ${84 + (i % 3) * 10} Q ${o * 0.8 + 6} ${34} ${o * 0.4 + 7} 0 Z`} fill="#0a0608" stroke="#ff2b2b" strokeWidth={2.5} strokeLinejoin="round" />
            ))}
            <ellipse cx={0} cy={4} rx={22} ry={16} fill="#0a0608" stroke="#ff2b2b" strokeWidth={3} />
          </g>
        ) : (
          <g>
            <circle cx={0} cy={16} r={31} fill={glove} stroke={OUT} strokeWidth={SW} />
            <path d="M -12 4 Q -14 18 -8 28 M 2 2 Q 1 18 6 28" stroke={OUT} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.55} />
            <ellipse cx={-9} cy={4} rx={8} ry={5} fill="#fff" opacity={0.55} />
          </g>
        )}
        {children && <g transform={`translate(0 ${claw ? 30 : 30}) rotate(${-(deg - 90)})`}>{children}</g>}
      </g>
    </g>
  );
};

/** Tears: welling under the eyes, streams down the cheeks, drops fall off the chin edge. t 0..1+ */
const Tears: React.FC<{frame: number; t: number; ey: number}> = ({frame, t, ey}) => {
  const a = Math.min(1, t);
  const len = Math.min(1, t) * 70;
  return (
    <g opacity={a}>
      {[-1, 1].map((sd) => {
        const x0 = sd * 40 + sd * 10;
        const y0 = ey + 24;
        return (
          <g key={sd}>
            <path d={`M ${x0} ${y0} Q ${x0 + sd * 8} ${y0 + len * 0.5} ${x0 + sd * 4} ${y0 + len}`} stroke="#8fd0ff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.85} />
            <path d={`M ${x0 - sd * 2} ${y0 + 4} Q ${x0 + sd * 5} ${y0 + len * 0.5} ${x0 + sd * 2} ${y0 + len - 6}`} stroke="#ffffff" strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.7} />
            {t > 0.6 &&
              [0, 1].map((k) => {
                const ph = ((frame + k * 17 + (sd > 0 ? 9 : 0)) % 34) / 34;
                return <ellipse key={k} cx={x0 + sd * 4} cy={y0 + len + ph * 90} rx={5} ry={7} fill="#8fd0ff" opacity={(1 - ph) * 0.9} />;
              })}
          </g>
        );
      })}
    </g>
  );
};

type FaceFx = {frame?: number; tears?: number; blush?: number; sweat?: number; cheek?: string};
const Face: React.FC<{mood: FinnMood; talk: number; look: {x: number; y: number}; blink: boolean; ink?: string} & FaceFx> = ({mood, talk, look, blink, ink = OUT, frame = 0, tears = 0, blush = 0, sweat = 0, cheek = '#ef8a8a'}) => {
  const ey = -378;
  const lx = look.x * 7;
  const ly = look.y * 6;
  const brows: Record<FinnMood, [number, number, number, number]> = {
    // [inner y, outer y, lift both, curve]
    neutral: [-428, -430, 0, 0],
    happy: [-436, -432, -4, 6],
    smile: [-432, -432, 0, 4],
    determined: [-414, -438, 0, 0],
    scared: [-446, -428, -2, -2],
    worried: [-440, -428, 0, -2],
    sad: [-440, -424, 0, -3],
    surprised: [-452, -448, -6, 6],
    confused: [-428, -444, 0, 2],
    tired: [-424, -424, 0, 0],
    crying: [-450, -424, 0, -4],
    laugh: [-442, -436, -6, 6],
    gritted: [-408, -442, 0, 0],
    hopeful: [-446, -436, -4, 4],
    hurt: [-446, -426, 0, -2],
    blank: [-424, -424, 6, 0],
    pleading: [-452, -428, -2, -4],
  };
  const [bi, bo, lift, curve] = brows[mood];
  const eyeR = mood === 'surprised' || mood === 'scared' ? 1.18 : mood === 'pleading' || mood === 'hurt' || mood === 'hopeful' ? 1.1 : 1;
  const squint = mood === 'happy' ? 0.62 : mood === 'tired' ? 0.5 : mood === 'determined' ? 0.82 : mood === 'gritted' ? 0.68 : mood === 'crying' ? 0.8 : 1;
  const wet = mood === 'crying' || mood === 'hurt' || mood === 'pleading' || tears > 0.2;
  const eye = (cx: number) => {
    if (mood === 'laugh' && !blink) return <path d={`M ${cx - 20} ${ey + 8} Q ${cx} ${ey - 20} ${cx + 20} ${ey + 8}`} stroke={ink} strokeWidth={7} fill="none" strokeLinecap="round" />;
    if (mood === 'blank' && !blink) {
      // heavy lids: empty half-closed stare
      return (
        <g>
          <ellipse cx={cx + lx} cy={ey + 6 + ly} rx={16} ry={15} fill={ink} />
          <path d={`M ${cx - 22} ${ey - 2} L ${cx + 22} ${ey - 2}`} stroke={ink} strokeWidth={6} strokeLinecap="round" />
          <circle cx={cx + lx + 4} cy={ey + 4 + ly} r={3} fill="#fff" opacity={0.6} />
        </g>
      );
    }
    if (blink) return <path d={`M ${cx - 18} ${ey + 4} Q ${cx} ${ey + 12} ${cx + 18} ${ey + 4}`} stroke={ink} strokeWidth={6} fill="none" strokeLinecap="round" />;
    const rx = 17 * eyeR;
    const ry = 25 * eyeR * squint;
    return (
      <g>
        <ellipse cx={cx + lx} cy={ey + ly} rx={rx} ry={ry} fill={ink} />
        <ellipse cx={cx + lx + 5} cy={ey + ly - ry * 0.42} rx={6} ry={7 * Math.max(0.6, squint)} fill="#fff" />
        <circle cx={cx + lx - 6} cy={ey + ly + ry * 0.35} r={wet ? 5 : 2.6} fill="#fff" opacity={0.8} />
        {wet && <ellipse cx={cx + lx - 2} cy={ey + ly + ry * 0.62} rx={rx * 0.85} ry={4} fill="#bfe3ff" opacity={0.75} />}
        {wet && <circle cx={cx + lx + 9} cy={ey + ly - ry * 0.1} r={3.4} fill="#fff" opacity={0.9} />}
        {mood === 'happy' && <rect x={cx - 24} y={ey + ry * 0.35} width={48} height={20} fill="#efe3c6" />}
      </g>
    );
  };
  // mouth
  let mouth: React.ReactNode;
  const my = -318;
  if (talk > 0.06) {
    const h = 6 + talk * 30;
    const w = 22 + talk * 8;
    mouth = (
      <g>
        <path d={`M ${-w} ${my - 4} Q 0 ${my - 8} ${w} ${my - 4} Q ${w * 0.8} ${my + h} 0 ${my + h + 2} Q ${-w * 0.8} ${my + h} ${-w} ${my - 4} Z`} fill="#3a1418" stroke={ink} strokeWidth={5} strokeLinejoin="round" />
        <ellipse cx={0} cy={my + h * 0.7} rx={w * 0.45} ry={h * 0.28} fill="#d9545c" />
      </g>
    );
  } else if (mood === 'laugh') {
    const o = 0.85 + Math.sin(frame / 2.2) * 0.15;
    mouth = (
      <g>
        <path d={`M -34 ${my - 10} Q 0 ${my - 4} 34 ${my - 10} Q 26 ${my + 30 * o} 0 ${my + 32 * o} Q -26 ${my + 30 * o} -34 ${my - 10} Z`} fill="#3a1418" stroke={ink} strokeWidth={5.5} strokeLinejoin="round" />
        <ellipse cx={0} cy={my + 20 * o} rx={16} ry={7 * o} fill="#d9545c" />
      </g>
    );
  } else if (mood === 'crying') {
    const w = Math.sin(frame / 1.6) * 3;
    mouth = <path d={`M -26 ${my + 12} Q -14 ${my - 6 + w} 0 ${my - 4} Q 14 ${my - 6 - w} 26 ${my + 12} Q 0 ${my + 4} -26 ${my + 12} Z`} fill="#3a1418" stroke={ink} strokeWidth={5.5} strokeLinejoin="round" />;
  } else if (mood === 'gritted') {
    mouth = (
      <g>
        <rect x={-30} y={my - 8} width={60} height={22} rx={6} fill="#fffaf0" stroke={ink} strokeWidth={5.5} />
        <path d={`M -30 ${my + 3} L 30 ${my + 3} M -14 ${my - 8} L -14 ${my + 14} M 0 ${my - 8} L 0 ${my + 14} M 14 ${my - 8} L 14 ${my + 14}`} stroke={ink} strokeWidth={3} />
      </g>
    );
  } else if (mood === 'hopeful') mouth = <path d={`M -18 ${my} Q 0 ${my + 12} 18 ${my}`} stroke={ink} strokeWidth={6} fill="none" strokeLinecap="round" />;
  else if (mood === 'hurt') mouth = <path d={`M -16 ${my + 6} Q 0 ${my - 2} 16 ${my + 6}`} stroke={ink} strokeWidth={6} fill="none" strokeLinecap="round" />;
  else if (mood === 'blank') mouth = <path d={`M -10 ${my + 4} L 10 ${my + 4}`} stroke={ink} strokeWidth={5} strokeLinecap="round" />;
  else if (mood === 'pleading') {
    const w = Math.sin(frame / 1.8) * 2;
    mouth = <path d={`M -16 ${my + 6} Q -8 ${my - 2 + w} 0 ${my + 2} Q 8 ${my - 2 - w} 16 ${my + 6}`} stroke={ink} strokeWidth={5.5} fill="none" strokeLinecap="round" />;
  } else if (mood === 'happy' || mood === 'smile') mouth = <path d={`M -30 ${my - 6} Q 0 ${my + 22} 30 ${my - 6}`} stroke={ink} strokeWidth={6} fill="none" strokeLinecap="round" />;
  else if (mood === 'determined') mouth = <path d={`M -26 ${my} Q 2 ${my + 12} 30 ${my - 8}`} stroke={ink} strokeWidth={6} fill="none" strokeLinecap="round" />;
  else if (mood === 'sad' || mood === 'tired') mouth = <path d={`M -22 ${my + 8} Q 0 ${my - 8} 22 ${my + 8}`} stroke={ink} strokeWidth={6} fill="none" strokeLinecap="round" />;
  else if (mood === 'surprised') mouth = <ellipse cx={0} cy={my + 4} rx={11} ry={15} fill="#3a1418" stroke={ink} strokeWidth={5} />;
  else if (mood === 'scared' || mood === 'worried') mouth = <path d={`M -24 ${my + 4} Q -12 ${my - 4} 0 ${my + 4} Q 12 ${my + 12} 24 ${my + 2}`} stroke={ink} strokeWidth={5.5} fill="none" strokeLinecap="round" />;
  else if (mood === 'confused') mouth = <path d={`M -20 ${my + 4} L 22 ${my - 2}`} stroke={ink} strokeWidth={6} strokeLinecap="round" />;
  else mouth = <path d={`M -18 ${my + 2} Q 0 ${my + 8} 18 ${my + 2}`} stroke={ink} strokeWidth={6} fill="none" strokeLinecap="round" />;
  const brow = (side: -1 | 1) => {
    const xi = side * 14;
    const xo = side * 56;
    const yi = bi + lift;
    const yo = bo + lift;
    return <path d={`M ${xi} ${yi} Q ${(xi + xo) / 2} ${(yi + yo) / 2 - curve - 4} ${xo} ${yo}`} stroke={ink} strokeWidth={11} fill="none" strokeLinecap="round" />;
  };
  return (
    <g>
      {eye(-40)}
      {eye(40)}
      {brow(-1)}
      {brow(1)}
      {mouth}
      {blush > 0 && [-1, 1].map((sd) => <ellipse key={`b${sd}`} cx={sd * 62} cy={-336} rx={20} ry={10} fill={cheek} opacity={0.55 * blush} />)}
      {tears > 0 && <Tears frame={frame} t={tears} ey={ey} />}
      {sweat > 0 && (
        <g opacity={sweat} transform={`translate(78 ${-440 + ((frame * 0.8) % 30)})`}>
          <path d="M 0 -16 Q 11 0 0 10 Q -11 0 0 -16 Z" fill="#bfe6ff" stroke={ink} strokeWidth={3.5} />
          <ellipse cx={-3} cy={0} rx={2.5} ry={4} fill="#fff" />
        </g>
      )}
    </g>
  );
};

const Legs: React.FC<{walkPhase?: number; walking?: boolean; pose?: 'stand' | 'sit' | 'kneel'; leg: string; boot: string; bootDark: string}> = ({walkPhase = 0, walking, pose = 'stand', leg, boot, bootDark}) => {
  if (pose === 'kneel') {
    return (
      <g>
        {[-1, 1].map((s) => (
          <g key={s}>
            <ellipse cx={s * 48} cy={-14} rx={48} ry={22} fill={boot} stroke={OUT} strokeWidth={SW} />
            <path d={`M ${s * 20} -30 Q ${s * 48} -40 ${s * 80} -26`} stroke={bootDark} strokeWidth={6} fill="none" />
          </g>
        ))}
      </g>
    );
  }
  return (
    <g>
      {([-1, 1] as const).map((s) => {
        const sw = walking ? Math.sin(walkPhase + (s > 0 ? Math.PI : 0)) : 0;
        const lift = walking ? Math.max(0, -Math.cos(walkPhase + (s > 0 ? Math.PI : 0))) * 16 : 0;
        const fx = s * 44 + sw * 26;
        const fy = -lift;
        const top = pose === 'sit' ? -112 : -150;
        return (
          <g key={s}>
            <path d={`M ${s * 40} ${top} L ${fx} ${fy - 60}`} stroke={OUT} strokeWidth={26} strokeLinecap="round" />
            <path d={`M ${s * 40} ${top} L ${fx} ${fy - 60}`} stroke={leg} strokeWidth={13} strokeLinecap="round" />
            {/* chunky boot: shaft + cuff + toe pointing outward */}
            <g transform={`translate(${fx} ${fy}) scale(${s} 1)`}>
              <path d="M -24 -70 L 24 -70 L 26 -34 Q 62 -36 66 -14 Q 68 2 50 2 L -26 2 Q -30 -16 -24 -70 Z" fill={boot} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
              <rect x={-30} y={-84} width={60} height={22} rx={6} fill={bootDark} stroke={OUT} strokeWidth={SW} />
              <path d="M -24 -5 L 60 -5" stroke={bootDark} strokeWidth={7} strokeLinecap="round" />
              <ellipse cx={34} cy={-22} rx={12} ry={6} fill="#fff" opacity={0.22} />
            </g>
          </g>
        );
      })}
    </g>
  );
};

/** The book body: back cover + page edges + front cover. */
const BookBody: React.FC<{front: [string, string]; back: string; pages: string; pageLine: string; uid: string; stroke?: string; old?: number}> = ({front, back, pages, pageLine, uid, stroke = OUT, old = 0}) => {
  const {x: dx, y: dy} = DEPTH;
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-cover`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={front[0]} />
          <stop offset="1" stopColor={front[1]} />
        </linearGradient>
      </defs>
      {/* back cover */}
      <rect x={BX0 + dx} y={BY0 + dy} width={BX1 - BX0} height={BY1 - BY0} rx={14} fill={back} stroke={stroke} strokeWidth={SW} />
      {/* page block (right side + top) */}
      <path d={`M ${BX1 - 4} ${BY0 + 6} L ${BX1 + dx - 4} ${BY0 + dy + 6} L ${BX1 + dx} ${BY1 + dy - 8} L ${BX1} ${BY1 - 8} Z`} fill={pages} stroke={stroke} strokeWidth={5} strokeLinejoin="round" />
      {[0.25, 0.5, 0.75].map((t) => (
        <path key={t} d={`M ${BX1 + dx * t} ${BY0 + dy * t + 14} L ${BX1 + dx * t} ${BY1 + dy * t - 12}`} stroke={pageLine} strokeWidth={2.5} />
      ))}
      <path d={`M ${BX0 + 8} ${BY0 + 2} L ${BX0 + dx + 8} ${BY0 + dy + 2} L ${BX1 + dx - 8} ${BY0 + dy + 2} L ${BX1 - 8} ${BY0 + 2} Z`} fill={pages} stroke={stroke} strokeWidth={4} strokeLinejoin="round" />
      {/* front cover */}
      <rect x={BX0} y={BY0} width={BX1 - BX0} height={BY1 - BY0} rx={16} fill={`url(#${uid}-cover)`} stroke={stroke} strokeWidth={SW} />
      {/* soft cel shading: darker right edge, highlight top-left */}
      <path d={`M ${BX1 - 30} ${BY0 + 12} Q ${BX1 - 8} ${BY0 + 12} ${BX1 - 8} ${BY0 + 40} L ${BX1 - 8} ${BY1 - 24} Q ${BX1 - 8} ${BY1 - 10} ${BX1 - 30} ${BY1 - 10} Z`} fill="#000" opacity={0.08} />
      <path d={`M ${BX0 + 16} ${BY0 + 40} Q ${BX0 + 16} ${BY0 + 16} ${BX0 + 44} ${BY0 + 16}`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.35} />
      {old > 0 && (
        <g opacity={old}>
          <circle cx={50} cy={-180} r={24} fill="none" stroke="#8a6a3a" strokeWidth={4} opacity={0.5} />
          <path d={`M ${BX1 - 4} ${BY0 + 30} L ${BX1 - 30} ${BY0 + 6}`} stroke={stroke} strokeWidth={4} />
          <path d={`M -70 -200 L -40 -190 M -60 -160 L -30 -170`} stroke="#7a6a50" strokeWidth={3} opacity={0.5} />
        </g>
      )}
    </g>
  );
};

export type FinnProps = {
  frame: number;
  x?: number;
  y?: number;
  s?: number;
  facing?: 1 | -1;
  mood?: FinnMood;
  talk?: number;
  look?: {x: number; y: number};
  arms?: [ArmSpec, ArmSpec]; // [left, right]
  walking?: boolean;
  walkPhase?: number;
  legs?: 'stand' | 'sit' | 'kneel';
  /** sports headband colour (fs08 Jay) */
  band?: string;
  /** 1 = bright red scarf, 0 = drained grey */
  scarf?: number;
  /** 0..1 scarf turns into a chain */
  chain?: number;
  /** backpack full of heavy black stones */
  stones?: boolean;
  /** older, faded Finn */
  old?: number;
  hold?: React.ReactNode; // in right hand
  holdL?: React.ReactNode;
  lean?: number;
  squash?: number;
  blinkSeed?: number;
  eyesClosed?: boolean;
  /** 0..1 colour drain (whole character greyer) */
  drain?: number;
  uid?: string;
  /** hide backpack + scarf tail (lying down) */
  noPack?: boolean;
  /** fs07 expression extras: tears 0..1+, blush 0..1, sweat 0..1 */
  tears?: number;
  blush?: number;
  sweat?: number;
  /** recolour the rig for side characters (Leo etc.) */
  skin?: Skin;
  /** headwear: backwards cap (Leo) */
  cap?: string;
  /** fs09 baker (Rosa / Finn at the bakery): puffy white chef's hat + apron colour */
  toque?: boolean;
  apron?: string;
  /** GIFTS (fs06): red gift ribbons wrapped around the body, 0..4 (fractions fade the next band in); 4+ adds a bow */
  ribbons?: number;
};

export type Skin = {cover: [string, string]; back: string; pages: string; pageLine: string; scarf: [string, string, string]; glove?: string; boot?: [string, string]; pack?: boolean};

/** Gift ribbons around Finn's body (drawn in body space). */
const RibbonWrap: React.FC<{n: number}> = ({n}) => {
  const bands = [
    'M -114 -214 Q 0 -196 114 -216',
    'M -114 -168 Q 0 -150 114 -170',
    'M -112 -236 L 112 -138',
    'M 112 -236 L -112 -140',
  ];
  return (
    <g>
      {bands.map((d, i) => {
        const o = Math.max(0, Math.min(1, n - i));
        if (o <= 0) return null;
        return (
          <g key={i} opacity={o}>
            <path d={d} stroke={OUT} strokeWidth={30} fill="none" strokeLinecap="round" />
            <path d={d} stroke="#d4142a" strokeWidth={22} fill="none" strokeLinecap="round" />
            <path d={d} stroke="#ff5a6a" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} transform="translate(0 -5)" />
          </g>
        );
      })}
      {n >= 4 && (
        <g transform="translate(0 -188)" opacity={Math.min(1, n - 3)}>
          {[-1, 1].map((sd) => (
            <path key={sd} d={`M 0 0 Q ${sd * 60} -50 ${sd * 70} -10 Q ${sd * 60} 30 0 0 Z`} fill="#d4142a" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
          ))}
          {[-1, 1].map((sd) => (
            <path key={`t${sd}`} d={`M 0 4 L ${sd * 34} 60 L ${sd * 20} 64 Z`} fill="#b10f22" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
          ))}
          <circle r={16} fill="#e02236" stroke={OUT} strokeWidth={6} />
        </g>
      )}
    </g>
  );
};

export const Finn: React.FC<FinnProps> = (p) => {
  const {frame, x = 0, y = 0, s = 1, facing = 1, mood = 'neutral', talk = 0, look = {x: 0, y: 0}, walking, legs = 'stand', scarf = 1, chain = 0, stones, old = 0, lean = 0, squash = 1, drain = 0, uid = 'finn'} = p;
  const arms = p.arms ?? [{a: 12}, {a: 12}];
  const walkPhase = p.walkPhase ?? frame * 0.32;
  const breathe = Math.sin(frame / 22) * 0.012;
  const bob = walking ? -Math.abs(Math.sin(walkPhase)) * 8 : 0;
  const kneel = legs === 'kneel' ? 110 : legs === 'sit' ? 14 : 0;
  const dr = Math.max(drain, old * 0.6);
  const sk = p.skin;
  const cover: [string, string] = [mixHex(sk?.cover[0] ?? '#fbf3df', '#b9b2a6', dr), mixHex(sk?.cover[1] ?? '#e6d6b2', '#8f877b', dr)];
  const red = mixHex(mixHex(sk?.scarf[0] ?? '#d8262b', '#7a7476', 1 - scarf), '#6a6466', dr * 0.6);
  const redDark = mixHex(mixHex(sk?.scarf[1] ?? '#9c1218', '#4e494b', 1 - scarf), '#4e494b', dr * 0.6);
  const redHi = mixHex(mixHex(sk?.scarf[2] ?? '#f2574a', '#9a9597', 1 - scarf), '#8a8587', dr * 0.6);
  const brown = mixHex(sk?.boot?.[0] ?? '#b06d2e', '#6e6258', dr);
  const brownDark = mixHex(sk?.boot?.[1] ?? '#7a4519', '#4a4038', dr);
  const glove = mixHex(sk?.glove ?? '#fbf8f0', '#c9c6c0', dr);
  const noPack = p.noPack || sk?.pack === false;
  const blink = p.eyesClosed || blinkAt(frame, p.blinkSeed ?? 0);
  const tailWave = (k: number) => Math.sin(frame / 9 + k) * 10 + (walking ? 14 : 0);
  return (
    <g transform={`translate(${x} ${y}) scale(${s * facing} ${s})`}>
      {/* contact shadow */}
      <ellipse cx={8} cy={2} rx={130} ry={16} fill="#000" opacity={0.28} />
      {legs !== 'kneel' && <Legs walkPhase={walkPhase} walking={walking} pose={legs} leg={mixHex('#2a2430', '#3a3a3e', dr)} boot={brown} bootDark={brownDark} />}
      {legs === 'kneel' && <Legs pose="kneel" leg="#2a2430" boot={brown} bootDark={brownDark} />}
      <g transform={`translate(0 ${bob + kneel}) rotate(${lean} 0 -130) scale(${1 / Math.sqrt(squash)} ${squash * (1 + breathe)})`} style={{transformOrigin: '0px -130px'}}>
        {/* scarf tails flowing behind (left side) */}
        <path
          d={`M -100 -284 Q -150 ${-270 + tailWave(0)} -196 ${-238 + tailWave(1)} Q -226 ${-214 + tailWave(2)} -246 ${-180 + tailWave(2.5)} Q -206 ${-196 + tailWave(1.6)} -176 ${-206 + tailWave(1.2)} Q -136 ${-222 + tailWave(0.5)} -104 -250 Z`}
          fill={red}
          stroke={OUT}
          strokeWidth={SW}
          strokeLinejoin="round"
          opacity={noPack ? 0 : 1 - chain}
        />
        {/* backpack + bedroll behind body (right) */}
        <g opacity={noPack ? 0 : 1}>
          {stones ? (
            <g>
              <rect x={56} y={-360} width={118} height={210} rx={28} fill={brownDark} stroke={OUT} strokeWidth={SW} />
              {[[86, -372, 30], [128, -380, 34], [160, -362, 24], [104, -394, 22]].map(([cx, cy, r], i) => (
                <ellipse key={i} cx={cx} cy={cy} rx={r} ry={r * 0.82} fill="#1b171c" stroke={OUT} strokeWidth={5} />
              ))}
            </g>
          ) : (
            <g>
              <rect x={60} y={-346} width={96} height={196} rx={22} fill={brown} stroke={OUT} strokeWidth={SW} />
              <rect x={112} y={-300} width={52} height={70} rx={12} fill={brownDark} stroke={OUT} strokeWidth={5} />
              <rect x={60} y={-390} width={116} height={52} rx={26} fill="#c98a3e" stroke={OUT} strokeWidth={SW} />
              <circle cx={162} cy={-364} r={22} fill="#d39a4e" stroke={OUT} strokeWidth={5} />
              <path d="M 162 -364 m -3 0 a 3 3 0 1 1 6 0 a 8 8 0 1 1 -14 2 a 13 13 0 1 1 22 -3" stroke={brownDark} strokeWidth={4} fill="none" />
            </g>
          )}
        </g>
        <BookBody uid={uid} front={cover} back={mixHex(sk?.back ?? '#d8c59c', '#7e776c', dr)} pages={mixHex(sk?.pages ?? '#fff8e8', '#c8c3ba', dr)} pageLine={mixHex(sk?.pageLine ?? '#cbb88e', '#8c867c', dr)} old={old} />
        {p.band && (
          <g>
            <path d={`M ${BX0 - 4} -462 L ${BX1 + DEPTH.x + 2} -474 L ${BX1 + DEPTH.x + 2} -446 L ${BX0 - 4} -434 Z`} fill={p.band} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
            <path d={`M ${BX0 - 2} -450 Q -140 -440 -150 -404 Q -126 -420 -108 -424 Q -124 -396 -118 -372 Q -100 -414 ${BX0 - 2} -440 Z`} fill={p.band} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
            <path d={`M ${BX0 + 10} -452 L ${BX1} -466`} stroke="#fff" strokeWidth={4} opacity={0.35} />
          </g>
        )}
        {p.cap && (
          <g>
            <path d="M -100 -468 Q -96 -540 0 -544 Q 96 -540 100 -468 Z" fill={p.cap} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M -100 -474 Q -150 -480 -176 -462 Q -150 -448 -98 -458 Z" fill={p.cap} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
            <path d="M -60 -530 Q 0 -548 60 -530" stroke="#fff" strokeWidth={5} fill="none" opacity={0.3} />
            <circle cx={0} cy={-544} r={9} fill={p.cap} stroke={OUT} strokeWidth={4} />
          </g>
        )}
        {p.toque && (
          <g>
            <rect x={-92} y={-520} width={184} height={60} rx={10} fill="#fbf8f2" stroke={OUT} strokeWidth={SW} />
            <path d="M -96 -516 Q -150 -560 -110 -610 Q -90 -660 -30 -640 Q 0 -690 50 -650 Q 110 -670 120 -610 Q 160 -560 96 -516 Z" fill="#fbf8f2" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M -40 -600 Q -30 -560 -40 -530 M 30 -610 Q 40 -570 30 -530" stroke="#d8d2c4" strokeWidth={5} fill="none" />
          </g>
        )}
        {p.apron && (
          <g>
            <path d="M -50 -262 Q -30 -300 0 -300 Q 30 -300 50 -262" stroke={OUT} strokeWidth={6} fill="none" />
            <path d={`M -80 -250 L 80 -250 L 92 -80 Q 0 -66 -92 -80 Z`} fill={p.apron} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
            <rect x={-40} y={-190} width={80} height={46} rx={6} fill="none" stroke={OUT} strokeWidth={4} opacity={0.5} />
            <path d="M -70 -240 L 70 -240" stroke="#fff" strokeWidth={4} opacity={0.3} />
          </g>
        )}
        {/* backpack straps */}
        {!noPack && [-62, 62].map((sx) => (
          <g key={sx}>
            <rect x={sx - 10} y={-262} width={20} height={130} fill={brown} stroke={OUT} strokeWidth={5} />
            <rect x={sx - 15} y={-208} width={30} height={26} rx={4} fill="#d9a441" stroke={OUT} strokeWidth={5} />
            <rect x={sx - 6} y={-201} width={12} height={12} fill={brownDark} />
          </g>
        ))}
        <Face mood={mood} talk={talk} look={look} blink={blink} frame={frame} tears={p.tears} blush={p.blush} sweat={p.sweat} />
        {(p.ribbons ?? 0) > 0 && <RibbonWrap n={p.ribbons ?? 0} />}
        {old > 0 && (
          <g opacity={old} stroke={OUT} strokeWidth={5} fill="none">
            <circle cx={-40} cy={-378} r={30} />
            <circle cx={40} cy={-378} r={30} />
            <path d="M -10 -380 L 10 -380" />
          </g>
        )}
        {/* scarf wrap */}
        <g opacity={1 - chain}>
          <path d={`M -108 -298 Q 0 -278 110 -300 L 112 -252 Q 0 -232 -110 -250 Z`} fill={red} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
          <path d="M -98 -286 Q 0 -266 100 -288" stroke={redHi} strokeWidth={6} fill="none" opacity={0.8} />
          <path d="M -60 -258 Q 0 -246 70 -260" stroke={redDark} strokeWidth={6} fill="none" />
          {/* knot */}
          <path d={`M -112 -296 Q -140 -280 -126 -246 Q -104 -238 -96 -262 Z`} fill={redDark} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
        </g>
        {chain > 0 && (
          <g opacity={chain}>
            {Array.from({length: 9}).map((_, i) => {
              const cx = -100 + i * 25;
              return <ellipse key={i} cx={cx} cy={-274 + (i % 2) * 2} rx={i % 2 ? 14 : 16} ry={i % 2 ? 6 : 14} fill="none" stroke="#5d5a62" strokeWidth={8} />;
            })}
            {/* dangling chain to the floor */}
            {Array.from({length: 9}).map((_, i) => (
              <ellipse key={`d${i}`} cx={-118 - i * 4} cy={-262 + i * 26} rx={i % 2 ? 6 : 12} ry={i % 2 ? 13 : 12} fill="none" stroke="#4d4a52" strokeWidth={7} />
            ))}
          </g>
        )}
        {legs === 'sit' &&
          [-1, 1].map((sd) => (
            <g key={`k${sd}`}>
              <ellipse cx={sd * 46} cy={-118} rx={38} ry={26} fill={mixHex('#2a2430', '#3a3a3e', dr)} stroke={OUT} strokeWidth={SW} />
              <ellipse cx={sd * 46 - 8} cy={-126} rx={14} ry={7} fill="#fff" opacity={0.12} />
            </g>
          ))}
        <Arm side={-1} spec={arms[0]} color={glove} glove={glove}>
          {p.holdL}
        </Arm>
        <Arm side={1} spec={arms[1]} color={glove} glove={glove}>
          {p.hold}
        </Arm>
      </g>
    </g>
  );
};

export type ShadowProps = {
  frame: number;
  x?: number;
  y?: number;
  s?: number;
  facing?: 1 | -1;
  /** 0..1 fade in out of the darkness */
  emerge?: number;
  /** 0..1 crescent grin */
  smile?: number;
  talk?: number;
  arms?: [ArmSpec, ArmSpec];
  /** aura strength 0..1.5 */
  aura?: number;
  eyes?: 'narrow' | 'wide' | 'sad';
  uid?: string;
  lean?: number;
  /** look direction for the eye glow */
  look?: {x: number; y: number};
  /** draw only the eyes (hidden body in darkness) */
  eyesOnly?: boolean;
  /** HYPE look (fs03): gold sunglasses over the eyes, 0..1 */
  shades?: number;
  /** STAY look (fs04): office lanyard + ID badge with this text */
  badge?: string;
  /** call-centre headset (fs05 "bank security officer") */
  headset?: boolean;
  /** LUCK look (fs08): referee stripes on the body + whistle on a cord, 0..1 */
  referee?: number;
  /** whistle at the mouth (blowing), 0..1 */
  blow?: number;
  /** MENTOR look (fs09 "online guru"): slick gold-streaked quiff, face-mic headset, gold chain with a $ medallion, 0..1 */
  guru?: number;
  /** THE RUSH look (fs10): glowing pink BUY button for a heart + sparkles around him, 0..1 (pulse = beat strength) */
  rush?: number;
  /** DOPAMINE look (fs10): purple eyes / aura / rim instead of red */
  purple?: boolean;
  /** tiny shopping bag in his hand-side, 0..1 */
  bag?: number;
  /** DOPAMINE grown huge: discount stickers, dangling receipts, shopping bags + golden glow inside, 0..1 */
  stickers?: number;
  /** TOO SMALL look (fs11): a giant magnifying glass held up at his side, 0..1; magTilt = degrees */
  magnifier?: number;
  magTilt?: number;
};

/** tiny sparkle on gold */
const Glow2: React.FC<{x: number; y: number}> = ({x, y}) => <path d={`M ${x} ${y - 12} L ${x + 3} ${y - 3} L ${x + 12} ${y} L ${x + 3} ${y + 3} L ${x} ${y + 12} L ${x - 3} ${y + 3} L ${x - 12} ${y} L ${x - 3} ${y - 3} Z`} fill="#fff8e0" />;

export const Shadow: React.FC<ShadowProps> = (p) => {
  const {frame, x = 0, y = 0, s = 1, facing = 1, emerge = 1, smile = 0, talk = 0, aura = 1, eyes = 'narrow', uid = 'shadow', lean = 0, look = {x: 0, y: 0}} = p;
  const arms = p.arms ?? [{a: 22, len: 130, bend: 18}, {a: 22, len: 130, bend: 18}];
  const flick = 0.75 + 0.25 * Math.sin(frame / 3.1) * Math.sin(frame / 5.3 + 1);
  const hover = Math.sin(frame / 25) * 6;
  const lx = look.x * 8;
  const ly = look.y * 6;
  const eyeShape = (side: -1 | 1) => {
    const cx = side * 40 + lx;
    const cy = -376 + ly;
    if (eyes === 'wide') return `M ${cx - 22} ${cy} Q ${cx} ${cy - 26} ${cx + 22} ${cy} Q ${cx} ${cy + 22} ${cx - 22} ${cy} Z`;
    if (eyes === 'sad') return `M ${cx - side * 24} ${cy - 2} Q ${cx} ${cy - 12} ${cx + side * 22} ${cy + 8} Q ${cx} ${cy + 14} ${cx - side * 24} ${cy - 2} Z`;
    // narrow, angry: top edge slopes down toward the nose
    const d = -side; // toward centre
    return `M ${cx - d * 26} ${cy - 12} L ${cx + d * 22} ${cy + 6} Q ${cx + d * 10} ${cy + 22} ${cx - d * 8} ${cy + 16} Q ${cx - d * 26} ${cy + 8} ${cx - d * 26} ${cy - 12} Z`;
  };
  const tatter = (n: number, x0: number, x1: number, yb: number, amp: number, ph: number) =>
    Array.from({length: n + 1})
      .map((_, i) => {
        const t = i / n;
        const xx = x0 + (x1 - x0) * t;
        const yy = yb + (i % 2 ? -amp : amp * 0.3) + Math.sin(frame / 7 + i * 1.7 + ph) * 8;
        return `L ${xx} ${yy}`;
      })
      .join(' ');
  const C = p.purple
    ? {rim: '#b46bff', aura: '#7a1cff', aura2: '#5a12c0', smoke: '#9a4dff', eyeGlow: '#a64dff', eye: '#c58cff', eyeHi: '#f0e0ff', mouthHi: '#d8b0ff'}
    : {rim: '#ff2b2b', aura: '#d1001c', aura2: '#a00016', smoke: '#e0182c', eyeGlow: '#ff1a1a', eye: '#ff3b30', eyeHi: '#ffd0c8', mouthHi: '#ff8a7a'};
  const filt = `${uid}-glow`;
  const smoke = `${uid}-smoke`;
  if (p.eyesOnly) {
    return (
      <g transform={`translate(${x} ${y}) scale(${s * facing} ${s})`} opacity={emerge}>
        <defs>
          <filter id={filt} x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="9" />
          </filter>
        </defs>
        {([-1, 1] as const).map((sd) => (
          <g key={sd}>
            <path d={eyeShape(sd)} fill={C.eyeGlow} filter={`url(#${filt})`} opacity={0.9 * flick} />
            <path d={eyeShape(sd)} fill={C.eye} />
            <path d={eyeShape(sd)} fill={C.eyeHi} transform={`translate(${sd * 40 + lx} ${-376 + ly}) scale(0.4) translate(${-(sd * 40 + lx)} ${376 - ly})`} />
          </g>
        ))}
      </g>
    );
  }
  return (
    <g transform={`translate(${x} ${y + (1 - emerge) * 40 + hover * 0.4}) scale(${s * facing} ${s}) rotate(${lean} 0 -130)`} opacity={Math.min(1, emerge * 1.2)}>
      <defs>
        <filter id={filt} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
        <filter id={smoke} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <linearGradient id={`${uid}-cloak`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1c1216" />
          <stop offset="1" stopColor="#060305" />
        </linearGradient>
      </defs>
      {/* aura: blurred red silhouette behind */}
      <g opacity={0.85 * aura * flick} filter={`url(#${filt})`}>
        <rect x={-120} y={-500} width={250} height={390} rx={30} fill={C.aura} />
        <path d={`M -170 -280 Q -200 -100 -150 0 L 170 0 Q 210 -100 170 -280 Z`} fill={C.aura2} />
      </g>
      {/* smoke / flame wisps above */}
      <g filter={`url(#${smoke})`} opacity={0.9 * aura}>
        {[0, 1, 2, 3, 4].map((i) => {
          const t = ((frame / 70 + i * 0.21) % 1);
          const bx = -80 + i * 42 + Math.sin(frame / 13 + i) * 14;
          return <path key={i} d={`M ${bx} -480 Q ${bx + 30 * Math.sin(i + frame / 20)} ${-520 - t * 60} ${bx - 10} ${-560 - t * 110}`} stroke={C.smoke} strokeWidth={10 * (1 - t) + 2} fill="none" strokeLinecap="round" opacity={1 - t} />;
        })}
      </g>
      <path d={`M -60 -500 Q -100 -560 -40 -590 Q 10 -620 -10 -650 Q 60 -610 30 -560 Q 80 -580 90 -620 Q 130 -560 70 -510 Z`} fill="none" stroke={C.smoke} strokeWidth={8} opacity={0.75 * aura * flick} strokeLinejoin="round" transform={`translate(${Math.sin(frame / 15) * 6} 0)`} />
      {/* cloak – tattered, covers the legs */}
      <path
        d={`M -110 -280 Q -160 -150 -150 -20 ${tatter(12, -150, 150, -6, 40, 0)} Q 165 -150 110 -280 Z`}
        fill={`url(#${uid}-cloak)`}
        stroke={C.rim}
        strokeWidth={3}
        strokeLinejoin="round"
      />
      {/* legs peeking out: jagged dark shins */}
      <BookBody uid={uid} front={['#231820', '#09060a']} back="#120b10" pages="#2a1219" pageLine="#7a1424" stroke={C.rim} />
      {/* LUCK: referee stripes (below the face) */}
      {(p.referee ?? 0) > 0 && (
        <g opacity={p.referee}>
          {[-72, -36, 0, 36, 72].map((sx) => (
            <rect key={sx} x={sx - 9} y={-300} width={18} height={168} fill="#d9d4cc" opacity={0.85} />
          ))}
          <rect x={BX0} y={-300} width={BX1 - BX0} height={10} fill={C.rim} opacity={0.8} />
        </g>
      )}
      {/* red rim on page edges */}
      <path d={`M ${BX1 + DEPTH.x} ${BY0 + DEPTH.y + 10} L ${BX1 + DEPTH.x} ${BY1 + DEPTH.y - 10}`} stroke={C.rim} strokeWidth={3} opacity={0.8} />
      {/* eyes */}
      {([-1, 1] as const).map((sd) => (
        <g key={sd}>
          <path d={eyeShape(sd)} fill={C.eyeGlow} filter={`url(#${filt})`} opacity={0.9 * flick} />
          <path d={eyeShape(sd)} fill={C.eye} />
          <path d={eyeShape(sd)} fill={C.eyeHi} opacity={0.85} transform={`translate(${sd * 40 + lx} ${-374 + ly}) scale(0.45) translate(${-(sd * 40 + lx)} ${374 - ly})`} />
        </g>
      ))}
      {/* HYPE: gold sunglasses (eyes glow through the lenses' edge) */}
      {(p.shades ?? 0) > 0 && (
        <g opacity={p.shades}>
          <path d="M -98 -398 L 98 -398 L 92 -380 L 4 -380 L 0 -372 L -4 -380 L -92 -380 Z" fill="#f2c14e" stroke="#2a1a05" strokeWidth={3} />
          {([-1, 1] as const).map((sd) => (
            <g key={sd}>
              <path d={`M ${sd * 8} -384 L ${sd * 92} -384 Q ${sd * 90} -340 ${sd * 52} -338 Q ${sd * 14} -340 ${sd * 8} -384 Z`} fill="#17080c" stroke="#f2c14e" strokeWidth={5} />
              <path d={`M ${sd * 24} -376 L ${sd * 50} -376 L ${sd * 34} -352 Z`} fill="#ffffff" opacity={0.35} />
              <path d={`M ${sd * 60} -352 Q ${sd * 74} -350 ${sd * 82} -362`} stroke={C.eye} strokeWidth={4} fill="none" opacity={0.9} />
            </g>
          ))}
          <path d="M -98 -392 L -124 -404 M 98 -392 L 124 -404" stroke="#f2c14e" strokeWidth={6} strokeLinecap="round" />
        </g>
      )}
      {/* grin / mouth */}
      {talk > 0.06 ? (
        <path d={`M -34 -318 Q 0 ${-312 + talk * 34} 34 -318 Q 0 ${-308 + talk * 10} -34 -318 Z`} fill={C.rim} stroke={C.mouthHi} strokeWidth={2} />
      ) : smile > 0.02 ? (
        <g opacity={Math.min(1, smile * 1.5)}>
          <path d={`M ${-46 * smile} ${-322} Q 0 ${-322 + 30 * smile} ${46 * smile} ${-322} Q 0 ${-322 + 14 * smile} ${-46 * smile} -322 Z`} fill={C.rim} />
          <path d={`M ${-46 * smile} ${-322} Q 0 ${-322 + 30 * smile} ${46 * smile} ${-322} Q 0 ${-322 + 14 * smile} ${-46 * smile} -322 Z`} fill={C.rim} filter={`url(#${filt})`} opacity={0.6} />
          {smile > 0.6 && [-24, -8, 8, 24].map((tx) => <path key={tx} d={`M ${tx - 4} ${-318 + 4} L ${tx} ${-318 + 14} L ${tx + 4} ${-318 + 4}`} fill="#1a0a0e" />)}
        </g>
      ) : null}
      {/* torn scarf collar */}
      <path d={`M -112 -300 Q 0 -276 112 -302 L 118 -248 Q 0 -228 -116 -250 Z`} fill="#140b10" stroke={C.rim} strokeWidth={3} strokeLinejoin="round" />
      <path
        d={`M -100 -290 Q -160 ${-300 + Math.sin(frame / 8) * 14} -220 ${-330 + Math.sin(frame / 6) * 18} L -200 ${-300 + Math.sin(frame / 7) * 12} L -240 ${-290 + Math.sin(frame / 5) * 16} L -190 -270 L -230 ${-250 + Math.sin(frame / 9) * 14} L -150 -256 Z`}
        fill="#140b10"
        stroke={C.rim}
        strokeWidth={3}
        strokeLinejoin="round"
      />
      {p.headset && (
        <g>
          <path d="M -128 -372 Q -132 -530 0 -532 Q 132 -530 128 -372" stroke="#2a2a33" strokeWidth={12} fill="none" />
          <rect x={-146} y={-410} width={30} height={64} rx={12} fill="#2a2a33" stroke={C.rim} strokeWidth={3} />
          <rect x={116} y={-410} width={30} height={64} rx={12} fill="#2a2a33" stroke={C.rim} strokeWidth={3} />
          <path d="M -132 -350 Q -110 -300 -50 -306" stroke="#2a2a33" strokeWidth={7} fill="none" />
          <circle cx={-46} cy={-306} r={10} fill="#3a3a44" stroke={C.rim} strokeWidth={2} />
        </g>
      )}
      {(p.referee ?? 0) > 0 && (
        <g opacity={p.referee}>
          {(p.blow ?? 0) > 0.05 ? (
            <g>
              <rect x={-10} y={-330} width={58} height={22} rx={10} fill="#c9ccd4" stroke="#2a2a33" strokeWidth={3} />
              <circle cx={48} cy={-319} r={16} fill="#c9ccd4" stroke="#2a2a33" strokeWidth={3} />
              <circle cx={48} cy={-319} r={5} fill="#2a2a33" />
            </g>
          ) : (
            <g>
              <path d="M -52 -262 Q -30 -190 0 -178 Q 30 -190 52 -262" stroke={C.rim} strokeWidth={4} fill="none" />
              <rect x={-24} y={-186} width={40} height={16} rx={7} fill="#c9ccd4" stroke="#2a2a33" strokeWidth={3} />
              <circle cx={18} cy={-170} r={12} fill="#c9ccd4" stroke="#2a2a33" strokeWidth={3} />
            </g>
          )}
        </g>
      )}
      {(p.stickers ?? 0) > 0 && (
        <g opacity={p.stickers}>
          <circle cx={0} cy={-200} r={70} fill="#ffcf4a" filter={`url(#${filt})`} opacity={0.6 + 0.2 * Math.sin(frame / 6)} />
          {[
            [-70, -270, '50%', '#ffcf4a', -12],
            [60, -150, 'SALE', '#ff4fb0', 10],
            [-50, -110, '-30%', '#4ee8a0', 6],
            [75, -250, '2 LEFT', '#ff8a3a', -8],
            [-10, -60, 'DEAL', '#7fc8ff', 4],
          ].map(([sx, sy, t, c, r], i) => (
            <g key={i} transform={`translate(${sx} ${sy}) rotate(${r})`}>
              <circle r={30} fill={c as string} stroke="#1a0a12" strokeWidth={3} />
              <text y={8} textAnchor="middle" transform={`scale(${facing} 1)`} fontFamily="Bebas Neue, Impact, sans-serif" fontSize={(t as string).length > 4 ? 18 : 24} fill="#1a0a12">{t}</text>
            </g>
          ))}
          {[-140, -118, 118, 140].map((rx, i) => (
            <g key={rx} transform={`translate(${rx} -170) rotate(${Math.sin(frame / 9 + i) * 6})`}>
              <rect x={-12} y={0} width={24} height={110 + i * 14} fill="#f6f2ea" stroke="#1a0a12" strokeWidth={2} />
              {[18, 34, 50, 66, 82].map((ly) => <path key={ly} d={`M -7 ${ly} L 7 ${ly}`} stroke="#8a8494" strokeWidth={2} />)}
            </g>
          ))}
          {[-150, 150].map((bx, i) => (
            <g key={bx} transform={`translate(${bx} -40)`}>
              <rect x={-38} y={-60} width={76} height={70} rx={6} fill={i ? '#ff4fb0' : '#ffcf4a'} stroke="#1a0a12" strokeWidth={3} />
              <path d="M -18 -60 Q 0 -96 18 -60" stroke="#1a0a12" strokeWidth={4} fill="none" />
            </g>
          ))}
        </g>
      )}
      {(p.magnifier ?? 0) > 0 && (
        <g opacity={p.magnifier} transform={`translate(175 -120) rotate(${(p.magTilt ?? -20) + Math.sin(frame / 14) * 3})`}>
          <rect x={-9} y={-10} width={18} height={130} rx={8} fill="#3a2418" stroke="#1a0a12" strokeWidth={3} />
          <circle cx={0} cy={-90} r={84} fill="#cfe4ff" opacity={0.25} />
          <circle cx={0} cy={-90} r={84} fill="none" stroke="#c9a24a" strokeWidth={14} />
          <circle cx={0} cy={-90} r={84} fill="none" stroke="#1a0a12" strokeWidth={3} />
          <path d="M -46 -130 Q -30 -150 -6 -152" stroke="#ffffff" strokeWidth={8} fill="none" opacity={0.6} strokeLinecap="round" />
        </g>
      )}
      {(p.bag ?? 0) > 0 && (
        <g opacity={p.bag} transform={`translate(150 -150) rotate(${Math.sin(frame / 10) * 8})`}>
          <path d="M -14 -30 Q 0 -56 14 -30" stroke="#f0e0ff" strokeWidth={5} fill="none" />
          <rect x={-30} y={-32} width={60} height={56} rx={6} fill="#ff4fb0" stroke="#f0e0ff" strokeWidth={4} />
          <text y={6} textAnchor="middle" transform={`scale(${facing} 1)`} fontFamily="Bebas Neue, Impact, sans-serif" fontSize={22} fill="#fff">BUY</text>
        </g>
      )}
      {(p.rush ?? 0) > 0 && (
        <g opacity={p.rush}>
          {Array.from({length: 9}).map((_, i) => {
            const t = ((frame / 40 + i * 0.137) % 1);
            const sx = Math.sin(i * 2.4) * 170 + Math.sin(frame / 17 + i) * 12;
            const sy = -120 - t * 420;
            const r = 10 * Math.sin(Math.PI * t);
            return <path key={i} d={`M ${sx} ${sy - r * 2} L ${sx + r * 0.5} ${sy - r * 0.5} L ${sx + r * 2} ${sy} L ${sx + r * 0.5} ${sy + r * 0.5} L ${sx} ${sy + r * 2} L ${sx - r * 0.5} ${sy + r * 0.5} L ${sx - r * 2} ${sy} L ${sx - r * 0.5} ${sy - r * 0.5} Z`} fill="#ffd6f0" />;
          })}
          {(() => {
            const beatK = Math.pow(Math.max(0, Math.sin(frame / 4.5)), 8);
            return (
              <g transform={`translate(0 -200) scale(${1 + 0.12 * beatK})`}>
                <rect x={-62} y={-30} width={124} height={60} rx={30} fill="#ff4fb0" filter={`url(#${filt})`} opacity={0.9} />
                <rect x={-58} y={-28} width={116} height={56} rx={28} fill="#ff4fb0" stroke="#ffd6f0" strokeWidth={4} />
                <text x={0} y={14} textAnchor="middle" transform={`scale(${facing} 1)`} fontFamily="Bebas Neue, Impact, sans-serif" fontSize={40} fill="#fff" letterSpacing={3}>BUY</text>
              </g>
            );
          })()}
        </g>
      )}
      {(p.guru ?? 0) > 0 && (
        <g opacity={p.guru}>
          {/* slick quiff */}
          <path d={`M -96 -488 Q -120 -560 -40 -586 Q 40 -612 120 -566 Q ${150 + Math.sin(frame / 20) * 4} -540 108 -500 Q 60 -540 -10 -528 Q -60 -520 -96 -488 Z`} fill="#0e080b" stroke={C.rim} strokeWidth={3} strokeLinejoin="round" />
          <path d="M -50 -566 Q 30 -598 104 -560" stroke="#f2c14e" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.9} />
          {/* face mic */}
          <path d="M -124 -396 Q -128 -340 -96 -322 L -46 -318" stroke="#e8d2b0" strokeWidth={5} fill="none" strokeLinecap="round" />
          <rect x={-136} y={-414} width={22} height={40} rx={10} fill="#e8d2b0" stroke="#2a1a05" strokeWidth={3} />
          <circle cx={-44} cy={-318} r={8} fill="#3a3440" stroke="#e8d2b0" strokeWidth={3} />
          {/* gold chain + $ medallion */}
          <path d="M -70 -268 Q -40 -186 0 -176 Q 40 -186 70 -268" stroke="#f2c14e" strokeWidth={8} fill="none" strokeDasharray="10 5" />
          <circle cx={0} cy={-160} r={30} fill="#f2c14e" stroke="#8a6410" strokeWidth={4} />
          <text x={0} y={-146} textAnchor="middle" fontFamily="Bebas Neue, Impact, sans-serif" fontSize={40} fill="#5a3e06">$</text>
          <Glow2 x={-18} y={-176} />
        </g>
      )}
      {p.badge && (
        <g>
          <path d="M -60 -262 L -6 -170 M 60 -262 L 6 -170" stroke="#c9a33a" strokeWidth={7} strokeLinecap="round" />
          <rect x={-46} y={-176} width={92} height={112} rx={8} fill="#f1ece0" stroke={C.rim} strokeWidth={4} />
          <rect x={-46} y={-176} width={92} height={26} rx={6} fill={C.aura} />
          <circle cx={0} cy={-124} r={20} fill="#0e080b" />
          <text x={0} y={-80} textAnchor="middle" fontFamily="Bebas Neue, Impact, sans-serif" fontSize={Math.min(30, 190 / p.badge.length)} fill="#16111a">{p.badge}</text>
        </g>
      )}
      <Arm side={-1} spec={arms[0]} color="#0e080b" glove="#0e080b" claw />
      <Arm side={1} spec={arms[1]} color="#0e080b" glove="#0e080b" claw />
    </g>
  );
};
