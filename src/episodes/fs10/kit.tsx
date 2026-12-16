// FINN STICKS #10 "DOPAMINE." – kit: Gus (delivery driver), the apartment (tidy → buried in boxes), office, work fridge,
// bathroom mirror, front door, brain control room, the shopping-app world, park, dream car; props (headphones, waffle
// maker, mini vacuum, burnt sandwich, golden spark, notebook rules, fun envelope); SNAPCART phone screens; overlays
// (savings chip, purchases table, the loop diagram, the final question); purple Shadow words that follow the voice.
import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {useScene} from '../../engine/SceneContext';
import {displayText} from '../../engine/timeline';
import {Finn, OUT, Shadow, type FinnProps, type Skin} from '../../finnsticks/characters';
import {Glow, Rain} from '../../finnsticks/kit';
import {BookPerson} from '../fs04/kit';
import {HAND_FONT, SUB_FONT, TITLE_FONT} from '../../lib/theme';
import {Whisper, clamp} from '../fs07/kit';

export const rnd = (i: number) => {
  const r = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
  return r - Math.floor(r);
};

// ───────────────────────── Shadow words (purple, follow the voice) ─────────────────────────
/** Shows the Shadow line that is playing (or just played) as purple words that break apart. pos per line id optional. */
export const ShadowWords: React.FC<{x: number; y: number; size?: number; pos?: Record<string, [number, number]>; hold?: number; wrap?: number}> = ({x, y, size = 56, pos = {}, hold = 18, wrap = 30}) => {
  const s = useScene();
  const f = s.frame;
  const lines = s.schedule.lines.filter((l) => l.who === 'shadow');
  const cur = [...lines].reverse().find((l) => l.start <= f);
  if (!cur) return null;
  const next = lines.find((l) => l.start > cur.start);
  if (next && f >= next.start) return null;
  const [px, py] = pos[cur.id] ?? [x, y];
  const dur = cur.end - cur.start + hold;
  // wrap long lines (about 30 characters a row), centred on x
  const rows: string[] = [];
  for (const w of displayText(cur.text).split(' ')) {
    const last = rows[rows.length - 1];
    if (last !== undefined && (last + ' ' + w).length <= wrap) rows[rows.length - 1] = last + ' ' + w;
    else rows.push(w);
  }
  const cx = Math.max(400, Math.min(1560, px));
  return (
    <>
      {rows.map((r, i) => (
        <Whisper key={i} text={r} t={f - cur.start + 4 - i * 10} dur={dur - i * 10} x={cx} y={py + i * size * 1.3} size={size} purple />
      ))}
    </>
  );
};

// ───────────────────────── Gus ─────────────────────────
export const GUS_SKIN: Skin = {
  cover: ['#f0a050', '#c0702a'],
  back: '#a85e22',
  pages: '#fff6ea',
  pageLine: '#e8b880',
  scarf: ['#4a6a3a', '#30482a', '#6a8a5a'],
  glove: '#fbf8f0',
  boot: ['#3b3f4a', '#23262e'],
  pack: false,
};
export const Gus: React.FC<FinnProps> = (p) => <Finn {...p} skin={GUS_SKIN} cap={p.cap ?? '#5a3a8a'} uid={p.uid ?? 'gus'} />;

// ───────────────────────── props ─────────────────────────
export const SnapBox: React.FC<{x: number; y: number; w?: number; h?: number; rot?: number; eyes?: number; frame?: number; open?: number}> = ({x, y, w = 190, h = 140, rot = 0, eyes = 0, frame = 0, open = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={-w / 2} y={-h} width={w} height={h} fill="#c8955a" stroke={OUT} strokeWidth={6} />
    <rect x={-w / 2} y={-h} width={w} height={22} fill="#b8854a" stroke={OUT} strokeWidth={4} />
    {open > 0 ? (
      <g>
        <path d={`M ${-w / 2} ${-h} L ${-w / 2 - 40 * open} ${-h - 50 * open} L ${-6} ${-h - 50 * open} L 0 ${-h} Z`} fill="#d8a56a" stroke={OUT} strokeWidth={5} />
        <path d={`M ${w / 2} ${-h} L ${w / 2 + 40 * open} ${-h - 50 * open} L 6 ${-h - 50 * open} L 0 ${-h} Z`} fill="#d8a56a" stroke={OUT} strokeWidth={5} />
      </g>
    ) : (
      <rect x={-12} y={-h} width={24} height={h} fill="#e8d0a0" opacity={0.75} />
    )}
    <g transform={`translate(${-w / 2 + 34} ${-h / 2 + 10})`}>
      <rect x={-22} y={-16} width={44} height={32} rx={6} fill="#ff4fb0" />
      <text y={9} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={22} fill="#fff">SC</text>
    </g>
    {eyes > 0 && (
      <g opacity={eyes}>
        {[-1, 1].map((sd) => (
          <g key={sd}>
            <ellipse cx={20 + sd * 26} cy={-h / 2} rx={12} ry={8 + 2 * Math.sin(frame / 5)} fill="#c58cff" />
            <ellipse cx={20 + sd * 26} cy={-h / 2} rx={22} ry={16} fill="#a64dff" opacity={0.3} />
          </g>
        ))}
      </g>
    )}
  </g>
);

/** Over-ear headphones (local, centred on the band top). */
export const Headphones: React.FC<{x?: number; y?: number; s?: number; rot?: number; color?: string; fresh?: boolean}> = ({x = 0, y = 0, s = 1, rot = 0, color = '#2a2a33', fresh}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -110 60 Q -116 -70 0 -76 Q 116 -70 110 60" stroke={color} strokeWidth={18} fill="none" strokeLinecap="round" />
    <path d="M -110 60 Q -116 -70 0 -76 Q 116 -70 110 60" stroke={OUT} strokeWidth={4} fill="none" opacity={0.4} />
    {[-1, 1].map((sd) => (
      <g key={sd}>
        <rect x={sd * 110 - 30} y={40} width={60} height={92} rx={26} fill={fresh ? '#f2f2f6' : color} stroke={OUT} strokeWidth={6} />
        <rect x={sd * 110 - 18} y={56} width={36} height={60} rx={16} fill={fresh ? '#c58cff' : '#4a4a55'} />
      </g>
    ))}
  </g>
);

export const WaffleMaker: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={-20} rx={70} ry={30} fill="#d8d8e0" stroke={OUT} strokeWidth={5} />
    <path d="M -70 -20 L -70 -50 Q 0 -100 70 -50 L 70 -20" fill="#e8e8f0" stroke={OUT} strokeWidth={5} />
    {[-30, 0, 30].map((gx) => <path key={gx} d={`M ${gx} -78 L ${gx} -40`} stroke="#a8a8b4" strokeWidth={4} />)}
    <rect x={64} y={-40} width={40} height={14} rx={6} fill="#2a2a33" />
    <text x={0} y={26} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={14} fill="#2a2433">MINI</text>
  </g>
);
export const MiniVacuum: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-60} y={-40} width={110} height={44} rx={20} fill="#4ee8a0" stroke={OUT} strokeWidth={5} />
    <path d="M 50 -24 L 110 -10 L 110 4 L 50 -4 Z" fill="#2a2a33" stroke={OUT} strokeWidth={4} />
    <circle cx={-30} cy={-18} r={8} fill="#2a2a33" />
  </g>
);
export const Sandwich: React.FC<{x: number; y: number; s?: number; burnt?: boolean}> = ({x, y, s = 1, burnt}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -60 0 L 0 -70 L 60 0 Z" fill={burnt ? '#2a1a12' : '#e8c890'} stroke={OUT} strokeWidth={5} />
    <path d="M -50 -6 L 50 -6" stroke={burnt ? '#4a2a1a' : '#6fbf73'} strokeWidth={8} />
    {burnt && [0, 1, 2].map((i) => <path key={i} d={`M ${-20 + i * 20} -80 q 10 -20 0 -40`} stroke="#8a8494" strokeWidth={5} fill="none" opacity={0.6} />)}
  </g>
);
/** Golden spark (the hit). */
export const Spark: React.FC<{x: number; y: number; r?: number; o?: number; frame: number; id: string}> = ({x, y, r = 26, o = 1, frame, id}) => (
  <g opacity={o}>
    <Glow x={x} y={y} r={r * 4} color="#ffd060" o={0.7} id={id} />
    <path d={`M ${x} ${y - r * 1.6} L ${x + r * 0.4} ${y - r * 0.4} L ${x + r * 1.6} ${y} L ${x + r * 0.4} ${y + r * 0.4} L ${x} ${y + r * 1.6} L ${x - r * 0.4} ${y + r * 0.4} L ${x - r * 1.6} ${y} L ${x - r * 0.4} ${y - r * 0.4} Z`} fill="#fff2b0" transform={`rotate(${frame * 3} ${x} ${y})`} />
  </g>
);

/** Savings jar with a drawing of the dream car. level 0..1 */
export const CarJar: React.FC<{x: number; y: number; s?: number; level: number; amount: string}> = ({x, y, s = 1, level, amount}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-90} y={-260} width={180} height={260} rx={30} fill="#cfe6f0" opacity={0.35} stroke={OUT} strokeWidth={6} />
    <rect x={-84} y={-254 + 240 * (1 - level)} width={168} height={Math.max(0, 250 * level)} rx={24} fill="#6fbf73" opacity={0.95} />
    <rect x={-100} y={-290} width={200} height={40} rx={10} fill="#8a6a4a" stroke={OUT} strokeWidth={6} />
    <g transform="translate(0 -170) rotate(-4)">
      <rect x={-78} y={-46} width={156} height={92} fill="#fffaf0" stroke={OUT} strokeWidth={4} />
      <path d="M -60 14 L -50 -6 L -20 -18 L 30 -18 L 52 -2 L 60 14 Z" fill="#4e7fd8" stroke={OUT} strokeWidth={3} />
      <circle cx={-34} cy={16} r={9} fill="#2a2a33" />
      <circle cx={34} cy={16} r={9} fill="#2a2a33" />
      <text x={0} y={-26} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={18} fill="#2a2433">MY CAR!</text>
    </g>
    <text x={0} y={-60} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={26} fill="#2a2433">{amount}</text>
  </g>
);

// ───────────────────────── sets ─────────────────────────
const TOWERS: [number, number, number][] = [
  // x, y(bottom), appears-at (0..1)
  [1400, 905, 0.05], [1590, 905, 0.1], [1500, 765, 0.15], [260, 905, 0.2], [1780, 905, 0.25], [440, 905, 0.3], [350, 765, 0.35],
  [1690, 765, 0.4], [1590, 625, 0.45], [80, 905, 0.5], [1960, 905, 0.55], [180, 765, 0.6], [1870, 765, 0.62], [1400, 765, 0.66],
  [530, 765, 0.7], [440, 625, 0.74], [1780, 625, 0.78], [260, 625, 0.82], [1500, 485, 0.86], [1690, 485, 0.9], [350, 485, 0.94], [-20, 765, 0.97],
];
/** The apartment. boxes 0..1 = how buried it is. night/rain/tint. bed on the right, window centre-left, shelf. */
export const Apartment: React.FC<{frame: number; boxes?: number; night?: boolean; rain?: number; gold?: number; curtains?: number; boxEyes?: number; grey?: number}> = ({frame, boxes = 0, night, rain = 0, gold = 0, curtains = 1, boxEyes = 0, grey = 0}) => (
  <g>
    <rect x={-400} y={-300} width={2720} height={1300} fill={night ? '#1c1a2a' : '#efe2cc'} />
    <rect x={-400} y={880} width={2720} height={300} fill={night ? '#141220' : '#c4a27a'} />
    {/* window */}
    <g transform="translate(820 360)">
      <rect x={-200} y={-210} width={400} height={380} fill={night ? '#1a2442' : rain > 0 ? '#7a8aa8' : '#bfe0f4'} stroke={OUT} strokeWidth={8} />
      {!night && rain <= 0 && <circle cx={90} cy={-100} r={44} fill="#fff2b0" />}
      {rain > 0 && <Rain x={-200} y={-210} w={400} h={380} frame={frame} n={40} color="#cfe0ff" />}
      <path d="M 0 -210 L 0 170 M -200 -20 L 200 -20" stroke={OUT} strokeWidth={8} />
      {/* curtains (1 = open) */}
      <path d={`M -230 -230 L ${-230 + 60 + (1 - curtains) * 170} -230 L ${-230 + 40 + (1 - curtains) * 170} 200 L -230 200 Z`} fill="#8a6ab8" stroke={OUT} strokeWidth={6} />
      <path d={`M 230 -230 L ${230 - 60 - (1 - curtains) * 170} -230 L ${230 - 40 - (1 - curtains) * 170} 200 L 230 200 Z`} fill="#8a6ab8" stroke={OUT} strokeWidth={6} />
    </g>
    {/* shelf + plant */}
    <rect x={160} y={330} width={300} height={18} fill="#8a6a4a" stroke={OUT} strokeWidth={5} />
    <rect x={210} y={270} width={50} height={60} fill="#4e7fd8" stroke={OUT} strokeWidth={4} />
    <rect x={270} y={250} width={40} height={80} fill="#d8584e" stroke={OUT} strokeWidth={4} />
    <path d="M 380 330 Q 360 270 390 240 Q 400 280 410 240 Q 440 270 420 330 Z" fill="#5fae5a" stroke={OUT} strokeWidth={4} />
    {/* bed */}
    <g transform="translate(1480 905)">
      <rect x={-360} y={-170} width={720} height={110} rx={20} fill={night ? '#3c4466' : '#6a7ac8'} stroke={OUT} strokeWidth={7} />
      <rect x={-360} y={-200} width={720} height={50} rx={18} fill={night ? '#5a6488' : '#8a9ae8'} stroke={OUT} strokeWidth={6} />
      <rect x={210} y={-262} width={140} height={66} rx={30} fill="#f0ecf6" stroke={OUT} strokeWidth={6} />
      <rect x={350} y={-330} width={40} height={330} rx={8} fill="#6a4a3a" stroke={OUT} strokeWidth={6} />
      <rect x={-380} y={-60} width={30} height={60} fill="#6a4a3a" stroke={OUT} strokeWidth={5} />
    </g>
    {/* boxes */}
    {TOWERS.map(([bx, by, at], i) => (boxes > at ? <SnapBox key={i} x={bx} y={by} w={180 + rnd(i) * 30} h={130 + rnd(i + 3) * 20} rot={(rnd(i + 5) - 0.5) * 6} eyes={boxEyes * (rnd(i + 9) > 0.35 ? 1 : 0)} frame={frame} /> : null))}
    {gold > 0 && <Glow x={1100} y={560} r={1100} color="#ffcf5a" o={0.45 * gold} id="ap-gold" />}
    {night && <rect x={-400} y={-300} width={2720} height={1300} fill="#0a0820" opacity={0.25} />}
    {grey > 0 && <rect x={-400} y={-300} width={2720} height={1300} fill="#808080" style={{mixBlendMode: 'saturation'}} opacity={grey} />}
  </g>
);

/** Office desk + coworkers (cold). boss = a book person with a red tie scolding. */
export const Office: React.FC<{frame: number; scold?: number}> = ({frame, scold = 0}) => (
  <g>
    <rect x={-400} y={-300} width={2720} height={1300} fill="#cfd6de" />
    <rect x={-400} y={880} width={2720} height={300} fill="#8a96a2" />
    {[0, 1, 2].map((i) => <rect key={i} x={200 + i * 600} y={140} width={420} height={260} fill="#9ab0c8" stroke={OUT} strokeWidth={7} />)}
    <rect x={500} y={690} width={900} height={30} fill="#7a7a86" stroke={OUT} strokeWidth={6} />
    <rect x={540} y={720} width={30} height={185} fill="#5a5a66" />
    <rect x={1330} y={720} width={30} height={185} fill="#5a5a66" />
    <rect x={820} y={520} width={260} height={170} rx={8} fill="#2a2a33" stroke={OUT} strokeWidth={6} />
    <rect x={836} y={536} width={228} height={130} fill="#8fb0e8" />
    <BookPerson x={1560} y={905} s={1.05} color="#5a6a7a" frame={frame} facing={-1} mood="cold" talk={scold * Math.max(0, Math.sin(frame / 2.6)) * 0.8} arm={scold > 0 ? 150 : 40} tie="#b8122a" />
  </g>
);

/** Office kitchen fridge (open, empty shelf with a labelled empty container). */
export const WorkFridge: React.FC<{frame: number; open?: number; camera?: boolean}> = ({frame, open = 1, camera}) => (
  <g>
    <rect x={-400} y={-300} width={2720} height={1300} fill="#d6dde4" />
    <rect x={-400} y={880} width={2720} height={300} fill="#9aa4ae" />
    <rect x={-200} y={600} width={760} height={40} fill="#b8bec8" stroke={OUT} strokeWidth={6} />
    <rect x={-180} y={640} width={720} height={265} fill="#8a929c" stroke={OUT} strokeWidth={6} />
    <g transform="translate(1180 905)">
      <rect x={-210} y={-760} width={420} height={760} rx={20} fill="#f0f2f6" stroke={OUT} strokeWidth={8} />
      <rect x={-190} y={-740} width={380} height={720} fill="#fdfdf6" />
      <Glow x={0} y={-500} r={360} color="#fffbe0" o={0.5 * open} id="wf-l" />
      {[-560, -380, -200].map((sy) => <rect key={sy} x={-190} y={sy} width={380} height={10} fill="#c8d4e0" />)}
      {/* other people's stuff */}
      <rect x={-160} y={-640} width={70} height={80} rx={8} fill="#e8a93a" stroke={OUT} strokeWidth={4} />
      <rect x={90} y={-460} width={80} height={80} rx={8} fill="#4ee8a0" stroke={OUT} strokeWidth={4} />
      {/* Finn's empty container */}
      <rect x={-90} y={-262} width={180} height={60} rx={10} fill="#e8f4ff" opacity={0.8} stroke={OUT} strokeWidth={5} />
      <rect x={-70} y={-252} width={140} height={22} fill="#fffaf0" stroke={OUT} strokeWidth={2} />
      <text x={0} y={-235} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={18} fill="#b3121f">FINN · FINN</text>
      {camera && (
        <g transform="translate(140 -700)">
          <rect x={-30} y={-20} width={60} height={40} rx={8} fill="#2a2a33" />
          <circle cx={0} cy={0} r={12} fill="#4a4a55" stroke="#c8ccd4" strokeWidth={3} />
          <circle cx={22} cy={-12} r={5} fill="#ff3b30" opacity={Math.floor(frame / 10) % 2 ? 1 : 0.3} />
        </g>
      )}
      {/* door swung open */}
      <path d={`M 210 -760 L ${210 + 260 * open} -720 L ${210 + 260 * open} -40 L 210 0 Z`} fill="#e4e8ee" stroke={OUT} strokeWidth={7} />
    </g>
  </g>
);

/** Bathroom mirror (morning). The reflection is drawn by the caller in refl (clipped into the glass). */
export const Bathroom: React.FC<{refl?: React.ReactNode}> = ({refl}) => (
  <g>
    <rect x={-400} y={-300} width={2720} height={1300} fill="#d8e6ea" />
    {Array.from({length: 26}).map((_, i) => <path key={i} d={`M ${-400 + i * 110} -300 L ${-400 + i * 110} 1000`} stroke="#c4d4d8" strokeWidth={3} />)}
    <rect x={-400} y={880} width={2720} height={300} fill="#9ab0b6" />
    <rect x={600} y={100} width={720} height={560} rx={24} fill="#a8c4cc" stroke={OUT} strokeWidth={10} />
    <defs>
      <clipPath id="bt-glass">
        <rect x={610} y={110} width={700} height={540} rx={18} />
      </clipPath>
    </defs>
    <g clipPath="url(#bt-glass)">
      {refl}
      <path d="M 660 140 L 800 620" stroke="#fff" strokeWidth={40} opacity={0.15} />
    </g>
    <rect x={600} y={690} width={720} height={60} rx={10} fill="#f4f6f8" stroke={OUT} strokeWidth={6} />
    <rect x={640} y={750} width={640} height={155} fill="#e4e8ec" stroke={OUT} strokeWidth={6} />
  </g>
);

/** Front door from inside: open door (right), landing outside; box wall in the doorway (block 0..1). */
export const FrontDoor: React.FC<{frame: number; open?: number; block?: number}> = ({frame, open = 1, block = 0}) => (
  <g>
    <rect x={-400} y={-300} width={2720} height={1300} fill="#e8dcc8" />
    <rect x={-400} y={880} width={2720} height={300} fill="#b8946a" />
    <rect x={1000} y={200} width={460} height={705} fill="#5a5a6e" stroke={OUT} strokeWidth={8} />
    <rect x={1000} y={200} width={460} height={705} fill="#3a3a4a" opacity={0.4} />
    <Glow x={1230} y={300} r={300} color="#fff6dc" o={0.3} id="fd-l" />
    {Array.from({length: Math.round(block * 12)}).map((_, i) => (
      <SnapBox key={i} x={1070 + (i % 3) * 160} y={905 - Math.floor(i / 3) * 140} w={150} h={135} rot={(rnd(i) - 0.5) * 6} />
    ))}
    <g transform={`translate(1460 0) scale(${-(1 - open * 0.8)} 1)`}>
      <rect x={0} y={200} width={460} height={705} fill="#8a5a3a" stroke={OUT} strokeWidth={8} />
      <circle cx={400} cy={560} r={16} fill="#e8c24e" stroke={OUT} strokeWidth={4} />
    </g>
    <rect x={980} y={180} width={500} height={24} fill="#6a4a3a" stroke={OUT} strokeWidth={6} />
  </g>
);

/** The dream: Finn's imagined old car on an open road (bright, slightly washed). wheelOff 0..1 */
export const DreamRoad: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <rect x={-400} y={-300} width={2720} height={1300} fill="#c8e8f8" />
    <circle cx={1600} cy={200} r={90} fill="#fff2b0" />
    {[0, 1, 2].map((i) => <ellipse key={i} cx={((300 + i * 700 - frame * 3) % 2600) - 300} cy={180 + i * 50} rx={130} ry={36} fill="#fff" opacity={0.9} />)}
    <path d="M -400 640 Q 400 560 960 620 Q 1500 680 2320 600 L 2320 1000 L -400 1000 Z" fill="#8fd19e" />
    <rect x={-400} y={800} width={2720} height={200} fill="#6a6a74" />
    {Array.from({length: 12}).map((_, i) => <rect key={i} x={((i * 260 - frame * 14) % 3120) - 400} y={890} width={140} height={14} fill="#f4f1ea" />)}
  </g>
);
/** Little old car (side), wheels at y 0. */
export const OldCar: React.FC<{x: number; y: number; s?: number; bob?: number}> = ({x, y, s = 1, bob = 0}) => (
  <g transform={`translate(${x} ${y + bob}) scale(${s})`}>
    <path d="M -260 -40 L -250 -110 L -150 -120 L -90 -200 L 110 -200 L 170 -120 L 250 -110 L 262 -40 Z" fill="#7ab0c8" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    <rect x={-60} y={-90} width={50} height={20} fill="#c87a3a" opacity={0.7} />
    <circle cx={150} cy={-70} r={14} fill="#c87a3a" opacity={0.6} />
    {[-160, 160].map((wx) => (
      <g key={wx}>
        <circle cx={wx} cy={-20} r={46} fill="#2a2a33" stroke={OUT} strokeWidth={6} />
        <circle cx={wx} cy={-20} r={18} fill="#a8acb4" />
      </g>
    ))}
  </g>
);

/** Brain control room (inside Finn's head): pink walls, screens, a big glowing BUY button, a door on the right. */
export const ControlRoom: React.FC<{frame: number; press?: number; lock?: number}> = ({frame, press = 0, lock = 0}) => (
  <g>
    <defs>
      <radialGradient id="cr-bg" cx="0.5" cy="0.4" r="0.8">
        <stop offset="0" stopColor="#5a2a6a" />
        <stop offset="1" stopColor="#1e0c2a" />
      </radialGradient>
    </defs>
    <rect x={-400} y={-300} width={2720} height={1300} fill="url(#cr-bg)" />
    {/* brain folds on the walls */}
    {Array.from({length: 9}).map((_, i) => <path key={i} d={`M ${-300 + i * 300} 60 q 60 -60 120 0 q 60 60 120 0`} stroke="#e88ac8" strokeWidth={10} fill="none" opacity={0.35} />)}
    <rect x={-400} y={880} width={2720} height={300} fill="#2a1236" />
    {/* screens */}
    {[0, 1, 2, 3].map((i) => (
      <g key={i}>
        <rect x={260 + i * 360} y={200} width={300} height={190} rx={10} fill="#12081a" stroke="#c58cff" strokeWidth={5} />
        <text x={410 + i * 360} y={310} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={50} fill={['#ffcf4a', '#ff4fb0', '#4ee8a0', '#7fc8ff'][i]} opacity={0.7 + 0.3 * Math.sin(frame / 5 + i)}>
          {['SALE!', 'NEW!', '−50%', 'BUY'][i]}
        </text>
      </g>
    ))}
    {/* console */}
    <path d="M 300 905 L 400 640 L 1500 640 L 1600 905 Z" fill="#3a1a4a" stroke={OUT} strokeWidth={8} />
    {Array.from({length: 10}).map((_, i) => <circle key={i} cx={480 + i * 100} cy={700} r={14} fill={['#ffcf4a', '#4ee8a0', '#ff4fb0'][i % 3]} opacity={0.5 + 0.5 * Math.abs(Math.sin(frame / 7 + i))} />)}
    <g transform={`translate(950 780) scale(1 ${1 - press * 0.3})`}>
      <Glow x={0} y={0} r={240} color="#ff4fb0" o={0.5 + 0.3 * press} id="cr-btn" />
      <ellipse cx={0} cy={10} rx={150} ry={50} fill="#8a1a5a" stroke={OUT} strokeWidth={6} />
      <ellipse cx={0} cy={0} rx={140} ry={44} fill="#ff4fb0" stroke={OUT} strokeWidth={6} />
      <text y={16} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={52} fill="#fff">BUY</text>
    </g>
    {/* door */}
    <g transform="translate(1800 905)">
      <rect x={-130} y={-560} width={260} height={560} fill="#2a1236" stroke="#c58cff" strokeWidth={6} />
      <circle cx={-90} cy={-280} r={14} fill="#e8c24e" />
      {lock > 0 && (
        <g opacity={lock}>
          <rect x={-60} y={-330} width={120} height={100} rx={12} fill="#e8c24e" stroke={OUT} strokeWidth={5} />
          <path d="M -36 -330 Q -36 -390 0 -390 Q 36 -390 36 -330" stroke="#c8a030" strokeWidth={14} fill="none" />
          <text y={-262} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={40} fill="#3a2a05">LOCKED</text>
        </g>
      )}
    </g>
  </g>
);

/** The giant shopping app world: tiles of flashing ads all around. */
export const AppWorld: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <rect x={-400} y={-300} width={2720} height={1300} fill="#140a24" />
    {Array.from({length: 40}).map((_, i) => {
      const col = i % 8;
      const row = Math.floor(i / 8);
      const x = -300 + col * 330;
      const y = -200 + row * 250;
      const on = Math.sin(frame / (4 + rnd(i) * 4) + i * 1.7) > 0.2;
      const c = ['#ff4fb0', '#ffcf4a', '#4ee8a0', '#7fc8ff', '#ff8a3a'][i % 5];
      return (
        <g key={i} opacity={on ? 0.9 : 0.4}>
          <rect x={x} y={y} width={290} height={200} rx={18} fill="#22123a" stroke={c} strokeWidth={5} />
          <text x={x + 145} y={y + 120} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={56} fill={c}>
            {['SALE', '−70%', 'NEW', 'HOT', 'LAST 1', 'FREE SHIP', 'DEAL', '4×$30'][i % 8]}
          </text>
        </g>
      );
    })}
    <rect x={-400} y={-300} width={2720} height={1300} fill="#0a0418" opacity={0.35} />
  </g>
);

/** Sunny park. */
export const Park: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <rect x={-400} y={-300} width={2720} height={1300} fill="#bfe6fa" />
    <circle cx={1650} cy={170} r={80} fill="#fff2b0" />
    <path d="M -400 600 Q 500 520 1100 580 Q 1700 640 2320 560 L 2320 1000 L -400 1000 Z" fill="#9ad08a" />
    <rect x={-400} y={860} width={2720} height={320} fill="#7fbf6f" />
    <path d="M -400 900 Q 960 840 2320 900 L 2320 960 Q 960 900 -400 960 Z" fill="#e8d8b0" />
    {[150, 640, 1380, 1880].map((tx, i) => (
      <g key={tx} transform={`translate(${tx} 700) rotate(${Math.sin(frame / 30 + i) * 1.5})`}>
        <rect x={-16} y={-40} width={32} height={180} fill="#7a5a3a" stroke={OUT} strokeWidth={5} />
        <circle cx={0} cy={-120} r={120} fill="#5fae5a" stroke={OUT} strokeWidth={6} />
        <circle cx={-60} cy={-80} r={70} fill="#6fbe6a" />
      </g>
    ))}
    <BookPerson x={1650} y={905} s={0.7} color="#e8a93a" frame={frame} facing={-1} mood="happy" arm={140} />
    <BookPerson x={1790} y={905} s={0.72} color="#4e7fd8" frame={frame} facing={-1} mood="happy" />
  </g>
);

// ───────────────────────── phone screens (phone-local −246..246 × −476..476) ─────────────────────────
const SnapHeader: React.FC = () => (
  <g>
    <rect x={-246} y={-476} width={492} height={110} rx={44} fill="#ff4fb0" />
    <rect x={-246} y={-410} width={492} height={44} fill="#ff4fb0" />
    <text x={0} y={-398} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={48} fill="#fff" letterSpacing={6}>SNAPCART</text>
  </g>
);
export type Item = 'headphones' | 'sneakers' | 'hoodie' | 'gaming' | 'watch' | 'kitchen' | 'shoes' | 'jacket';
export const ItemArt: React.FC<{kind: Item; s?: number}> = ({kind, s = 1}) => (
  <g transform={`scale(${s})`}>
    {kind === 'headphones' && <Headphones y={-20} fresh />}
    {(kind === 'sneakers' || kind === 'shoes') && (
      <g>
        <path d="M -120 40 L -110 -20 Q -60 -40 -20 -10 L 60 0 Q 120 10 120 40 Z" fill={kind === 'shoes' ? '#ff8a3a' : '#f2f2f6'} stroke={OUT} strokeWidth={6} />
        <rect x={-124} y={36} width={248} height={18} rx={8} fill="#2a2a33" />
      </g>
    )}
    {(kind === 'hoodie' || kind === 'jacket') && (
      <path d="M -90 -80 L -30 -100 Q 0 -70 30 -100 L 90 -80 L 130 40 L 90 50 L 80 100 L -80 100 L -90 50 L -130 40 Z" fill={kind === 'jacket' ? '#4a5a2a' : '#8a64b8'} stroke={OUT} strokeWidth={6} />
    )}
    {kind === 'gaming' && (
      <g>
        <path d="M -120 -30 Q -120 -70 -60 -70 L 60 -70 Q 120 -70 120 -30 L 130 40 Q 120 80 80 60 L 40 20 L -40 20 L -80 60 Q -120 80 -130 40 Z" fill="#2a2a33" stroke={OUT} strokeWidth={6} />
        <circle cx={60} cy={-30} r={10} fill="#ff4fb0" />
        <circle cx={-60} cy={-30} r={14} fill="#4ee8a0" />
      </g>
    )}
    {kind === 'watch' && (
      <g>
        <rect x={-30} y={-120} width={60} height={240} rx={14} fill="#2a2a33" />
        <rect x={-60} y={-70} width={120} height={140} rx={30} fill="#16161e" stroke={OUT} strokeWidth={6} />
        <text y={14} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={44} fill="#4ee8a0">10:42</text>
      </g>
    )}
    {kind === 'kitchen' && <WaffleMaker x={0} y={50} s={1.4} />}
  </g>
);

/** Product page / ad. secs → flash-sale countdown; pressed 0..1; badge text. */
export const ProductScreen: React.FC<{kind: Item; name: string; price: string; old?: string; pressed?: number; badge?: string; secs?: number; split?: boolean; frame: number; ad?: boolean}> = ({kind, name, price, old, pressed = 0, badge, secs, split, frame, ad}) => (
  <g>
    <rect x={-246} y={-476} width={492} height={952} rx={44} fill="#fbf7fc" />
    <SnapHeader />
    {ad && <text x={-220} y={-330} fontFamily={SUB_FONT} fontWeight={700} fontSize={20} fill="#8a8494">Sponsored</text>}
    <rect x={-210} y={-310} width={420} height={300} rx={24} fill="#f0e6f6" />
    <g transform="translate(0 -160)">
      <ItemArt kind={kind} />
    </g>
    {badge && (
      <g transform={`translate(150 -280) rotate(8) scale(${1 + 0.06 * Math.sin(frame / 4)})`}>
        <rect x={-90} y={-30} width={180} height={60} rx={12} fill="#ff3b30" />
        <text y={12} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={34} fill="#fff">{badge}</text>
      </g>
    )}
    <text x={-210} y={40} fontFamily={SUB_FONT} fontWeight={800} fontSize={Math.min(34, 700 / name.length)} fill="#16111a">{name}</text>
    {old && (
      <g>
        <text x={-210} y={96} fontFamily={SUB_FONT} fontWeight={700} fontSize={30} fill="#9a94a0">{old}</text>
        <path d={`M -212 86 L ${-212 + old.length * 17} 86`} stroke="#ff3b30" strokeWidth={4} />
      </g>
    )}
    <text x={old ? -80 : -210} y={100} fontFamily={TITLE_FONT} fontSize={64} fill="#ff4fb0">{price}</text>
    {secs !== undefined && (
      <g>
        <rect x={-210} y={130} width={420} height={60} rx={14} fill="#2a0e14" />
        <text x={0} y={172} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={26} fill="#ff6a5a">
          FLASH SALE ENDS IN {`${String(Math.floor(Math.max(0, secs) / 60)).padStart(2, '0')}:${String(Math.floor(Math.max(0, secs) % 60)).padStart(2, '0')}`}
        </text>
      </g>
    )}
    {split && (
      <g>
        <rect x={-210} y={205} width={420} height={56} rx={14} fill="#e8fff2" stroke="#1f8a48" strokeWidth={3} />
        <text x={0} y={242} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={24} fill="#1f8a48">4 EASY PAYMENTS OF $30</text>
      </g>
    )}
    <rect x={-200} y={290} width={400} height={100} rx={50} fill={pressed > 0.5 ? '#c8338a' : '#ff4fb0'} transform={`translate(0 ${pressed * 6})`} />
    <Glow x={0} y={340} r={160} color="#ff4fb0" o={0.25 + 0.15 * Math.sin(frame / 5)} id="ps-btn" />
    <text x={0} y={356 + pressed * 6} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={42} fill="#fff">BUY NOW</text>
  </g>
);

/** ORDER CONFIRMED with sparkles. t = frames since. */
export const ConfirmScreen: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-246} y={-476} width={492} height={952} rx={44} fill="#ff4fb0" />
    <g transform={`translate(0 -120) scale(${interpolate(t, [0, 6, 12], [0.5, 1.2, 1], clamp)})`}>
      <circle r={110} fill="#fff" />
      <path d="M -50 0 L -14 36 L 56 -40" stroke="#ff4fb0" strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
    <text x={0} y={90} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={74} fill="#fff">ORDER</text>
    <text x={0} y={170} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={74} fill="#fff">CONFIRMED.</text>
    {Array.from({length: 30}).map((_, i) => {
      const a = rnd(i) * Math.PI * 2;
      const d = t * (6 + rnd(i + 1) * 8);
      return <circle key={i} cx={Math.cos(a) * d} cy={-120 + Math.sin(a) * d} r={4 + rnd(i + 2) * 6} fill={['#fff2b0', '#ffffff', '#ffd060'][i % 3]} opacity={Math.max(0, 1 - t / 40)} />;
    })}
  </g>
);

/** Lock screen with stacked notifications (newest on top). */
export const LockScreen: React.FC<{time: string; notes: {title: string; text: string}[]; t?: number; day?: string}> = ({time, notes, t = 99, day = 'Wednesday'}) => (
  <g>
    <rect x={-246} y={-476} width={492} height={952} rx={44} fill="#2a1a40" />
    <text x={0} y={-250} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={300} fontSize={140} fill="#f2f4fa">{time}</text>
    <text x={0} y={-190} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={600} fontSize={30} fill="#c8b8e0">{day}</text>
    {notes.map((n, i) => {
      const y = -120 + i * 136 + (i === 0 ? interpolate(t, [0, 10], [-40, 0], clamp) : 0);
      return (
        <g key={i} opacity={i === 0 ? interpolate(t, [0, 8], [0, 1], clamp) : 1}>
          <rect x={-226} y={y} width={452} height={120} rx={24} fill="#f4f0fa" />
          <rect x={-206} y={y + 30} width={60} height={60} rx={14} fill="#ff4fb0" />
          <text x={-176} y={y + 70} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={30} fill="#fff">SC</text>
          <text x={-130} y={y + 50} fontFamily={SUB_FONT} fontWeight={800} fontSize={22} fill="#5a5464">{n.title}</text>
          <text x={-130} y={y + 88} fontFamily={SUB_FONT} fontWeight={800} fontSize={Math.min(28, 640 / n.text.length)} fill="#16111a">{n.text}</text>
        </g>
      );
    })}
  </g>
);

/** Group chat "cancel" message. */
export const CancelChat: React.FC<{n: number}> = ({n}) => (
  <g>
    <rect x={-246} y={-476} width={492} height={952} rx={44} fill="#f2f2f6" />
    <rect x={-246} y={-476} width={492} height={110} rx={44} fill="#3a6ae8" />
    <text x={0} y={-400} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={30} fill="#fff">TUESDAY CREW (4)</text>
    {[
      {me: true, t: 'still on for tonight? 🍕'},
      {t: 'ahh sorry, so tired 😩'},
      {t: 'raincheck?'},
      {t: 'next week for sure!'},
    ]
      .slice(0, Math.floor(n))
      .map((m, i) => (
        <g key={i}>
          <rect x={m.me ? -110 : -226} y={-330 + i * 120} width={336} height={90} rx={26} fill={m.me ? '#3a6ae8' : '#ffffff'} stroke="#d6d8de" strokeWidth={2} />
          <text x={m.me ? 58 : -58} y={-274 + i * 120} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={700} fontSize={Math.min(30, 560 / m.t.length)} fill={m.me ? '#fff' : '#16111a'}>{m.t}</text>
        </g>
      ))}
  </g>
);

/** Bank app: available balance. */
export const BankScreen: React.FC<{amount: string; refresh?: number}> = ({amount, refresh = 0}) => (
  <g>
    <rect x={-246} y={-476} width={492} height={952} rx={44} fill="#0e1a2a" />
    <text x={0} y={-370} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={30} fill="#8fb0d8">MY BANK</text>
    <rect x={-210} y={-300} width={420} height={260} rx={24} fill="#16263a" stroke="#2a4a6a" strokeWidth={3} />
    <text x={0} y={-230} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={700} fontSize={26} fill="#8fb0d8">AVAILABLE BALANCE</text>
    <text x={0} y={-120} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={110} fill="#f2f4fa">{amount}</text>
    <rect x={-210} y={0} width={420} height={70} rx={14} fill="#16263a" />
    <text x={-190} y={45} fontFamily={SUB_FONT} fontWeight={700} fontSize={24} fill="#c8d4e0">Car savings</text>
    <text x={190} y={45} textAnchor="end" fontFamily={SUB_FONT} fontWeight={800} fontSize={24} fill="#ff6a5a">{amount}</text>
    {refresh > 0 && <circle cx={0} cy={200} r={40} fill="none" stroke="#8fb0d8" strokeWidth={8} strokeDasharray="160 100" transform={`rotate(${refresh * 720} 0 200)`} />}
  </g>
);

/** Checkout with the free-shipping trap. */
export const CheckoutScreen: React.FC<{frame: number}> = () => (
  <g>
    <rect x={-246} y={-476} width={492} height={952} rx={44} fill="#fbf7fc" />
    <SnapHeader />
    <text x={-210} y={-300} fontFamily={SUB_FONT} fontWeight={800} fontSize={34} fill="#16111a">Checkout</text>
    {[
      ['Shoes (4 × $30)', '$120.00'],
      ['Shipping', '$5.00'],
    ].map(([a, b], i) => (
      <g key={a}>
        <text x={-210} y={-220 + i * 60} fontFamily={SUB_FONT} fontWeight={600} fontSize={26} fill="#3a3440">{a}</text>
        <text x={210} y={-220 + i * 60} textAnchor="end" fontFamily={SUB_FONT} fontWeight={800} fontSize={26} fill="#16111a">{b}</text>
      </g>
    ))}
    <rect x={-210} y={-110} width={420} height={140} rx={18} fill="#fff3d0" stroke="#e8a93a" strokeWidth={4} />
    <text x={0} y={-60} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={26} fill="#8a5a06">Add $15 more for</text>
    <text x={0} y={4} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={52} fill="#ff4fb0">FREE SHIPPING!</text>
    <rect x={-200} y={290} width={400} height={100} rx={50} fill="#ff4fb0" />
    <text x={0} y={356} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={36} fill="#fff">KEEP SHOPPING</text>
  </g>
);

/** Settings: remove saved cards / notifications off / unsubscribe. k 0..3 */
export const ShortcutsScreen: React.FC<{k: number}> = ({k}) => {
  const rows = ['Saved cards: REMOVED', 'Sale notifications: OFF', 'Shopping emails: UNSUBSCRIBED'];
  return (
    <g>
      <rect x={-246} y={-476} width={492} height={952} rx={44} fill="#f2f4f7" />
      <text x={0} y={-370} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={36} fill="#2a2433">Settings</text>
      {rows.map((r, i) => {
        const on = k > i + 0.5;
        return (
          <g key={r}>
            <rect x={-220} y={-300 + i * 170} width={440} height={140} rx={24} fill="#fff" stroke="#d6d8de" strokeWidth={3} />
            <text x={-190} y={-238 + i * 170} fontFamily={SUB_FONT} fontWeight={800} fontSize={Math.min(28, 760 / r.length)} fill={on ? '#1f8a48' : '#2a2433'}>{on ? r : r.split(':')[0]}</text>
            <rect x={90} y={-215 + i * 170} width={110} height={56} rx={28} fill={on ? '#1f8a48' : '#c8ccd4'} />
            <circle cx={on ? 172 : 118} cy={-187 + i * 170} r={22} fill="#fff" />
          </g>
        );
      })}
    </g>
  );
};

/** Call screen with Mum. */
export const MumCall: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-246} y={-476} width={492} height={952} rx={44} fill="#2a2030" />
    <circle cx={0} cy={-200} r={110} fill="#c9a8e0" stroke={OUT} strokeWidth={8} />
    <circle cx={0} cy={-300} r={40} fill="#e8dcc8" stroke={OUT} strokeWidth={6} />
    <text x={0} y={-30} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={56} fill="#f2f4fa">Mum ❤</text>
    <text x={0} y={30} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={600} fontSize={30} fill="#c8b8e0">{`0:${String(Math.min(59, Math.floor(t / 30))).padStart(2, '0')}`}</text>
    <circle cx={0} cy={330} r={62} fill="#e03a3a" />
  </g>
);

// ───────────────────────── overlays (screen space) ─────────────────────────
/** Small info chip (top-left). */
export const Chip: React.FC<{lines: [string, string][]; o?: number; pop?: number}> = ({lines, o = 1, pop = 99}) => (
  <div style={{position: 'absolute', left: 90, top: 60, opacity: o, fontFamily: HAND_FONT, fontWeight: 700, color: '#f4f1ea', background: 'rgba(0,0,0,0.72)', padding: '16px 26px', borderRadius: 14, transform: `scale(${1 + 0.15 * Math.max(0, 1 - pop / 10)})`, transformOrigin: 'left top'}}>
    {lines.map(([a, b]) => (
      <div key={a} style={{fontSize: 52, display: 'flex', gap: 24, justifyContent: 'space-between'}}>
        <span style={{opacity: 0.8}}>{a}</span>
        <span style={{color: '#7fe8a8'}}>{b}</span>
      </div>
    ))}
  </div>
);

/** Purchases table card (center). reveal 0..1 */
export const PurchasesTable: React.FC<{reveal: number}> = ({reveal}) => {
  const rows: [string, string][] = [
    ['Month 1', '$847'],
    ['Month 2', '$1,264'],
    ['Month 3', '$1,736'],
  ];
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', background: `rgba(5,3,12,${0.7 * Math.min(1, reveal * 3)})`}}>
      <div style={{background: '#f6f2ea', borderRadius: 24, padding: '40px 70px', minWidth: 700, fontFamily: HAND_FONT, fontWeight: 700, color: '#16111a', opacity: Math.min(1, reveal * 3), boxShadow: '0 20px 60px rgba(0,0,0,0.6)'}}>
        <div style={{fontFamily: TITLE_FONT, fontSize: 64, letterSpacing: 4, marginBottom: 20}}>UNPLANNED PURCHASES</div>
        {rows.map(([a, b], i) => (
          <div key={a} style={{display: 'flex', justifyContent: 'space-between', fontSize: 52, opacity: interpolate(reveal, [0.15 + i * 0.2, 0.3 + i * 0.2], [0, 1], clamp)}}>
            <span>{a}</span>
            <span>{b}</span>
          </div>
        ))}
        <div style={{borderTop: '5px solid #16111a', marginTop: 16, paddingTop: 12, display: 'flex', justifyContent: 'space-between', fontSize: 64, color: '#d0342c', opacity: interpolate(reveal, [0.8, 0.95], [0, 1], clamp)}}>
          <span>Total</span>
          <span>$3,847</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** The habit loop: FEEL BAD → BROWSE → BUY → FEEL BETTER → REPEAT around a circle. reveal 0..5, spin */
export const LoopDiagram: React.FC<{reveal: number; frame: number}> = ({reveal, frame}) => {
  const steps = ['FEEL BAD', 'BROWSE', 'BUY', 'FEEL BETTER', 'REPEAT'];
  return (
    <AbsoluteFill style={{background: 'rgba(10,4,20,0.82)'}}>
      <svg width={1920} height={1080}>
        <circle cx={960} cy={540} r={300} fill="none" stroke="#c58cff" strokeWidth={8} strokeDasharray="30 20" transform={`rotate(${frame * 1.5} 960 540)`} opacity={0.7} />
        {steps.map((t, i) => {
          const a = -Math.PI / 2 + (i / 5) * Math.PI * 2;
          const x = 960 + Math.cos(a) * 300;
          const y = 540 + Math.sin(a) * 300;
          const o = interpolate(reveal - i, [0, 0.4], [0, 1], clamp);
          return (
            <g key={t} opacity={o}>
              <rect x={x - 170} y={y - 44} width={340} height={88} rx={44} fill={i === 2 ? '#ff4fb0' : '#2a1a40'} stroke="#c58cff" strokeWidth={5} />
              <text x={x} y={y + 18} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={52} fill="#fff" letterSpacing={3}>{t}</text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

/** Notebook page with the rules written so far (world). n = rules shown (fractions write the next). */
export const RulesNotebook: React.FC<{x: number; y: number; s?: number; n: number; feel?: number}> = ({x, y, s = 1, n, feel = 0}) => {
  const rules = ['1. WAIT 48 HOURS', '2. REMOVE THE SHORTCUTS', '3. GIVE FUN A BUDGET', '4. FIND THE REAL PROBLEM'];
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(-2)`}>
      <rect x={-330} y={-230} width={660} height={460} rx={12} fill="#fffaf0" stroke={OUT} strokeWidth={6} />
      {Array.from({length: 8}).map((_, i) => <path key={i} d={`M -300 ${-160 + i * 52} L 300 ${-160 + i * 52}`} stroke="#c8d8f0" strokeWidth={3} />)}
      <path d="M -260 -230 L -260 230" stroke="#f0a0a0" strokeWidth={3} />
      {rules.map((r, i) => {
        const k = Math.max(0, Math.min(1, n - i));
        return (
          <text key={r} x={-240} y={-130 + i * 72} fontFamily={HAND_FONT} fontWeight={700} fontSize={44} fill="#16111a" opacity={k > 0 ? 1 : 0} style={{clipPath: `inset(0 ${(1 - k) * 100}% 0 0)`}}>
            {r}
          </text>
        );
      })}
      {feel > 0 && (
        <text x={0} y={190} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={40} fill="#b3121f" opacity={feel}>
          WHAT AM I ACTUALLY FEELING?
        </text>
      )}
    </g>
  );
};

/** Big centred rule title over the picture. */
export const RuleTitle: React.FC<{text: string; t: number; dur: number}> = ({text, t, dur}) => {
  if (t < 0 || t > dur) return null;
  const o = interpolate(t, [0, 8], [0, 1], clamp) * interpolate(t, [dur - 8, dur], [1, 0], clamp);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', opacity: o, transform: `scale(${interpolate(t, [0, 8], [0.85, 1], clamp)})`}}>
      <span style={{fontFamily: TITLE_FONT, fontSize: 96, letterSpacing: 6, color: '#fff', background: 'rgba(0,0,0,0.75)', padding: '6px 34px', borderRadius: 12}}>{text}</span>
    </div>
  );
};

/** Product price cards popping in the montage. */
export const PriceCard: React.FC<{kind: Item; name: string; price: string; t: number; x: number; y: number}> = ({kind, name, price, t, x, y}) => {
  if (t < 0) return null;
  const sc = interpolate(t, [0, 6, 10], [0.3, 1.12, 1], clamp);
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${sc}) rotate(${(rnd(x) - 0.5) * 8}deg)`, background: '#fff', borderRadius: 22, padding: '14px 24px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)', textAlign: 'center', border: '5px solid #ff4fb0'}}>
      <svg width={200} height={150} viewBox="-160 -120 320 240">
        <ItemArt kind={kind} s={0.9} />
      </svg>
      <div style={{fontFamily: SUB_FONT, fontWeight: 800, fontSize: 28, color: '#16111a'}}>{name}</div>
      <div style={{fontFamily: TITLE_FONT, fontSize: 56, color: '#ff4fb0'}}>{price}</div>
    </div>
  );
};

/** The final question. */
export const BigQuestion: React.FC<{t: number; dur: number}> = ({t, dur}) => {
  const o1 = interpolate(t, [6, 20], [0, 1], clamp);
  const o2 = interpolate(t, [40, 56], [0, 1], clamp);
  const out = interpolate(t, [dur - 10, dur], [1, 0], clamp);
  return (
    <AbsoluteFill style={{background: '#000', justifyContent: 'center', alignItems: 'center', flexDirection: 'column', gap: 30}}>
      <div style={{fontFamily: TITLE_FONT, fontSize: 130, letterSpacing: 8, color: '#f4f1ea', opacity: o1 * out}}>DO I WANT THIS…</div>
      <div style={{fontFamily: TITLE_FONT, fontSize: 130, letterSpacing: 8, color: '#c58cff', opacity: o2 * out, textShadow: '0 0 24px rgba(170,80,255,0.6)'}}>OR DO I WANT TO FEEL BETTER?</div>
    </AbsoluteFill>
  );
};

/** Darkness with a single beam of light (hook). */
export const Beam: React.FC<{x: number; o: number}> = ({x, o}) => (
  <g opacity={o}>
    <path d={`M ${x - 60} -300 L ${x + 60} -300 L ${x + 260} 905 L ${x - 260} 905 Z`} fill="#fff6dc" opacity={0.16} />
    <ellipse cx={x} cy={905} rx={280} ry={40} fill="#fff6dc" opacity={0.25} />
  </g>
);

export {Shadow};
