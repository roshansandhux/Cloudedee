// RIVET – a small one-wheeled robot, drawn in code (not the human rig).
// Origin (0,0) = where the wheel touches the ground. ~430 px tall at scale 1.
// Screen face: glowing eyes change with mood; LED mouth shows a waveform from the voice loudness.
// The front arm is telescopic: give `reach` a WORLD point and the claw goes there (holding `holding`).
import React from 'react';
import {random} from 'remotion';
import type {Mood} from '../../engine/timeline';
import {INK} from '../../lib/theme';

type V = {x: number; y: number};
export type RobotPose = 'down' | 'up' | 'wave' | 'point' | 'shrug' | 'think' | 'hips';
export type RobotFace = Mood | 'error';

export const ROBOT_HEAD_TOP = 425;
const SHOULDER_Y = -205;
const SHOULDER_X = 82;

const ARM: Record<RobotPose, V> = {
  down: {x: 26, y: 120},
  up: {x: 50, y: -125},
  wave: {x: 70, y: -110},
  point: {x: 150, y: -20},
  shrug: {x: 70, y: -30},
  think: {x: -30, y: -85},
  hips: {x: 10, y: 60},
};

export type RobotProps = {
  x: number;
  y: number;
  frame: number;
  face?: RobotFace;
  talk?: number;
  scale?: number;
  /** screen-left arm and screen-right arm */
  pose?: [RobotPose, RobotPose] | RobotPose;
  /** world-space target for the RIGHT (front) claw – overrides its pose */
  reach?: V | null;
  /** world-space target for the LEFT claw */
  reachL?: V | null;
  /** drawn at the right claw tip (claw-local coords, already un-scaled) */
  holding?: React.ReactNode;
  clawClosed?: boolean;
  /** pupils, -1..1 */
  look?: V;
  /** chest screen text (e.g. "FLOAT 99%") */
  screen?: string;
  screenColor?: string;
  lean?: number;
  /** squash/stretch (1 = none) */
  squash?: number;
  /** distance rolled (px) – spins the wheel */
  roll?: number;
  lifeJacket?: boolean;
  uid?: string;
};

const EYE = '#6ff3e8';

export const Robot: React.FC<RobotProps> = (p) => {
  const s = p.scale ?? 1;
  const f = p.frame;
  const face = p.face ?? 'neutral';
  const talk = Math.max(0, Math.min(1, p.talk ?? 0));
  const uid = p.uid ?? 'rivet';
  const look = p.look ?? {x: 0, y: 0};
  const hover = Math.sin(f / 18) * 2.5;
  const squash = p.squash ?? 1;
  const poses: [RobotPose, RobotPose] = Array.isArray(p.pose) ? p.pose : [p.pose ?? 'down', p.pose ?? 'down'];

  // blink
  const bt = (f + Math.floor(random(`${uid}b`) * 200)) % 130;
  const blink = bt < 4 ? [0.5, 0.1, 0.2, 0.7][bt] : 1;

  // arms: local endpoint for each side
  const toLocal = (w: V): V => ({x: (w.x - p.x) / s, y: (w.y - p.y) / s / squash});
  const arm = (side: -1 | 1) => {
    const sh = {x: side * SHOULDER_X, y: SHOULDER_Y};
    const target = side === 1 ? p.reach : p.reachL;
    let hand: V;
    if (target) hand = toLocal(target);
    else {
      const pose = poses[side === 1 ? 1 : 0];
      const a = ARM[pose];
      hand = {x: sh.x + side * a.x, y: sh.y + a.y};
      if (pose === 'wave') hand.x += Math.sin(f * 0.45) * 18 * side;
      if (pose === 'down') hand.y += Math.sin(f / 22) * 2;
      // talking gesture on the front arm
      if (side === 1 && talk > 0.05 && (pose === 'down' || pose === 'point')) hand.y -= Math.abs(Math.sin(f * 0.2)) * 22 * Math.min(1, talk * 2);
    }
    const dx = hand.x - sh.x;
    const dy = hand.y - sh.y;
    const len = Math.hypot(dx, dy);
    const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
    // elbow bends outward/down for short arms, straight (telescopic) for long ones
    const bend = Math.max(0, 1 - len / 170) * 40;
    const ctrl = {x: (sh.x + hand.x) / 2 + side * bend, y: (sh.y + hand.y) / 2 + bend * 0.6};
    const d = `M ${sh.x} ${sh.y} Q ${ctrl.x} ${ctrl.y} ${hand.x} ${hand.y}`;
    const tele = len > 175;
    const closed = side === 1 ? p.clawClosed ?? !!p.holding : true;
    const open = closed ? 8 : 20;
    return (
      <g key={side}>
        <path d={d} stroke={INK} strokeWidth={22} fill="none" strokeLinecap="round" />
        <path d={d} stroke="#a7b4c2" strokeWidth={14} fill="none" strokeLinecap="round" />
        {tele &&
          // accordion rings along a telescopic arm
          Array.from({length: Math.floor(len / 46)}).map((_, i) => {
            const t = (i + 1) / (Math.floor(len / 46) + 1);
            return <circle key={i} cx={sh.x + dx * t} cy={sh.y + dy * t} r={9} fill="#c9d3dc" stroke={INK} strokeWidth={3} />;
          })}
        <circle cx={sh.x} cy={sh.y} r={15} fill="#7d8a99" stroke={INK} strokeWidth={4} />
        <g transform={`translate(${hand.x} ${hand.y}) rotate(${ang})`}>
          <circle r={11} fill="#7d8a99" stroke={INK} strokeWidth={4} />
          <path d={`M 6 -4 Q 22 ${-open - 6} 30 ${-open + 4}`} stroke={INK} strokeWidth={11} fill="none" strokeLinecap="round" />
          <path d={`M 6 -4 Q 22 ${-open - 6} 30 ${-open + 4}`} stroke="#c9d3dc" strokeWidth={5} fill="none" strokeLinecap="round" />
          <path d={`M 6 4 Q 22 ${open + 6} 30 ${open - 4}`} stroke={INK} strokeWidth={11} fill="none" strokeLinecap="round" />
          <path d={`M 6 4 Q 22 ${open + 6} 30 ${open - 4}`} stroke="#c9d3dc" strokeWidth={5} fill="none" strokeLinecap="round" />
        </g>
        {side === 1 && p.holding ? (
          <g transform={`translate(${hand.x + (dx / Math.max(1, len)) * 30} ${hand.y + (dy / Math.max(1, len)) * 30}) scale(${1 / s})`}>{p.holding}</g>
        ) : null}
      </g>
    );
  };

  // ── face on the screen ──
  const ex = 36;
  const ey = -318;
  const lx = look.x * 8;
  const ly = look.y * 6;
  const glow = {filter: `drop-shadow(0 0 6px ${EYE})`};
  const eye = (side: -1 | 1) => {
    const cx = side * ex + lx;
    const cy = ey + ly;
    const k = `e${side}`;
    switch (face) {
      case 'happy':
        return <path key={k} d={`M ${cx - 16} ${cy + 6} Q ${cx} ${cy - 18} ${cx + 16} ${cy + 6}`} stroke={EYE} strokeWidth={8} fill="none" strokeLinecap="round" />;
      case 'sad':
        return <path key={k} d={`M ${cx - 14} ${cy - 4 - side * 6} L ${cx + 14} ${cy - 4 + side * 6} L ${cx + 12} ${cy + 14} Q ${cx} ${cy + 20} ${cx - 12} ${cy + 14} Z`} fill={EYE} />;
      case 'surprised':
      case 'scared':
        return (
          <g key={k}>
            <circle cx={cx} cy={cy} r={face === 'scared' ? 18 : 21} fill="none" stroke={EYE} strokeWidth={6} />
            <circle cx={cx + lx * 0.5} cy={cy + ly * 0.5} r={face === 'scared' ? 4 : 7} fill={EYE} />
          </g>
        );
      case 'confused': {
        const r = side < 0 ? 9 : 17;
        return <rect key={k} x={cx - r} y={cy - r * 1.2 * blink} width={r * 2} height={r * 2.4 * blink} rx={r} fill={EYE} />;
      }
      case 'smug':
        return <path key={k} d={`M ${cx - 14} ${cy - 2} L ${cx + 14} ${cy - 2} L ${cx + 14} ${cy + 6} Q ${cx} ${cy + 18} ${cx - 14} ${cy + 6} Z`} fill={EYE} />;
      case 'determined':
      case 'angry':
        return <path key={k} d={`M ${cx - 14} ${cy - 12 + side * 7} L ${cx + 14} ${cy - 12 - side * 7} L ${cx + 14} ${cy + 12} L ${cx - 14} ${cy + 12} Z`} fill={EYE} />;
      case 'worried':
        return <path key={k} d={`M ${cx - 13} ${cy - 10 - side * 7} L ${cx + 13} ${cy - 10 + side * 7} L ${cx + 13} ${cy + 12} Q ${cx} ${cy + 18} ${cx - 13} ${cy + 12} Z`} fill={EYE} />;
      case 'error':
        return (
          <g key={k} stroke="#ff6b6b" strokeWidth={8} strokeLinecap="round">
            <line x1={cx - 13} y1={cy - 13} x2={cx + 13} y2={cy + 13} />
            <line x1={cx + 13} y1={cy - 13} x2={cx - 13} y2={cy + 13} />
          </g>
        );
      case 'sleepy':
        return <rect key={k} x={cx - 14} y={cy + 2} width={28} height={6} rx={3} fill={EYE} />;
      default:
        return <rect key={k} x={cx - 12} y={cy - 17 * blink} width={24} height={34 * blink} rx={12} fill={EYE} />;
    }
  };
  const my = -284;
  let mouth: React.ReactNode;
  const mouthCol = face === 'error' ? '#ff6b6b' : EYE;
  if (talk > 0.04) {
    mouth = (
      <g>
        {Array.from({length: 9}).map((_, i) => {
          const h = 4 + talk * 26 * (0.35 + 0.65 * Math.abs(Math.sin(f * 0.9 + i * 1.7))) * (1 - Math.abs(i - 4) / 6);
          return <rect key={i} x={-36 + i * 8.5} y={my - h / 2} width={5} height={h} rx={2.5} fill={mouthCol} />;
        })}
      </g>
    );
  } else {
    const c = face === 'happy' || face === 'smug' ? 9 : face === 'sad' || face === 'worried' || face === 'error' ? -8 : face === 'surprised' || face === 'scared' ? 0 : 2;
    mouth =
      face === 'surprised' || face === 'scared' ? (
        <ellipse cx={0} cy={my} rx={9} ry={11} fill="none" stroke={mouthCol} strokeWidth={5} />
      ) : (
        <path d={`M -22 ${my - c / 2} Q 0 ${my + c} 22 ${my - c / 2}`} stroke={mouthCol} strokeWidth={6} fill="none" strokeLinecap="round" />
      );
  }

  const roll = ((p.roll ?? 0) / 32) * (180 / Math.PI);
  const antennaSway = Math.sin(f / 9) * 4 + talk * Math.sin(f * 0.8) * 5;
  const bulbOn = talk > 0.05 || face === 'error' ? 1 : 0.45 + 0.2 * Math.sin(f / 10);
  const id = `rb-${uid}`;

  return (
    <g transform={`translate(${p.x} ${p.y}) scale(${s})`}>
      <defs>
        <linearGradient id={`${id}-body`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#62d4c8" />
          <stop offset="1" stopColor="#2a8c87" />
        </linearGradient>
        <linearGradient id={`${id}-head`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#c9d3dc" />
        </linearGradient>
      </defs>
      {/* contact shadow */}
      <ellipse cx={0} cy={2} rx={70} ry={12} fill="#000" opacity={0.18} />
      {/* wheel */}
      <g transform={`translate(0 -32) rotate(${roll})`}>
        <circle r={32} fill="#3a3f55" stroke={INK} strokeWidth={5} />
        <circle r={13} fill="#c9d3dc" stroke={INK} strokeWidth={4} />
        {[0, 60, 120].map((a) => (
          <line key={a} x1={0} y1={-22} x2={0} y2={22} transform={`rotate(${a})`} stroke="#c9d3dc" strokeWidth={4} />
        ))}
      </g>
      <g transform={`translate(0 ${hover}) rotate(${p.lean ?? 0} 0 -60) scale(1 ${squash})`}>
        {/* fork */}
        <path d="M -26 -96 L -12 -32 M 26 -96 L 12 -32" stroke={INK} strokeWidth={16} strokeLinecap="round" />
        <path d="M -26 -96 L -12 -32 M 26 -96 L 12 -32" stroke="#8d99a6" strokeWidth={9} strokeLinecap="round" />
        {/* back arm */}
        {arm(-1)}
        {/* body */}
        <rect x={-80} y={-232} width={160} height={150} rx={38} fill={`url(#${id}-body)`} stroke={INK} strokeWidth={5} />
        <rect x={-66} y={-222} width={132} height={22} rx={11} fill="#fff" opacity={0.18} />
        {[[-62, -214], [62, -214], [-62, -100], [62, -100]].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r={5} fill="#d6f5f1" stroke={INK} strokeWidth={2.5} />
        ))}
        {/* chest screen */}
        <rect x={-50} y={-196} width={100} height={58} rx={12} fill="#14262e" stroke={INK} strokeWidth={4} />
        {p.screen ? (
          <text x={0} y={-160} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={p.screen.length > 7 ? 15 : 19} fill={p.screenColor ?? '#7dff9b'}>
            {p.screen}
          </text>
        ) : (
          Array.from({length: 6}).map((_, i) => {
            const h = 8 + 26 * Math.abs(Math.sin(f / 7 + i * 1.3)) * (talk > 0.05 ? 1 : 0.35);
            return <rect key={i} x={-38 + i * 13} y={-145 - h} width={8} height={h} rx={3} fill="#7dff9b" opacity={0.85} />;
          })
        )}
        {p.lifeJacket && <TinyLifeJacket />}
        {/* neck */}
        <rect x={-18} y={-256} width={36} height={28} rx={6} fill="#8d99a6" stroke={INK} strokeWidth={4} />
        {/* antenna */}
        <path d={`M 0 -372 Q ${antennaSway * 0.5} -396 ${antennaSway} -414`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
        <circle cx={antennaSway} cy={-418} r={18} fill="#ff5a5a" opacity={bulbOn * 0.35} />
        <circle cx={antennaSway} cy={-418} r={11} fill="#ff5a5a" stroke={INK} strokeWidth={4} />
        <circle cx={antennaSway - 3} cy={-421} r={3.5} fill="#fff" opacity={0.8} />
        {/* ears */}
        <circle cx={-100} cy={-312} r={17} fill="#ff8a5c" stroke={INK} strokeWidth={4} />
        <circle cx={100} cy={-312} r={17} fill="#ff8a5c" stroke={INK} strokeWidth={4} />
        {/* head */}
        <rect x={-98} y={-374} width={196} height={124} rx={42} fill={`url(#${id}-head)`} stroke={INK} strokeWidth={5} />
        <rect x={-80} y={-358} width={160} height={92} rx={30} fill="#1b2838" stroke={INK} strokeWidth={4} />
        <path d="M -66 -350 Q -40 -356 -10 -354" stroke="#fff" strokeWidth={5} opacity={0.15} strokeLinecap="round" fill="none" />
        <g style={glow}>
          {eye(-1)}
          {eye(1)}
          {mouth}
        </g>
        {/* front arm */}
        {arm(1)}
      </g>
    </g>
  );
};

/** The tiny life jacket – deliberately far too small. */
const TinyLifeJacket: React.FC = () => (
  <g>
    <path d="M -56 -228 Q -60 -196 -48 -176 L -14 -176 L -14 -226 Z" fill="#ff7a1a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M 56 -228 Q 60 -196 48 -176 L 14 -176 L 14 -226 Z" fill="#ff7a1a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <rect x={-52} y={-200} width={36} height={7} fill="#f4f4f4" />
    <rect x={16} y={-200} width={36} height={7} fill="#f4f4f4" />
    <rect x={-16} y={-206} width={32} height={10} rx={3} fill="#2b2333" />
  </g>
);
