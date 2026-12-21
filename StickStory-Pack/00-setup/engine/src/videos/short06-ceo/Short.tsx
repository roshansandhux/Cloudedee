// short06 – "Can a CEO Be Fired From Their Own Company?" (9:16, ~68 s, Hope). Timed from words.json.
// Facts: shareholders elect the board; the board appoints and can remove the CEO (state corporate law, e.g. Delaware DGCL §141/§142);
// a removed CEO keeps their shares; dual-class / super-voting shares (e.g. 10 votes per Class B share) keep founders in control.
// Example maths: 20% of a $1B company = $200M; 20% stake with 10× votes vs 80% with 1× → 200 / 280 = 71.4% of the votes.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, random} from 'remotion';
import {F, ramp, easeOut, easeOutBack, clamp01} from '../../doc/lib';
import {Person} from '../../doc/Person';
import type {PersonLook} from '../../doc/Person';
import {W, sec, Wd, SP, VSvg, Fade} from '../doc02-squid/short1/vkit';
import {makeCaptions, Glow, Motes, Head, Tag, shake, Progress, VignetteV, YEL, INK2} from '../shortkit/sk';
import WORDS from './words.json';

export const SHORT06_DUR = Math.round(68.0 * 30);
const WD = WORDS as Wd[];
const RED = '#ff4d3d', GOLD = '#ffc93c', NAVY = '#1c2a4a', TEAL = '#3fd0b8', GRN = '#45d07a', CREAM = '#fff3dc';
const Captions = makeCaptions(WD, {
  hi: ['chicken', 'garage', 'billion', 'fired', 'possible', 'shares', 'investors', 'restaurants', 'money', 'catch', 'founder', 'owner', 'ceo', 'board', 'directors', 'confidence', 'replace', 'wealthy', 'special', 'voting', 'control', 'forever', 'billion-dollar', 'percent'],
  red: ['fired', 'lose', 'replace', 'catch'],
  brk: ['garage', 'later', 'dollars', 'morning', 'restaurant', 'fired', 'possible', 'company', 'expand', 'investors', 'restaurants', 'money', 'catch', 'founder', 'owner', 'things', 'directors', 'company', 'ceo', 'wait', 'too', 'necessarily', 'job', 'shares', 'wealthy', 'themselves', 'control', 'forever'],
});
const FOUNDER: PersonLook = {hair: 'short', hairColor: '#3a2618', outfit: 'shirt', top: '#e8a33a', bottom: '#2f3646', skin: '#e9b48c'};
const FOUNDER_CEO: PersonLook = {...FOUNDER, outfit: 'suit', top: '#2d3c66', accent: GOLD};
const BOARD: PersonLook[] = [
  {hair: 'bald', outfit: 'suit', top: '#3a3f4a', skin: '#c98e6a', glasses: true, accent: '#b8c2d6'},
  {hair: 'bun', hairColor: '#cfcfd6', outfit: 'suit', top: '#5a2a3a', skin: '#f0c4a4', accent: '#e0b0c0'},
  {hair: 'short', hairColor: '#1e1a18', outfit: 'suit', top: '#1f3a3a', skin: '#8a5a3c', mustache: true, accent: TEAL},
];

// ---------- props ----------
const Chick: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}><ellipse rx={46} ry={40} fill="#fff8e8" stroke={INK2} strokeWidth={6} /><path d="M -10 -42 Q -4 -62 6 -44 Q 14 -62 20 -42" fill={RED} stroke={INK2} strokeWidth={4} />
    <path d="M 40 -6 L 62 2 L 40 10 Z" fill={GOLD} stroke={INK2} strokeWidth={4} /><circle cx={22} cy={-12} r={6} fill={INK2} /><path d="M -20 4 Q -6 22 12 6" fill="none" stroke={INK2} strokeWidth={5} /></g>
);
/** chicken restaurant storefront, base centre at (0,0), ~420 wide */
const Shop: React.FC<{x: number; y: number; s?: number; o?: number; lit?: number}> = ({x, y, s = 1, o = 1, lit = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-210} y={-340} width={420} height={340} fill="#f6e2c4" stroke={INK2} strokeWidth={8} />
    <rect x={-230} y={-410} width={460} height={80} rx={12} fill={RED} stroke={INK2} strokeWidth={8} />
    <text y={-356} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={44} fill={CREAM}>CLUCK &amp; CO.</text>
    {Array.from({length: 7}).map((_, i) => <path key={i} d={`M ${-210 + i * 60} -330 l 60 0 l 0 40 q -30 24 -60 0 Z`} fill={i % 2 ? CREAM : RED} stroke={INK2} strokeWidth={5} />)}
    <rect x={-180} y={-260} width={200} height={170} rx={8} fill={`rgba(255,214,120,${0.35 + 0.5 * lit})`} stroke={INK2} strokeWidth={6} />
    <rect x={60} y={-230} width={110} height={230} rx={6} fill="#8a4a2a" stroke={INK2} strokeWidth={6} /><circle cx={150} cy={-110} r={8} fill={GOLD} />
    <g transform="translate(-80 -176)"><Chick s={0.9} /></g>
  </g>
);
/** donut pie: you = share 0..1 */
const Pie: React.FC<{x: number; y: number; r: number; you: number; label?: boolean}> = ({x, y, r, you, label = true}) => {
  const a = you * Math.PI * 2; const large = you > 0.5 ? 1 : 0; const ex = Math.sin(a) * r, ey = -Math.cos(a) * r;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill="#5b6b8c" stroke={INK2} strokeWidth={10} />
      {you >= 0.999 ? <circle r={r} fill={GOLD} stroke={INK2} strokeWidth={10} /> : you > 0.001 && <path d={`M 0 0 L 0 ${-r} A ${r} ${r} 0 ${large} 1 ${ex} ${ey} Z`} fill={GOLD} stroke={INK2} strokeWidth={10} />}
      {you < 0.999 && Array.from({length: 5}).map((_, i) => { const t = a + (Math.PI * 2 - a) * ((i + 0.5) / 5); return <line key={i} x1={0} y1={0} x2={Math.sin(t) * r} y2={-Math.cos(t) * r} stroke={INK2} strokeWidth={4} opacity={you < 0.95 ? 0.5 : 0} />; })}
      <circle r={r * 0.38} fill={NAVY} stroke={INK2} strokeWidth={8} />
      {label && <text y={22} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={r * 0.26} fill={GOLD}>{Math.round(you * 100)}%</text>}
    </g>
  );
};
const Briefcase: React.FC = () => <g><rect x={-46} y={-30} width={92} height={66} rx={8} fill="#5a3a22" stroke={INK2} strokeWidth={6} /><path d="M -16 -30 v -14 h 32 v 14" fill="none" stroke={INK2} strokeWidth={6} /></g>;
const Cash: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><rect x={-90} y={-44} width={180} height={88} rx={8} fill="#7ed37a" stroke={INK2} strokeWidth={6} /><circle r={28} fill="#5ab85a" stroke={INK2} strokeWidth={4} /><text y={12} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill={INK2}>$</text></g>
);
const Slip: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><rect x={-80} y={-100} width={160} height={200} rx={6} fill="#ffb3c4" stroke={INK2} strokeWidth={6} />{[-50, -20, 10, 40].map((yy) => <rect key={yy} x={-56} y={yy} width={yy === -50 ? 112 : 90} height={12} rx={6} fill="#c87088" />)}</g>
);
/** simple chair / seat head for the board row */
const Head2: React.FC<{x: number; y: number; c: string; skin: string; down?: number; s?: number}> = ({x, y, c, skin, down = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -70 120 Q -70 30 0 30 Q 70 30 70 120 Z" fill={c} stroke={INK2} strokeWidth={6} />
    <circle cy={-10} r={46} fill={skin} stroke={INK2} strokeWidth={6} /><circle cx={-15} cy={-14} r={5} fill={INK2} /><circle cx={15} cy={-14} r={5} fill={INK2} />
    <path d={down > 0.5 ? 'M -14 14 Q 0 4 14 14' : 'M -14 8 Q 0 16 14 8'} fill="none" stroke={INK2} strokeWidth={5} strokeLinecap="round" />
    {down > 0 && <g transform={`translate(0 ${-110}) scale(${down}) rotate(180)`}><Thumb /></g>}
  </g>
);
const Thumb: React.FC = () => <g><rect x={-26} y={-6} width={52} height={50} rx={12} fill="#f3c09a" stroke={INK2} strokeWidth={5} /><rect x={-10} y={-44} width={22} height={44} rx={11} fill="#f3c09a" stroke={INK2} strokeWidth={5} /></g>;
const Card: React.FC<{x: number; y: number; k: number; c: string; title: string; sub: string; icon: React.ReactNode; rot?: number}> = ({x, y, k, c, title, sub, icon, rot = 0}) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}>
    <rect x={-150} y={-200} width={300} height={400} rx={28} fill="#16182a" stroke={c} strokeWidth={8} style={{filter: `drop-shadow(0 0 22px ${c}88)`}} />
    <g transform="translate(0 -60)">{icon}</g>
    <text y={90} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={54} fill={c}>{title}</text>
    <text y={146} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={30} fill="#d8dcea">{sub}</text>
  </g>
);
const Bg: React.FC<{a: string; b: string}> = ({a, b}) => <AbsoluteFill style={{background: `linear-gradient(180deg, ${a}, ${b})`}} />;

// ---------- scenes ----------
const Hook: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const zoom = 1 + f * 0.0012;
  return (
    <Fade d={d} inF={0} outF={4}>
      <Bg a="#2a2230" b="#120e16" />
      <Glow x={540} y={1080} r={700} c="rgba(255,180,90,0.25)" />
      <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom}) translateX(${shake(f, 0, 18, 12)}px)`, transformOrigin: '50% 60%'}}>
        <VSvg>
          <rect x={120} y={560} width={840} height={740} fill="#3b3442" stroke={INK2} strokeWidth={10} />
          {Array.from({length: 6}).map((_, i) => <rect key={i} x={140} y={580 + i * 30} width={800} height={22} fill="#575062" />)}
          <rect x={300} y={1080} width={480} height={30} fill="#8a6a4a" stroke={INK2} strokeWidth={6} /><rect x={320} y={1110} width={16} height={190} fill="#6a5038" /><rect x={744} y={1110} width={16} height={190} fill="#6a5038" />
          <rect x={560} y={980} width={150} height={100} rx={10} fill="#a8b0bc" stroke={INK2} strokeWidth={6} /><path d="M 580 980 q 10 -30 0 -50 M 630 980 q 10 -30 0 -50 M 680 980 q 10 -30 0 -50" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth={6} />
          <g transform="translate(420 1040)"><Chick s={0.8} /></g>
          <rect x={360} y={760} width={360} height={90} rx={12} fill={RED} stroke={INK2} strokeWidth={6} transform="rotate(-4 540 805)" /><text x={540} y={822} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={52} fill={CREAM} transform="rotate(-4 540 805)">CLUCK &amp; CO.</text>
        </VSvg>
        <Person x={250} y={1320} s={0.62} look={FOUNDER} pose="wave" mouth="grin" brow="raise" seed={1} />
      </div>
      <Head at={-10} y={300} size={150} color={RED} glow="rgba(255,77,61,0.7)" rot={-4}>YOU'RE<br />FIRED!</Head>
      <Tag at={r(2.1)} x={540} y={520} c={GOLD}>day 1 · the garage</Tag>
    </Fade>
  );
};
const Growth: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const g = ramp(f, r(3.4), r(5.8), easeOut); const val = Math.round(Math.pow(g, 2.2) * 1e9);
  const shops = [[540, 1200, 1], [250, 1050, 0.55], [830, 1050, 0.55], [130, 920, 0.4], [950, 920, 0.4], [400, 880, 0.35], [680, 880, 0.35]] as const;
  return (
    <Fade d={d} inF={4} outF={4}>
      <Bg a="#3a2a50" b="#ff9a5a" />
      <Motes seed="g6" c="255,230,180" />
      <VSvg>
        <rect x={0} y={1180} width={W} height={760} fill="#2a2030" />
        {shops.slice().reverse().map(([x, y, s], i) => { const idx = shops.length - 1 - i; const k = ramp(f, r(3.3) + idx * 5, r(3.3) + idx * 5 + 10, easeOutBack); return k > 0 ? <Shop key={idx} x={x} y={y} s={s * k} lit={0.5 + 0.5 * Math.sin(f / 6 + idx)} /> : null; })}
      </VSvg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 380, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 112, color: GOLD, WebkitTextStroke: '4px #000', paintOrder: 'stroke fill', textShadow: '0 6px 0 #000, 0 0 40px rgba(255,201,60,0.6)', transform: `scale(${1 + 0.06 * Math.sin(f / 4) * (1 - g)})`}}>${val.toLocaleString('en-US')}</div>
      <Head at={r(3.2)} y={250} size={80}>10 YEARS LATER</Head>
    </Fade>
  );
};
const Fired: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const walk = ramp(f, r(8.0), r(9.8), easeOut); const hit = r(11.1); const hk = ramp(f, hit, hit + 6, easeOutBack);
  const sx = shake(f, hit, 22, 14);
  return (
    <Fade d={d} inF={4} outF={3}>
      <Bg a="#e9e2d4" b="#b8ab96" />
      <div style={{position: 'absolute', inset: 0, transform: `translateX(${sx}px)`}}>
        <VSvg>
          <rect x={0} y={0} width={W} height={1320} fill="#efe6d6" /><rect x={0} y={1320} width={W} height={600} fill="#8a7a66" />
          {[0, 1, 2].map((i) => <rect key={i} x={70 + i * 330} y={260} width={280} height={520} rx={10} fill="#bcd8ea" stroke={INK2} strokeWidth={8} />)}
          <rect x={300} y={820} width={480} height={110} rx={14} fill={RED} stroke={INK2} strokeWidth={8} /><text x={540} y={895} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={58} fill={CREAM}>CLUCK &amp; CO. HQ</text>
        </VSvg>
        <Person x={-120 + walk * 400} y={1560} s={0.72} look={FOUNDER_CEO} pose={f > hit ? 'down' : 'wave'} mouth={f > hit ? 'o' : 'smile'} brow={f > hit ? 'worry' : 'flat'} seed={2} style={{transform: `translateY(${walk < 1 ? -Math.abs(Math.sin(f / 3)) * 14 : 0}px)`}} />
        <Person x={820} y={1560} s={0.72} look={BOARD[0]} pose="give" flip mouth={f > r(10.4) ? 'flat' : 'flat'} brow="flat" talk={f > r(10.4) && f < hit + 6} seed={3} prop={<Slip x={0} y={0} s={0.7} rot={10} />} />
      </div>
      <Tag at={r(7.2)} x={540} y={180} c={GOLD}>one morning…</Tag>
      {hk > 0 && <Head at={hit} y={1100} size={150} color={RED} glow="rgba(255,77,61,0.8)" rot={-6}>YOU'RE<br />FIRED!</Head>}
    </Fade>
  );
};
const How: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#2a1a2e" b="#0c0810" />
      <Glow x={540} y={900} r={600} c="rgba(255,77,61,0.25)" />
      <VSvg>{Array.from({length: 14}).map((_, i) => { const x = 80 + random('q' + i) * 920; const y = ((random('qy' + i) * 1900 + f * (6 + random('qs' + i) * 8)) % 2100) - 100;
        return <text key={i} x={x} y={y} fontFamily={F.head} fontWeight={900} fontSize={60 + random('qz' + i) * 80} fill={i % 3 ? GOLD : RED} opacity={0.5} transform={`rotate(${(random('qr' + i) - 0.5) * 40} ${x} ${y})`}>?</text>; })}</VSvg>
      <Person x={540} y={1900} s={1.35} look={FOUNDER_CEO} pose="down" mouth="o" brow="worry" seed={4} />
      <Head at={r(12.2)} y={330} size={190} color={GOLD} glow="rgba(255,201,60,0.6)">HOW?!</Head>
    </Fade>
  );
};
const Pie100: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const k = ramp(f, r(14.6), r(15.6), easeOutBack); const fill = ramp(f, r(14.6), r(16.3));
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#1a2440" b="#0a0e1a" />
      <Glow x={540} y={820} r={520} c="rgba(255,201,60,0.25)" />
      <VSvg><g transform={`translate(540 820) scale(${k}) rotate(${(1 - k) * -40})`}><Pie x={0} y={0} r={330} you={fill} /></g><g transform="translate(540 1230)" opacity={fill}><Chick s={1.2} /></g></VSvg>
      <Head at={r(14.1)} y={260} size={92}>YOU OWN<br /><span style={{color: GOLD}}>100%</span></Head>
    </Fade>
  );
};
const Investors: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const steps = [r(20.9), r(21.4), r(21.9)]; const you = 1 - steps.reduce((a, s) => a + 0.13 * ramp(f, s, s + 8, easeOut), 0);
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#1d3a3a" b="#0a1414" />
      <VSvg>
        <Pie x={540} y={680} r={240} you={you} />
        {Array.from({length: 6}).map((_, i) => { const t = ramp(f, r(18.8) + i * 3, r(18.8) + i * 3 + 14, easeOut); return t > 0 && f < r(20.6) ? <Cash key={i} x={540 + (i - 2.5) * 70} y={340 + t * 260 + Math.sin(i) * 20} s={0.8} rot={(i - 2.5) * 12} /> : null; })}
      </VSvg>
      {[0, 1, 2].map((i) => { const t = ramp(f, steps[i] - 10, steps[i] + 8, easeOut); return <Person key={i} x={[220, 540, 860][i] * t + (1 - t) * (i === 2 ? 1400 : -300)} y={1380} s={0.42} look={BOARD[i]} pose="hold" prop={<Briefcase />} mouth="grin" seed={5 + i} />; })}
      <Head at={r(18.1)} y={200} size={84}>NEED MONEY<br /><span style={{color: TEAL}}>TO EXPAND</span></Head>
      <Tag at={r(20.6)} x={540} y={390} c={GOLD}>sell shares → get cash</Tag>
    </Fade>
  );
};
const More: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const ph = f < r(23.6) ? 0 : f < r(24.8) ? 1 : 2; const p0 = [r(22.6), r(23.6), r(24.8)][ph]; const k = ramp(f, p0, p0 + 8, easeOutBack);
  const bg = [['#3a1a1a', '#140808'], ['#1a2a3a', '#08101a'], ['#173a22', '#08140c']][ph];
  return (
    <Fade d={d} inF={2} outF={3}>
      <Bg a={bg[0]} b={bg[1]} />
      <VSvg>
        {ph === 0 && <g>{Array.from({length: 12}).map((_, i) => { const kk = ramp(f, p0 + i * 2, p0 + i * 2 + 8, easeOutBack); return <Shop key={i} x={150 + (i % 4) * 260} y={760 + Math.floor(i / 4) * 330} s={0.42 * kk} />; })}</g>}
        {ph === 1 && <g>{Array.from({length: 15}).map((_, i) => { const kk = ramp(f, p0 + i, p0 + i + 8, easeOutBack); const L = BOARD[i % 3]; return <Head2 key={i} x={160 + (i % 5) * 190} y={620 + Math.floor(i / 5) * 260} c={L.top!} skin={L.skin!} s={0.95 * kk} />; })}</g>}
        {ph === 2 && <g>{Array.from({length: 16}).map((_, i) => { const kk = ramp(f, p0 + i, p0 + i + 6, easeOut); return <Cash key={i} x={540 + Math.sin(i * 2.3) * 300} y={1200 - i * 34 - (1 - kk) * 600} s={1.4} rot={Math.sin(i * 1.7) * 16} />; })}</g>}
      </VSvg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 260, textAlign: 'center', transform: `scale(${0.6 + 0.4 * k})`, fontFamily: F.head, fontWeight: 900, fontSize: 110, color: '#fff', WebkitTextStroke: '4px #000', paintOrder: 'stroke fill', textShadow: '0 6px 0 #000'}}>
        MORE<br /><span style={{color: [RED, TEAL, GRN][ph]}}>{['RESTAURANTS', 'INVESTORS', 'MONEY'][ph]}</span>
      </div>
    </Fade>
  );
};
const Twenty: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const you = 0.61 - 0.41 * ramp(f, r(26.2), r(27.9), easeOut); const sh = ramp(f, r(27.4), r(28.2));
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#1a2440" b="#0a0e1a" />
      <Glow x={540} y={820} r={520} c={`rgba(255,77,61,${0.25 * sh})`} />
      <VSvg><Pie x={540} y={840} r={330 - 40 * sh} you={you} /></VSvg>
      <Tag at={r(26.0)} x={300} y={1250} c={GOLD}>YOU</Tag><Tag at={r(26.0)} x={780} y={1250} c="#9fb0d0">INVESTORS 80%</Tag>
      <Head at={r(25.9)} y={240} size={92}>NOW YOU OWN<br /><span style={{color: RED}}>JUST 20%</span></Head>
    </Fade>
  );
};
const Catch: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const ks = [r(30.8), r(32.0), r(33.2)].map((a) => ramp(f, a, a + 10, easeOutBack)); const sp = ramp(f, r(34.3), r(35.3), easeOut);
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#24183a" b="#0c0814" />
      <Motes seed="c6" c="200,180,255" />
      <VSvg>
        <Card x={540 - 330 - sp * 20} y={900 + sp * 40} k={ks[0]} c={GOLD} title="FOUNDER" sub="started it" rot={-6 * sp} icon={<Chick s={1.1} />} />
        <Card x={540} y={900 - sp * 30} k={ks[1]} c={TEAL} title="OWNER" sub="owns shares" icon={<g transform="scale(0.36)"><Pie x={0} y={0} r={200} you={0.2} label={false} /></g>} />
        <Card x={540 + 330 + sp * 20} y={900 + sp * 40} k={ks[2]} c={RED} title="CEO" sub="runs it" rot={6 * sp} icon={<g><rect x={-60} y={-40} width={120} height={80} rx={10} fill="#3a3f5a" stroke={INK2} strokeWidth={6} /><rect x={-70} y={40} width={140} height={20} rx={6} fill="#6a5038" /><text y={14} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={34} fill={GOLD}>BOSS</text></g>} />
      </VSvg>
      <Head at={r(29.3)} out={r(30.5)} y={900} size={150} color={GOLD} glow="rgba(255,201,60,0.6)">THE CATCH</Head>
      <Head at={r(34.3)} y={300} size={96}><span style={{color: GOLD}}>3</span> DIFFERENT<br />THINGS</Head>
    </Fade>
  );
};
const Board: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const sh = ramp(f, r(36.2), r(37.0), easeOut); const ar1 = ramp(f, r(37.4), r(38.0)); const bd = ramp(f, r(37.9), r(38.6), easeOutBack);
  const ar2 = ramp(f, r(40.3), r(40.9)); const ceo = ramp(f, r(40.8), r(41.4), easeOutBack); const pulse = f > r(39.4) && f < r(40.3) ? 0.5 + 0.5 * Math.sin(f / 2) : 0;
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#13213a" b="#070b14" />
      <VSvg>
        {/* CEO chair top */}
        <g transform={`translate(540 420) scale(${ceo})`}><rect x={-90} y={-130} width={180} height={150} rx={30} fill="#7a2a2a" stroke={INK2} strokeWidth={8} /><rect x={-110} y={10} width={220} height={50} rx={14} fill="#5a1f1f" stroke={INK2} strokeWidth={8} /><text y={-40} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={46} fill={GOLD}>CEO</text></g>
        <path d={`M 540 640 L 540 ${640 - 150 * ar2}`} stroke={GOLD} strokeWidth={14} strokeLinecap="round" /><path d={`M 540 1060 L 540 ${1060 - 120 * ar1}`} stroke={TEAL} strokeWidth={14} strokeLinecap="round" />
        {/* board row */}
        <g opacity={bd} transform={`translate(0 ${(1 - bd) * 40})`}><rect x={120} y={760} width={840} height={70} rx={30} fill="#5a3a22" stroke={INK2} strokeWidth={8} style={{filter: pulse ? `drop-shadow(0 0 ${30 * pulse}px ${GOLD})` : undefined}} />
          {[0, 1, 2, 3, 4].map((i) => { const L = BOARD[i % 3]; return <Head2 key={i} x={220 + i * 160} y={680} c={L.top!} skin={L.skin!} s={0.85} />; })}</g>
        {/* shareholders */}
        {Array.from({length: 24}).map((_, i) => { const kk = ramp(f, i * 1.2, i * 1.2 + 8, easeOutBack) * sh; const L = BOARD[i % 3]; return <Head2 key={i} x={100 + (i % 8) * 126} y={1110 + Math.floor(i / 8) * 90 - (i % 2) * 12} c={i % 4 === 0 ? GOLD : '#5b6b8c'} skin={L.skin!} s={0.55 * kk} />; })}
      </VSvg>
      <Tag at={r(36.2)} x={540} y={1395} c="#9fb0d0">SHAREHOLDERS</Tag>
      <Tag at={r(37.4)} x={700} y={1000} c={TEAL}>vote ↑</Tag>
      <Tag at={r(38.0)} x={540} y={895} c={GOLD}>BOARD OF DIRECTORS</Tag>
      <Tag at={r(40.4)} x={720} y={570} c={GOLD}>picks ↑</Tag>
      <Head at={r(39.4)} y={190} size={72}>WHO RUNS IT?<br /><span style={{color: GOLD}}>THE BOARD DECIDES</span></Head>
    </Fade>
  );
};
const Vote: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const conf = 0.9 - 0.8 * ramp(f, r(42.8), r(43.8), easeOut); const sw = ramp(f, r(44.5), r(45.2), easeOutBack); const hit = r(44.5);
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#2a1420" b="#0c0608" />
      <div style={{position: 'absolute', inset: 0, transform: `translateX(${shake(f, hit, 16, 12)}px)`}}>
        <VSvg>
          <text x={120} y={420} fontFamily={F.head} fontWeight={900} fontSize={40} fill="#d8dcea">BOARD CONFIDENCE</text>
          <rect x={120} y={450} width={840} height={70} rx={35} fill="#1a1a24" stroke="#d8dcea" strokeWidth={5} />
          <rect x={128} y={458} width={824 * conf} height={54} rx={27} fill={conf > 0.5 ? GRN : RED} />
          <text x={940} y={500} textAnchor="end" fontFamily={F.head} fontWeight={900} fontSize={38} fill="#fff">{Math.round(conf * 100)}%</text>
          {[0, 1, 2, 3, 4].map((i) => { const L = BOARD[i % 3]; const dn = ramp(f, r(43.3) + i * 4, r(43.3) + i * 4 + 8, easeOutBack); return <Head2 key={i} x={150 + i * 195} y={800} c={L.top!} skin={L.skin!} s={0.9} down={dn} />; })}
          <rect x={60} y={930} width={960} height={70} rx={30} fill="#5a3a22" stroke={INK2} strokeWidth={8} />
          {/* nameplate swap */}
          <g transform="translate(540 1200)"><rect x={-330} y={-80} width={660} height={160} rx={20} fill="#3a2a18" stroke={GOLD} strokeWidth={8} />
            <g opacity={1 - sw}><text y={-6} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={52} fill={GOLD}>CEO: YOU</text></g>
            <g transform={`scale(${sw})`} opacity={sw}><text y={-6} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={52} fill={TEAL}>CEO: SOMEONE NEW</text></g>
            <text y={50} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={30} fill="#d8dcea">chosen by the board</text></g>
        </VSvg>
      </div>
      <Head at={r(42.3)} y={220} size={86}>CONFIDENCE<br /><span style={{color: RED}}>LOST</span></Head>
    </Fade>
  );
};
const Wait: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const k = ramp(f, r(47.4), r(48.0), easeOutBack);
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#1c2a1c" b="#070c07" />
      <Glow x={540} y={1000} r={500} c="rgba(126,211,122,0.25)" />
      <VSvg>{Array.from({length: 14}).map((_, i) => <Cash key={i} x={540 + Math.sin(i * 2.1) * 220} y={1200 - Math.floor(i / 3) * 70} s={1.2} rot={Math.sin(i * 1.3) * 10} />)}
        <text x={540} y={760} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={260 * k} fill={GOLD} stroke="#000" strokeWidth={8} paintOrder="stroke">?</text></VSvg>
      <Head at={r(46.6)} y={260} size={110}>BUT WAIT…</Head>
      <Tag at={r(47.6)} x={540} y={430} c={RED}>lose ALL the money too?</Tag>
    </Fade>
  );
};
const Rich: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const j = ramp(f, r(51.4), r(51.9), easeOutBack); const s2 = ramp(f, r(52.4), r(52.9), easeOutBack); const rich = ramp(f, r(54.3), r(55.0));
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#2a2410" b="#0c0a04" />
      <Glow x={540} y={1100} r={700} c={`rgba(255,201,60,${0.15 + 0.3 * rich})`} />
      <VSvg>{rich > 0 && Array.from({length: 30}).map((_, i) => { const y = ((random('co' + i) * 1900 + (f - r(54.3)) * (10 + random('cs' + i) * 8)) % 2000) - 80; return <circle key={i} cx={random('cx' + i) * W} cy={y} r={20} fill={GOLD} stroke={INK2} strokeWidth={4} opacity={rich} />; })}</VSvg>
      <Person x={540} y={1390} s={0.6} look={FOUNDER} pose="hold" mouth={rich > 0.5 ? 'grin' : 'flat'} brow={rich > 0.5 ? 'raise' : 'flat'} seed={9} prop={<g><rect x={-90} y={-60} width={180} height={110} rx={8} fill="#c8a070" stroke={INK2} strokeWidth={6} /><path d="M -40 -60 q 0 -60 -30 -80 M -10 -60 q 10 -50 30 -70" fill="none" stroke="#3f8a3a" strokeWidth={10} strokeLinecap="round" /></g>} />
      <div style={{position: 'absolute', left: 90, top: 440, width: 900, fontFamily: F.head, fontWeight: 900, fontSize: 76, lineHeight: 1.35, WebkitTextStroke: '3px #000', paintOrder: 'stroke fill', textShadow: '0 5px 0 #000'}}>
        <div style={{opacity: j, transform: `scale(${0.7 + 0.3 * j})`, transformOrigin: 'left', color: '#fff'}}>JOB <span style={{color: RED}}>✗ LOST</span></div>
        <div style={{opacity: s2, transform: `scale(${0.7 + 0.3 * s2})`, transformOrigin: 'left', color: '#fff'}}>SHARES <span style={{color: GRN}}>✓ KEPT</span></div>
        <div style={{opacity: rich, transform: `scale(${0.7 + 0.3 * rich})`, transformOrigin: 'left', color: GOLD, fontSize: 70}}>20% × $1B = $200M</div>
      </div>
      <Head at={r(49.5)} y={230} size={92}>NOT<br /><span style={{color: GRN}}>NECESSARILY</span></Head>
    </Fade>
  );
};
const Shield: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const ca = ramp(f, r(58.4), r(58.9), easeOutBack); const cb = ramp(f, r(59.0), r(59.5), easeOutBack); const bar = ramp(f, r(60.2), r(61.2), easeOut); const sh = ramp(f, r(56.8), r(57.4), easeOutBack); const shY = 820 - 180 * ramp(f, r(58.2), r(58.6)); const shS = 2 - ramp(f, r(58.2), r(58.6));
  return (
    <Fade d={d} inF={3} outF={3}>
      <Bg a="#14203a" b="#060a14" />
      <Motes seed="s6" c="160,220,255" />
      <VSvg>
        <g transform="translate(300 820)" opacity={ca}><g transform={`scale(${ca})`}><rect x={-200} y={-150} width={400} height={300} rx={24} fill="#f6efe0" stroke={INK2} strokeWidth={8} /><text y={-70} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={48} fill={INK2}>CLASS A</text><text y={20} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={80} fill="#5b6b8c">1</text><text y={90} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={34} fill={INK2}>vote per share</text></g></g>
        <g transform="translate(780 820)" opacity={cb}><g transform={`scale(${cb})`}><rect x={-200} y={-150} width={400} height={300} rx={24} fill="#fff3c8" stroke={GOLD} strokeWidth={12} style={{filter: `drop-shadow(0 0 24px ${GOLD})`}} /><text y={-70} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={48} fill={INK2}>CLASS B</text><text y={20} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={80} fill={RED}>10</text><text y={90} textAnchor="middle" fontFamily={F.head} fontWeight={800} fontSize={34} fill={INK2}>votes per share</text></g></g>
        <text x={120} y={1090} fontFamily={F.head} fontWeight={900} fontSize={36} fill="#d8dcea" opacity={bar}>FOUNDER OWNS 20% → GETS</text>
        <rect x={120} y={1110} width={840} height={80} rx={40} fill="#1a1a24" stroke="#d8dcea" strokeWidth={5} opacity={bar} />
        <rect x={128} y={1118} width={824 * 0.714 * bar} height={64} rx={32} fill={GOLD} />
        <text x={150 + 824 * 0.714 * bar - 40} y={1166} textAnchor="end" fontFamily={F.head} fontWeight={900} fontSize={44} fill={INK2} opacity={bar}>{Math.round(71 * bar)}% OF VOTES</text>
        <g transform={`translate(540 ${shY}) scale(${sh * shS})`} opacity={sh}><path d="M 0 -90 L 80 -60 Q 80 40 0 90 Q -80 40 -80 -60 Z" fill={TEAL} stroke={INK2} strokeWidth={8} /><path d="M -30 0 L -8 24 L 34 -24" fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" /></g>
      </VSvg>
      <Head at={r(55.4)} y={260} size={80}>HOW FOUNDERS<br /><span style={{color: TEAL}}>STAY IN CONTROL</span></Head>
      <Tag at={r(60.4)} x={540} y={1260} c="#9fb0d0">example · dual-class shares</Tag>
    </Fade>
  );
};
const Ending: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const tw = ramp(f, r(62.0), r(63.2), easeOut); const cr = ramp(f, r(65.6), r(66.2), easeOutBack);
  return (
    <Fade d={d} inF={3} outF={0}>
      <Bg a="#2a1a10" b="#080404" />
      <Glow x={540} y={1000} r={650} c="rgba(255,150,60,0.3)" />
      <VSvg>
        <g transform={`translate(540 ${1380 + (1 - tw) * 300})`}>
          <rect x={-200} y={-760} width={400} height={760} fill="#3a3448" stroke={INK2} strokeWidth={10} />
          {Array.from({length: 24}).map((_, i) => <rect key={i} x={-160 + (i % 4) * 85} y={-720 + Math.floor(i / 4) * 115} width={60} height={80} fill={random('w6' + i) > 0.3 ? '#ffd98a' : '#5a5068'} />)}
          <rect x={-230} y={-840} width={460} height={90} rx={14} fill={RED} stroke={INK2} strokeWidth={8} /><text y={-778} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={52} fill={CREAM}>CLUCK &amp; CO.</text>
        </g>
        <g transform={`translate(540 ${430 + Math.sin(f / 10) * 8}) rotate(${cr * 18}) translate(${cr * 60} ${cr * 40})`} opacity={1 - cr * 0.6}>
          <path d="M -120 60 L -140 -60 L -70 0 L 0 -90 L 70 0 L 140 -60 L 120 60 Z" fill={GOLD} stroke={INK2} strokeWidth={8} />{[-70, 0, 70].map((x) => <circle key={x} cx={x} cy={30} r={14} fill={RED} stroke={INK2} strokeWidth={4} />)}
          {cr > 0 && <path d="M -20 -60 L 10 -10 L -10 20 L 20 60" fill="none" stroke={INK2} strokeWidth={8} />}
        </g>
      </VSvg>
      <Head at={r(63.6)} y={250} size={82}>BUILT IT ≠<br /><span style={{color: GOLD}}>CONTROL IT</span></Head>
      {cr > 0 && <Head at={r(65.6)} y={1180} size={140} color={RED} glow="rgba(255,77,61,0.7)" rot={-6}>FOREVER?</Head>}
    </Fade>
  );
};

const CUTS: [number, number, React.FC<SP>][] = [
  [0, 3.2, Hook], [3.2, 6.7, Growth], [6.7, 12.2, Fired], [12.2, 14.1, How], [14.1, 18.1, Pie100], [18.1, 22.6, Investors], [22.6, 25.9, More],
  [25.9, 29.3, Twenty], [29.3, 36.2, Catch], [36.2, 42.3, Board], [42.3, 46.6, Vote], [46.6, 49.5, Wait], [49.5, 55.4, Rich], [55.4, 61.6, Shield], [61.6, 68.0, Ending],
];

export const Short06Ceo: React.FC<{withAudio?: boolean}> = ({withAudio = true}) => (
  <AbsoluteFill style={{background: '#05060a', overflow: 'hidden'}}>
    {CUTS.map(([a, b, C], i) => { const from = sec(a), d = sec(b) - from; return <Sequence key={i} from={from} durationInFrames={d}><C d={d} o={from} /></Sequence>; })}
    <Captions />
    <VignetteV />
    <Progress dur={SHORT06_DUR} c={GOLD} />
    {withAudio && <Audio src={staticFile('short06/full_mix.wav')} />}
  </AbsoluteFill>
);
