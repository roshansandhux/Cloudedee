// FINN STICKS #11 "DAY 1." – kit: frozen car (POV dashboard), voicemail screen, warehouse + break room, paycheck waterfall,
// the DAY 1 envelope, "what $25 buys" lens pictures, night ticket kiosk, kitchen drawer, Dale's Garage, sunset road, loan ad.
import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {Finn, OUT, type FinnProps, type Skin} from '../../finnsticks/characters';
import {Glow} from '../../finnsticks/kit';
import {HAND_FONT, SUB_FONT, TITLE_FONT} from '../../lib/theme';
import {clamp} from '../fs07/kit';

export const rnd = (i: number) => {
  const r = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
  return r - Math.floor(r);
};

// ───────── side character: Marco (coworker) ─────────
const MARCO_SKIN: Skin = {cover: ['#4fb8a8', '#2f8a7c'], back: '#2a7468', pages: '#fff6ea', pageLine: '#a8d8cc', scarf: ['#e8763a', '#b8542a', '#f8965a'], pack: false};
export const Marco: React.FC<FinnProps> = (p) => <Finn {...p} skin={MARCO_SKIN} uid={p.uid ?? 'marco'} />;

// ───────── the envelope ─────────
/** Savings envelope "DAY 1" with tally marks (marks), thickness 0..1, amount label (optional). */
export const SaveEnvelope: React.FC<{x: number; y: number; s?: number; rot?: number; marks?: number; fat?: number; label?: string; glow?: number}> = ({x, y, s = 1, rot = 0, marks = 0, fat = 0, label = 'DAY 1', glow = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {glow > 0 && <Glow x={0} y={0} r={360} color="#ffd87a" o={0.5 * glow} id={`env-g-${Math.round(x)}`} />}
    {/* bulge */}
    <rect x={-160} y={-100 - fat * 18} width={320} height={200 + fat * 36} rx={14 + fat * 20} fill="#e8d6a8" stroke={OUT} strokeWidth={6} />
    {fat > 0.2 && [0, 1, 2].map((i) => <rect key={i} x={-150 + i * 6} y={-112 - fat * 18 - i * 4} width={110} height={30} rx={4} fill="#8fc78a" stroke={OUT} strokeWidth={3} transform={`rotate(${-8 + i * 5})`} />)}
    <path d={`M -160 ${-100 - fat * 18} L 0 ${10} L 160 ${-100 - fat * 18}`} fill="none" stroke={OUT} strokeWidth={5} />
    <text x={-120} y={70} fontFamily={HAND_FONT} fontWeight={700} fontSize={54} fill="#1d2a6a">{label}</text>
    {Array.from({length: Math.floor(marks)}).map((_, i) => {
      const g = Math.floor(i / 5);
      const k = i % 5;
      const gx = 30 + (g % 3) * 46;
      const gy = 30 + Math.floor(g / 3) * 30 - 60;
      return k < 4 ? (
        <path key={i} d={`M ${gx + k * 8} ${gy} L ${gx + k * 8 + 2} ${gy + 22}`} stroke="#b3121f" strokeWidth={4} strokeLinecap="round" />
      ) : (
        <path key={i} d={`M ${gx - 4} ${gy + 18} L ${gx + 30} ${gy + 4}`} stroke="#b3121f" strokeWidth={4} strokeLinecap="round" />
      );
    })}
  </g>
);

/** Bank note. */
export const Bill: React.FC<{x: number; y: number; s?: number; rot?: number; v?: string}> = ({x, y, s = 1, rot = 0, v = '20'}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-80} y={-38} width={160} height={76} rx={6} fill="#9fd29a" stroke={OUT} strokeWidth={4} />
    <ellipse cx={0} cy={0} rx={26} ry={24} fill="#7fbf7a" stroke="#3a7a3a" strokeWidth={2} />
    <text x={-60} y={-12} fontFamily={TITLE_FONT} fontSize={24} fill="#2a5a2a">{v}</text>
    <text x={60} y={30} textAnchor="end" fontFamily={TITLE_FONT} fontSize={24} fill="#2a5a2a">{v}</text>
  </g>
);

// ───────── "what $25 could buy" pictures (local, ~200 wide) ─────────
export type Treat = 'pizza' | 'game' | 'movie' | 'tacos' | 'sandwich';
export const TreatArt: React.FC<{kind: Treat}> = ({kind}) => (
  <g>
    {kind === 'pizza' && (
      <g>
        <path d="M -90 -60 L 90 -60 L 0 90 Z" fill="#f2c25a" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
        <path d="M -90 -60 L 90 -60" stroke="#c98a3a" strokeWidth={18} strokeLinecap="round" />
        {[[-30, -20], [25, -15], [0, 30]].map(([px, py], i) => <circle key={i} cx={px} cy={py} r={14} fill="#d0342c" />)}
      </g>
    )}
    {kind === 'game' && (
      <g>
        <rect x={-90} y={-70} width={180} height={140} rx={16} fill="#5a3ab8" stroke={OUT} strokeWidth={6} />
        <path d="M -40 30 L 0 -40 L 40 30 Z" fill="#ffd060" stroke={OUT} strokeWidth={4} />
        <text y={60} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={30} fill="#fff">NEW SKIN</text>
      </g>
    )}
    {kind === 'movie' && (
      <g>
        {[-1, 1].map((sd) => (
          <g key={sd} transform={`translate(${sd * 30} ${sd * 10}) rotate(${sd * 10})`}>
            <rect x={-80} y={-40} width={160} height={80} rx={8} fill="#ffcf4a" stroke={OUT} strokeWidth={5} />
            <text y={12} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={38} fill="#b3121f">ADMIT 1</text>
          </g>
        ))}
      </g>
    )}
    {kind === 'tacos' && (
      <g>
        {[-50, 50].map((tx) => (
          <g key={tx} transform={`translate(${tx} 10)`}>
            <path d="M -60 20 Q 0 -90 60 20 Z" fill="#f2c25a" stroke={OUT} strokeWidth={5} />
            <path d="M -48 6 Q 0 -60 48 6" stroke="#6fbf73" strokeWidth={10} fill="none" />
            <path d="M -40 14 Q 0 -40 40 14" stroke="#d0342c" strokeWidth={8} fill="none" />
          </g>
        ))}
      </g>
    )}
    {kind === 'sandwich' && (
      <g>
        <path d="M -90 30 L 0 -70 L 90 30 Z" fill="#e8c890" stroke={OUT} strokeWidth={6} />
        <path d="M -76 20 L 76 20" stroke="#6fbf73" strokeWidth={12} />
        <path d="M -70 8 L 70 8" stroke="#d0342c" strokeWidth={8} />
      </g>
    )}
  </g>
);
/** Picture seen through the magnifying lens (world). */
export const LensView: React.FC<{x: number; y: number; r?: number; kind: Treat; price?: string; o?: number; id: string}> = ({x, y, r = 110, kind, price = '$25', o = 1, id}) => (
  <g opacity={o}>
    <defs>
      <clipPath id={id}>
        <circle cx={x} cy={y} r={r} />
      </clipPath>
    </defs>
    <circle cx={x} cy={y} r={r} fill="#fff6e0" />
    <g clipPath={`url(#${id})`}>
      <g transform={`translate(${x} ${y - 10}) scale(${r / 130})`}>
        <TreatArt kind={kind} />
      </g>
    </g>
    <circle cx={x} cy={y} r={r} fill="none" stroke="#c9a24a" strokeWidth={16} />
    <g transform={`translate(${x + r * 0.7} ${y + r * 0.75}) rotate(-8)`}>
      <rect x={-50} y={-24} width={100} height={48} rx={10} fill="#16111a" />
      <text y={14} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={38} fill="#ffd060">{price}</text>
    </g>
  </g>
);

// ───────── sets ─────────
/** POV from the driver's seat: frosted windshield over a snowy street, wheel, dashboard with a phone mount + clock. */
export const Dashboard: React.FC<{frame: number; frost?: number; clock?: string; phone?: React.ReactNode; eyes?: number}> = ({frame, frost = 1, clock = '7:42', phone, eyes = 0}) => (
  <g>
    {/* outside */}
    <rect x={-400} y={-300} width={2720} height={1100} fill="#b8c8d8" />
    {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-200 + i * 480} y={120 + rnd(i) * 80} width={300} height={600} fill={['#8a9ab0', '#9aa8bc', '#7a8aa0'][i % 3]} />)}
    <rect x={-400} y={600} width={2720} height={200} fill="#eef4fa" />
    {Array.from({length: 40}).map((_, i) => <circle key={i} cx={(rnd(i) * 2400 - 200 + frame * (0.6 + rnd(i + 2))) % 2400 - 240} cy={((rnd(i + 1) * 900 + frame * (1.5 + rnd(i + 3))) % 900) - 100} r={3 + rnd(i + 4) * 4} fill="#fff" opacity={0.85} />)}
    {/* frost */}
    <defs>
      <radialGradient id="db-frost" cx="0.5" cy="0.45" r="0.7">
        <stop offset="0" stopColor="#eaf4ff" stopOpacity={0.45 * frost} />
        <stop offset="1" stopColor="#f6fbff" stopOpacity={0.95 * frost} />
      </radialGradient>
    </defs>
    <rect x={-400} y={-300} width={2720} height={1100} fill="url(#db-frost)" />
    {Array.from({length: 16}).map((_, i) => (
      <path key={i} d={`M ${rnd(i) * 1920} ${rnd(i + 7) * 700} l ${30 + rnd(i + 1) * 60} ${-20 - rnd(i + 2) * 40} m -20 10 l 20 30 m -40 -10 l -10 -30`} stroke="#ffffff" strokeWidth={3} opacity={0.7 * frost} fill="none" />
    ))}
    {eyes > 0 && (
      <g opacity={eyes}>
        {[-1, 1].map((sd) => (
          <g key={sd}>
            <ellipse cx={960 + sd * 90} cy={300} rx={70} ry={30} fill="#ff2a2a" opacity={0.25} />
            <path d={`M ${960 + sd * 90 - 44} 300 Q ${960 + sd * 90} ${280} ${960 + sd * 90 + 44} 300 Q ${960 + sd * 90} 314 ${960 + sd * 90 - 44} 300 Z`} fill="#ff3b30" />
          </g>
        ))}
      </g>
    )}
    {/* window frame + dashboard */}
    <path d="M -400 -300 L 2320 -300 L 2320 -40 Q 960 -120 -400 -40 Z" fill="#2a2a33" />
    <path d="M -400 -300 L 120 -300 L -60 800 L -400 800 Z" fill="#2a2a33" />
    <path d="M 2320 -300 L 1800 -300 L 1980 800 L 2320 800 Z" fill="#2a2a33" />
    <path d="M -400 760 Q 960 640 2320 760 L 2320 1300 L -400 1300 Z" fill="#33333d" stroke={OUT} strokeWidth={8} />
    <rect x={820} y={740} width={280} height={70} rx={14} fill="#12121a" stroke={OUT} strokeWidth={5} />
    <text x={960} y={792} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={700} fontSize={48} fill="#7fd4ff">{clock}</text>
    {/* wheel */}
    <g transform="translate(560 1050)">
      <circle r={330} fill="none" stroke="#1a1a22" strokeWidth={56} />
      <circle r={330} fill="none" stroke={OUT} strokeWidth={6} />
      <rect x={-140} y={-40} width={280} height={80} rx={30} fill="#1a1a22" />
      <circle r={70} fill="#2a2a33" stroke={OUT} strokeWidth={6} />
    </g>
    {/* phone mount */}
    {phone && (
      <g transform="translate(1450 560) rotate(4)">
        <rect x={-40} y={140} width={80} height={140} fill="#1a1a22" />
        {phone}
      </g>
    )}
  </g>
);

/** Visual voicemail (phone-local −246..246 × −476..476). t = frames since it started playing. */
export const VoicemailScreen: React.FC<{t: number; frame: number}> = ({t, frame}) => {
  const words = "Finn, it's Dale. Alternator's gone. $612 – and I can't release the car till it's paid. Pick-up by 5.".split(' ');
  const shown = Math.floor(interpolate(t, [10, 150], [0, words.length], clamp));
  const lines: string[] = [];
  for (const w of words.slice(0, shown)) {
    const last = lines[lines.length - 1];
    if (last !== undefined && (last + ' ' + w).length <= 20) lines[lines.length - 1] = last + ' ' + w;
    else lines.push(w);
  }
  const playing = t >= 0 && t < 160;
  return (
    <g>
      <rect x={-246} y={-476} width={492} height={952} rx={44} fill="#101018" />
      <text x={0} y={-400} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={30} fill="#8a8a9a">Voicemail</text>
      <rect x={-220} y={-370} width={440} height={130} rx={22} fill="#1e1e2a" />
      <circle cx={-160} cy={-305} r={40} fill="#6a7a8a" />
      <text x={-160} y={-292} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={40} fill="#fff">D</text>
      <text x={-100} y={-315} fontFamily={SUB_FONT} fontWeight={800} fontSize={30} fill="#f2f4fa">Dale's Garage</text>
      <text x={-100} y={-275} fontFamily={SUB_FONT} fontWeight={600} fontSize={22} fill="#8a8a9a">Today, 7:41 AM · 0:14</text>
      {/* waveform */}
      {Array.from({length: 34}).map((_, i) => {
        const h = 8 + Math.abs(Math.sin(i * 1.7 + (playing ? frame / 3 : 0))) * (playing ? 46 : 12) * (0.5 + rnd(i));
        const played = i / 34 < Math.min(1, t / 160);
        return <rect key={i} x={-200 + i * 12} y={-190 - h / 2} width={7} height={h} rx={3} fill={played ? '#3a8aff' : '#4a4a5a'} />;
      })}
      <text x={-220} y={-110} fontFamily={SUB_FONT} fontWeight={700} fontSize={20} fill="#8a8a9a">TRANSCRIPT</text>
      {lines.map((l, i) => (
        <text key={i} x={-220} y={-60 + i * 46} fontFamily={SUB_FONT} fontWeight={700} fontSize={36} fill={/612|5\./.test(l) ? '#ff6a5a' : '#f2f4fa'}>{l}</text>
      ))}
    </g>
  );
};

/** Quick-cash loan ad (phone-local). */
export const LoanAd: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <rect x={-246} y={-476} width={492} height={952} rx={44} fill="#fff8e8" />
    <rect x={-246} y={-476} width={492} height={200} rx={44} fill="#ffcf2a" />
    <text x={0} y={-380} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={74} fill="#16111a">CASH IN</text>
    <text x={0} y={-300} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={74} fill="#d0342c">15 MINUTES!</text>
    <text x={0} y={-180} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={30} fill="#16111a">Borrow</text>
    <text x={0} y={-100} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={110} fill="#16111a">$612</text>
    <text x={0} y={-20} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={700} fontSize={26} fill="#5a5464">No credit check · Approved now</text>
    <rect x={-210} y={30} width={420} height={110} rx={16} fill="#fff" stroke="#e0d6c0" strokeWidth={3} />
    <text x={0} y={76} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={600} fontSize={20} fill="#8a8494">*Repay in 14 days:</text>
    <text x={0} y={118} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={34} fill="#d0342c">$703.80</text>
    <rect x={-200} y={290} width={400} height={100} rx={50} fill="#1f8a48" transform={`scale(${1 + 0.03 * Math.sin(frame / 4)})`} />
    <text x={0} y={354} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={40} fill="#fff">GET CASH</text>
  </g>
);

/** Paycheck notification (phone-local). */
export const PayScreen: React.FC<{t: number; amount?: string}> = ({t, amount = '$1,140.00'}) => (
  <g>
    <rect x={-246} y={-476} width={492} height={952} rx={44} fill="#0e1a2a" />
    <text x={0} y={-250} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={300} fontSize={140} fill="#f2f4fa">5:02</text>
    <text x={0} y={-190} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={600} fontSize={30} fill="#8fb0d8">Friday · Payday</text>
    <g opacity={interpolate(t, [0, 8], [0, 1], clamp)} transform={`translate(0 ${interpolate(t, [0, 10], [-30, 0], clamp)})`}>
      <rect x={-226} y={-120} width={452} height={140} rx={24} fill="#f4f0fa" />
      <rect x={-206} y={-90} width={70} height={70} rx={16} fill="#1f8a48" />
      <text x={-171} y={-42} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={44} fill="#fff">$</text>
      <text x={-120} y={-66} fontFamily={SUB_FONT} fontWeight={800} fontSize={22} fill="#5a5464">MY BANK · now</text>
      <text x={-120} y={-24} fontFamily={SUB_FONT} fontWeight={800} fontSize={28} fill="#16111a">Deposit: {amount}</text>
    </g>
  </g>
);

/** Warehouse floor: tall shelves with boxes, hanging lamps, a pallet jack. */
export const Warehouse: React.FC<{frame: number; dusk?: boolean}> = ({frame, dusk}) => (
  <g>
    <rect x={-400} y={-300} width={2720} height={1300} fill={dusk ? '#4a4a5c' : '#6a6e7a'} />
    <rect x={-400} y={880} width={2720} height={300} fill="#8a8a8e" />
    {Array.from({length: 14}).map((_, i) => <path key={i} d={`M ${-400 + i * 200} 880 L ${-400 + i * 200 - 60} 1200`} stroke="#7a7a7e" strokeWidth={4} />)}
    {[-250, 350, 1350, 1950].map((sx, k) => (
      <g key={sx}>
        <rect x={sx} y={100} width={22} height={790} fill="#d0582a" stroke={OUT} strokeWidth={4} />
        <rect x={sx + 480} y={100} width={22} height={790} fill="#d0582a" stroke={OUT} strokeWidth={4} />
        {[300, 560, 820].map((sy) => (
          <g key={sy}>
            <rect x={sx} y={sy} width={502} height={18} fill="#3a6ac8" stroke={OUT} strokeWidth={4} />
            {[0, 1, 2].map((b) => <rect key={b} x={sx + 30 + b * 150} y={sy - 120 + rnd(k * 9 + b + sy) * 30} width={130} height={120 - rnd(k * 9 + b + sy) * 30} fill={['#c8955a', '#b8854a', '#d8a56a'][b]} stroke={OUT} strokeWidth={4} />)}
          </g>
        ))}
      </g>
    ))}
    {[200, 960, 1720].map((lx) => (
      <g key={lx}>
        <path d={`M ${lx} -300 L ${lx} 40`} stroke={OUT} strokeWidth={4} />
        <path d={`M ${lx - 60} 80 L ${lx + 60} 80 L ${lx + 30} 40 L ${lx - 30} 40 Z`} fill="#3a3a44" />
        <path d={`M ${lx - 60} 80 L ${lx - 260} 900 L ${lx + 260} 900 L ${lx + 60} 80 Z`} fill="#fff6d0" opacity={0.08 + 0.02 * Math.sin(frame / 20 + lx)} />
      </g>
    ))}
  </g>
);

/** Break room: corkboard with the PAY YOURSELF FIRST sticky note, lockers, bench. note 0..1 = note highlighted. */
export const BreakRoom: React.FC<{frame: number; note?: number}> = ({note = 0}) => (
  <g>
    <rect x={-400} y={-300} width={2720} height={1300} fill="#bcc6c8" />
    <rect x={-400} y={880} width={2720} height={300} fill="#7e8a8c" />
    {Array.from({length: 7}).map((_, i) => (
      <g key={i}>
        <rect x={1180 + i * 130} y={240} width={120} height={640} fill="#5a7a9a" stroke={OUT} strokeWidth={5} />
        {[300, 330, 360].map((vy) => <path key={vy} d={`M ${1200 + i * 130} ${vy} L ${1280 + i * 130} ${vy}`} stroke="#3a5a7a" strokeWidth={4} />)}
      </g>
    ))}
    <rect x={260} y={180} width={640} height={420} fill="#c89a62" stroke={OUT} strokeWidth={8} />
    {[[330, 230, '#ffffff', 'SAFETY FIRST', -4], [560, 250, '#bfe4ff', 'SHIFT SWAP?', 3], [700, 440, '#ffd0e0', 'BBQ FRI', -6]].map(([px, py, c, t, r]) => (
      <g key={t as string} transform={`translate(${px} ${py}) rotate(${r})`}>
        <rect x={0} y={0} width={160} height={110} fill={c as string} stroke={OUT} strokeWidth={3} />
        <text x={80} y={64} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={22} fill="#2a2433">{t}</text>
      </g>
    ))}
    <g transform={`translate(420 400) rotate(-3) scale(${1 + note * 0.08})`}>
      <Glow x={90} y={70} r={240} color="#fff2a0" o={0.5 * note} id="br-note" />
      <rect x={0} y={0} width={190} height={150} fill="#fff27a" stroke={OUT} strokeWidth={4} />
      <text x={95} y={56} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={30} fill="#2a2433">PAY</text>
      <text x={95} y={92} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={30} fill="#2a2433">YOURSELF</text>
      <text x={95} y={128} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={30} fill="#b3121f">FIRST</text>
    </g>
    <rect x={200} y={760} width={760} height={28} fill="#8a6a4a" stroke={OUT} strokeWidth={6} />
    <rect x={240} y={788} width={24} height={110} fill="#5a4a3a" />
    <rect x={900} y={788} width={24} height={110} fill="#5a4a3a" />
  </g>
);

/** Finn's small kitchen (night or day): counter with a drawer (open 0..1), window, fridge. */
export const Kitchen: React.FC<{frame: number; night?: boolean; open?: number; sunset?: boolean}> = ({night, open = 0, sunset}) => (
  <g>
    <rect x={-400} y={-300} width={2720} height={1300} fill={night ? '#2a2a3c' : '#e8dcc4'} />
    <rect x={-400} y={880} width={2720} height={300} fill={night ? '#1e1e2c' : '#b89a72'} />
    <rect x={1300} y={150} width={420} height={330} fill={night ? '#16203a' : sunset ? '#f8b070' : '#cfe8f8'} stroke={OUT} strokeWidth={8} />
    <path d="M 1510 150 L 1510 480 M 1300 315 L 1720 315" stroke={OUT} strokeWidth={6} />
    <rect x={150} y={180} width={300} height={700} rx={16} fill={night ? '#8a8aa0' : '#f2f2f6'} stroke={OUT} strokeWidth={7} />
    <path d="M 150 420 L 450 420" stroke={OUT} strokeWidth={6} />
    <rect x={560} y={600} width={900} height={40} fill={night ? '#5a5a6e' : '#c8b8a0'} stroke={OUT} strokeWidth={6} />
    <rect x={580} y={640} width={860} height={265} fill={night ? '#3a3a4e' : '#a8805a'} stroke={OUT} strokeWidth={6} />
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <rect x={600 + i * 280} y={660} width={260} height={90 + (i === 1 ? 0 : 0)} fill={night ? '#4a4a5e' : '#b8906a'} stroke={OUT} strokeWidth={4} transform={i === 1 ? `translate(0 ${open * 70})` : undefined} />
        <rect x={700 + i * 280} y={696 + (i === 1 ? open * 70 : 0)} width={60} height={14} rx={6} fill="#2a2a33" />
      </g>
    ))}
    {open > 0 && <rect x={880} y={650} width={260} height={open * 70} fill="#1a1a22" />}
  </g>
);

/** Night street with a lit ticket kiosk. */
export const Kiosk: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <rect x={-400} y={-300} width={2720} height={1300} fill="#141a2e" />
    {Array.from({length: 30}).map((_, i) => <circle key={i} cx={rnd(i) * 2400 - 200} cy={rnd(i + 3) * 300 - 200} r={2} fill="#fff" opacity={0.5} />)}
    {[0, 1, 2, 3].map((i) => <rect key={i} x={-300 + i * 620} y={80} width={460} height={800} fill="#1e2440" stroke="#0a0e1a" strokeWidth={6} />)}
    <rect x={-400} y={880} width={2720} height={300} fill="#22283a" />
    <g transform="translate(1180 905)">
      <rect x={-200} y={-640} width={400} height={640} rx={20} fill="#c0392b" stroke={OUT} strokeWidth={8} />
      <rect x={-170} y={-610} width={340} height={80} rx={10} fill="#16111a" />
      <text x={0} y={-555} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={56} fill="#ffd060" opacity={0.75 + 0.25 * Math.sin(frame / 5)}>TICKETS</text>
      <rect x={-150} y={-500} width={300} height={220} rx={10} fill="#0e1a2a" stroke={OUT} strokeWidth={6} />
      <text x={0} y={-440} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={24} fill="#8fb0d8">STADIUM TOUR</text>
      <text x={0} y={-380} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={24} fill="#8fb0d8">2 × FLOOR</text>
      <text x={0} y={-310} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={66} fill="#ff6a5a">$175</text>
      <rect x={-60} y={-250} width={120} height={20} rx={8} fill="#16111a" />
    </g>
    <Glow x={1180} y={500} r={520} color="#ff6a5a" o={0.3} id="ks-g" />
  </g>
);

/** Dale's Garage: car on a lift, tool wall, counter with a till. */
export const Garage: React.FC<{frame: number; lift?: number}> = ({lift = 1}) => (
  <g>
    <rect x={-400} y={-300} width={2720} height={1300} fill="#8a8e96" />
    <rect x={-400} y={880} width={2720} height={300} fill="#5a5e66" />
    <rect x={-300} y={60} width={2520} height={90} fill="#e8c24e" />
    <text x={960} y={128} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={72} fill="#16111a" letterSpacing={8}>DALE'S GARAGE</text>
    {Array.from({length: 10}).map((_, i) => <rect key={i} x={-200 + i * 70} y={260 + (i % 3) * 20} width={16} height={120} rx={6} fill="#3a3a44" transform={`rotate(${(i % 2 ? 1 : -1) * 6} ${-192 + i * 70} 260)`} />)}
    <rect x={-260} y={240} width={760} height={200} fill="none" stroke="#5a5e66" strokeWidth={6} />
    {/* lift + car */}
    <rect x={380} y={905 - 380 * lift} width={30} height={380 * lift} fill="#c0392b" />
    <rect x={1030} y={905 - 380 * lift} width={30} height={380 * lift} fill="#c0392b" />
    <g transform={`translate(720 ${905 - 380 * lift})`}>
      <path d="M -330 -40 L -320 -130 L -180 -140 L -110 -230 L 120 -230 L 190 -140 L 320 -120 L 330 -40 Z" fill="#4e7fd8" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
      {[-200, 200].map((wx) => <circle key={wx} cx={wx} cy={-30} r={50} fill="#2a2a33" stroke={OUT} strokeWidth={6} />)}
    </g>
    {/* counter */}
    <rect x={1300} y={620} width={720} height={40} fill="#6a4a3a" stroke={OUT} strokeWidth={6} />
    <rect x={1320} y={660} width={680} height={245} fill="#8a6a4a" stroke={OUT} strokeWidth={6} />
    <rect x={1820} y={540} width={160} height={80} rx={8} fill="#3a3a44" stroke={OUT} strokeWidth={5} />
    <text x={1900} y={592} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={28} fill="#7fe8a8">$612</text>
  </g>
);

/** Sunset road with a passing car. */
export const SunsetRoad: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <defs>
      <linearGradient id="sr-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#5a3a8a" />
        <stop offset="0.55" stopColor="#f08a5a" />
        <stop offset="1" stopColor="#ffd08a" />
      </linearGradient>
    </defs>
    <rect x={-400} y={-300} width={2720} height={1300} fill="url(#sr-sky)" />
    <circle cx={1400} cy={560} r={140} fill="#ffe8a0" />
    <path d="M -400 640 Q 300 560 900 620 Q 1500 680 2320 600 L 2320 1000 L -400 1000 Z" fill="#3a2a4a" />
    <rect x={-400} y={800} width={2720} height={200} fill="#2a2230" />
    {Array.from({length: 12}).map((_, i) => <rect key={i} x={((i * 260 - frame * 12) % 3120 + 3120) % 3120 - 400} y={890} width={140} height={12} fill="#f4d8a0" opacity={0.8} />)}
  </g>
);

/** Paycheck waterfall overlay (screen space): bills peel off, balance counts down to $0. p 0..1 */
export const Waterfall: React.FC<{p: number; zero: number}> = ({p, zero}) => {
  const bills: [string, number][] = [
    ['RENT', 650],
    ['GROCERIES', 240],
    ['BUS PASS', 60],
    ['PHONE', 45],
    ['BILLS', 115],
    ['LIFE', 30],
  ];
  const total = 1140;
  let left = total;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 130, top: 120, width: 640, background: 'rgba(8,12,22,0.88)', borderRadius: 24, padding: '28px 36px', fontFamily: SUB_FONT, color: '#f2f4fa'}}>
        <div style={{fontSize: 30, fontWeight: 700, opacity: 0.7}}>PAYCHECK</div>
        <div style={{fontFamily: TITLE_FONT, fontSize: 90, color: zero > 0.5 ? '#ff6a5a' : '#7fe8a8'}}>
          ${Math.max(0, Math.round(bills.reduce((a, [, v], i) => a - v * Math.max(0, Math.min(1, p * bills.length - i)), total))).toLocaleString('en-US')}
        </div>
        {bills.map(([n, v], i) => {
          const k = Math.max(0, Math.min(1, p * bills.length - i));
          left -= v;
          return (
            <div key={n} style={{display: 'flex', justifyContent: 'space-between', fontSize: 36, fontWeight: 800, opacity: k, transform: `translateX(${(1 - k) * -40}px)`}}>
              <span>{n}</span>
              <span style={{color: '#ff8a7a'}}>−${v}</span>
            </div>
          );
        })}
        {zero > 0 && <div style={{marginTop: 14, fontFamily: HAND_FONT, fontWeight: 700, fontSize: 40, color: '#ffd060', opacity: zero}}>Savings: $0. Again.</div>}
      </div>
    </AbsoluteFill>
  );
};

/** Wall clock (world). */
export const WallClock: React.FC<{x: number; y: number; h: number; m: number; s?: number}> = ({x, y, h, m, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={110} fill="#fffaf0" stroke={OUT} strokeWidth={10} />
    {Array.from({length: 12}).map((_, i) => <path key={i} d="M 0 -94 L 0 -78" stroke={OUT} strokeWidth={6} transform={`rotate(${i * 30})`} />)}
    <path d="M 0 0 L 0 -52" stroke={OUT} strokeWidth={10} strokeLinecap="round" transform={`rotate(${(h % 12) * 30 + m * 0.5})`} />
    <path d="M 0 0 L 0 -80" stroke={OUT} strokeWidth={6} strokeLinecap="round" transform={`rotate(${m * 6})`} />
    <circle r={8} fill="#b3121f" />
  </g>
);
