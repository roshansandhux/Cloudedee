// FINN STICKS #9 "GURU." – kit: Rosa (baker), the guru's sports car + villa set, live-stream / ad / offer / email /
// finance / contacts / plan / record phone screens, café at closing, laptop screens (course, store, ads dashboard),
// mirror, galaxy lamps + boxes, rental lot, weekend market, bakery, STORE counter (SALES / SPENT), chocolate coins.
import React from 'react';
import {interpolate} from 'remotion';
import {Finn, OUT, Shadow, type FinnProps, type Skin} from '../../finnsticks/characters';
import {Glow} from '../../finnsticks/kit';
import {BookPerson} from '../fs04/kit';
import {HAND_FONT, SUB_FONT, TITLE_FONT} from '../../lib/theme';
import {clamp} from '../fs07/kit';

const rnd = (i: number) => {
  const r = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
  return r - Math.floor(r);
};
const money = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;

// ───────────────────────── Rosa ─────────────────────────
/** Rosa – the old baker next door: lilac notebook, white chef's hat, cream apron, coral scarf, no backpack. */
export const ROSA_SKIN: Skin = {
  cover: ['#c9b6e4', '#8f78b8'],
  back: '#7a66a0',
  pages: '#fbf7ff',
  pageLine: '#b8a6d6',
  scarf: ['#e8795a', '#b8523a', '#f4a088'],
  glove: '#fbf8f0',
  boot: ['#5a4a40', '#3a2e28'],
  pack: false,
};
export const Rosa: React.FC<FinnProps> = (p) => <Finn {...p} skin={ROSA_SKIN} toque apron={p.apron ?? '#f4ecd8'} uid={p.uid ?? 'rosa'} />;

// ───────────────────────── the guru's world ─────────────────────────
/** Low gold supercar, side view. Local: wheels on y 0, ≈ −300..300 wide. */
export const SportsCar: React.FC<{x: number; y: number; s?: number; color?: string; glow?: number; facing?: 1 | -1}> = ({x, y, s = 1, color = '#f2b33a', glow = 1, facing = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s * facing} ${s})`}>
    {glow > 0 && <ellipse cx={0} cy={6} rx={340} ry={26} fill="#ffcf6a" opacity={0.35 * glow} />}
    <path d="M -300 -40 Q -300 -80 -250 -90 L -140 -104 Q -80 -170 20 -172 Q 110 -170 170 -118 L 270 -96 Q 310 -88 306 -48 L 300 -20 Q 300 -6 286 -6 L -286 -6 Q -300 -6 -300 -20 Z" fill={color} stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    <path d="M -110 -108 Q -60 -158 20 -160 Q 90 -158 140 -116 Z" fill="#1a1d2a" stroke={OUT} strokeWidth={5} />
    <path d="M 20 -160 L 20 -108" stroke={OUT} strokeWidth={5} />
    <path d="M -80 -128 Q -40 -150 0 -150" stroke="#fff" strokeWidth={5} opacity={0.35} fill="none" />
    <path d="M -280 -54 L 280 -60" stroke="#fff" strokeWidth={4} opacity={0.35} />
    <path d="M -120 -60 L 120 -64 L 110 -30 L -110 -28 Z" fill="#000" opacity={0.12} />
    <rect x={270} y={-82} width={34} height={16} rx={6} fill="#fff6d0" stroke={OUT} strokeWidth={4} />
    <rect x={-304} y={-74} width={26} height={14} rx={5} fill="#e03a3a" stroke={OUT} strokeWidth={4} />
    {[-190, 190].map((wx) => (
      <g key={wx}>
        <circle cx={wx} cy={-8} r={52} fill="#17151c" stroke={OUT} strokeWidth={6} />
        <circle cx={wx} cy={-8} r={28} fill="#c9ccd4" stroke={OUT} strokeWidth={4} />
        <path d={`M ${wx - 24} -8 L ${wx + 24} -8 M ${wx} -32 L ${wx} 16`} stroke="#8a8e98" strokeWidth={4} />
      </g>
    ))}
  </g>
);

/** The guru's backdrop (villa at night, pool glow, palms, the car). Drawn in a 1920×1080 space. */
export const GuruSet: React.FC<{frame: number; car?: boolean}> = ({frame, car = true}) => (
  <g>
    <defs>
      <linearGradient id="gs-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#24104a" />
        <stop offset="0.6" stopColor="#7a2a7a" />
        <stop offset="1" stopColor="#e86a5a" />
      </linearGradient>
    </defs>
    <rect x={-200} y={-200} width={2320} height={1480} fill="url(#gs-sky)" />
    <circle cx={1500} cy={300} r={90} fill="#ffd8a0" opacity={0.9} />
    {/* villa */}
    <rect x={200} y={360} width={1500} height={420} fill="#f2ece0" stroke={OUT} strokeWidth={8} />
    <rect x={160} y={330} width={1580} height={40} fill="#d8cfbe" stroke={OUT} strokeWidth={6} />
    {[0, 1, 2, 3, 4].map((i) => (
      <g key={i}>
        <rect x={260 + i * 290} y={420} width={220} height={300} fill="#ffcf7a" stroke={OUT} strokeWidth={6} />
        <Glow x={370 + i * 290} y={570} r={180} color="#ffd890" o={0.35} id={`gs-w${i}`} />
        <path d={`M ${370 + i * 290} 420 L ${370 + i * 290} 720`} stroke={OUT} strokeWidth={4} />
      </g>
    ))}
    {/* pool */}
    <rect x={-200} y={780} width={2320} height={500} fill="#2a2440" />
    <rect x={100} y={820} width={1100} height={120} rx={20} fill="#3fd0e8" stroke={OUT} strokeWidth={6} />
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${160 + i * 200} ${860 + Math.sin(frame / 8 + i) * 8} q 40 -14 80 0`} stroke="#c8f6ff" strokeWidth={5} fill="none" />)}
    {/* palms */}
    {[80, 1820].map((px, i) => (
      <g key={px} transform={`translate(${px} 900) rotate(${Math.sin(frame / 30 + i) * 2})`}>
        <path d="M 0 0 Q 20 -300 -10 -560" stroke="#3a2418" strokeWidth={30} fill="none" />
        {[-150, -70, 10, 90, 160].map((a) => <path key={a} d={`M -10 -560 Q ${Math.sin((a * Math.PI) / 180) * 200} ${-640 + Math.abs(a) * 0.6} ${Math.sin((a * Math.PI) / 180) * 320} ${-520 + Math.abs(a)}`} stroke="#1f5a3a" strokeWidth={26} fill="none" strokeLinecap="round" />)}
      </g>
    ))}
    {/* ring light glow */}
    <Glow x={960} y={520} r={600} color="#ffffff" o={0.18} id="gs-ring" />
    {car && <SportsCar x={1240} y={960} s={1.15} />}
  </g>
);

// ───────────────────────── phone screens (phone-local: −246..246 × −476..476) ─────────────────────────
const SCALE_SET = 492 / 1920;
/** The guru inside a phone video. talk = mouth. */
const GuruInPhone: React.FC<{frame: number; talk?: number; s?: number; x?: number; y?: number; smile?: number}> = ({frame, talk = 0, s = 0.56, x = -20, y = 90, smile = 0.9}) => (
  <Shadow uid={`gp-${x}`} frame={frame} x={x} y={y} s={s} guru={1} smile={smile} talk={talk} aura={0.55} arms={[{a: 30, len: 140, bend: 30}, {a: 120 + Math.sin(frame / 9) * 20, len: 150, bend: 30}]} />
);

/** Live stream. comments = how many have scrolled in; mine = my comment shown; ended 0..1 */
export const LiveScreen: React.FC<{frame: number; t: number; talk?: number; comments: number; mine?: number; ended?: number; pinned?: boolean}> = ({frame, t, talk = 0, comments, mine = 0, ended = 0, pinned = true}) => {
  const list = [
    {u: 'jake_hustles', c: 'I made $10k my first month 🔥'},
    {u: 'mia.ceo', c: 'quit my job yesterday!!'},
    {u: 'danny_r', c: 'LIFE CHANGED'},
    {u: 'kayla22', c: 'is it too late to join??'},
    {u: 'tom_on_top', c: 'best $5k I ever spent'},
    {u: 'luis.v', c: 'KADE IS THE GOAT 🐐'},
    {u: 'sara_k', c: 'just signed up!!!'},
  ];
  const shown = list.slice(0, Math.min(list.length, Math.floor(comments)));
  const rows = mine > 0 ? [...shown, {u: 'finn_s', c: "I'm in. Took the loan.", me: true}] : shown;
  const vis = rows.slice(-5);
  return (
    <g>
      <defs>
        <clipPath id="ls-clip">
          <rect x={-246} y={-476} width={492} height={952} rx={44} />
        </clipPath>
      </defs>
      <g clipPath="url(#ls-clip)">
        <g transform={`translate(${-1100 * (952 / 1080)} -476) scale(${952 / 1080})`}>
          <GuruSet frame={frame} />
        </g>
        <GuruInPhone frame={frame} talk={talk} />
        {/* hearts */}
        {Array.from({length: 14}).map((_, i) => {
          const k = ((t * (1.2 + rnd(i) * 0.8) + rnd(i + 3) * 160) % 160) / 160;
          const hx = 170 + Math.sin(k * 7 + i) * 26 + rnd(i + 1) * 40;
          const hy = 150 - k * 460;
          return <path key={i} d={`M ${hx} ${hy + 10} l -16 -16 a 9 9 0 0 1 16 -12 a 9 9 0 0 1 16 12 z`} fill={['#ff3b5c', '#ff8a3a', '#ffd23a', '#ff5ab0'][i % 4]} opacity={(1 - k) * (t > 0 ? 1 : 0)} />;
        })}
        {/* bottom gradient + comments */}
        <rect x={-246} y={170} width={492} height={310} fill="#000" opacity={0.5} />
        {vis.map((r, i) => {
          const y = 214 + i * 52;
          const me = 'me' in r;
          return (
            <g key={r.u + i}>
              {me && <rect x={-232} y={y - 34} width={464} height={52} rx={14} fill="#ff3b30" opacity={0.85} />}
              <text x={-218} y={y} fontFamily={SUB_FONT} fontWeight={800} fontSize={22} fill={me ? '#fff' : '#ffd23a'}>{r.u}</text>
              <text x={-218 + r.u.length * 12.5 + 12} y={y} fontFamily={SUB_FONT} fontWeight={600} fontSize={Math.max(17, Math.min(22, 4200 / (r.c.length * 12 + 160)))} fill="#fff">{r.c}</text>
            </g>
          );
        })}
        {pinned && (
          <g>
            <rect x={-232} y={104} width={464} height={56} rx={14} fill="#ffcf4a" stroke={OUT} strokeWidth={3} />
            <text x={0} y={141} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={21} fill="#2a1a05">📌 INNER CIRCLE · $4,997 · LINK BELOW</text>
          </g>
        )}
        {/* top bar */}
        <rect x={-226} y={-450} width={96} height={40} rx={8} fill="#ff2b4a" />
        <text x={-178} y={-421} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={24} fill="#fff">LIVE</text>
        <rect x={-122} y={-450} width={150} height={40} rx={8} fill="#000" opacity={0.5} />
        <text x={-47} y={-421} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={700} fontSize={22} fill="#fff">👁 12.4K</text>
        <text x={226} y={-420} textAnchor="end" fontFamily={TITLE_FONT} fontSize={34} fill="#fff" letterSpacing={2}>KADE MAXX</text>
        {ended > 0 && (
          <g opacity={ended}>
            <rect x={-246} y={-476} width={492} height={952} fill="#000" />
            <text x={0} y={-10} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={34} fill="#e8e6ee">THIS LIVE HAS ENDED</text>
          </g>
        )}
      </g>
    </g>
  );
};

/** Video ad in a social feed. */
export const AdScreen: React.FC<{frame: number; talk?: number}> = ({frame, talk = 0}) => (
  <g>
    <defs>
      <clipPath id="ad-clip">
        <rect x={-246} y={-300} width={492} height={500} />
      </clipPath>
    </defs>
    <rect x={-246} y={-476} width={492} height={952} rx={44} fill="#f2f3f6" />
    <circle cx={-196} cy={-360} r={26} fill="#1a1a20" />
    <text x={-160} y={-366} fontFamily={SUB_FONT} fontWeight={800} fontSize={24} fill="#16111a">kade.maxx</text>
    <text x={-160} y={-336} fontFamily={SUB_FONT} fontWeight={600} fontSize={18} fill="#7a7480">Sponsored</text>
    <g clipPath="url(#ad-clip)">
      <g transform={`translate(${-1150 * (500 / 1080)} -300) scale(${500 / 1080})`}>
        <GuruSet frame={frame} />
      </g>
      <GuruInPhone frame={frame} talk={talk} s={0.48} x={-60} y={180} />
      <rect x={-246} y={-300} width={492} height={90} fill="#000" opacity={0.45} />
      <text x={0} y={-266} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={26} fill="#fff">“I was broke at 24.</text>
      <text x={0} y={-228} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={26} fill="#ffd23a">Now I work 2 hours a day.”</text>
    </g>
    <rect x={-220} y={230} width={440} height={80} rx={40} fill="#2a6ae8" />
    <text x={0} y={282} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={30} fill="#fff">WATCH FREE TRAINING</text>
    <text x={-220} y={370} fontFamily={SUB_FONT} fontWeight={600} fontSize={22} fill="#3a3440">❤ 48K   💬 3.1K</text>
    <text x={-220} y={410} fontFamily={SUB_FONT} fontWeight={500} fontSize={20} fill="#7a7480">“this changed my life” · “legend”</text>
  </g>
);

/** Countdown text, frozen to a number of seconds left. */
export const mmss = (sec: number) => `${Math.floor(sec / 60)}:${String(Math.max(0, Math.floor(sec % 60))).padStart(2, '0')}`;

/** The offer page. secs = seconds left on the fake timer; pressed 0..1 */
export const OfferScreen: React.FC<{frame: number; secs: number; pressed?: number; spots?: number; flash?: number}> = ({frame, secs, pressed = 0, spots = 3, flash = 0}) => (
  <g>
    <rect x={-246} y={-476} width={492} height={952} rx={44} fill="#0c0c12" />
    <text x={0} y={-370} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={48} fill="#ffcf4a" letterSpacing={2}>ESCAPE THE 9–5</text>
    <text x={0} y={-320} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={56} fill="#fff" letterSpacing={4}>ACCELERATOR™</text>
    <g transform="translate(0 -190)">
      <text x={0} y={-10} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={700} fontSize={44} fill="#8a8494">$4,997</text>
      <path d="M -90 -22 L 90 -22" stroke="#ff3b30" strokeWidth={6} />
      <text x={0} y={90} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={130} fill="#fff" transform={`scale(${1 + 0.03 * Math.sin(frame / 5)})`}>$1,997</text>
    </g>
    <rect x={-220} y={-20} width={440} height={130} rx={20} fill={flash > 0 ? '#5a0e14' : '#2a0e14'} stroke="#ff3b30" strokeWidth={4} />
    <text x={0} y={22} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={24} fill="#ffb0a8">PRICE GOES UP IN</text>
    <text x={0} y={92} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={72} fill="#ff3b30" letterSpacing={4}>{mmss(secs)}</text>
    <text x={0} y={170} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={28} fill="#ffcf4a" opacity={0.6 + 0.4 * Math.abs(Math.sin(frame / 6))}>⚠ ONLY {spots} SPOTS LEFT</text>
    <rect x={-200} y={230} width={400} height={100} rx={50} fill={pressed > 0.5 ? '#1f8a48' : '#2ad06a'} transform={`translate(0 ${pressed * 6})`} />
    <text x={0} y={296 + pressed * 6} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={40} fill="#fff">{pressed > 0.5 ? 'PAID ✓' : 'BUY NOW'}</text>
    <text x={0} y={390} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={500} fontSize={18} fill="#5a5664">results not typical · no refunds</text>
  </g>
);

/** Generic email (phone-local). */
export const EmailScreen: React.FC<{from: string; subject: string; lines: string[]; button?: string; gold?: boolean; o?: number}> = ({from, subject, lines, button, gold, o = 1}) => (
  <g opacity={o}>
    <rect x={-246} y={-476} width={492} height={952} rx={44} fill="#f6f6f9" />
    <text x={-210} y={-380} fontFamily={SUB_FONT} fontWeight={800} fontSize={24} fill="#7a7480">Inbox</text>
    <circle cx={-182} cy={-300} r={30} fill="#16111a" />
    <text x={-182} y={-290} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={30} fill="#ffcf4a">K</text>
    <text x={-140} y={-306} fontFamily={SUB_FONT} fontWeight={800} fontSize={24} fill="#16111a">{from}</text>
    <text x={-140} y={-276} fontFamily={SUB_FONT} fontWeight={600} fontSize={18} fill="#7a7480">to me · now</text>
    <rect x={-220} y={-230} width={440} height={gold ? 150 : 110} rx={18} fill={gold ? '#ffcf4a' : '#e8e8f0'} />
    {subject.split('\n').map((l, i) => (
      <text key={i} x={0} y={-182 + i * 44} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={40} fill="#16111a">{l}</text>
    ))}
    {lines.map((l, i) => (
      <text key={i} x={-210} y={-20 + i * 44} fontFamily={SUB_FONT} fontWeight={600} fontSize={26} fill="#2a2433">{l}</text>
    ))}
    {button && (
      <g>
        <rect x={-200} y={280} width={400} height={96} rx={48} fill="#16111a" />
        <text x={0} y={341} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={Math.min(36, 560 / button.length)} fill="#ffcf4a">{button}</text>
      </g>
    )}
  </g>
);

/** Card declined → "Finance it!" sheet. fin 0..1 slides the finance sheet up; signed 0..1 */
export const DeclineScreen: React.FC<{fin: number; signed: number; frame: number}> = ({fin, signed}) => (
  <g>
    <rect x={-246} y={-476} width={492} height={952} rx={44} fill="#0c0c12" />
    <circle cx={0} cy={-230} r={100} fill="#3a0e14" stroke="#ff3b30" strokeWidth={8} />
    <path d="M -40 -270 L 40 -190 M 40 -270 L -40 -190" stroke="#ff3b30" strokeWidth={14} strokeLinecap="round" />
    <text x={0} y={-60} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={64} fill="#ff3b30">CARD DECLINED</text>
    <text x={0} y={-10} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={600} fontSize={24} fill="#a8a4b0">INNER CIRCLE · $4,997</text>
    <g transform={`translate(0 ${(1 - fin) * 700})`}>
      <rect x={-246} y={40} width={492} height={436} rx={40} fill="#ffffff" />
      <text x={0} y={110} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={56} fill="#16111a">FINANCE IT!</text>
      <text x={0} y={160} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={32} fill="#1f8a48">0% for 6 months*</text>
      <text x={0} y={210} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={700} fontSize={28} fill="#2a2433">6 × $833</text>
      <text x={0} y={250} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={500} fontSize={17} fill="#8a8494">*then 29.99% APR on the full amount if unpaid</text>
      <rect x={-190} y={300} width={380} height={96} rx={48} fill={signed > 0.5 ? '#1f8a48' : '#2a6ae8'} />
      <text x={0} y={362} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={38} fill="#fff">{signed > 0.5 ? 'APPROVED ✓' : 'AGREE & PAY'}</text>
    </g>
  </g>
);

/** 1-star review notification card. */
export const ReviewCard: React.FC<{y: number; o?: number}> = ({y, o = 1}) => (
  <g opacity={o} transform={`translate(0 ${y})`}>
    <rect x={-230} y={0} width={460} height={170} rx={22} fill="#ffffff" stroke={OUT} strokeWidth={3} />
    <text x={-200} y={46} fontFamily={SUB_FONT} fontWeight={800} fontSize={22} fill="#7a7480">New review · Galaxy Lamp</text>
    <text x={-200} y={92} fontFamily={SUB_FONT} fontWeight={800} fontSize={34} fill="#e8a93a">★<tspan fill="#d6d2da">★★★★</tspan></text>
    <text x={-200} y={140} fontFamily={SUB_FONT} fontWeight={700} fontSize={28} fill="#16111a">“broke in 2 days.”</text>
  </g>
);

/** Contacts: "invite all" for the affiliate link. hover 0..1 = thumb over the button; del 0..1 */
export const ContactsScreen: React.FC<{hover: number; del: number}> = ({hover, del}) => {
  const names = [
    ['Rosa (bakery)', '#c9b6e4'],
    ['Mum', '#e8a0a0'],
    ['Theo', '#8fc0e8'],
    ['Priya', '#f2c14e'],
    ['Ben', '#8fd19e'],
    ['Coach Dee', '#e8795a'],
  ];
  return (
    <g>
      <rect x={-246} y={-476} width={492} height={952} rx={44} fill="#f6f6f9" />
      <text x={-210} y={-380} fontFamily={SUB_FONT} fontWeight={800} fontSize={30} fill="#16111a">Share your link</text>
      <text x={-210} y={-344} fontFamily={SUB_FONT} fontWeight={600} fontSize={20} fill="#7a7480">earn 40% on every sign-up</text>
      {names.map(([n, c], i) => (
        <g key={n}>
          <circle cx={-182} cy={-270 + i * 76} r={26} fill={c} stroke={OUT} strokeWidth={3} />
          <text x={-140} y={-260 + i * 76} fontFamily={SUB_FONT} fontWeight={700} fontSize={28} fill="#16111a">{n}</text>
          <circle cx={196} cy={-270 + i * 76} r={16} fill="#2a6ae8" />
          <path d={`M 188 ${-270 + i * 76} l 6 6 l 10 -12`} stroke="#fff" strokeWidth={4} fill="none" />
        </g>
      ))}
      <rect x={-210} y={210} width={420} height={96} rx={48} fill={del > 0.5 ? '#9aa0ac' : '#ffcf4a'} transform={`scale(${1 + hover * 0.03})`} />
      <text x={0} y={270} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={30} fill="#16111a">{del > 0.5 ? 'CANCELLED' : 'SEND INVITE TO ALL (48)'}</text>
      <rect x={-210} y={330} width={420} height={80} rx={40} fill={del > 0.5 ? '#e03a3a' : '#ffffff'} stroke="#e03a3a" strokeWidth={4} />
      <text x={0} y={382} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={28} fill={del > 0.5 ? '#fff' : '#e03a3a'}>{del > 0.5 ? 'DELETED ✓' : 'DELETE EMAIL'}</text>
    </g>
  );
};

/** DAY 1 checklist. n = items ticked (fractions animate the tick). */
export const PlanScreen: React.FC<{n: number}> = ({n}) => {
  const items = ['Call the lender: payment plan', 'Cancel INNER CIRCLE', 'Leave ACCELERATOR FAMILY', 'Unfollow kade.maxx', 'Never borrow for a course'];
  return (
    <g>
      <rect x={-246} y={-476} width={492} height={952} rx={44} fill="#fbf8f0" />
      <text x={-210} y={-370} fontFamily={HAND_FONT} fontWeight={700} fontSize={44} fill="#16111a">DAY 1 – getting out</text>
      {items.map((it, i) => {
        const k = Math.max(0, Math.min(1, n - i));
        return (
          <g key={it}>
            <rect x={-210} y={-300 + i * 120} width={52} height={52} rx={10} fill="#fff" stroke={OUT} strokeWidth={4} />
            {k > 0 && <path d={`M -200 ${-274 + i * 120} l 16 18 l 30 -36`} stroke="#1f8a48" strokeWidth={8} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} />}
            <text x={-140} y={-262 + i * 120} fontFamily={HAND_FONT} fontWeight={700} fontSize={Math.min(32, 720 / it.length)} fill={i === 4 ? '#b3121f' : '#2a2433'}>{it}</text>
          </g>
        );
      })}
    </g>
  );
};

/** Recording a video (selfie camera): Finn's face in the viewfinder + the caption he typed. */
export const RecordScreen: React.FC<{frame: number; t: number}> = ({frame, t}) => (
  <g>
    <defs>
      <clipPath id="rec-clip">
        <rect x={-246} y={-476} width={492} height={952} rx={44} />
      </clipPath>
    </defs>
    <g clipPath="url(#rec-clip)">
      <rect x={-246} y={-476} width={492} height={952} fill="#e9d6b8" />
      <rect x={-246} y={-476} width={492} height={300} fill="#f4e4c8" />
      <rect x={-200} y={-420} width={160} height={200} fill="#c9b6e4" opacity={0.5} />
      <Finn uid="rec-f" frame={frame} x={0} y={560} s={1.25} mood="hopeful" talk={Math.max(0, Math.sin(frame / 3.3)) * 0.5} look={{x: 0, y: 0}} arms={[{a: 14}, {a: 14}]} noPack blinkSeed={8} />
      <rect x={-246} y={170} width={492} height={160} fill="#000" opacity={0.55} />
      <text x={0} y={220} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={26} fill="#fff">I lost $7,400 to a course.</text>
      <text x={0} y={262} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={26} fill="#fff">Here’s everything I learned.</text>
      <text x={0} y={304} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={30} fill="#ffcf4a">FREE.</text>
      <circle cx={0} cy={410} r={44} fill="#fff" />
      <circle cx={0} cy={410} r={34} fill="#ff3b30" opacity={0.6 + 0.4 * Math.abs(Math.sin(frame / 8))} />
      <rect x={-226} y={-450} width={120} height={40} rx={8} fill="#000" opacity={0.5} />
      <circle cx={-200} cy={-430} r={9} fill="#ff3b30" opacity={Math.floor(frame / 12) % 2 ? 1 : 0.3} />
      <text x={-184} y={-421} fontFamily={SUB_FONT} fontWeight={700} fontSize={22} fill="#fff">{`0:${String(Math.min(59, Math.floor(t / 30))).padStart(2, '0')}`}</text>
    </g>
  </g>
);

/** Kind comments under Finn's free video. n = how many shown. */
export const KindComments: React.FC<{n: number}> = ({n}) => {
  const list = [
    ['maya_t', 'thank you. I almost bought the same one.'],
    ['joe.b', 'nobody ever posts this part.'],
    ['ana_r', 'sending this to my brother'],
    ['kev', 'started my emergency fund today'],
    ['li.m', 'the timer thing… I checked. it resets.'],
  ];
  return (
    <g>
      <rect x={-246} y={-476} width={492} height={952} rx={44} fill="#f6f6f9" />
      <rect x={-246} y={-476} width={492} height={300} fill="#e9d6b8" />
      <text x={0} y={-320} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={26} fill="#16111a">What a $7,400 course taught me</text>
      <text x={0} y={-284} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={600} fontSize={20} fill="#7a7480">finn_s · free</text>
      <text x={-210} y={-130} fontFamily={SUB_FONT} fontWeight={800} fontSize={24} fill="#16111a">Comments</text>
      {list.slice(0, Math.floor(n)).map(([u, c], i) => (
        <g key={u}>
          <circle cx={-196} cy={-70 + i * 100} r={22} fill={['#8fc0e8', '#f2c14e', '#e8a0a0', '#8fd19e', '#c9b6e4'][i]} />
          <text x={-162} y={-76 + i * 100} fontFamily={SUB_FONT} fontWeight={800} fontSize={20} fill="#7a7480">{u}</text>
          <text x={-162} y={-46 + i * 100} fontFamily={SUB_FONT} fontWeight={600} fontSize={Math.min(22, 760 / c.length)} fill="#16111a">{c}</text>
        </g>
      ))}
    </g>
  );
};

// ───────────────────────── sets ─────────────────────────
/** Galaxy lamp: dome full of stars. */
export const GalaxyLamp: React.FC<{x: number; y: number; s?: number; on?: number; broken?: boolean; frame?: number}> = ({x, y, s = 1, on = 1, broken, frame = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {on > 0 && <Glow x={0} y={-70} r={140} color="#b07aff" o={0.4 * on} id={`gl-${Math.round(x)}-${Math.round(y)}`} />}
    <path d="M -70 -10 Q -80 -140 0 -150 Q 80 -140 70 -10 Z" fill="#3a2a7a" stroke={OUT} strokeWidth={5} />
    {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={-40 + rnd(i) * 80} cy={-120 + rnd(i + 9) * 100} r={4 + rnd(i + 4) * 4} fill="#fff6c0" opacity={on * (0.6 + 0.4 * Math.sin(frame / 6 + i))} />)}
    <rect x={-80} y={-14} width={160} height={30} rx={8} fill="#2a2433" stroke={OUT} strokeWidth={5} />
    {broken && <path d="M -30 -140 L -10 -90 L -40 -60 L -6 -20" stroke="#fff" strokeWidth={4} fill="none" />}
  </g>
);

/** Cardboard box (stacked stock). */
export const Box: React.FC<{x: number; y: number; w?: number; h?: number; label?: string; rot?: number}> = ({x, y, w = 200, h = 150, label = 'GALAXY LAMP ×24', rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={-w / 2} y={-h} width={w} height={h} fill="#c8955a" stroke={OUT} strokeWidth={6} />
    <path d={`M ${-w / 2} ${-h + 24} L ${w / 2} ${-h + 24}`} stroke={OUT} strokeWidth={4} opacity={0.5} />
    <rect x={-14} y={-h} width={28} height={h} fill="#e0c08a" opacity={0.7} />
    <text x={0} y={-h / 2 + 12} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={Math.min(34, (w * 1.3) / label.length + 6)} fill="#5a3a1a">{label}</text>
  </g>
);

/** Finn's small room at night: desk + laptop (left), bed (right). boxes 0..1 piles of stock. */
export const DeskRoom: React.FC<{frame: number; boxes?: number; night?: boolean; screen?: React.ReactNode}> = ({frame, boxes = 0, night = true, screen}) => (
  <g>
    <rect x={-400} y={-300} width={2720} height={1300} fill={night ? '#1e1b28' : '#e6dcc8'} />
    <rect x={-400} y={880} width={2720} height={300} fill={night ? '#141219' : '#b29a7a'} />
    {/* window */}
    <g transform="translate(1560 360)">
      <rect x={-160} y={-190} width={320} height={340} fill={night ? '#22304e' : '#bfe0f4'} stroke={OUT} strokeWidth={8} />
      {night && <circle cx={60} cy={-90} r={36} fill="#e8ecf6" opacity={0.8} />}
      <path d="M 0 -190 L 0 150 M -160 -20 L 160 -20" stroke={OUT} strokeWidth={8} />
    </g>
    {/* motivational poster */}
    <rect x={900} y={190} width={260} height={180} fill="#16111a" stroke={OUT} strokeWidth={6} />
    <text x={1030} y={260} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={40} fill="#ffcf4a">HUSTLE</text>
    <text x={1030} y={310} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={30} fill="#fff">SLEEP IS FOR LATER</text>
    {/* desk */}
    <rect x={380} y={680} width={720} height={30} rx={6} fill={night ? '#4a3a30' : '#8a6a4a'} stroke={OUT} strokeWidth={6} />
    <rect x={410} y={710} width={30} height={195} fill={night ? '#3a2c24' : '#6a4f38'} stroke={OUT} strokeWidth={5} />
    <rect x={1040} y={710} width={30} height={195} fill={night ? '#3a2c24' : '#6a4f38'} stroke={OUT} strokeWidth={5} />
    {/* laptop (screen = 1920 space scaled into 300×190) */}
    <g transform="translate(620 680)">
      <rect x={-170} y={-216} width={340} height={210} rx={10} fill="#1a1a22" stroke={OUT} strokeWidth={6} />
      <defs>
        <clipPath id="dr-lap">
          <rect x={-154} y={-200} width={308} height={180} />
        </clipPath>
      </defs>
      <g clipPath="url(#dr-lap)">
        <rect x={-154} y={-200} width={308} height={180} fill="#0e1830" />
        {screen && <g transform={`translate(-154 -200) scale(${308 / 1920})`}>{screen}</g>}
      </g>
      <path d="M -200 0 L 200 0 L 180 -8 L -180 -8 Z" fill="#3a3a44" stroke={OUT} strokeWidth={5} />
      <Glow x={0} y={-80} r={360} color="#7fb0ff" o={night ? 0.22 : 0.05} id="dr-lg" />
    </g>
    {/* chair back */}
    {/* bed */}
    <g transform="translate(1500 905)">
      <rect x={-320} y={-160} width={640} height={100} rx={20} fill={night ? '#3c4466' : '#6a7aa8'} stroke={OUT} strokeWidth={7} />
      <rect x={-320} y={-190} width={640} height={46} rx={18} fill={night ? '#5a6488' : '#8a9ac8'} stroke={OUT} strokeWidth={6} />
      <rect x={-340} y={-60} width={30} height={60} fill="#4a3a30" stroke={OUT} strokeWidth={5} />
      <rect x={310} y={-60} width={30} height={60} fill="#4a3a30" stroke={OUT} strokeWidth={5} />
    </g>
    {/* stock boxes pile up */}
    {[
      [1220, 905, 0],
      [1420, 905, 0.15],
      [1620, 905, 0.3],
      [1320, 755, 0.45],
      [1520, 755, 0.6],
      [1820, 905, 0.7],
      [1420, 605, 0.8],
      [-60, 905, 0.85],
      [140, 905, 0.9],
      [40, 755, 0.95],
    ].map(([bx, by, at], i) => (boxes > (at as number) ? <Box key={i} x={bx as number} y={by as number} rot={(rnd(i) - 0.5) * 4} /> : null))}
    {night && <rect x={-400} y={-300} width={2720} height={1300} fill="#000" opacity={0.16 + 0.02 * Math.sin(frame / 40)} />}
  </g>
);

/** Coffee shop at closing: counter, espresso machine, chairs on tables, big window → street → Rosa's bakery. */
export const Cafe: React.FC<{frame: number; rosa?: number}> = ({frame, rosa = 1}) => (
  <g>
    <rect x={-400} y={-300} width={2720} height={1300} fill="#2a2228" />
    <rect x={-400} y={880} width={2720} height={300} fill="#3a2c2a" />
    {Array.from({length: 18}).map((_, i) => <rect key={i} x={-400 + i * 160} y={880} width={2} height={300} fill="#2a1e1c" />)}
    {/* big window to the street */}
    <g>
      <rect x={760} y={120} width={1100} height={600} fill="#101626" stroke={OUT} strokeWidth={10} />
      <defs>
        <clipPath id="cf-win">
          <rect x={760} y={120} width={1100} height={600} />
        </clipPath>
      </defs>
      <g clipPath="url(#cf-win)">
        <rect x={760} y={560} width={1100} height={160} fill="#1a1c24" />
        {/* the bakery across the street */}
        <rect x={1060} y={230} width={560} height={360} fill="#4a3a34" stroke={OUT} strokeWidth={6} />
        <rect x={1040} y={210} width={600} height={50} fill="#e8795a" stroke={OUT} strokeWidth={5} />
        <text x={1340} y={248} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={40} fill="#fff4e0" letterSpacing={6}>ROSA'S BAKERY</text>
        <rect x={1110} y={300} width={460} height={240} fill="#ffd890" stroke={OUT} strokeWidth={5} />
        <Glow x={1340} y={420} r={360} color="#ffcf7a" o={0.5} id="cf-bk" />
        {rosa > 0 && (
          <g opacity={rosa}>
            <Rosa frame={frame} x={1300} y={640} s={0.42} mood="smile" arms={[{a: 60 + Math.sin(frame / 5) * 20, len: 80, bend: 30}, {a: 60 - Math.sin(frame / 5) * 20, len: 80, bend: 30}]} look={{x: 0, y: 0.5}} blinkSeed={5} />
            <rect x={1170} y={520} width={300} height={24} fill="#8a6a4a" stroke={OUT} strokeWidth={4} />
            <ellipse cx={1300} cy={514} rx={50} ry={16} fill="#f4e4c8" stroke={OUT} strokeWidth={3} />
          </g>
        )}
        <rect x={760} y={120} width={1100} height={600} fill="#7fa8ff" opacity={0.06} />
        <path d="M 820 160 L 960 700" stroke="#fff" strokeWidth={30} opacity={0.04} />
      </g>
      <path d="M 1310 120 L 1310 720" stroke={OUT} strokeWidth={8} />
      <text x={980} y={200} fontFamily={HAND_FONT} fontWeight={700} fontSize={40} fill="#e8e2d6" opacity={0.5}>CLOSED</text>
    </g>
    {/* counter + espresso machine */}
    <rect x={-300} y={620} width={980} height={40} fill="#6a4a3a" stroke={OUT} strokeWidth={6} />
    <rect x={-280} y={660} width={940} height={245} fill="#4a3428" stroke={OUT} strokeWidth={6} />
    <rect x={-120} y={470} width={260} height={150} rx={14} fill="#b8bcc6" stroke={OUT} strokeWidth={6} />
    <rect x={-90} y={560} width={60} height={30} fill="#2a2433" />
    <rect x={40} y={560} width={60} height={30} fill="#2a2433" />
    {/* tip jar */}
    <g transform="translate(400 620)">
      <rect x={-50} y={-110} width={100} height={110} rx={16} fill="#cfe6f0" opacity={0.5} stroke={OUT} strokeWidth={5} />
      <rect x={-44} y={-34} width={88} height={30} rx={8} fill="#6fbf73" />
      <rect x={-40} y={-90} width={80} height={36} rx={6} fill="#fffaf0" stroke={OUT} strokeWidth={3} />
      <text x={0} y={-64} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={24} fill="#2a2433">TIPS</text>
    </g>
    {/* chairs upside-down on a table */}
    <g transform="translate(1900 905)">
      <rect x={-180} y={-250} width={360} height={24} fill="#6a4a3a" stroke={OUT} strokeWidth={5} />
      <rect x={-20} y={-226} width={40} height={226} fill="#5a3e30" stroke={OUT} strokeWidth={5} />
    </g>
    {/* hanging lamps */}
    {[100, 500].map((lx) => (
      <g key={lx}>
        <path d={`M ${lx} -300 L ${lx} 250`} stroke="#1a1418" strokeWidth={4} />
        <path d={`M ${lx - 60} 300 L ${lx + 60} 300 L ${lx + 30} 250 L ${lx - 30} 250 Z`} fill="#3a3038" stroke={OUT} strokeWidth={4} />
        <Glow x={lx} y={340} r={300} color="#ffcf8a" o={0.25} id={`cf-l${lx}`} />
      </g>
    ))}
    <rect x={-400} y={-300} width={2720} height={1300} fill="#000" opacity={0.12} />
  </g>
);

/** Mop held in the right hand. */
export const Mop: React.FC = () => (
  <g transform="rotate(-8)">
    <rect x={-6} y={-160} width={12} height={320} fill="#b08a5a" stroke={OUT} strokeWidth={4} />
    <path d="M -50 160 L 50 160 L 60 220 L -60 220 Z" fill="#d8d4cc" stroke={OUT} strokeWidth={5} />
    {[-40, -20, 0, 20, 40].map((mx) => <path key={mx} d={`M ${mx} 220 L ${mx + 4} 250`} stroke="#c8c2b6" strokeWidth={8} strokeLinecap="round" />)}
  </g>
);

/** Bathroom mirror at 5 AM with written affirmations. write 0..3 */
export const MirrorWall: React.FC<{frame: number; write: number}> = ({write}) => (
  <g>
    <rect x={-400} y={-300} width={2720} height={1300} fill="#cfd8dc" />
    {Array.from({length: 26}).map((_, i) => <path key={i} d={`M ${-400 + i * 110} -300 L ${-400 + i * 110} 1000`} stroke="#b8c4c8" strokeWidth={3} />)}
    <rect x={-400} y={880} width={2720} height={300} fill="#8a9aa0" />
    <rect x={560} y={120} width={800} height={560} rx={20} fill="#9fb8c4" stroke={OUT} strokeWidth={10} />
    <path d="M 620 180 L 760 620" stroke="#fff" strokeWidth={40} opacity={0.18} />
    {['I AM A CEO', 'MONEY FLOWS TO ME', 'NO DAYS OFF'].map((l, i) => {
      const k = Math.max(0, Math.min(1, write - i));
      return (
        <text key={l} x={620} y={240 + i * 90} fontFamily={HAND_FONT} fontWeight={700} fontSize={64} fill="#d01e2a" opacity={k > 0 ? 1 : 0} style={{clipPath: `inset(0 ${(1 - k) * 100}% 0 0)`}}>
          {l}
        </text>
      );
    })}
    <rect x={600} y={700} width={720} height={60} rx={10} fill="#f4f6f8" stroke={OUT} strokeWidth={6} />
    <rect x={640} y={760} width={640} height={150} fill="#e4e8ec" stroke={OUT} strokeWidth={6} />
  </g>
);

/** Street with a car-rental lot (twist): the same gold car behind a fence, "RENT BY THE HOUR". */
export const RentalLot: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <rect x={-400} y={-300} width={2720} height={1300} fill="#3a4a6a" />
    <rect x={-400} y={-300} width={2720} height={700} fill="#5a6a8a" />
    {/* buildings */}
    {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-300 + i * 420} y={60 + (i % 2) * 70} width={360} height={560} fill={['#4a4a5e', '#545068', '#3e4458'][i % 3]} stroke={OUT} strokeWidth={6} />)}
    <rect x={-400} y={620} width={2720} height={290} fill="#5a5a66" />
    <rect x={-400} y={880} width={2720} height={300} fill="#8a8a94" />
    {/* lot sign */}
    <g transform="translate(560 300)">
      <rect x={-10} y={0} width={20} height={320} fill="#2a2a33" />
      <rect x={-300} y={-160} width={600} height={170} rx={10} fill="#ffcf4a" stroke={OUT} strokeWidth={7} />
      <text x={0} y={-100} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={52} fill="#16111a" letterSpacing={4}>MAXX RENTALS</text>
      <text x={0} y={-50} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={30} fill="#b3121f">RENT BY THE HOUR</text>
      <text x={0} y={-10} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={700} fontSize={24} fill="#16111a">PHOTO SHOOTS WELCOME</text>
    </g>
    <SportsCar x={1240} y={860} s={1.2} glow={0.4} />
    {/* price tag on the windshield */}
    <g transform="translate(1290 690) rotate(-6)">
      <rect x={-80} y={-34} width={160} height={68} rx={8} fill="#fff" stroke={OUT} strokeWidth={5} />
      <text x={0} y={12} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={42} fill="#16111a">$89/HR</text>
    </g>
    {/* chain-link fence */}
    <g opacity={0.8}>
      {Array.from({length: 30}).map((_, i) => (
        <path key={i} d={`M ${760 + i * 40} 640 L ${800 + i * 40} 880 M ${800 + i * 40} 640 L ${760 + i * 40} 880`} stroke="#c8ccd4" strokeWidth={3} opacity={0.6} />
      ))}
      <rect x={760} y={630} width={1200} height={10} fill="#9aa0ac" />
    </g>
    <rect x={-400} y={-300} width={2720} height={1300} fill="#1a2240" opacity={0.15 + 0.02 * Math.sin(frame / 30)} />
  </g>
);

/** Weekend market stall: lamps for $5. */
export const MarketStall: React.FC<{frame: number; sold?: number}> = ({frame, sold = 0}) => (
  <g>
    <rect x={-400} y={-300} width={2720} height={1300} fill="#bfe0f4" />
    <rect x={-400} y={560} width={2720} height={360} fill="#9ac88a" />
    <rect x={-400} y={880} width={2720} height={300} fill="#c8b89a" />
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(${-100 + i * 1000} 640)`}>
        <path d="M -200 -260 L 200 -260 L 240 -180 L -240 -180 Z" fill={['#e8795a', '#2a9d8f', '#e8c24e'][i]} stroke={OUT} strokeWidth={6} />
      </g>
    ))}
    {/* Finn's stall */}
    <g transform="translate(960 0)">
      <path d="M -420 160 L 420 160 L 470 280 L -470 280 Z" fill="#f4f1ea" stroke={OUT} strokeWidth={7} />
      {[-360, -200, -40, 120, 280].map((sx, i) => <path key={sx} d={`M ${sx} 160 L ${sx + 80} 160 L ${sx + 92} 280 L ${sx - 12} 280 Z`} fill="#d8584e" opacity={i % 2 ? 0 : 1} />)}
      <rect x={-12} y={280} width={24} height={460} fill="#8a6a4a" stroke={OUT} strokeWidth={5} transform="translate(-440 0)" />
      <rect x={-12} y={280} width={24} height={460} fill="#8a6a4a" stroke={OUT} strokeWidth={5} transform="translate(440 0)" />
      <rect x={-480} y={700} width={960} height={36} fill="#8a6a4a" stroke={OUT} strokeWidth={6} />
      <rect x={-460} y={736} width={920} height={170} fill="#6a4f38" stroke={OUT} strokeWidth={6} />
      {[-360, -220, -80, 60, 200, 340].map((lx, i) => (rnd(i + 3) < 1 - sold ? <GalaxyLamp key={lx} x={lx} y={700} s={0.7} frame={frame} on={0.7} /> : null))}
      <g transform="translate(-250 400) rotate(-3) scale(0.85)">
        <rect x={-150} y={-60} width={300} height={120} fill="#fffaf0" stroke={OUT} strokeWidth={6} />
        <text x={0} y={-6} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={44} fill="#16111a">LAMPS $5</text>
        <text x={0} y={40} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={28} fill="#2a2433">(they work… mostly)</text>
      </g>
    </g>
    <BookPerson x={360} y={905} s={0.85} color="#4e7fd8" frame={frame} facing={1} mood="happy" arm={60} />
    <BookPerson x={1650} y={905} s={0.8} color="#e8a93a" frame={frame} facing={-1} mood="neutral" />
  </g>
);

/** Bakery interior: oven glow, bread racks, flour table. clock text on the wall. */
export const Bakery: React.FC<{frame: number; clock?: string; dawn?: number}> = ({frame, clock = '6:00', dawn = 0.5}) => (
  <g>
    <rect x={-400} y={-300} width={2720} height={1300} fill="#e8d6b8" />
    <rect x={-400} y={880} width={2720} height={300} fill="#a8865e" />
    {Array.from({length: 22}).map((_, i) => <rect key={i} x={-400 + i * 130} y={-300} width={4} height={1180} fill="#d8c4a2" />)}
    {/* oven */}
    <g transform="translate(320 905)">
      <rect x={-260} y={-620} width={520} height={620} rx={20} fill="#6a6470" stroke={OUT} strokeWidth={8} />
      <rect x={-200} y={-500} width={400} height={240} rx={16} fill="#2a1a14" stroke={OUT} strokeWidth={6} />
      <rect x={-180} y={-480} width={360} height={200} rx={12} fill="#ff8a3a" opacity={0.75 + 0.15 * Math.sin(frame / 7)} />
      {[-110, 0, 110].map((bx) => <ellipse key={bx} cx={bx} cy={-330} rx={44} ry={20} fill="#c88a3a" stroke={OUT} strokeWidth={4} />)}
      <Glow x={0} y={-380} r={420} color="#ffa040" o={0.35} id="bk-ov" />
    </g>
    {/* bread rack */}
    <g transform="translate(1660 905)">
      <rect x={-200} y={-600} width={20} height={600} fill="#6a5040" />
      <rect x={180} y={-600} width={20} height={600} fill="#6a5040" />
      {[0, 1, 2, 3].map((r) => (
        <g key={r}>
          <rect x={-200} y={-540 + r * 140} width={400} height={14} fill="#8a6a4a" stroke={OUT} strokeWidth={4} />
          {[-140, -50, 40, 130].map((bx, i) => <ellipse key={bx} cx={bx} cy={-560 + r * 140} rx={40} ry={22} fill={['#d8a050', '#c88a3a', '#e8b868'][(i + r) % 3]} stroke={OUT} strokeWidth={4} />)}
        </g>
      ))}
    </g>
    {/* window with dawn */}
    <rect x={820} y={120} width={420} height={300} fill={interpolate(dawn, [0, 1], [0, 1]) > 0.5 ? '#ffd8a0' : '#3a4a7a'} stroke={OUT} strokeWidth={8} />
    <Glow x={1030} y={270} r={260} color="#ffcf8a" o={0.5 * dawn} id="bk-dw" />
    <path d="M 1030 120 L 1030 420 M 820 270 L 1240 270" stroke={OUT} strokeWidth={7} />
    {/* wall clock */}
    <g transform="translate(1400 190)">
      <rect x={-90} y={-46} width={180} height={92} rx={14} fill="#16111a" stroke={OUT} strokeWidth={6} />
      <text x={0} y={24} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={64} fill="#ffcf4a">{clock}</text>
    </g>
  </g>
);
/** Flour table in front (hides legs). */
export const BakeTable: React.FC<{x: number; w?: number; dough?: number; cake?: number; frame: number}> = ({x, w = 900, dough = 1, cake = 0, frame}) => (
  <g>
    <rect x={x - w / 2} y={735} width={w} height={36} rx={8} fill="#c8a878" stroke={OUT} strokeWidth={7} />
    <rect x={x - w / 2 + 30} y={771} width={w - 60} height={150} fill="#8a6a4a" stroke={OUT} strokeWidth={6} />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => <circle key={i} cx={x - w / 2 + 80 + rnd(i) * (w - 160)} cy={730} r={6 + rnd(i + 2) * 8} fill="#fffaf0" opacity={0.7} />)}
    {dough > 0 && <ellipse cx={x} cy={722 + Math.sin(frame / 5) * 2} rx={110 * (1 + 0.06 * Math.sin(frame / 5))} ry={34} fill="#f4e4c8" stroke={OUT} strokeWidth={5} opacity={dough} />}
    {cake > 0 && (
      <g transform={`translate(${x} 735)`} opacity={cake}>
        <rect x={-110} y={-130} width={220} height={130} rx={12} fill="#f4b8c8" stroke={OUT} strokeWidth={6} />
        <path d="M -110 -120 Q -80 -96 -55 -120 Q -28 -96 0 -120 Q 28 -96 55 -120 Q 80 -96 110 -120" stroke="#fff" strokeWidth={10} fill="none" />
        {[-60, 0, 60].map((cx) => <circle key={cx} cx={cx} cy={-140} r={14} fill="#d8584e" stroke={OUT} strokeWidth={4} />)}
        <text x={0} y={-40} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={30} fill="#fff">HAPPY 8th</text>
      </g>
    )}
  </g>
);

/** Bakery shop front at sunrise (outside). Window glass shows a reflection layer. */
export const BakeryFront: React.FC<{frame: number; refl?: React.ReactNode}> = ({refl}) => (
  <g>
    <defs>
      <linearGradient id="bf-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#f6c48a" />
        <stop offset="1" stopColor="#fbe6c4" />
      </linearGradient>
    </defs>
    <rect x={-400} y={-300} width={2720} height={1300} fill="url(#bf-sky)" />
    <rect x={260} y={40} width={1400} height={845} fill="#c8876a" stroke={OUT} strokeWidth={8} />
    <rect x={220} y={60} width={1480} height={100} fill="#e8795a" stroke={OUT} strokeWidth={7} />
    <text x={960} y={135} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={70} fill="#fff4e0" letterSpacing={10}>ROSA'S BAKERY</text>
    <rect x={360} y={230} width={900} height={520} fill="#ffd890" stroke={OUT} strokeWidth={8} />
    <defs>
      <clipPath id="bf-glass">
        <rect x={360} y={230} width={900} height={520} />
      </clipPath>
    </defs>
    <g clipPath="url(#bf-glass)">
      {[0, 1, 2].map((r) => [0, 1, 2, 3, 4].map((i) => <ellipse key={`${r}-${i}`} cx={460 + i * 170} cy={380 + r * 140} rx={56} ry={26} fill={['#d8a050', '#c88a3a', '#e8b868'][(i + r) % 3]} stroke={OUT} strokeWidth={4} />))}
      {refl}
      <path d="M 420 260 L 640 740" stroke="#fff" strokeWidth={50} opacity={0.2} />
    </g>
    <rect x={1320} y={300} width={240} height={585} fill="#6a3e2a" stroke={OUT} strokeWidth={8} />
    <rect x={1350} y={340} width={180} height={200} fill="#ffd890" stroke={OUT} strokeWidth={5} />
    <text x={1440} y={460} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={44} fill="#6a3e2a">OPEN</text>
    <rect x={-400} y={885} width={2720} height={300} fill="#b8a48a" />
    <Glow x={960} y={480} r={700} color="#ffcf8a" o={0.3} id="bf-g" />
  </g>
);

// ───────────────────────── laptop screens (1920×1080 space) ─────────────────────────
/** Course player: module n of 12. */
export const ModuleScreen: React.FC<{n: number; title: string; frame: number}> = ({n, title, frame}) => (
  <g>
    <rect x={0} y={0} width={1920} height={1080} fill="#0c0c12" />
    <rect x={0} y={0} width={1920} height={120} fill="#16111a" />
    <text x={60} y={82} fontFamily={TITLE_FONT} fontSize={64} fill="#ffcf4a" letterSpacing={4}>ACCELERATOR™</text>
    <text x={1860} y={82} textAnchor="end" fontFamily={SUB_FONT} fontWeight={800} fontSize={48} fill="#8a8494">MODULE {n}/12</text>
    <defs>
      <clipPath id={`ms-clip-${n}`}>
        <rect x={160} y={180} width={1152} height={648} />
      </clipPath>
    </defs>
    <g clipPath={`url(#ms-clip-${n})`}>
      <g transform="translate(160 180) scale(0.6)">
        <GuruSet frame={frame} car={false} />
      </g>
    </g>
    <rect x={160} y={180} width={1152} height={648} fill="none" stroke="#ffcf4a" strokeWidth={6} />
    <Shadow uid={`ms-${n}`} frame={frame} x={730} y={860} s={1.05} guru={1} smile={0.8} talk={Math.max(0, Math.sin(frame / 3)) * 0.6} aura={0.4} arms={[{a: 30, len: 140, bend: 30}, {a: 130, len: 150, bend: 30}]} />
    <rect x={160} y={860} width={1152} height={18} rx={9} fill="#2a2433" />
    <rect x={160} y={860} width={1152 * ((n - 1) / 12 + 0.04)} height={18} rx={9} fill="#ffcf4a" />
    <text x={160} y={1010} fontFamily={TITLE_FONT} fontSize={Math.min(96, 2600 / title.length)} fill="#fff">{title}</text>
    <text x={1380} y={260} fontFamily={SUB_FONT} fontWeight={800} fontSize={44} fill="#8a8494">THIS WEEK</text>
    {['MINDSET', 'MORNINGS', 'FAMILY', 'SCALE'].map((m, i) => (
      <text key={m} x={1380} y={460 + i * 90} fontFamily={SUB_FONT} fontWeight={700} fontSize={48} fill={i < n ? '#4ee8a0' : '#5a5664'}>
        {i < n ? '✓ ' : '○ '}
        {m}
      </text>
    ))}
  </g>
);

/** Online store product page: GALAXY LAMP $39 (costs $9). */
export const StoreScreen: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <rect x={0} y={0} width={1920} height={1080} fill="#fbfbfd" />
    <rect x={0} y={0} width={1920} height={120} fill="#16111a" />
    <text x={60} y={84} fontFamily={TITLE_FONT} fontSize={64} fill="#fff" letterSpacing={4}>FINN'S COSMIC GOODS</text>
    <rect x={120} y={200} width={760} height={760} rx={30} fill="#1a1238" />
    <GalaxyLamp x={500} y={800} s={2.8} frame={frame} />
    <text x={980} y={330} fontFamily={TITLE_FONT} fontSize={110} fill="#16111a">GALAXY LAMP</text>
    <text x={980} y={480} fontFamily={TITLE_FONT} fontSize={140} fill="#2a9d55">$39</text>
    <text x={980} y={580} fontFamily={SUB_FONT} fontWeight={600} fontSize={44} fill="#8a8494">★★★★★ (0 reviews)</text>
    <rect x={980} y={660} width={700} height={140} rx={70} fill="#2a6ae8" />
    <text x={1330} y={752} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={60} fill="#fff">ADD TO CART</text>
    <g transform="translate(1500 920) rotate(-4)">
      <rect x={-260} y={-60} width={520} height={110} fill="#fff6a8" stroke={OUT} strokeWidth={5} />
      <text x={0} y={10} textAnchor="middle" fontFamily={HAND_FONT} fontWeight={700} fontSize={50} fill="#2a2433">costs me $9 !!</text>
    </g>
  </g>
);

/** Ads dashboard: SPENT climbs red, SALES barely moves. */
export const DashScreen: React.FC<{spent: number; sales: number; p: number}> = ({spent, sales, p}) => (
  <g>
    <rect x={0} y={0} width={1920} height={1080} fill="#f4f5f8" />
    <rect x={0} y={0} width={1920} height={120} fill="#2a6ae8" />
    <text x={60} y={84} fontFamily={TITLE_FONT} fontSize={64} fill="#fff" letterSpacing={4}>ADS MANAGER</text>
    <rect x={100} y={180} width={820} height={260} rx={24} fill="#fff" stroke="#d6d8de" strokeWidth={4} />
    <text x={150} y={260} fontFamily={SUB_FONT} fontWeight={800} fontSize={44} fill="#8a8494">AD SPEND</text>
    <text x={150} y={390} fontFamily={TITLE_FONT} fontSize={130} fill="#d0342c">{money(spent)}</text>
    <rect x={1000} y={180} width={820} height={260} rx={24} fill="#fff" stroke="#d6d8de" strokeWidth={4} />
    <text x={1050} y={260} fontFamily={SUB_FONT} fontWeight={800} fontSize={44} fill="#8a8494">SALES</text>
    <text x={1050} y={390} fontFamily={TITLE_FONT} fontSize={130} fill="#2a9d55">{money(sales)}</text>
    <rect x={100} y={500} width={1720} height={500} rx={24} fill="#fff" stroke="#d6d8de" strokeWidth={4} />
    <path d={`M 180 940 ${Array.from({length: 21}, (_, i) => `L ${180 + i * 78 * Math.min(1, p * 1.05)} ${940 - i * 20 * Math.min(1, p) - Math.sin(i) * 10}`).join(' ')}`} stroke="#d0342c" strokeWidth={12} fill="none" strokeLinejoin="round" />
    <path d={`M 180 950 ${Array.from({length: 21}, (_, i) => `L ${180 + i * 78 * Math.min(1, p * 1.05)} ${950 - (i % 7 === 3 ? 40 : 0) * Math.min(1, p)}`).join(' ')}`} stroke="#2a9d55" strokeWidth={10} fill="none" strokeLinejoin="round" />
  </g>
);

// ───────────────────────── overlays ─────────────────────────
/** STORE counter, top-left: SALES / SPENT. pop = frames since change; which = what just changed. */
export const StoreCounter: React.FC<{sales: number; spent: number; pop?: number; which?: 'sales' | 'spent'; o?: number; top?: number}> = ({sales, spent, pop = 99, which = 'spent', o = 1, top = 56}) => {
  const k = Math.max(0, Math.min(1, 1 - Math.max(0, pop) / 14));
  return (
    <div style={{position: 'absolute', left: 90, top, opacity: o, fontFamily: HAND_FONT, fontWeight: 700, color: '#e4e2dc', textShadow: '0 2px 8px #000', display: 'flex', gap: 40}}>
      <div style={{transform: `scale(${which === 'sales' ? 1 + 0.18 * k : 1})`, transformOrigin: 'left center'}}>
        <div style={{fontSize: 24, letterSpacing: 4, opacity: 0.8}}>SALES</div>
        <div style={{fontSize: 50, color: '#7fe8a8', textShadow: `0 0 ${which === 'sales' ? 18 * k : 0}px rgba(78,232,160,${k}), 0 2px 8px #000`}}>{money(sales)}</div>
      </div>
      <div style={{transform: `scale(${which === 'spent' ? 1 + 0.18 * k : 1})`, transformOrigin: 'left center'}}>
        <div style={{fontSize: 24, letterSpacing: 4, opacity: 0.8}}>SPENT</div>
        <div style={{fontSize: 50, color: spent > 0 ? '#ff6a5a' : '#e4e2dc', textShadow: `0 0 ${which === 'spent' ? 18 * k : 0}px rgba(255,59,48,${k}), 0 2px 8px #000`}}>{money(spent)}</div>
      </div>
    </div>
  );
};

/** Gold coins spilling down – foil peels: they were chocolate. t = frames since impact. */
export const CoinFall: React.FC<{x: number; y: number; t: number; n?: number; floor?: number}> = ({x, y, t, n = 34, floor = 905}) => {
  if (t < 0 || t > 90) return null;
  return (
    <g>
      {Array.from({length: n}).map((_, i) => {
        const a = rnd(i) * Math.PI * 2;
        const v = 5 + rnd(i + 1) * 11;
        const px = x + Math.cos(a) * v * t;
        const py = Math.min(floor - 10, y + Math.sin(a) * v * t * 0.6 + 0.6 * t * t);
        const peeled = t > 40 && rnd(i + 5) > 0.4;
        return (
          <g key={i} transform={`translate(${px} ${py}) rotate(${py >= floor - 10 ? 0 : t * 10 + i * 30}) scale(1 ${py >= floor - 10 ? 0.35 : 0.4 + 0.6 * Math.abs(Math.cos(t / 5 + i))})`} opacity={interpolate(t, [70, 90], [1, 0], clamp)}>
            <circle r={24} fill={peeled ? '#6a3e22' : '#f2c14e'} stroke={OUT} strokeWidth={4} />
            {!peeled && <text x={0} y={10} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={28} fill="#8a6410">$</text>}
          </g>
        );
      })}
    </g>
  );
};

/** Phone-local "ACCELERATOR FAMILY" group chat helpers are reused from fs07's ChatScreen. */
export const SET_SCALE = SCALE_SET;
