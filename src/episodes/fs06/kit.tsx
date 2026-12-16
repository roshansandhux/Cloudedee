// FINN STICKS #6 "GIFTS." – sets, props & phone screens (all code-drawn)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {OUT} from '../../finnsticks/characters';
import {Passerby} from '../../finnsticks/kit';
import {SUB_FONT, TITLE_FONT} from '../../lib/theme';
import {BookPerson} from '../fs04/kit';

export {BookPerson};

const rnd = (i: number) => {
  const v = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
};

// ─────────────────────────── screen-space overlays ───────────────────────────

/** Top-right date / countdown badge. */
export const Badge: React.FC<{text: string; red?: boolean; o?: number}> = ({text, red, o = 1}) => (
  <div style={{position: 'absolute', right: 70, top: 56, opacity: o, padding: '4px 22px', borderRadius: 14, background: 'rgba(8,4,10,0.55)', fontFamily: TITLE_FONT, fontSize: 64, letterSpacing: 5, color: red ? '#ff3b30' : '#ffffff', textShadow: red ? '0 0 20px rgba(255,40,40,0.6)' : '0 3px 16px rgba(0,0,0,0.7)'}}>{text}</div>
);

/** Top-left spend meter: BUDGET vs SPENT (turns red once over budget). */
export const SpendMeter: React.FC<{spent: number; budget?: number; o?: number}> = ({spent, budget = 400, o = 1}) => {
  const over = spent > budget;
  return (
    <div style={{position: 'absolute', left: 70, top: 52, opacity: o, padding: '6px 24px', borderRadius: 16, background: 'rgba(8,4,10,0.6)', fontFamily: TITLE_FONT, letterSpacing: 4, textShadow: '0 3px 14px rgba(0,0,0,0.75)'}}>
      <div style={{fontSize: 44, color: '#ffe08a'}}>BUDGET $400</div>
      <div style={{fontSize: 78, color: over ? '#ff3b30' : '#ffffff', textShadow: over ? '0 0 24px rgba(255,40,40,0.6)' : undefined}}>
        SPENT ${spent.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}
      </div>
    </div>
  );
};

/** Falling snow (screen space). */
export const Snow: React.FC<{frame: number; n?: number; o?: number; speed?: number}> = ({frame, n = 70, o = 0.9, speed = 1}) => (
  <AbsoluteFill style={{pointerEvents: 'none', opacity: o}}>
    <svg width={1920} height={1080}>
      {Array.from({length: n}).map((_, i) => {
        const x = (rnd(i) * 2100 + Math.sin(frame / 30 + i) * 30) % 1980;
        const y = ((rnd(i + 50) * 1200 + frame * (1.2 + rnd(i + 9) * 1.6) * speed) % 1200) - 60;
        return <circle key={i} cx={x} cy={y} r={2 + rnd(i + 3) * 4} fill="#ffffff" opacity={0.5 + rnd(i + 7) * 0.5} />;
      })}
    </svg>
  </AbsoluteFill>
);

// ─────────────────────────── props ───────────────────────────

/** Wrapped present (x,y = bottom centre). `eyes` 0..1 opens two red eyes in the bow knot; `bowRot` turns the bow. */
export const GiftBox: React.FC<{x: number; y: number; w?: number; h?: number; color?: string; ribbon?: string; bowRot?: number; eyes?: number; s?: number; tag?: string}> = ({
  x,
  y,
  w = 200,
  h = 150,
  color = '#2f7a4a',
  ribbon = '#d4142a',
  bowRot = 0,
  eyes = 0,
  s = 1,
  tag,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={w * 0.6} ry={12} fill="#000" opacity={0.3} />
    <rect x={-w / 2} y={-h} width={w} height={h} rx={6} fill={color} stroke={OUT} strokeWidth={6} />
    <rect x={-w / 2 - 8} y={-h - 30} width={w + 16} height={34} rx={6} fill={color} stroke={OUT} strokeWidth={6} />
    <rect x={-w / 2 + 6} y={-h + 6} width={w * 0.35} height={h - 12} fill="#ffffff" opacity={0.08} />
    <rect x={-14} y={-h - 30} width={28} height={h + 30} fill={ribbon} stroke={OUT} strokeWidth={4} />
    <g transform={`translate(0 ${-h - 34}) rotate(${bowRot})`}>
      {[-1, 1].map((sd) => (
        <path key={sd} d={`M 0 0 Q ${sd * 56} -52 ${sd * 64} -8 Q ${sd * 50} 26 0 0 Z`} fill={ribbon} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      ))}
      <circle r={eyes > 0 ? 28 : 14} fill={eyes > 0 ? '#0a0608' : ribbon} stroke={OUT} strokeWidth={5} />
      {eyes > 0 && (
        <g opacity={eyes}>
          <circle r={60} fill="#ff1a1a" opacity={0.3} />
          {[-1, 1].map((sd) => (
            <path key={sd} d={`M ${sd * 13 - 10} -2 Q ${sd * 13} -13 ${sd * 13 + 10} -2 Q ${sd * 13} 6 ${sd * 13 - 10} -2 Z`} fill="#ff3a3a" />
          ))}
        </g>
      )}
    </g>
    {tag && (
      <g transform={`translate(${w / 2 - 20} ${-h + 30}) rotate(12)`}>
        <rect x={-6} y={-16} width={86} height={40} rx={6} fill="#fbf3df" stroke={OUT} strokeWidth={4} />
        <text x={36} y={12} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={24} fill="#7a2a2a">{tag}</text>
      </g>
    )}
  </g>
);

/** A dead Christmas tree (needles fallen, a few dull baubles). */
export const DeadTree: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-60} y={-60} width={120} height={60} rx={8} fill="#4a3426" stroke={OUT} strokeWidth={6} />
    <rect x={-12} y={-520} width={24} height={470} fill="#5a3e2a" stroke={OUT} strokeWidth={5} />
    {[0, 1, 2, 3, 4].map((i) => {
      const yy = -470 + i * 85;
      const len = 60 + i * 38;
      return (
        <g key={i}>
          {[-1, 1].map((sd) => (
            <path key={sd} d={`M 0 ${yy} Q ${sd * len * 0.6} ${yy + 10} ${sd * len} ${yy + 46}`} stroke="#5d5040" strokeWidth={9} fill="none" strokeLinecap="round" />
          ))}
          {[-1, 1].map((sd) => (
            <circle key={`b${sd}`} cx={sd * len * 0.7} cy={yy + 34} r={12} fill={i % 2 ? '#6a4a52' : '#4a5a6a'} stroke={OUT} strokeWidth={4} />
          ))}
        </g>
      );
    })}
    <path d="M -20 -540 L 0 -580 L 20 -540 Z" fill="#6a6a5a" stroke={OUT} strokeWidth={4} transform="rotate(25 0 -550)" />
  </g>
);

/** A lit Christmas tree (twinkling lights). */
export const XmasTree: React.FC<{x: number; y: number; s?: number; frame: number; lights?: number}> = ({x, y, s = 1, frame, lights = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-60} y={-60} width={120} height={60} rx={8} fill="#a0402c" stroke={OUT} strokeWidth={6} />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M 0 ${-560 + i * 150} L ${160 + i * 70} ${-300 + i * 120} L ${-160 - i * 70} ${-300 + i * 120} Z`} fill={['#2f8a4c', '#2a7a44', '#256c3c'][i]} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
    ))}
    {Array.from({length: 18}).map((_, i) => {
      const t = i / 18;
      const yy = -500 + t * 440;
      const wv = 40 + t * 220;
      const xx = Math.sin(i * 2.3) * wv * 0.8;
      const on = (Math.sin(frame / 7 + i * 1.7) + 1) / 2;
      const c = ['#ffd84a', '#ff5a5a', '#6ad0ff', '#ffffff'][i % 4];
      return <circle key={i} cx={xx} cy={yy} r={9} fill={c} opacity={(0.45 + 0.55 * on) * lights} />;
    })}
    <path d="M 0 -610 L 14 -578 L 48 -576 L 22 -556 L 30 -522 L 0 -542 L -30 -522 L -22 -556 L -48 -576 L -14 -578 Z" fill="#ffd84a" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
  </g>
);

/** Torn wrapping paper scraps on the floor. */
export const PaperScraps: React.FC<{x: number; y: number; w?: number; n?: number}> = ({x, y, w = 900, n = 16}) => (
  <g>
    {Array.from({length: n}).map((_, i) => {
      const px = x + (rnd(i + 20) - 0.5) * w;
      const py = y + (rnd(i + 40) - 0.5) * 40;
      const c = ['#c8243a', '#2f7a4a', '#e6c24a', '#3a5ab8'][i % 4];
      const r = rnd(i + 60) * 60 - 30;
      return <path key={i} d="M -40 0 L -10 -26 L 30 -18 L 44 8 L 4 20 Z" fill={c} stroke={OUT} strokeWidth={4} transform={`translate(${px} ${py}) rotate(${r}) scale(${0.7 + rnd(i) * 0.6})`} opacity={0.85} />;
    })}
  </g>
);

/** Shopping bag (x,y = bottom centre). */
export const Bag: React.FC<{x: number; y: number; s?: number; c?: string; text?: string}> = ({x, y, s = 1, c = '#e0567a', text}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -30 -90 Q -30 -130 0 -130 Q 30 -130 30 -90" stroke={OUT} strokeWidth={6} fill="none" />
    <path d="M -60 -92 L 60 -92 L 52 0 L -52 0 Z" fill={c} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
    {text && (
      <text x={0} y={-36} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={26} fill="#ffffff">{text}</text>
    )}
  </g>
);

/** Long ribbon held up / hanging. `limp` 0 = held taut in an arc, 1 = falls slack. */
export const Ribbon: React.FC<{x: number; y: number; len?: number; limp?: number; frame: number}> = ({x, y, len = 300, limp = 0, frame}) => {
  const sway = Math.sin(frame / 10) * 20 * (1 - limp);
  const d = `M ${x} ${y} Q ${x + len * 0.5 + sway} ${y - 120 * (1 - limp) + 60 * limp} ${x + len * (1 - limp * 0.85)} ${y + 40 + limp * 300}`;
  return (
    <g>
      <path d={d} stroke={OUT} strokeWidth={22} fill="none" strokeLinecap="round" />
      <path d={d} stroke="#d4142a" strokeWidth={15} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** A falling ribbon piece (for the coupon scene). */
export const FallingRibbon: React.FC<{x: number; y: number; t: number; i: number}> = ({x, y, t, i}) => {
  if (t <= 0) return null;
  const yy = y + t * t * 340 + t * 40;
  const xx = x + Math.sin(t * 5 + i) * 60 + t * (i % 2 ? 120 : -120);
  return (
    <g transform={`translate(${xx} ${yy}) rotate(${t * 200 * (i % 2 ? 1 : -1)})`} opacity={Math.max(0, 1 - t * 0.6)}>
      <path d="M -70 0 Q -30 -26 0 0 Q 30 26 70 0" stroke={OUT} strokeWidth={22} fill="none" strokeLinecap="round" />
      <path d="M -70 0 Q -30 -26 0 0 Q 30 26 70 0" stroke="#d4142a" strokeWidth={15} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** Little sister Ivy: a small yellow notebook with pigtails. `item` is drawn at her front hand. */
export const Ivy: React.FC<{x: number; y: number; s?: number; frame: number; talk?: number; mood?: React.ComponentProps<typeof BookPerson>['mood']; facing?: 1 | -1; arm?: number; look?: number; item?: React.ReactNode; sitting?: boolean}> = ({
  x,
  y,
  s = 0.7,
  frame,
  talk = 0,
  mood = 'happy',
  facing = 1,
  arm = 30,
  look = 0,
  item,
  sitting,
}) => {
  const top = (-280 - (sitting ? 20 : 110) + Math.sin(frame / 22) * 3) * s;
  const shoulderX = (75 - 4) * s;
  const shoulderY = top + 160 * s;
  const hx = x + facing * (shoulderX + Math.sin((arm * Math.PI) / 180) * 108 * s);
  const hy = y + shoulderY + Math.cos((arm * Math.PI) / 180) * 108 * s;
  return (
    <g>
      {[-1, 1].map((sd) => (
        <g key={sd} transform={`translate(${x + sd * 70 * s} ${y + top + 34 * s}) rotate(${sd * 30})`}>
          <ellipse cx={sd * 22 * s} cy={0} rx={30 * s} ry={20 * s} fill="#e08a2a" stroke={OUT} strokeWidth={5} />
          <circle cx={0} cy={0} r={9 * s} fill="#d4142a" stroke={OUT} strokeWidth={3} />
        </g>
      ))}
      <BookPerson x={x} y={y} s={s} color="#f2c14e" spine="#fff6d8" frame={frame} talk={talk} mood={mood} facing={facing} arm={arm} look={look} sitting={sitting} />
      {item && <g transform={`translate(${hx} ${hy})`}>{item}</g>}
    </g>
  );
};

/** Mom: teal notebook with a bun. */
export const Mom: React.FC<{x: number; y: number; s?: number; frame: number; talk?: number; mood?: React.ComponentProps<typeof BookPerson>['mood']; facing?: 1 | -1; arm?: number; look?: number; sitting?: boolean}> = (p) => (
  <BookPerson {...p} s={p.s ?? 1.1} color="#5fb3a1" spine="#eafaf5" bun arm={p.arm ?? 20} />
);

/** Crayon coupon (Ivy's gift). */
export const CouponCard: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = -4}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`}>
    <rect x={-300} y={-190} width={600} height={380} rx={10} fill="#fffdf4" stroke={OUT} strokeWidth={6} />
    <rect x={-280} y={-170} width={560} height={340} rx={6} fill="none" stroke="#e0567a" strokeWidth={5} strokeDasharray="18 12" />
    <text x={0} y={-90} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={74} fill="#d4142a" letterSpacing={6}>COUPON</text>
    <text x={0} y={-20} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={44} fill="#2a4ab8" letterSpacing={2}>ONE WHOLE DAY WITH ME</text>
    <text x={0} y={34} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={36} fill="#2a9d55">(FREE!)</text>
    <circle cx={-200} cy={110} r={30} fill="#ffd84a" stroke="#e0a020" strokeWidth={4} />
    {Array.from({length: 8}).map((_, i) => (
      <path key={i} d={`M ${-200 + Math.cos(i * 0.785) * 38} ${110 + Math.sin(i * 0.785) * 38} L ${-200 + Math.cos(i * 0.785) * 54} ${110 + Math.sin(i * 0.785) * 54}`} stroke="#e0a020" strokeWidth={5} strokeLinecap="round" />
    ))}
    {[-1, 1].map((sd) => (
      <g key={sd} transform={`translate(${130 + sd * 50} 120)`} stroke="#3a3a3a" strokeWidth={5} fill="none" strokeLinecap="round">
        <circle cx={0} cy={-30} r={sd > 0 ? 12 : 16} />
        <path d={`M 0 ${sd > 0 ? -18 : -14} L 0 20 M -18 0 L 18 0 M 0 20 L -12 44 M 0 20 L 12 44`} />
      </g>
    ))}
    <path d="M 120 70 Q 130 56 140 70 Q 150 56 160 70 Q 160 84 140 98 Q 120 84 120 70 Z" fill="#e0567a" />
    <text x={200} y={170} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={30} fill="#8a6a40">— IVY</text>
  </g>
);

/** Small coupon held in a hand. */
export const MiniCoupon: React.FC<{rot?: number}> = ({rot = -8}) => <CouponCard x={0} y={-40} s={0.16} rot={rot} />;

/** Finn's handwritten shopping list (insert). */
export const ListPaper: React.FC<{x: number; y: number; s?: number; ink?: number}> = ({x, y, s = 1, ink = 1}) => {
  const items = ['IVY', 'MOM', 'DAD', 'OFFICE SECRET SANTA ($20 LIMIT)'];
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(-2)`}>
      <rect x={-380} y={-420} width={760} height={840} fill="#fbf6e6" stroke={OUT} strokeWidth={6} />
      {Array.from({length: 11}).map((_, i) => (
        <rect key={i} x={-380} y={-300 + i * 64} width={760} height={3} fill="#a9c4e0" opacity={0.7} />
      ))}
      <rect x={-300} y={-420} width={4} height={840} fill="#e88a8a" />
      <text x={-260} y={-330} fontFamily={TITLE_FONT} fontSize={70} fill="#2b2333" letterSpacing={4}>GIFTS</text>
      {items.map((it, i) => (
        <text key={it} x={-260} y={-230 + i * 96} fontFamily={TITLE_FONT} fontSize={i === 3 ? 44 : 58} fill="#2b2333" opacity={Math.min(1, Math.max(0, ink * 5 - i))}>
          □ {it}
        </text>
      ))}
      <g opacity={Math.min(1, Math.max(0, ink * 5 - 4))}>
        <text x={-260} y={250} fontFamily={TITLE_FONT} fontSize={86} fill="#2a9d55" letterSpacing={4}>BUDGET: $400</text>
        <path d="M -262 272 L 230 266 M -262 290 L 236 284" stroke="#2a9d55" strokeWidth={6} strokeLinecap="round" />
      </g>
    </g>
  );
};

/** The new family rule (insert, writes itself). */
export const RulesPage: React.FC<{x: number; y: number; s?: number; write: number}> = ({x, y, s = 1, write}) => {
  const rules: [string, string][] = [
    ['NEXT CHRISTMAS – NEW RULE', '#d4142a'],
    ['• $50 LIMIT EACH', '#2b2333'],
    ['• ONE HOMEMADE GIFT', '#2b2333'],
    ['• GIFT FUND: $40 A MONTH', '#2b2333'],
    ['CARD: $400/MONTH → PAID OFF IN 10 MONTHS', '#2a9d55'],
  ];
  const shown = write * rules.length;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(1.5)`}>
      <rect x={-560} y={-400} width={1120} height={800} fill="#fbf6e6" stroke={OUT} strokeWidth={6} />
      {Array.from({length: 11}).map((_, i) => (
        <rect key={i} x={-560} y={-300 + i * 64} width={1120} height={3} fill="#a9c4e0" opacity={0.6} />
      ))}
      {rules.map(([r, c], i) => (
        <text key={r} x={-480} y={-250 + i * 128 + (i === 4 ? 30 : 0)} fontFamily={TITLE_FONT} fontSize={i === 0 ? 82 : i === 4 ? 56 : 72} fill={c} letterSpacing={3} opacity={Math.min(1, Math.max(0, shown - i))}>
          {r}
        </text>
      ))}
    </g>
  );
};

/** Cash envelope for next year's gifts. */
export const CashEnvelope: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`}>
    <rect x={-260} y={-160} width={520} height={320} rx={10} fill="#e9dcc0" stroke={OUT} strokeWidth={6} />
    <path d="M -260 -160 L 0 30 L 260 -160" fill="#ddcca8" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
    {[0, 1, 2].map((i) => (
      <rect key={i} x={-200 + i * 20} y={-200 - i * 8} width={300} height={130} rx={6} fill="#7cc48a" stroke={OUT} strokeWidth={4} transform={`rotate(${-6 + i * 4})`} />
    ))}
    <rect x={-260} y={-40} width={520} height={200} rx={10} fill="#e9dcc0" stroke={OUT} strokeWidth={6} />
    <text x={0} y={40} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={64} fill="#2b2333" letterSpacing={4}>GIFT FUND</text>
    <text x={0} y={120} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={72} fill="#2a9d55" letterSpacing={4}>$480 · CASH</text>
  </g>
);

/** Simple product pictures for the upgrade swaps. */
export type ProductKind = 'scarf' | 'tablet' | 'mug' | 'watch' | 'socks' | 'headphones' | 'smallGift' | 'bigGift';
export const Product: React.FC<{kind: ProductKind; x: number; y: number; s?: number}> = ({kind, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={OUT} strokeWidth={6} strokeLinejoin="round">
    {kind === 'scarf' && (
      <g>
        <path d="M -110 -40 Q 0 -10 110 -40 L 110 10 Q 0 40 -110 10 Z" fill="#6aa8e0" />
        <path d="M 60 0 L 80 120 L 40 120 L 30 10 Z" fill="#5a98d0" />
        {[-60, -10, 40].map((sx) => (
          <path key={sx} d={`M ${sx} -26 L ${sx} 26`} stroke="#ffffff" strokeWidth={6} opacity={0.6} />
        ))}
      </g>
    )}
    {kind === 'tablet' && (
      <g>
        <rect x={-150} y={-110} width={300} height={220} rx={22} fill="#2b2b33" />
        <rect x={-128} y={-90} width={256} height={180} rx={8} fill="#6ad0ff" />
        <circle cx={-40} cy={-10} r={40} fill="#ffd84a" stroke="none" />
        <path d="M -128 90 L -40 10 L 30 60 L 80 20 L 128 70 L 128 90 Z" fill="#2a9d55" stroke="none" />
      </g>
    )}
    {kind === 'mug' && (
      <g>
        <rect x={-70} y={-80} width={140} height={160} rx={14} fill="#f4f1ea" />
        <path d="M 70 -40 Q 130 -40 130 0 Q 130 40 70 40" fill="none" strokeWidth={14} />
        <path d="M -30 -10 Q -15 -30 0 -10 Q 15 -30 30 -10 Q 30 10 0 30 Q -30 10 -30 -10 Z" fill="#e0567a" strokeWidth={4} />
      </g>
    )}
    {kind === 'watch' && (
      <g>
        <rect x={-46} y={-150} width={92} height={300} rx={20} fill="#8a6a40" />
        <circle cx={0} cy={0} r={90} fill="#e6c24a" />
        <circle cx={0} cy={0} r={70} fill="#fdfaf0" />
        <path d="M 0 0 L 0 -48 M 0 0 L 34 14" strokeWidth={8} strokeLinecap="round" />
      </g>
    )}
    {kind === 'socks' && (
      <g>
        <path d="M -60 -100 L -10 -100 L -10 40 L 50 60 L 50 100 L -60 100 Z" fill="#8a8a96" />
        <rect x={-60} y={-100} width={50} height={30} fill="#d4142a" />
      </g>
    )}
    {kind === 'headphones' && (
      <g>
        <path d="M -110 30 Q -110 -120 0 -120 Q 110 -120 110 30" fill="none" strokeWidth={22} />
        {[-1, 1].map((sd) => (
          <rect key={sd} x={sd * 110 - 40} y={0} width={80} height={110} rx={30} fill="#2b2b33" />
        ))}
      </g>
    )}
    {(kind === 'smallGift' || kind === 'bigGift') && <GiftBox x={0} y={kind === 'bigGift' ? 110 : 60} w={kind === 'bigGift' ? 230 : 120} h={kind === 'bigGift' ? 170 : 90} color={kind === 'bigGift' ? '#7a3ab8' : '#c8a64a'} />}
  </g>
);

/** Upgrade insert: cheap gift (crossed out) → expensive gift (glowing). */
export const SwapCard: React.FC<{x: number; y: number; from: ProductKind; to: ProductKind; who: string; fromPrice: string; toPrice: string; t: number}> = ({x, y, from, to, who, fromPrice, toPrice, t}) => {
  const cross = Math.min(1, Math.max(0, t * 3));
  const pop = Math.min(1, Math.max(0, t * 3 - 0.6));
  return (
    <g transform={`translate(${x} ${y})`}>
      <text x={0} y={-330} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={74} fill="#ffe08a" letterSpacing={8}>FOR {who}</text>
      <g opacity={1 - pop * 0.5}>
        <Product kind={from} x={-420} y={0} s={1.1} />
        <text x={-420} y={210} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={64} fill="#ffffff">{fromPrice}</text>
        <path d={`M -560 -150 L ${-560 + 280 * cross} ${-150 + 300 * cross}`} stroke="#ff3b30" strokeWidth={18} strokeLinecap="round" />
        <path d={`M -280 -150 L ${-280 - 280 * cross} ${-150 + 300 * cross}`} stroke="#ff3b30" strokeWidth={18} strokeLinecap="round" opacity={cross >= 1 ? 1 : 0} />
      </g>
      <path d="M -150 0 L 120 0 M 90 -30 L 130 0 L 90 30" stroke="#ffffff" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.7} />
      <g transform={`translate(420 0) scale(${0.6 + pop * 0.6})`} opacity={pop}>
        <circle r={230} fill="#ffd84a" opacity={0.18} />
        <Product kind={to} x={0} y={0} s={1.3} />
      </g>
      <text x={420} y={250} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={88} fill="#ffd84a" opacity={pop}>{toPrice}</text>
    </g>
  );
};

/** Fast cart montage: price tags pop in (n of the list visible). */
export const CART_ITEMS: [string, number][] = [
  ['BIKE FOR IVY', 389.99],
  ['COAT FOR MOM', 260],
  ['DRILL FOR DAD', 219.99],
  ['CHRISTMAS DINNER', 450],
  ['TREE + DECORATIONS', 184.69],
  ['GIFT CARDS', 300],
  ['MATCHING PAJAMAS', 96],
  ['"JUST IN CASE" GIFTS', 210],
  ['WRAPPING + CARDS', 63],
  ['PARTY OUTFIT', 170],
  ['TRAIN TICKETS HOME', 300],
];
export const CartTags: React.FC<{x: number; y: number; n: number}> = ({x, y, n}) => (
  <g transform={`translate(${x} ${y})`}>
    {CART_ITEMS.map(([label, price], i) => {
      const o = Math.min(1, Math.max(0, n - i));
      if (o <= 0) return null;
      const col = i % 3;
      const row = Math.floor(i / 3);
      const tx = (col - 1) * 560 + (rnd(i) - 0.5) * 40;
      const ty = (row - 1.5) * 200 + (rnd(i + 5) - 0.5) * 30;
      return (
        <g key={label} transform={`translate(${tx} ${ty}) rotate(${(rnd(i + 9) - 0.5) * 10}) scale(${0.8 + o * 0.2})`} opacity={o}>
          <path d="M -230 -70 L 200 -70 L 250 0 L 200 70 L -230 70 Z" fill="#fbf3df" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
          <circle cx={205} cy={0} r={12} fill="#2b2333" />
          <text x={-200} y={-12} fontFamily={TITLE_FONT} fontSize={40} fill="#2b2333" letterSpacing={2}>{label}</text>
          <text x={-200} y={46} fontFamily={TITLE_FONT} fontSize={50} fill="#d4142a">${price.toFixed(2)}</text>
        </g>
      );
    })}
  </g>
);

// ─────────────────────────── sets ───────────────────────────

/** Dark apartment, January: dead tree, torn paper, snowy window. */
export const NightFlat: React.FC<{frame: number; lamp?: number}> = ({frame, lamp = 0}) => (
  <g>
    <rect x={-800} y={-400} width={3600} height={1300} fill="#1c2030" />
    {Array.from({length: 20}).map((_, i) => (
      <rect key={i} x={-800 + i * 180} y={-400} width={80} height={1300} fill="#20253a" />
    ))}
    {/* window */}
    <g transform="translate(380 140)">
      <rect x={0} y={0} width={420} height={360} fill="#0c1222" stroke={OUT} strokeWidth={8} />
      {Array.from({length: 7}).map((_, i) => (
        <rect key={i} x={20 + i * 56} y={200 - (i % 3) * 50} width={40} height={180} fill="#151c30" />
      ))}
      {Array.from({length: 18}).map((_, i) => (
        <circle key={`s${i}`} cx={(rnd(i) * 420 + Math.sin(frame / 20 + i) * 8) % 420} cy={(rnd(i + 3) * 360 + frame * 1.1) % 360} r={3} fill="#ffffff" opacity={0.7} />
      ))}
      <rect x={204} y={0} width={12} height={360} fill="#2a2f44" />
      <rect x={0} y={174} width={420} height={12} fill="#2a2f44" />
    </g>
    <rect x={-800} y={890} width={3600} height={400} fill="#2a2430" />
    <rect x={-800} y={884} width={3600} height={14} fill="#3a3240" />
    <DeadTree x={1380} y={900} s={0.95} />
    <GiftBox x={1250} y={905} w={180} h={130} color="#3a6a4a" bowRot={0} />
    <PaperScraps x={1000} y={915} w={1100} n={22} />
    {lamp > 0 && <circle cx={900} cy={600} r={500} fill="#ffcf8a" opacity={0.05 * lamp} />}
  </g>
);

/** Glossy shopping mall at night: shop windows, a huge tree, garlands, shoppers. Dark corner at the right (wrap counter). */
export const Mall: React.FC<{frame: number; shoppers?: boolean}> = ({frame, shoppers = true}) => (
  <g>
    <defs>
      <linearGradient id="mall-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#4a1f3a" />
        <stop offset="1" stopColor="#8a3a5a" />
      </linearGradient>
      <linearGradient id="mall-floor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#e9d6c8" />
        <stop offset="1" stopColor="#c9a8a0" />
      </linearGradient>
    </defs>
    <rect x={-800} y={-400} width={3600} height={1300} fill="url(#mall-wall)" />
    {/* shop windows */}
    {[-320, 420, 1160].map((sx, i) => (
      <g key={sx}>
        <rect x={sx} y={180} width={600} height={520} fill="#ffe9c8" stroke={OUT} strokeWidth={8} />
        <rect x={sx} y={120} width={600} height={70} fill={['#d4142a', '#2a6ab8', '#c89a2a'][i]} stroke={OUT} strokeWidth={6} />
        <text x={sx + 300} y={172} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={52} fill="#ffffff" letterSpacing={6}>{['SALE 50%', 'TECH WORLD', 'GIFTS 4 ALL'][i]}</text>
        {[0, 1, 2].map((k) => (
          <GiftBox key={k} x={sx + 130 + k * 170} y={660} w={120 + (k % 2) * 30} h={100 + (k % 2) * 40} color={['#2f7a4a', '#7a3ab8', '#c8243a'][(k + i) % 3]} />
        ))}
        <rect x={sx + 20} y={200} width={160} height={480} fill="#ffffff" opacity={0.18} />
      </g>
    ))}
    {/* garlands */}
    {[-400, 380, 1160, 1940].map((gx) => (
      <g key={gx}>
        <path d={`M ${gx} 80 Q ${gx + 390} 170 ${gx + 780} 80`} stroke="#2f7a4a" strokeWidth={22} fill="none" />
        {Array.from({length: 7}).map((_, i) => {
          const t = (i + 0.5) / 7;
          const px = gx + t * 780;
          const py = 80 + Math.sin(t * Math.PI) * 90 * 0.95;
          return <circle key={i} cx={px} cy={py + 8} r={10} fill={['#ffd84a', '#ff5a5a', '#6ad0ff'][i % 3]} opacity={0.6 + 0.4 * Math.sin(frame / 6 + i)} />;
        })}
      </g>
    ))}
    {/* hanging snowflakes */}
    {[200, 760, 1340, 1880].map((fx, i) => (
      <g key={fx} transform={`translate(${fx} ${10 + (i % 2) * 40}) rotate(${Math.sin(frame / 30 + i) * 10})`}>
        <path d="M 0 -60 L 0 -200" stroke="#ffffff" strokeWidth={3} opacity={0.5} />
        {[0, 60, 120].map((a) => (
          <path key={a} d="M -40 0 L 40 0" stroke="#ffffff" strokeWidth={8} strokeLinecap="round" transform={`translate(0 -20) rotate(${a})`} />
        ))}
      </g>
    ))}
    <rect x={-800} y={860} width={3600} height={440} fill="url(#mall-floor)" />
    <rect x={-800} y={860} width={3600} height={10} fill="#ffffff" opacity={0.5} />
    {Array.from({length: 14}).map((_, i) => (
      <rect key={i} x={-800 + i * 280} y={870} width={4} height={420} fill="#b89890" opacity={0.6} />
    ))}
    {shoppers && (
      <g>
        <Passerby x={-100 + ((frame * 2.2) % 2400)} y={900} s={0.85} color="#8fa7c4" frame={frame} />
        <Passerby x={2100 - ((frame * 1.8 + 600) % 2400)} y={915} s={0.95} color="#c49a8f" frame={frame + 30} facing={-1} hat="#5a2a3a" />
        <Passerby x={-300 + ((frame * 1.4 + 1200) % 2400)} y={930} s={1.0} color="#a8c48f" frame={frame + 60} />
      </g>
    )}
  </g>
);

/** The gift-wrap counter in a dark corner. Shadow stands behind it (x 960). */
export const WrapCounter: React.FC<{frame: number; sign?: number}> = ({frame, sign = 1}) => (
  <g>
    <rect x={-800} y={-400} width={3600} height={1300} fill="#1a0e18" />
    {Array.from({length: 16}).map((_, i) => (
      <rect key={i} x={-800 + i * 240} y={-400} width={120} height={1300} fill="#1e1220" />
    ))}
    <g opacity={sign * (0.85 + 0.15 * Math.sin(frame / 4) * Math.sin(frame / 7))}>
      <rect x={640} y={90} width={640} height={110} rx={20} fill="#2a0e1e" stroke="#ff6aa0" strokeWidth={6} />
      <text x={960} y={168} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={68} fill="#ffb0d0" letterSpacing={8}>FREE GIFT WRAP</text>
    </g>
    {/* paper rolls on the back wall */}
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <g key={i}>
        <rect x={420 + i * 190} y={280} width={60} height={360} rx={26} fill={['#c8243a', '#2f7a4a', '#e6c24a', '#3a5ab8', '#7a3ab8', '#c8243a'][i]} stroke={OUT} strokeWidth={5} />
        {[0, 1, 2, 3].map((k) => (
          <path key={k} d={`M ${425 + i * 190} ${320 + k * 80} L ${475 + i * 190} ${300 + k * 80}`} stroke="#ffffff" strokeWidth={4} opacity={0.3} />
        ))}
      </g>
    ))}
  </g>
);

/** Front of the wrap counter (draw AFTER Shadow so he stands behind it). */
export const CounterTop: React.FC = () => (
  <g>
    {/* counter */}
    <rect x={380} y={700} width={1160} height={400} rx={10} fill="#3a1a2a" stroke={OUT} strokeWidth={8} />
    <rect x={360} y={680} width={1200} height={40} rx={10} fill="#5a2a3e" stroke={OUT} strokeWidth={6} />
    {[0, 1, 2].map((i) => (
      <ellipse key={i} cx={520 + i * 80} cy={668} rx={36} ry={20} fill={['#d4142a', '#ffd84a', '#2f7a4a'][i]} stroke={OUT} strokeWidth={5} />
    ))}
    <GiftBox x={1360} y={684} w={150} h={100} color="#7a3ab8" />
  </g>
);

/** Finn's room on Dec 23: wrapping mess, desk lamp, stack of presents. */
export const WrapRoom: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <rect x={-800} y={-400} width={3600} height={1300} fill="#24203a" />
    <g transform="translate(1260 160)">
      <rect x={0} y={0} width={360} height={320} fill="#0c1222" stroke={OUT} strokeWidth={8} />
      {Array.from({length: 14}).map((_, i) => (
        <circle key={i} cx={(rnd(i) * 360) % 360} cy={(rnd(i + 3) * 320 + frame * 0.9) % 320} r={3} fill="#ffffff" opacity={0.7} />
      ))}
      <rect x={174} y={0} width={12} height={320} fill="#2a2f44" />
    </g>
    <rect x={-800} y={890} width={3600} height={400} fill="#3a2a2e" />
    <circle cx={700} cy={560} r={520} fill="#ffcf8a" opacity={0.07} />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <GiftBox key={i} x={300 + (i % 3) * 170} y={905 - Math.floor(i / 3) * 140} w={150} h={130} color={['#c8243a', '#2f7a4a', '#7a3ab8', '#3a5ab8', '#c8a64a', '#c8243a'][i]} />
    ))}
    <PaperScraps x={1100} y={915} w={700} n={10} />
  </g>
);

/** Mom's living room on Christmas morning: fireplace, lit tree, sofa, snowy window. */
export const LivingRoom: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <rect x={-800} y={-400} width={3600} height={1300} fill="#f0d9b0" />
    {Array.from({length: 22}).map((_, i) => (
      <rect key={i} x={-800 + i * 170} y={-400} width={8} height={1300} fill="#e4c898" />
    ))}
    <g transform="translate(700 150)">
      <rect x={0} y={0} width={420} height={380} fill="#cfe4f4" stroke={OUT} strokeWidth={8} />
      <rect x={0} y={300} width={420} height={80} fill="#ffffff" />
      {Array.from({length: 16}).map((_, i) => (
        <circle key={i} cx={(rnd(i) * 420) % 420} cy={(rnd(i + 3) * 300 + frame * 0.8) % 300} r={4} fill="#ffffff" />
      ))}
      <rect x={204} y={0} width={12} height={380} fill="#b8946a" />
      <rect x={0} y={184} width={420} height={12} fill="#b8946a" />
    </g>
    {/* fireplace */}
    <g transform="translate(-260 900)">
      <rect x={0} y={-380} width={460} height={380} fill="#b8644a" stroke={OUT} strokeWidth={8} />
      <rect x={-30} y={-410} width={520} height={44} fill="#8a4a36" stroke={OUT} strokeWidth={6} />
      <rect x={110} y={-230} width={240} height={230} fill="#2a1a14" stroke={OUT} strokeWidth={6} />
      <path d={`M 150 0 Q 180 ${-90 + Math.sin(frame / 4) * 12} 230 -150 Q 270 ${-80 + Math.sin(frame / 3) * 10} 310 0 Z`} fill="#ff9a3a" />
      <path d={`M 190 0 Q 210 ${-60 + Math.sin(frame / 3) * 8} 230 -90 Q 250 -50 270 0 Z`} fill="#ffd84a" />
      {[60, 200, 340].map((sx, i) => (
        <path key={sx} d={`M ${sx} -366 L ${sx + 40} -366 L ${sx + 40} -290 L ${sx + 70} -270 L ${sx + 60} -250 L ${sx} -270 Z`} fill={['#d4142a', '#2f7a4a', '#d4142a'][i]} stroke={OUT} strokeWidth={4} />
      ))}
    </g>
    <circle cx={-30} cy={760} r={360} fill="#ffb060" opacity={0.08 + 0.02 * Math.sin(frame / 5)} />
    <rect x={-800} y={890} width={3600} height={400} fill="#9a6a4a" />
    <ellipse cx={960} cy={960} rx={700} ry={60} fill="#c8504a" opacity={0.6} />
    {/* sofa */}
    <g transform="translate(1500 900)">
      <rect x={-300} y={-220} width={600} height={140} rx={40} fill="#4a7ab8" stroke={OUT} strokeWidth={7} />
      <rect x={-330} y={-130} width={660} height={130} rx={30} fill="#5a8ac8" stroke={OUT} strokeWidth={7} />
    </g>
    <XmasTree x={1240} y={905} s={0.9} frame={frame} />
    <PaperScraps x={900} y={930} w={600} n={10} />
  </g>
);

/** Mom's kitchen at night (her side of the call). */
export const MomKitchen: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <rect x={-800} y={-400} width={3600} height={1300} fill="#2a2c3a" />
    <rect x={-800} y={500} width={3600} height={18} fill="#3a3c4a" />
    {[0, 1, 2, 3, 4].map((i) => (
      <rect key={i} x={-200 + i * 300} y={140} width={260} height={220} rx={8} fill="#3a3e50" stroke={OUT} strokeWidth={6} />
    ))}
    <g transform="translate(1220 140)">
      <rect x={0} y={0} width={300} height={280} fill="#0c1222" stroke={OUT} strokeWidth={8} />
      {Array.from({length: 10}).map((_, i) => (
        <circle key={i} cx={(rnd(i) * 300) % 300} cy={(rnd(i + 3) * 280 + frame * 0.9) % 280} r={3} fill="#ffffff" opacity={0.6} />
      ))}
    </g>
    <circle cx={960} cy={520} r={420} fill="#ffcf8a" opacity={0.08} />
    <rect x={-800} y={890} width={3600} height={400} fill="#3a3040" />
    <rect x={620} y={760} width={680} height={36} rx={8} fill="#7a5a44" stroke={OUT} strokeWidth={6} />
    {/* bills on the table */}
    {[0, 1, 2].map((i) => (
      <rect key={i} x={1080 + i * 30} y={736 - i * 6} width={120} height={30} fill="#f4f1ea" stroke={OUT} strokeWidth={3} transform={`rotate(${-8 + i * 6} ${1140 + i * 30} 750)`} />
    ))}
  </g>
);

/** Snowy street at night: houses with a lit tree in every window. `eyes` 0..1 opens red eyes in the trees one by one. */
export const SnowStreet: React.FC<{frame: number; eyes?: number}> = ({frame, eyes = 0}) => {
  const houses = [-600, -150, 300, 750, 1200, 1650, 2100];
  return (
    <g>
      <rect x={-1200} y={-1200} width={4400} height={2500} fill="#0c1022" />
      {Array.from({length: 40}).map((_, i) => (
        <circle key={i} cx={-1000 + rnd(i) * 4000} cy={-1100 + rnd(i + 8) * 800} r={2} fill="#ffffff" opacity={0.6} />
      ))}
      {houses.map((hx, i) => {
        const h = 420 + (i % 3) * 80;
        const c = ['#3a2a3a', '#2a3040', '#3a3028', '#2e2a3e'][i % 4];
        const order = [3, 1, 5, 0, 6, 2, 4][i];
        const e = Math.min(1, Math.max(0, eyes * 8 - order));
        return (
          <g key={hx}>
            <rect x={hx} y={880 - h} width={400} height={h} fill={c} stroke={OUT} strokeWidth={6} />
            <path d={`M ${hx - 30} ${880 - h} L ${hx + 200} ${880 - h - 170} L ${hx + 430} ${880 - h} Z`} fill="#4a3a4a" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
            <path d={`M ${hx - 30} ${880 - h} L ${hx + 200} ${880 - h - 170} L ${hx + 430} ${880 - h} L ${hx + 400} ${880 - h + 10} L ${hx + 200} ${880 - h - 140} L ${hx} ${880 - h + 10} Z`} fill="#f4f6fa" />
            <rect x={hx + 90} y={880 - h + 70} width={220} height={200} fill="#ffc86a" stroke={OUT} strokeWidth={6} />
            <path d={`M ${hx + 200} ${880 - h + 90} L ${hx + 260} ${880 - h + 250} L ${hx + 140} ${880 - h + 250} Z`} fill="#256c3c" />
            {[0, 1, 2, 3].map((k) => (
              <circle key={k} cx={hx + 165 + k * 22} cy={880 - h + 160 + (k % 2) * 40} r={5} fill={['#ff5a5a', '#6ad0ff', '#ffffff', '#ffd84a'][k]} opacity={0.5 + 0.5 * Math.sin(frame / 6 + k + i)} />
            ))}
            {e > 0 && (
              <g opacity={e}>
                <circle cx={hx + 200} cy={880 - h + 175} r={70} fill="#ff1a1a" opacity={0.35} />
                {[-1, 1].map((sd) => (
                  <path key={sd} d={`M ${hx + 200 + sd * 24 - 16} ${880 - h + 175} Q ${hx + 200 + sd * 24} ${880 - h + 158} ${hx + 200 + sd * 24 + 16} ${880 - h + 175} Q ${hx + 200 + sd * 24} ${880 - h + 186} ${hx + 200 + sd * 24 - 16} ${880 - h + 175} Z`} fill="#ff3a3a" />
                ))}
              </g>
            )}
            <rect x={hx + 160} y={880 - 150} width={80} height={150} fill="#2a1a14" stroke={OUT} strokeWidth={5} />
          </g>
        );
      })}
      <rect x={-1200} y={870} width={4400} height={500} fill="#e8eef6" />
      <rect x={-1200} y={950} width={4400} height={110} fill="#bcc6d6" />
    </g>
  );
};

/** Snowy park by day with a blanket fort (`fort` 0..1 builds it). */
export const SnowPark: React.FC<{frame: number; fort?: number}> = ({frame, fort = 0}) => (
  <g>
    <rect x={-800} y={-400} width={3600} height={1300} fill="#cfe0f0" />
    <ellipse cx={960} cy={760} rx={1900} ry={260} fill="#eef4fa" />
    {[-260, 220, 1680, 2150].map((tx, i) => (
      <g key={tx} transform={`translate(${tx} 880) scale(${0.9 + (i % 2) * 0.25})`}>
        <rect x={-16} y={-200} width={32} height={200} fill="#6a4a30" stroke={OUT} strokeWidth={5} />
        {[0, 1, 2].map((k) => (
          <path key={k} d={`M 0 ${-460 + k * 100} L ${110 + k * 40} ${-300 + k * 100} L ${-110 - k * 40} ${-300 + k * 100} Z`} fill="#3a7a54" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
        ))}
        {[0, 1, 2].map((k) => (
          <path key={`s${k}`} d={`M ${-30 - k * 30} ${-330 + k * 100} Q 0 ${-350 + k * 100} ${30 + k * 30} ${-330 + k * 100}`} stroke="#ffffff" strokeWidth={14} fill="none" strokeLinecap="round" />
        ))}
      </g>
    ))}
    <rect x={-800} y={880} width={3600} height={420} fill="#f6f9fc" />
    <path d="M -800 880 Q 960 860 2800 884" stroke="#dbe5f0" strokeWidth={14} fill="none" />
    {/* bench + blanket fort */}
    <g transform="translate(1180 900)">
      <rect x={-200} y={-120} width={400} height={18} rx={6} fill="#8a6a4a" stroke={OUT} strokeWidth={5} />
      <rect x={-180} y={-102} width={14} height={102} fill="#3b3b40" />
      <rect x={166} y={-102} width={14} height={102} fill="#3b3b40" />
      {fort > 0 && (
        <g opacity={Math.min(1, fort * 2)}>
          <path d={`M -260 0 Q -250 ${-200 * fort} -40 ${-260 * fort} Q 120 ${-280 * fort} 260 0 Z`} fill="#c8504a" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
          {[-150, -50, 50, 150].map((px, i) => (
            <path key={px} d={`M ${px} ${-30} L ${px + 10} ${-200 * fort + 40}`} stroke="#e4806a" strokeWidth={10} opacity={0.6} />
          ))}
          <path d={`M -80 0 Q -60 ${-150 * fort} 0 ${-160 * fort} Q 60 ${-150 * fort} 80 0 Z`} fill="#3a1a1a" />
          <path d={`M -40 ${-262 * fort} L -20 ${-340 * fort} L 60 ${-320 * fort} Z`} fill="#ffd84a" stroke={OUT} strokeWidth={5} />
        </g>
      )}
    </g>
  </g>
);

// ─────────────────────────── phone screens (phone coords: −262..262 × −492..492) ───────────────────────────
const Bg: React.FC<{c: string}> = ({c}) => <rect x={-262} y={-492} width={524} height={984} rx={52} fill={c} />;
const T: React.FC<{y: number; s: number; c?: string; w?: number; children: React.ReactNode; x?: number; anchor?: 'middle' | 'start' | 'end'}> = ({y, s, c = '#1d2333', w = 600, children, x = 0, anchor = 'middle'}) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={SUB_FONT} fontWeight={w} fontSize={s} fill={c}>
    {children}
  </text>
);

export const StatementReadyScreen: React.FC = () => (
  <g>
    <Bg c="#0e1016" />
    <T y={-380} s={28} c="#9aa3b2">CARD · ****2207</T>
    <T y={-250} s={38} c="#ffffff" w={800}>Your statement is ready</T>
    <T y={-120} s={28} c="#9aa3b2">New balance</T>
    <T y={-30} s={86} c="#ff3b30" w={800}>$3,412.67</T>
    <rect x={-210} y={60} width={420} height={2} fill="#2a2e3a" />
    <T y={140} s={28} c="#9aa3b2">Payment due</T>
    <T y={200} s={46} c="#ffffff" w={800}>JAN 25</T>
    <T y={440} s={22} c="#5a6270">2:11 AM</T>
  </g>
);

export const PayIn4Screen: React.FC<{tap: number}> = ({tap}) => (
  <g>
    <Bg c="#fdf6f8" />
    <T y={-380} s={34} c="#2b2333" w={800}>Checkout</T>
    <T y={-300} s={26} c="#7a7280">14 items</T>
    <T y={-190} s={80} c="#2b2333" w={800}>$3,412.67</T>
    <rect x={-220} y={-110} width={440} height={170} rx={24} fill="#ffe0ea" stroke="#e0567a" strokeWidth={4} />
    <T y={-48} s={34} c="#c8245a" w={800}>PAY IN 4 EASY</T>
    <T y={4} s={34} c="#c8245a" w={800}>PAYMENTS!</T>
    <T y={44} s={24} c="#7a7280">4 × $853.17 · no stress!</T>
    <rect x={-220} y={300} width={440} height={110} rx={55} fill={tap > 0 ? '#2a9d55' : '#e0567a'} />
    <T y={370} s={38} c="#ffffff" w={800}>{tap > 0 ? 'ORDERED' : 'BUY NOW'}</T>
    {tap > 0 && tap < 1 && <circle cx={60} cy={355} r={30 + tap * 60} fill="#ffffff" opacity={0.4 * (1 - tap)} />}
  </g>
);

export const PaymentDueScreen: React.FC = () => (
  <g>
    <Bg c="#1a0a0e" />
    <T y={-300} s={30} c="#ff8a7a">REMINDER</T>
    <T y={-170} s={44} c="#ffffff" w={800}>Payment 1 of 4 due</T>
    <T y={-40} s={92} c="#ff3b30" w={800}>$853.17</T>
    <T y={60} s={28} c="#9aa3b2">Merry Christmas!</T>
  </g>
);

export const StatementDetailScreen: React.FC<{showMin: number}> = ({showMin}) => (
  <g>
    <Bg c="#f4f6fa" />
    <T y={-400} s={32} c="#2b2333" w={800}>Statement · JAN</T>
    {[
      ['New balance', '$3,412.67', '#2b2333'],
      ['APR', '24%', '#2b2333'],
      ['Minimum payment', '$102.38', '#c8243a'],
      ['Due', 'JAN 25', '#2b2333'],
    ].map(([k, v, c], i) => (
      <g key={k}>
        <rect x={-220} y={-330 + i * 120} width={440} height={96} rx={16} fill="#ffffff" stroke="#e2e6ee" strokeWidth={3} />
        <T x={-196} y={-270 + i * 120} s={26} c="#7a7f8a" anchor="start">{k}</T>
        <T x={196} y={-270 + i * 120} s={34} c={c} w={800} anchor="end">{v}</T>
      </g>
    ))}
    <g opacity={showMin}>
      <rect x={-230} y={170} width={460} height={230} rx={20} fill="#2b0a10" />
      <T y={226} s={26} c="#ffb0a8">Pay only the minimum:</T>
      <T y={300} s={54} c="#ff3b30" w={800}>≈ 16 YEARS</T>
      <T y={364} s={30} c="#ffffff" w={700}>≈ $5,700 in interest</T>
    </g>
    <T y={450} s={18} c="#9aa3b2">Illustrative example</T>
  </g>
);

export const FamilyChatScreen: React.FC<{n: number}> = ({n}) => {
  const msgs: [string, string, boolean][] = [
    ['FINN', 'Photo: NEW RULE', true],
    ['MOM', 'Thank goodness.', false],
    ['DAD', 'Finally!', false],
    ['IVY', 'Can I still make coupons??', false],
  ];
  return (
    <g>
      <Bg c="#f4f1ea" />
      <rect x={-262} y={-492} width={524} height={130} rx={52} fill="#2a9d55" />
      <rect x={-262} y={-420} width={524} height={60} fill="#2a9d55" />
      <T y={-410} s={34} c="#ffffff" w={800}>FAMILY (4)</T>
      {msgs.slice(0, n).map(([who, text, me], i) => (
        <g key={i} transform={`translate(0 ${-280 + i * 170})`}>
          <rect x={me ? -60 : -230} y={-40} width={290} height={120} rx={26} fill={me ? '#cdeccd' : '#ffffff'} stroke="#d8d2c4" strokeWidth={3} />
          <T x={me ? -40 : -210} y={-6} s={22} c="#2a9d55" w={800} anchor="start">{who}</T>
          <T x={me ? -40 : -210} y={44} s={26} c="#2b2333" anchor="start">{text}</T>
        </g>
      ))}
    </g>
  );
};
