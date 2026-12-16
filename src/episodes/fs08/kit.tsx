// FINN STICKS #8 "BET." – kit: the arena (shown on the TV and full-screen), living room + TV, betting-app phone screens
// (fictional app "LUCKYLINE"), meeting room, night kitchen, hallway door, $ BALANCE counter, falling chips.
import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {Finn, OUT, type FinnProps, type Skin} from '../../finnsticks/characters';
import {Glow} from '../../finnsticks/kit';
import {BookPerson} from '../fs04/kit';
import {HAND_FONT, SUB_FONT, TITLE_FONT} from '../../lib/theme';
import {clamp} from '../fs07/kit';

const rnd = (i: number) => {
  const r = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
  return r - Math.floor(r);
};

// ───────────────────────── Jay ─────────────────────────
/** Jay – Finn's gaming buddy: green notebook, white sports headband, purple scarf, no backpack. */
export const JAY_SKIN: Skin = {
  cover: ['#8fd19e', '#4f9a63'],
  back: '#3f8052',
  pages: '#f3fbf4',
  pageLine: '#86c495',
  scarf: ['#8a64b8', '#5e3f86', '#b796de'],
  glove: '#fbf8f0',
  boot: ['#3b3f4a', '#23262e'],
  pack: false,
};
export const Jay: React.FC<FinnProps> = (p) => <Finn {...p} skin={JAY_SKIN} band={p.band ?? '#f4f1ea'} uid={p.uid ?? 'jay'} />;

// ───────────────────────── the arena ─────────────────────────
/** Ball path of THE shot (arena coords): p 0 = shooter's hand, 1 = on the rim. */
export const shotPos = (p: number) => {
  const q = 1 - p;
  return {x: 720 * q + 1452 * p, y: q * q * 560 + 2 * q * p * 60 + p * p * 500};
};
export const RIM = {x: 1452, y: 505};

/** Full arena in its own 1920×1080 space. frame drives the crowd (pass a fixed frame to freeze it). */
export const Arena: React.FC<{frame: number; ball: {x: number; y: number}; clock: string; score?: string; grey?: number; cheer?: number; net?: number; ballRot?: number}> = ({frame, ball, clock, score = '88 · 88', grey = 0, cheer = 0, net = 0, ballRot = 0}) => (
  <g>
    <rect x={-200} y={-200} width={2320} height={1480} fill="#141026" />
    {/* lights */}
    {[260, 700, 1220, 1660].map((lx, i) => (
      <g key={lx}>
        <Glow x={lx} y={40} r={260} color="#fff4d8" o={0.35} id={`ar-l${i}`} />
        <rect x={lx - 60} y={20} width={120} height={22} rx={6} fill="#fffaf0" opacity={0.9} />
      </g>
    ))}
    {/* stands: tiers of fans */}
    {Array.from({length: 5}).map((_, row) => (
      <g key={row}>
        <rect x={-200} y={150 + row * 82} width={2320} height={82} fill={row % 2 ? '#241c3a' : '#2a2144'} />
        {Array.from({length: 34}).map((__, i) => {
          const k = row * 40 + i;
          const cx = -120 + i * 62 + (row % 2) * 30 + rnd(k) * 14;
          const jump = (Math.max(0, Math.sin(frame / (3 + rnd(k + 3) * 3) + k)) * (10 + cheer * 18)) * (0.4 + cheer);
          const cy = 212 + row * 82 - jump;
          const col = ['#d8584e', '#4e7fd8', '#e8c24e', '#e8e2d6', '#58b878', '#c86ad8'][Math.floor(rnd(k + 7) * 6)];
          const arms = cheer > 0.3 || rnd(k + 11) > 0.6;
          return (
            <g key={i}>
              <rect x={cx - 20} y={cy - 4} width={40} height={50} rx={10} fill={col} stroke={OUT} strokeWidth={3} />
              <circle cx={cx} cy={cy - 20} r={16} fill={['#f1d7b8', '#c99a6e', '#8a5a3a', '#f4e4cc'][Math.floor(rnd(k + 5) * 4)]} stroke={OUT} strokeWidth={3} />
              {arms && <path d={`M ${cx - 18} ${cy} L ${cx - 30} ${cy - 40 - jump * 0.3} M ${cx + 18} ${cy} L ${cx + 30} ${cy - 40 - jump * 0.3}`} stroke={OUT} strokeWidth={6} strokeLinecap="round" />}
            </g>
          );
        })}
      </g>
    ))}
    {/* ad board */}
    <rect x={-200} y={560} width={2320} height={50} fill="#0e0b1a" />
    {[0, 1, 2, 3].map((i) => (
      <text key={i} x={140 + i * 520} y={596} fontFamily={TITLE_FONT} fontSize={38} fill={i % 2 ? '#e8c24e' : '#ff5a4e'} letterSpacing={6}>
        {i % 2 ? 'LUCKYLINE · BET NOW' : 'LUCKYLINE · BET NOW'}
      </text>
    ))}
    {/* court */}
    <path d="M -200 610 L 2120 610 L 2120 1280 L -200 1280 Z" fill="#d99a5a" />
    {Array.from({length: 14}).map((_, i) => <path key={i} d={`M ${-200 + i * 180} 610 L ${-300 + i * 200} 1280`} stroke="#c4864a" strokeWidth={3} opacity={0.6} />)}
    <path d="M -200 700 L 2120 700" stroke="#fff" strokeWidth={6} opacity={0.8} />
    <path d="M 1180 610 L 1120 900 L 2120 900" stroke="#fff" strokeWidth={6} fill="none" opacity={0.8} />
    <path d="M 1180 610 L 1120 900 L 2120 900 L 2120 610 Z" fill="#b8423c" opacity={0.35} />
    {/* hoop */}
    <rect x={1560} y={200} width={26} height={420} fill="#444" stroke={OUT} strokeWidth={4} />
    <rect x={1470} y={300} width={140} height={210} fill="#e8eef6" opacity={0.85} stroke={OUT} strokeWidth={6} />
    <rect x={1500} y={390} width={70} height={60} fill="none" stroke="#d8584e" strokeWidth={5} />
    {/* net (behind/in front of the ball) */}
    <path d={`M 1402 510 L ${1414 + net * 4} ${590 + net * 18} M 1430 512 L ${1436} ${598 + net * 22} M 1458 512 L ${1458 - net * 2} ${600 + net * 22} M 1486 510 L ${1478 - net * 4} ${590 + net * 18} M 1408 540 L 1480 540 M 1414 570 L 1474 570`} stroke="#f4f4f4" strokeWidth={4} fill="none" />
    <ellipse cx={1444} cy={505} rx={46} ry={10} fill="none" stroke="#e0602a" strokeWidth={8} />
    {/* players */}
    <BookPerson x={430} y={830} s={0.6} color="#3a6fd8" frame={frame} facing={1} arm={30} />
    <BookPerson x={690} y={800} s={0.62} color="#d8584e" frame={frame} facing={1} arm={170} mood="surprised" />
    <BookPerson x={850} y={810} s={0.62} color="#3a6fd8" frame={frame} facing={-1} arm={160} mood="worried" />
    <BookPerson x={1150} y={850} s={0.62} color="#d8584e" frame={frame} facing={-1} arm={50} />
    <BookPerson x={1320} y={820} s={0.6} color="#3a6fd8" frame={frame} facing={-1} arm={120} mood="surprised" />
    {/* ball */}
    {/* scoreboard */}
    <g transform="translate(960 70)">
      <rect x={-300} y={-10} width={600} height={140} rx={12} fill="#0b0a12" stroke="#2c2840" strokeWidth={6} />
      <text x={-200} y={60} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={40} fill="#d8584e">HAWKS</text>
      <text x={200} y={60} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={40} fill="#4e7fd8">WOLVES</text>
      <text x={0} y={62} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={64} fill="#ffcf4a">{clock}</text>
      <text x={0} y={116} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={46} fill="#f4f1ea" letterSpacing={4}>{score}</text>
    </g>
    <Glow x={ball.x} y={ball.y} r={110} color="#ffb060" o={0.45} id="ar-ball" />
    <g transform={`translate(${ball.x} ${ball.y}) rotate(${ballRot}) scale(1.5)`}>
      <ellipse cx={0} cy={0} rx={28} ry={28} fill="#e8762a" stroke={OUT} strokeWidth={5} />
      <path d="M -28 0 L 28 0 M 0 -28 L 0 28 M -20 -20 Q 0 0 -20 20 M 20 -20 Q 0 0 20 20" stroke={OUT} strokeWidth={3} fill="none" />
    </g>
    {grey > 0 && (
      <g>
        <rect x={-200} y={-200} width={2320} height={1480} fill="#7f7f7f" style={{mixBlendMode: 'saturation'}} opacity={grey} />
        <rect x={-200} y={-200} width={2320} height={1480} fill="#2a3a66" opacity={grey * 0.25} />
      </g>
    )}
  </g>
);

// ───────────────────────── living room ─────────────────────────
export const TV = {x: 420, y: 470, w: 480, h: 270};
/** Living room: TV on the left (children = its picture, in 1920×1080 arena space), couch centre-right. */
export const LivingRoom: React.FC<{frame: number; night?: boolean; screen?: React.ReactNode; tvGlow?: string; off?: boolean}> = ({frame, night = true, screen, tvGlow = '#7fa8ff', off}) => {
  const sx = TV.w / 1920;
  return (
    <g>
      <rect x={-400} y={-300} width={2720} height={1300} fill={night ? '#1c1a28' : '#e9dcc6'} />
      <rect x={-400} y={880} width={2720} height={300} fill={night ? '#131119' : '#b99a76'} />
      <rect x={-400} y={870} width={2720} height={18} fill={night ? '#0e0c13' : '#8a6a4a'} />
      {/* window */}
      <g transform="translate(1720 380)">
        <rect x={-150} y={-190} width={300} height={340} fill={night ? '#1d2a48' : '#bfe0f4'} stroke={OUT} strokeWidth={8} />
        {night ? <circle cx={60} cy={-90} r={36} fill="#e8ecf6" opacity={0.8} /> : <circle cx={60} cy={-90} r={40} fill="#fff2b0" />}
        <path d="M 0 -190 L 0 150 M -150 -20 L 150 -20" stroke={OUT} strokeWidth={8} />
      </g>
      {/* poster */}
      <rect x={880} y={190} width={180} height={240} fill={night ? '#3a2a40' : '#d8584e'} stroke={OUT} strokeWidth={6} />
      <circle cx={970} cy={290} r={46} fill={night ? '#6a4a2a' : '#e8762a'} stroke={OUT} strokeWidth={4} />
      <path d="M 924 290 L 1016 290 M 970 244 L 970 336" stroke={OUT} strokeWidth={3} />
      {/* TV stand */}
      <rect x={TV.x - 300} y={700} width={600} height={190} rx={10} fill={night ? '#2e2a38' : '#8a6a4a'} stroke={OUT} strokeWidth={7} />
      <path d={`M ${TV.x} 700 L ${TV.x} 890`} stroke={OUT} strokeWidth={5} />
      <rect x={TV.x - 30} y={TV.y + TV.h / 2 + 8} width={60} height={80} fill="#222" stroke={OUT} strokeWidth={5} />
      {/* TV */}
      <rect x={TV.x - TV.w / 2 - 16} y={TV.y - TV.h / 2 - 16} width={TV.w + 32} height={TV.h + 32} rx={10} fill="#111116" stroke={OUT} strokeWidth={6} />
      <defs>
        <clipPath id="lr-tv">
          <rect x={TV.x - TV.w / 2} y={TV.y - TV.h / 2} width={TV.w} height={TV.h} />
        </clipPath>
      </defs>
      <g clipPath="url(#lr-tv)">
        <rect x={TV.x - TV.w / 2} y={TV.y - TV.h / 2} width={TV.w} height={TV.h} fill="#05050a" />
        {!off && <g transform={`translate(${TV.x - TV.w / 2} ${TV.y - TV.h / 2}) scale(${sx})`}>{screen}</g>}
      </g>
      {!off && <Glow x={TV.x + 200} y={TV.y + 120} r={700} color={tvGlow} o={night ? 0.18 + 0.05 * Math.sin(frame / 6) : 0.05} id="lr-tvg" />}
      {/* lamp */}
      <g transform="translate(1520 905)">
        <rect x={-6} y={-330} width={12} height={330} fill="#3a3540" />
        <path d="M -70 -330 L 70 -330 L 46 -420 L -46 -420 Z" fill={night ? '#5a4a40' : '#f2dca8'} stroke={OUT} strokeWidth={6} />
        {!night && <Glow x={0} y={-360} r={200} color="#fff0c0" o={0.4} id="lr-lamp" />}
        <ellipse cx={0} cy={0} rx={50} ry={10} fill="#3a3540" />
      </g>
      {/* couch (front view, seat top ≈ 765) */}
      <g transform="translate(1100 905)">
        <rect x={-420} y={-300} width={840} height={180} rx={50} fill={night ? '#3e4a6a' : '#4f7fbf'} stroke={OUT} strokeWidth={7} />
        <rect x={-460} y={-220} width={110} height={220} rx={40} fill={night ? '#34405e' : '#3f6ca8'} stroke={OUT} strokeWidth={7} />
        <rect x={350} y={-220} width={110} height={220} rx={40} fill={night ? '#34405e' : '#3f6ca8'} stroke={OUT} strokeWidth={7} />
        <rect x={-360} y={-140} width={720} height={100} rx={26} fill={night ? '#46557a' : '#5a8ccc'} stroke={OUT} strokeWidth={6} />
        <rect x={-380} y={-40} width={760} height={40} fill={night ? '#2a3350' : '#2f5488'} stroke={OUT} strokeWidth={6} />
      </g>
      {night && <rect x={-400} y={-300} width={2720} height={1300} fill="#000" opacity={0.18} />}
    </g>
  );
};

/** Low coffee table + snack bowl, in front of the couch. */
export const CoffeeTable: React.FC<{x: number; snacks?: boolean; night?: boolean}> = ({x, snacks = true, night}) => (
  <g>
    <rect x={x - 230} y={800} width={460} height={34} rx={8} fill={night ? '#4a3a30' : '#8a6a4a'} stroke={OUT} strokeWidth={6} />
    <rect x={x - 200} y={830} width={24} height={75} fill={night ? '#3a2c24' : '#6a4f38'} stroke={OUT} strokeWidth={5} />
    <rect x={x + 176} y={830} width={24} height={75} fill={night ? '#3a2c24' : '#6a4f38'} stroke={OUT} strokeWidth={5} />
    {snacks && (
      <g>
        <path d={`M ${x - 90} 800 Q ${x - 90} 760 ${x - 40} 760 L ${x + 20} 760 Q ${x + 70} 760 ${x + 70} 800 Z`} fill="#e8eef6" stroke={OUT} strokeWidth={5} />
        {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={x - 60 + i * 26} cy={758 - (i % 2) * 8} r={13} fill="#f2c14e" stroke={OUT} strokeWidth={3} />)}
        <rect x={x + 110} y={740} width={36} height={60} rx={6} fill="#d8584e" stroke={OUT} strokeWidth={4} />
      </g>
    )}
  </g>
);

// ───────────────────────── other sets ─────────────────────────
/** Office meeting room: whiteboard, long table (hides legs), coworkers. */
export const MeetingRoom: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <rect x={-400} y={-300} width={2720} height={1300} fill="#dfe3e8" />
    <rect x={-400} y={880} width={2720} height={300} fill="#9aa4ae" />
    <rect x={300} y={140} width={760} height={420} rx={8} fill="#fbfcfd" stroke={OUT} strokeWidth={8} />
    <text x={620} y={210} fontFamily={HAND_FONT} fontWeight={700} fontSize={46} fill="#2a5fb0">Q3 GOALS</text>
    <path d="M 360 480 L 480 430 L 600 450 L 740 360 L 880 300 L 1000 250" stroke="#2a9d55" strokeWidth={8} fill="none" strokeLinecap="round" />
    <path d="M 360 500 L 1010 500 M 360 260 L 360 500" stroke="#55505c" strokeWidth={4} />
    <rect x={1300} y={160} width={420} height={300} fill="#a8d0e6" stroke={OUT} strokeWidth={8} />
    <path d="M 1510 160 L 1510 460" stroke={OUT} strokeWidth={7} />
    <BookPerson x={360} y={905} s={0.95} color="#7a6ad8" frame={frame} facing={1} mood="neutral" talk={Math.max(0, Math.sin(frame / 3)) * 0.6} arm={70} tie="#2a2a33" />
    <BookPerson x={1540} y={905} s={0.9} color="#e8a93a" frame={frame} facing={-1} sitting mood="neutral" glasses />
  </g>
);
export const MeetingTable: React.FC = () => (
  <g>
    <rect x={460} y={735} width={1500} height={36} rx={8} fill="#7a5a44" stroke={OUT} strokeWidth={7} />
    <rect x={500} y={771} width={1420} height={150} fill="#5a4232" stroke={OUT} strokeWidth={6} />
    <rect x={1300} y={700} width={44} height={40} rx={6} fill="#f1ece0" stroke={OUT} strokeWidth={4} />
  </g>
);

/** Night kitchen with a fridge (envelope under a magnet) and a small table. */
export const NightKitchen: React.FC<{frame: number; envelopeOnFridge?: boolean}> = ({frame, envelopeOnFridge = true}) => (
  <g>
    <rect x={-400} y={-300} width={2720} height={1300} fill="#22202c" />
    <rect x={-400} y={880} width={2720} height={300} fill="#17151d" />
    <rect x={-200} y={600} width={900} height={40} fill="#5a5664" stroke={OUT} strokeWidth={6} />
    <rect x={-180} y={640} width={860} height={265} fill="#3a3644" stroke={OUT} strokeWidth={6} />
    <rect x={0} y={170} width={460} height={220} fill="#34303e" stroke={OUT} strokeWidth={6} />
    {/* fridge */}
    <g transform="translate(1500 905)">
      <rect x={-190} y={-720} width={380} height={720} rx={24} fill="#d8dce4" stroke={OUT} strokeWidth={8} />
      <path d="M -190 -460 L 190 -460" stroke={OUT} strokeWidth={6} />
      <rect x={140} y={-640} width={16} height={120} rx={8} fill="#9aa0ac" />
      <rect x={140} y={-400} width={16} height={160} rx={8} fill="#9aa0ac" />
      {envelopeOnFridge && <RentEnvelope x={-40} y={-330} s={1} rot={-4} />}
      <circle cx={-40} cy={-398} r={14} fill="#d8584e" stroke={OUT} strokeWidth={4} />
    </g>
    <Glow x={1500} y={300} r={420} color="#ffe2b0" o={0.18 + 0.02 * Math.sin(frame / 9)} id="nk-l" />
    <rect x={-400} y={-300} width={2720} height={1300} fill="#000" opacity={0.2} />
  </g>
);
/** The rent envelope. */
export const RentEnvelope: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-120} y={-70} width={240} height={140} rx={6} fill="#f4ecd8" stroke={OUT} strokeWidth={5} />
    <path d="M -120 -70 L 0 10 L 120 -70" stroke={OUT} strokeWidth={4} fill="none" opacity={0.5} />
    <text x={0} y={22} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={34} fill="#b3121f">RENT $1,200</text>
    <text x={0} y={56} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={24} fill="#2a2433">due FRIDAY</text>
  </g>
);

/** Apartment hallway with a door (landlord scene). */
export const Hallway: React.FC<{frame: number; open: number}> = ({open}) => (
  <g>
    <rect x={-400} y={-300} width={2720} height={1300} fill="#cfc4ae" />
    <rect x={-400} y={880} width={2720} height={300} fill="#8a7a64" />
    <rect x={-400} y={600} width={2720} height={14} fill="#a8987e" />
    <rect x={760} y={260} width={400} height={645} fill="#2a2433" stroke={OUT} strokeWidth={8} />
    <g transform={`translate(760 0) scale(${1 - open * 0.75} 1)`}>
      <rect x={0} y={260} width={400} height={645} fill="#7a4a34" stroke={OUT} strokeWidth={8} />
      <rect x={50} y={320} width={300} height={220} fill="#6a3e2a" stroke={OUT} strokeWidth={5} />
      <circle cx={350} cy={600} r={14} fill="#e8c24e" stroke={OUT} strokeWidth={4} />
      <text x={200} y={460} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={70} fill="#e8c24e">4B</text>
    </g>
    <Glow x={960} y={200} r={500} color="#fff6dc" o={0.3} id="hw-l" />
  </g>
);

// ───────────────────────── phone screens (phone-local: −246..246 × −476..476) ─────────────────────────
const AppHeader: React.FC<{title?: string}> = ({title = 'LUCKYLINE'}) => (
  <g>
    <rect x={-246} y={-476} width={492} height={120} rx={44} fill="#0d3b2a" />
    <rect x={-246} y={-400} width={492} height={44} fill="#0d3b2a" />
    <circle cx={-180} cy={-410} r={24} fill="#ffcf4a" stroke="#0a2a1e" strokeWidth={4} />
    <text x={-180} y={-400} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={30} fill="#0a2a1e">L</text>
    <text x={-140} y={-398} fontFamily={TITLE_FONT} fontSize={44} fill="#ffcf4a" letterSpacing={3}>{title}</text>
  </g>
);

/** "$50 FREE BET" promo. pressed 0..1 */
export const PromoScreen: React.FC<{pressed: number; frame: number}> = ({pressed, frame}) => (
  <g>
    <rect x={-246} y={-476} width={492} height={952} rx={44} fill="#0b2a20" />
    <AppHeader />
    <text x={0} y={-250} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={34} fill="#9fe0c0">NEW USERS ONLY</text>
    <g transform={`translate(0 -90) scale(${1 + 0.04 * Math.sin(frame / 5)})`}>
      <circle r={150} fill="#ffcf4a" stroke="#c8961e" strokeWidth={10} />
      <text x={0} y={30} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={130} fill="#0d3b2a">$50</text>
    </g>
    <text x={0} y={140} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={86} fill="#ffffff" letterSpacing={4}>FREE BET!</text>
    <rect x={-190} y={240} width={380} height={110} rx={55} fill={pressed > 0.5 ? '#c8961e' : '#ffcf4a'} transform={`translate(0 ${pressed * 6})`} />
    <text x={0} y={312 + pressed * 6} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={46} fill="#0d3b2a">CLAIM</text>
    <text x={0} y={420} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={500} fontSize={18} fill="#5a8a74">terms apply · play responsibly</text>
  </g>
);

/** "YOU WON $90.00" with confetti. t = frames since win. */
export const WinScreen: React.FC<{t: number; amount: string}> = ({t, amount}) => (
  <g>
    <rect x={-246} y={-476} width={492} height={952} rx={44} fill="#0b2a20" />
    <AppHeader />
    <text x={0} y={-150} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={90} fill="#ffcf4a" transform={`scale(${interpolate(t, [0, 6, 12], [0.6, 1.15, 1], clamp)})`}>YOU WON</text>
    <text x={0} y={20} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={150} fill="#ffffff">{amount}</text>
    <rect x={-170} y={150} width={340} height={90} rx={45} fill="#2a9d55" />
    <text x={0} y={210} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={36} fill="#fff">BET AGAIN →</text>
    {Array.from({length: 40}).map((_, i) => {
      const x0 = (rnd(i) - 0.5) * 480;
      const y0 = -480 + ((t * (6 + rnd(i + 2) * 6) + rnd(i + 4) * 900) % 960);
      return <rect key={i} x={x0} y={y0} width={14} height={8} fill={['#ffcf4a', '#ff5a4e', '#4ee8a0', '#4e9fff', '#ffffff'][i % 5]} transform={`rotate(${t * 9 + i * 40} ${x0} ${y0})`} opacity={t > 0 ? 1 : 0} />;
    })}
  </g>
);

export type Leg = {a: string; b: string; state: 'win' | 'live' | 'open' | 'lost'};
/** Bet slip / parlay. stake → payout; cover 0..1 = Shadow's thumb over the odds line. */
export const SlipScreen: React.FC<{legs: Leg[]; shown?: number; stake: string; payout: string; frame: number; placed?: number; odds?: string; cover?: number; title?: string}> = ({legs, shown = legs.length, stake, payout, frame, placed = 0, odds, cover = 0, title = '4-LEG PARLAY'}) => (
  <g>
    <rect x={-246} y={-476} width={492} height={952} rx={44} fill="#0b2a20" />
    <AppHeader />
    <text x={-210} y={-300} fontFamily={SUB_FONT} fontWeight={800} fontSize={32} fill="#ffcf4a">{title}</text>
    {legs.slice(0, shown).map((l, i) => {
      const y = -250 + i * 104;
      const col = l.state === 'win' ? '#2a9d55' : l.state === 'lost' ? '#d0342c' : l.state === 'live' ? '#e8a93a' : '#3a5a4e';
      const pulse = l.state === 'live' ? 0.6 + 0.4 * Math.abs(Math.sin(frame / 6)) : 1;
      return (
        <g key={i}>
          <rect x={-220} y={y} width={440} height={88} rx={16} fill="#12382b" stroke={col} strokeWidth={4} />
          <text x={-196} y={y + 54} fontFamily={SUB_FONT} fontWeight={700} fontSize={28} fill="#e8f4ee">{l.a} vs {l.b}</text>
          <rect x={100} y={y + 22} width={100} height={44} rx={22} fill={col} opacity={pulse} />
          <text x={150} y={y + 53} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={22} fill="#fff">{l.state === 'win' ? 'WON ✓' : l.state === 'lost' ? 'LOST' : l.state === 'live' ? 'LIVE' : 'OPEN'}</text>
        </g>
      );
    })}
    <text x={-210} y={200} fontFamily={SUB_FONT} fontWeight={600} fontSize={26} fill="#9fc8b4">Stake</text>
    <text x={210} y={200} textAnchor="end" fontFamily={SUB_FONT} fontWeight={800} fontSize={34} fill="#fff">{stake}</text>
    <text x={-210} y={250} fontFamily={SUB_FONT} fontWeight={600} fontSize={26} fill="#9fc8b4">To win</text>
    <text x={210} y={252} textAnchor="end" fontFamily={TITLE_FONT} fontSize={56} fill="#ffcf4a">{payout}</text>
    {odds && (
      <g>
        <text x={0} y={300} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={500} fontSize={20} fill="#7a9a8c">{odds}</text>
        {cover > 0 && (
          <g transform={`translate(${260 - cover * 230} 300)`}>
            <path d="M -40 -24 Q 0 -44 60 -30 L 260 -30 L 260 30 L 60 30 Q 0 40 -40 20 Q -54 0 -40 -24 Z" fill="#0e080b" stroke="#ff2b2b" strokeWidth={3} />
            <path d="M -44 -6 L -70 -2 L -44 6" fill="#ff2b2b" />
          </g>
        )}
      </g>
    )}
    <rect x={-190} y={340} width={380} height={96} rx={48} fill={placed > 0.5 ? '#2a9d55' : '#ffcf4a'} />
    <text x={0} y={402} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={40} fill={placed > 0.5 ? '#fff' : '#0d3b2a'}>{placed > 0.5 ? 'BET PLACED ✓' : 'PLACE BET'}</text>
  </g>
);

/** My bets: a list of tickets, n of them stamped LOST. */
export const TicketsScreen: React.FC<{lost: number; frame: number}> = ({lost}) => {
  const rows = [
    ['HAWKS -4.5', '$200'],
    ['OVER 212.5', '$300'],
    ['WOLVES ML', '$400'],
    ['FALCONS +2', '$440'],
  ];
  return (
    <g>
      <rect x={-246} y={-476} width={492} height={952} rx={44} fill="#0b2a20" />
      <AppHeader />
      <text x={-210} y={-300} fontFamily={SUB_FONT} fontWeight={800} fontSize={32} fill="#ffcf4a">MY BETS</text>
      {rows.map(([a, b], i) => {
        const y = -260 + i * 150;
        const k = Math.max(0, Math.min(1, lost - i));
        return (
          <g key={i}>
            <rect x={-220} y={y} width={440} height={128} rx={18} fill="#12382b" stroke={k > 0 ? '#d0342c' : '#2a5a48'} strokeWidth={4} />
            <text x={-194} y={y + 56} fontFamily={SUB_FONT} fontWeight={700} fontSize={32} fill="#e8f4ee">{a}</text>
            <text x={-194} y={y + 100} fontFamily={SUB_FONT} fontWeight={600} fontSize={26} fill="#9fc8b4">stake {b}</text>
            {k > 0 && (
              <g transform={`translate(110 ${y + 66}) rotate(-12) scale(${interpolate(k, [0, 0.4, 1], [2.2, 0.9, 1])})`} opacity={Math.min(1, k * 2)}>
                <rect x={-80} y={-34} width={160} height={68} rx={8} fill="none" stroke="#ff3b30" strokeWidth={7} />
                <text x={0} y={18} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={54} fill="#ff3b30">LOST</text>
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
};

/** Jay's bet history: wins small and few, losses many; the total at the bottom. */
export const HistoryScreen: React.FC<{reveal: number}> = ({reveal}) => {
  const rows = ['+$420', '−$600', '−$350', '+$310', '−$1,200', '−$800', '−$2,000', '−$950'];
  return (
    <g>
      <rect x={-246} y={-476} width={492} height={952} rx={44} fill="#0b2a20" />
      <AppHeader />
      <text x={-210} y={-300} fontFamily={SUB_FONT} fontWeight={800} fontSize={30} fill="#ffcf4a">JAY · BET HISTORY</text>
      {rows.map((r, i) => (
        <g key={i} opacity={interpolate(reveal, [i * 0.08, i * 0.08 + 0.1], [0, 1], clamp)}>
          <rect x={-220} y={-268 + i * 66} width={440} height={56} rx={12} fill="#12382b" />
          <text x={-196} y={-230 + i * 66} fontFamily={SUB_FONT} fontWeight={600} fontSize={24} fill="#9fc8b4">bet #{212 - i * 7}</text>
          <text x={196} y={-230 + i * 66} textAnchor="end" fontFamily={SUB_FONT} fontWeight={800} fontSize={28} fill={r.startsWith('+') ? '#4ee8a0' : '#ff6a5a'}>{r}</text>
        </g>
      ))}
      <g opacity={interpolate(reveal, [0.75, 0.9], [0, 1], clamp)}>
        <rect x={-220} y={280} width={440} height={150} rx={20} fill="#3a0e10" stroke="#ff3b30" strokeWidth={5} />
        <text x={0} y={330} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={28} fill="#ffb0a8">TOTAL (ALL TIME)</text>
        <text x={0} y={408} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={80} fill="#ff3b30">−$9,300</text>
      </g>
    </g>
  );
};

/** Phone settings: delete the app, self-exclusion toggle. del/ex 0..1 */
export const QuitScreen: React.FC<{del: number; ex: number}> = ({del, ex}) => (
  <g>
    <rect x={-246} y={-476} width={492} height={952} rx={44} fill="#f2f4f7" />
    <text x={0} y={-380} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={36} fill="#2a2433">Settings</text>
    <rect x={-220} y={-310} width={440} height={200} rx={24} fill="#ffffff" stroke="#d6d8de" strokeWidth={3} />
    <text x={-190} y={-250} fontFamily={SUB_FONT} fontWeight={700} fontSize={30} fill="#2a2433">Delete “LUCKYLINE”?</text>
    <rect x={-190} y={-210} width={380} height={72} rx={36} fill={del > 0.5 ? '#9aa0ac' : '#e03a3a'} />
    <text x={0} y={-162} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={32} fill="#fff">{del > 0.5 ? 'DELETED ✓' : 'DELETE APP'}</text>
    <rect x={-220} y={-60} width={440} height={170} rx={24} fill="#ffffff" stroke="#d6d8de" strokeWidth={3} />
    <text x={-190} y={0} fontFamily={SUB_FONT} fontWeight={700} fontSize={30} fill="#2a2433">Self-exclusion</text>
    <text x={-190} y={44} fontFamily={SUB_FONT} fontWeight={500} fontSize={22} fill="#6a6470">block all betting sites</text>
    <rect x={90} y={-30} width={110} height={60} rx={30} fill={ex > 0.5 ? '#2a9d55' : '#c8ccd4'} />
    <circle cx={120 + ex * 50} cy={0} r={24} fill="#fff" />
    <text x={0} y={200} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={30} fill={ex > 0.5 ? '#2a9d55' : '#9aa0ac'} opacity={ex}>ON · 1 YEAR</text>
  </g>
);

/** Incoming / active call. */
export const CallScreen2: React.FC<{name: string; sub: string; color: string; frame: number; band?: boolean}> = ({name, sub, color, band}) => (
  <g>
    <rect x={-246} y={-476} width={492} height={952} rx={44} fill="#141a28" />
    <circle cx={0} cy={-200} r={110} fill={color} stroke={OUT} strokeWidth={8} />
    {band && <rect x={-104} y={-262} width={208} height={30} fill="#f4f1ea" stroke={OUT} strokeWidth={4} />}
    <text x={0} y={-30} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={52} fill="#f2f4fa">{name}</text>
    <text x={0} y={30} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={600} fontSize={30} fill="#9aa4c0">{sub}</text>
    <circle cx={-110} cy={330} r={62} fill="#e03a3a" />
    <circle cx={110} cy={330} r={62} fill="#2a9d55" />
  </g>
);

/** Lock-screen style notification banner (phone-local). y = top. */
export const Notif: React.FC<{y: number; title: string; text: string; o?: number; dx?: number; gold?: boolean}> = ({y, title, text, o = 1, dx = 0, gold}) => (
  <g opacity={o} transform={`translate(${dx} 0)`}>
    <rect x={-230} y={y} width={460} height={120} rx={26} fill={gold ? '#ffcf4a' : '#f2f4f7'} stroke={OUT} strokeWidth={3} />
    <circle cx={-182} cy={y + 60} r={26} fill="#0d3b2a" />
    <text x={-182} y={y + 72} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={34} fill="#ffcf4a">L</text>
    <text x={-142} y={y + 46} fontFamily={SUB_FONT} fontWeight={800} fontSize={22} fill="#3a3440">{title}</text>
    <text x={-142} y={y + 88} fontFamily={SUB_FONT} fontWeight={800} fontSize={Math.min(28, 600 / text.length)} fill="#16111a">{text}</text>
  </g>
);

// ───────────────────────── overlays ─────────────────────────
/** $ BALANCE counter, top-left. dir: +1 green flash, −1 red flash. pop = frames since change. */
export const Balance: React.FC<{amount: number; pop?: number; dir?: 1 | -1 | 0; o?: number}> = ({amount, pop = 99, dir = 0, o = 1}) => {
  const k = Math.max(0, Math.min(1, 1 - Math.max(0, pop) / 14));
  const col = dir > 0 ? `rgba(78,232,160,${k})` : dir < 0 ? `rgba(255,59,48,${k})` : 'transparent';
  const txt = `$${amount.toLocaleString('en-US', {minimumFractionDigits: amount < 100 ? 2 : 0, maximumFractionDigits: amount < 100 ? 2 : 0})}`;
  return (
    <div style={{position: 'absolute', left: 90, top: 56, opacity: o, fontFamily: HAND_FONT, fontWeight: 700, color: '#e4e2dc', textShadow: '0 2px 8px #000', transform: `scale(${1 + 0.18 * k})`, transformOrigin: 'left center'}}>
      <div style={{fontSize: 26, letterSpacing: 4, opacity: 0.8}}>BALANCE</div>
      <div style={{fontSize: 54, color: amount <= 0 ? '#ff4433' : undefined, textShadow: `0 0 18px ${col}, 0 2px 8px #000`}}>{txt}</div>
    </div>
  );
};

/** VHS rewind overlay. t = frames since start. */
export const Rewind: React.FC<{t: number; frame: number}> = ({t, frame}) => (
  <AbsoluteFill style={{pointerEvents: 'none'}}>
    {Array.from({length: 7}).map((_, i) => {
      const y = ((frame * 37 + i * 160) % 1080) - 20;
      return <div key={i} style={{position: 'absolute', left: 0, right: 0, top: y, height: 6 + (i % 3) * 8, background: 'rgba(255,255,255,0.35)', filter: 'blur(1px)'}} />;
    })}
    <AbsoluteFill style={{background: 'rgba(40,60,120,0.18)', mixBlendMode: 'screen'}} />
    <div style={{position: 'absolute', left: 90, top: 70, fontFamily: SUB_FONT, fontWeight: 800, fontSize: 56, color: '#fff', textShadow: '0 0 12px rgba(255,255,255,0.6)', opacity: Math.floor(t / 6) % 2 ? 0.6 : 1}}>◀◀ REWIND</div>
  </AbsoluteFill>
);

/** Betting chips spilling down (Shadow breaking apart). t = frames since impact. */
export const ChipFall: React.FC<{x: number; y: number; t: number; n?: number}> = ({x, y, t, n = 36}) => {
  if (t < 0 || t > 80) return null;
  return (
    <g>
      {Array.from({length: n}).map((_, i) => {
        const a = rnd(i) * Math.PI * 2;
        const v = 6 + rnd(i + 1) * 12;
        const px = x + Math.cos(a) * v * t;
        const py = y + Math.sin(a) * v * t * 0.6 + 0.6 * t * t;
        if (py > 905) return null;
        const col = ['#d0342c', '#1c1820', '#2a9d55', '#f4f1ea'][i % 4];
        return (
          <g key={i} transform={`translate(${px} ${py}) rotate(${t * 12 + i * 30}) scale(1 ${0.4 + 0.6 * Math.abs(Math.cos(t / 5 + i))})`} opacity={1 - t / 80}>
            <circle r={22} fill={col} stroke={OUT} strokeWidth={4} />
            <circle r={13} fill="none" stroke="#fff" strokeWidth={3} strokeDasharray="6 5" />
          </g>
        );
      })}
    </g>
  );
};
