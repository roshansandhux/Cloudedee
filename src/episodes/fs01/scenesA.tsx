// FINN STICKS #1 "DEBT." – scenes 1–4
import React from 'react';
import {AbsoluteFill, Easing, interpolate} from 'remotion';
import {useScene} from '../../engine/SceneContext';
import {Stage} from '../../stage/Stage';
import {camKeys, drift, shake, walk, type Cam} from '../../stage/camera';
import {Finn, Shadow, OUT} from '../../finnsticks/characters';
import {Light} from '../../fx/lighting';
import {Flash} from '../../fx/fx';
import {SUB_FONT, TITLE_FONT} from '../../lib/theme';
import {Bedroom, Black, Calendar, CreditCard, Dark, Envelope, FilmLook, FloatingNumbers, Glow, PaymentSplit, Phone, PhoneInsert, Statement, Store, UIText} from '../../finnsticks/kit';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = Easing.inOut(Easing.cubic);
/** speech anchor just above a character's head */
const head = (x: number, y: number, s = 1) => ({x, y: y - 500 * s});
const INSERT = 4000; // world x where full-frame inserts (phones, cards, papers) are drawn
const INS: Cam = {x: INSERT, y: 540, zoom: 1};

// ════════════ 1. THE MONSTER ════════════
export const S1: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const open = s.beat('open');
  const black = s.after('black');
  const emerge = interpolate(f, [s.cue('emerge'), s.line('n04').end], [0, 1], clamp);
  const lean = s.progress('lean');
  const frozen = s.after('freeze');
  // camera
  let cam: Cam;
  if (f < 50) cam = {x: 345, y: 650, zoom: 3.3 + f * 0.004};
  else if (f < open.end) cam = {...INS, zoom: 1 + (f - 50) * 0.002};
  else if (!s.after('lean')) cam = camKeys(f, [{f: open.end, cam: {x: 960, y: 540, zoom: 1}}, {f: s.line('n04').end, cam: {x: 990, y: 560, zoom: 1.32}}]);
  else if (!frozen) cam = camKeys(f, [{f: s.at('lean'), cam: {x: 990, y: 560, zoom: 1.32}}, {f: s.beat('lean').end, cam: {x: 1000, y: 540, zoom: 2.05}}]);
  else cam = camKeys(f, [{f: s.cue('freeze'), cam: {x: 960, y: 540, zoom: 2.4}}, {f: s.cue('freeze') + 40, cam: {x: 945, y: 535, zoom: 2.9}, ease: Easing.out(Easing.cubic)}]);
  cam = drift(cam, f, 0.6);
  if (frozen && !black) cam = shake(cam, f, s.cue('freeze'), 10, 6);

  const sh = {x: interpolate(lean, [0, 1], [1110, 1075]), y: interpolate(lean, [0, 1], [1010, 1000]), s: interpolate(lean, [0, 1], [2.0, 1.28])};
  const finn = {x: 900, y: 905};
  return (
    <Stage
      theme="horror"
      cam={cam}
      speakers={{shadow: head(sh.x, sh.y, sh.s), finn: head(finn.x, finn.y)}}
      set={<Bedroom frame={f} mood="night" clock="3:07" />}
      front={
        <>
          {/* ── the phone screen insert ── */}
          <g>
            <rect x={INSERT - 1200} y={-300} width={2400} height={1700} fill="#020205" />
            <PhoneInsert cx={INSERT} cy={560} s={0.95}>
              <UIText x={0} y={-330} size={30} color="#8fa3c8">
                3:07 AM
              </UIText>
              <UIText x={0} y={-230} size={34} color="#c9d4ea">
                Checking account
              </UIText>
              <UIText x={0} y={-120} size={110} weight={800} color="#ffffff">
                $12.48
              </UIText>
              <UIText x={0} y={-60} size={26} color="#8fa3c8">
                Available balance
              </UIText>
              <rect x={-200} y={40} width={400} height={150} rx={22} fill="#2a0d14" stroke="#ff3b3b" strokeWidth={3} />
              <UIText x={0} y={100} size={28} color="#ff8a8a">
                Credit card payment due
              </UIText>
              <UIText x={0} y={152} size={40} weight={800} color="#ff4a4a">
                Tomorrow
              </UIText>
            </PhoneInsert>
          </g>
          {/* Shadow Finn rises behind the bed */}
          <Shadow uid="s1sh" frame={f} x={sh.x} y={sh.y} s={sh.s} emerge={emerge} smile={frozen ? 0.7 : lean * 0.4} talk={s.mouth('shadow')} aura={0.8 + lean * 0.3} look={{x: -0.8, y: 0.3}} arms={[{a: 40 + lean * 60, len: 150, bend: 30}, {a: 20, len: 140, bend: 20}]} />
          <Finn
            uid="s1f"
            frame={f}
            x={finn.x}
            y={finn.y}
            facing={-1}
            mood={frozen ? 'scared' : 'tired'}
            look={frozen ? {x: -1, y: -0.1} : {x: 0.1, y: 0.9}}
            arms={[{a: 10}, {a: -138, len: 66}]}
            hold={<Phone x={0} y={-10} s={0.8} back glow={1} />}
            scarf={0.85}
            squash={frozen ? 0.97 : 1}
            blinkSeed={3}
          />
          <Glow x={finn.x - 10} y={finn.y - 330} r={260} color="#8fb8ff" o={0.4} id="s1-phone" />
          <Dark id="s1d" o={0.6} holes={[{x: finn.x - 10, y: finn.y - 330, r: 330}, {x: 1610, y: 400, r: 300}, {x: 345, y: 660, r: 170}]} />
          {/* his eyes burn through the darkness */}
          <Shadow uid="s1eyes" frame={f} x={sh.x} y={sh.y} s={sh.s} emerge={emerge * 0.9} eyesOnly look={{x: -0.8, y: 0.3}} />
        </>
      }
      overlay={
        <>
          <Light kind="night" strength={0.6} />
          <FilmLook frame={f} vignette={0.75} />
          <Black v={interpolate(f, [0, 12], [1, 0], clamp)} />
          {black && <TitleDebt t={f - s.cue('black')} />}
        </>
      }
    />
  );
};

const TitleDebt: React.FC<{t: number}> = ({t}) => {
  const o = interpolate(t, [8, 26], [0, 1], clamp) * interpolate(t, [120, 135], [1, 0], clamp);
  const flick = t > 8 && t < 40 && Math.floor(t / 3) % 3 === 0 ? 0.4 : 1;
  return (
    <AbsoluteFill style={{background: '#000', justifyContent: 'center', alignItems: 'center', flexDirection: 'column'}}>
      <div style={{fontFamily: TITLE_FONT, fontSize: 330, color: '#e8202c', letterSpacing: 24, opacity: o * flick, textShadow: '0 0 30px rgba(255,20,30,0.75), 0 0 90px rgba(255,0,20,0.4)', transform: `scale(${1 + t * 0.0009})`}}>DEBT.</div>
      <div style={{fontFamily: SUB_FONT, fontWeight: 500, fontSize: 34, color: '#b8aeb8', letterSpacing: 12, opacity: interpolate(t, [40, 60], [0, 1], clamp) * o}}>FINN STICKS · FINANCIAL NIGHTMARES</div>
    </AbsoluteFill>
  );
};

// ════════════ 2. THE INVITATION ════════════
export const S2: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const inStore = s.after('store');
  const openP = s.progress('open');
  const reflection = s.after('reflection') && !s.after('looksAround');
  const reflection2 = s.after('s04') && !inStore;
  const oldPhone = s.after('oldPhone') && !s.after('reflection');
  const fl = s.beat('flashback');
  // store walk
  const w = walk(f, s.at('storeWalk'), s.beat('storeWalk').end, 150, 1010);
  const swiped = s.after('swipe');
  const grow = interpolate(f, [s.cue('grow'), s.cue('grow') + 45], [0, 1], clamp);
  const tinyS = interpolate(f, [s.cue('swipe'), s.cue('swipe') + 30], [0, 0.32], clamp) + grow * 0.12;
  let cam: Cam;
  if (reflection || (reflection2 && s.frame < s.line('s04').end + 10)) cam = {...INS, zoom: 1.05 + (f % 300) * 0.0004};
  else if (oldPhone) cam = {x: INSERT + 3000, y: 540, zoom: 1.0};
  else if (!inStore) cam = camKeys(f, [{f: 0, cam: {x: 960, y: 540, zoom: 1}}, {f: fl.end, cam: {x: 1000, y: 560, zoom: 1.15}}, {f: s.at('f01'), cam: {x: 1010, y: 520, zoom: 1.9}}]);
  else if (!swiped) cam = camKeys(f, [{f: s.cue('store'), cam: {x: 820, y: 560, zoom: 1.05}}, {f: s.beat('storeWalk').end, cam: {x: 1060, y: 560, zoom: 1.3}}]);
  else cam = camKeys(f, [{f: s.cue('swipe'), cam: {x: 1120, y: 560, zoom: 1.5}}, {f: s.cue('swipe') + 30, cam: {x: 1060, y: 600, zoom: 1.4}}, {f: s.line('n08').end, cam: {x: 940, y: 690, zoom: 1.75}}]);
  cam = drift(cam, f, 0.5);
  const looking = s.after('looksAround') && !s.after('s04') ? Math.sin((f - s.at('looksAround')) / 9) : 0;
  const finnHome = {x: 1000, y: 905};
  const cardRise = interpolate(openP, [0.3, 1], [0, 1], clamp);
  const hold = s.after('f01') ? (
    <CreditCard x={0} y={-30} s={0.55} rot={-8} glow={0.8} />
  ) : (
    <g>
      <Envelope x={0} y={-10} s={0.45} rot={-6} open={openP} />
      {cardRise > 0 && <CreditCard x={0} y={-20 - cardRise * 50} s={0.35} glow={cardRise} />}
    </g>
  );
  return (
    <Stage
      theme="horror"
      cam={cam}
      speakers={{finn: inStore ? head(w.x, 905) : head(finnHome.x, finnHome.y), shadow: reflection || reflection2 ? {x: INSERT + 150, y: 330} : head(860, 905, tinyS)}}
      set={inStore ? <Store frame={f} screen={swiped ? 'APPROVED' : ''} /> : <Bedroom frame={f} mood="day" tidy />}
      front={
        <>
          {!inStore && (
            <>
              <Glow x={1600} y={300} r={900} color="#ffe1a8" o={0.35} id="s2sun" />
              <Finn
                uid="s2f"
                frame={f}
                x={finnHome.x}
                y={finnHome.y}
                mood={s.after('f01') ? (s.after('looksAround') ? 'confused' : 'surprised') : 'happy'}
                talk={s.mouth('finn')}
                look={{x: looking, y: s.after('f01') ? 0.2 : 0.4}}
                arms={[s.after('oldPhone') && !s.after('looksAround') ? {a: -120, len: 64} : {a: 14}, {a: -135, len: 70}]}
                hold={hold}
                holdL={s.after('oldPhone') && !s.after('looksAround') ? <Phone x={0} y={-10} s={0.7} back /> : undefined}
              />
            </>
          )}
          {inStore && (
            <>
              {tinyS > 0.01 && <Shadow uid="s2tiny" frame={f} x={860} y={905} s={tinyS} smile={0.4 + grow * 0.6} aura={0.7 + grow * 0.4} look={{x: 1, y: -0.4}} />}
              <Finn
                uid="s2fs"
                frame={f}
                x={w.x}
                y={905}
                walking={w.walking}
                walkPhase={w.walkPhase}
                mood={swiped ? 'happy' : 'smile'}
                arms={[{a: 12}, swiped || f > s.beat('storeWalk').end - 10 ? {a: 96, len: 76, bend: -10} : {a: 20}]}
                hold={<CreditCard x={0} y={0} s={0.3} rot={80} />}
                holdL={swiped ? <g transform="translate(0 -20)"><rect x={-30} y={-46} width={60} height={92} rx={8} fill="#f4f6fb" stroke={OUT} strokeWidth={4} /><text x={0} y={6} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={14} fill="#334">NEW</text></g> : undefined}
              />
            </>
          )}
          {/* ── insert: the card's glossy surface (tiny Shadow in the reflection) ── */}
          <g>
            <rect x={INSERT - 1200} y={-300} width={2400} height={1700} fill="#1b1206" />
            <Glow x={INSERT} y={540} r={900} color="#ffcf7a" o={0.35} id="s2cardglow" />
            <CreditCard x={INSERT} y={540} s={5.4} rot={-4} label="F I N N   ••••  ••••  0001" />
            <clipPath id="s2refl">
              <rect x={INSERT - 420} y={270} width={840} height={530} rx={60} />
            </clipPath>
            <g clipPath="url(#s2refl)" opacity={0.85}>
              <Shadow uid="s2refl-sh" frame={f} x={INSERT + 150} y={790} s={reflection2 ? 0.95 : 0.8} smile={reflection2 ? 0.8 : 0.3} talk={s.mouth('shadow')} aura={0.6} look={{x: -0.5, y: 0}} />
            </g>
            <path d={`M ${INSERT - 500} 300 L ${INSERT + 500} 100`} stroke="#fff" strokeWidth={60} opacity={0.12} />
          </g>
          {/* ── insert: his old cracked phone ── */}
          <g>
            <rect x={INSERT + 3000 - 1200} y={-300} width={2400} height={1700} fill="#3a2a1a" />
            <PhoneInsert cx={INSERT + 3000} cy={560} s={0.9} cracked glow="#ffd9a0">
              <UIText x={0} y={-200} size={40} color="#ffb3a0">
                Storage full
              </UIText>
              <UIText x={0} y={-130} size={28} color="#c9d4ea">
                Battery 3%
              </UIText>
              <rect x={-170} y={-60} width={340} height={40} rx={20} fill="#333" />
              <rect x={-170} y={-60} width={14} height={40} rx={7} fill="#ff4a4a" />
            </PhoneInsert>
          </g>
        </>
      }
      overlay={
        <>
          {inStore ? <Light kind="warm" strength={0.25} /> : <Light kind="warm" strength={0.7} />}
          <FilmLook frame={f} vignette={0.45} grain={0.07} tint={inStore ? undefined : 'rgba(255,214,160,0.18)'} tintMode="soft-light" />
          {f < fl.end && (
            <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
              <div style={{fontFamily: TITLE_FONT, fontSize: 120, letterSpacing: 18, color: '#fff7e6', textShadow: '0 4px 30px rgba(0,0,0,0.6)', opacity: interpolate(f, [8, 22, fl.end - 14, fl.end], [0, 1, 1, 0], clamp)}}>SIX MONTHS EARLIER</div>
            </AbsoluteFill>
          )}
          <Flash t={f} dur={14} />
          {inStore && <Flash t={f - s.cue('store')} dur={6} color="#fff" />}
        </>
      }
    />
  );
};

// ════════════ 3. JUST ONE MORE (montage) ════════════
const PANELS = ['m1', 'm2', 'm3', 'm4', 'm5'] as const;
const BAL = [1250, 1430, 2830, 5130, 10000];
const PRICE = ['$50', '$180', '$1,400', '$2,300', '$49.99'];

const Boutique: React.FC = () => (
  <g>
    <rect x={-200} y={-200} width={2400} height={1100} fill="#f2c4cf" />
    <rect x={-200} y={900} width={2400} height={400} fill="#e8d9cf" />
    {[0, 1, 2].map((i) => (
      <rect key={i} x={120 + i * 620} y={120} width={400} height={60} rx={30} fill="#fff" opacity={0.5} />
    ))}
    <rect x={180} y={420} width={560} height={12} fill="#c9a96e" stroke={OUT} strokeWidth={4} />
    {['#e74c3c', '#3498db', '#f1c40f', '#9b59b6', '#1abc9c', '#e67e22'].map((c, i) => (
      <g key={c} transform={`translate(${220 + i * 88} 430)`}>
        <path d="M -6 0 L 0 -14 L 6 0" stroke={OUT} strokeWidth={3} fill="none" />
        <path d="M -38 10 L 38 10 L 46 40 L 32 46 L 30 150 L -30 150 L -32 46 L -46 40 Z" fill={c} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
      </g>
    ))}
    <rect x={1480} y={230} width={260} height={620} rx={120} fill="#dfe9f2" stroke="#c9a96e" strokeWidth={14} />
    <path d="M 1520 300 L 1700 800" stroke="#fff" strokeWidth={30} opacity={0.4} />
  </g>
);
const Restaurant: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <rect x={-200} y={-200} width={2400} height={1100} fill="#4a1420" />
    {Array.from({length: 10}).map((_, i) => (
      <rect key={i} x={-200 + i * 240} y={-200} width={120} height={1100} fill="#000" opacity={0.12} />
    ))}
    <g transform="translate(960 40)">
      <path d="M 0 0 L 0 90" stroke="#c9a96e" strokeWidth={6} />
      <path d="M -140 120 Q 0 220 140 120 Z" fill="#c9a96e" stroke={OUT} strokeWidth={5} />
      {[-110, -55, 0, 55, 110].map((cx) => (
        <circle key={cx} cx={cx} cy={150} r={12} fill="#ffe7a0" />
      ))}
    </g>
    <Glow x={960} y={160} r={600} color="#ffcf7a" o={0.35} id="restglow" />
    <rect x={-200} y={900} width={2400} height={400} fill="#2a0c12" />
    {[560, 1360].map((cx, i) => (
      <g key={cx}>
        <path d={`M ${cx} 640 L ${cx} 700`} stroke="#f6f0e0" strokeWidth={14} />
        <ellipse cx={cx} cy={630 - Math.sin(frame / 4 + i) * 3} rx={8} ry={16} fill="#ffcf5a" />
        <Glow x={cx} y={630} r={120} color="#ffb84a" o={0.6} id={`cnd${i}`} />
      </g>
    ))}
  </g>
);
const Showroom: React.FC = () => (
  <g>
    <rect x={-200} y={-200} width={2400} height={1100} fill="#dfe6e9" />
    <rect x={-200} y={900} width={2400} height={400} fill="#b2a296" />
    <rect x={1250} y={180} width={500} height={340} fill="#fff" stroke={OUT} strokeWidth={6} />
    <path d="M 1290 480 L 1420 300 L 1520 420 L 1600 340 L 1710 480 Z" fill="#81b29a" />
    <g transform="translate(560 900)">
      <rect x={-380} y={-260} width={760} height={140} rx={50} fill="#2a9d8f" stroke={OUT} strokeWidth={6} />
      <rect x={-420} y={-170} width={840} height={130} rx={40} fill="#2a9d8f" stroke={OUT} strokeWidth={6} />
      <rect x={-460} y={-220} width={90} height={190} rx={40} fill="#21867a" stroke={OUT} strokeWidth={6} />
      <rect x={370} y={-220} width={90} height={190} rx={40} fill="#21867a" stroke={OUT} strokeWidth={6} />
      <g transform="translate(240 -300) rotate(10)">
        <rect x={-70} y={-40} width={140} height={80} rx={10} fill="#ff3b4f" stroke={OUT} strokeWidth={5} />
        <text x={0} y={16} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={48} fill="#fff">
          SALE
        </text>
      </g>
    </g>
  </g>
);
const Beach: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <defs>
      <linearGradient id="beachsky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ff7e67" />
        <stop offset="1" stopColor="#ffd59e" />
      </linearGradient>
    </defs>
    <rect x={-200} y={-200} width={2400} height={1100} fill="url(#beachsky)" />
    <circle cx={1300} cy={600} r={150} fill="#ffe8a3" />
    <rect x={-200} y={640} width={2400} height={200} fill="#3d7ea6" />
    {Array.from({length: 8}).map((_, i) => (
      <path key={i} d={`M ${-200 + i * 300 + ((frame * 2) % 300)} ${700 + (i % 3) * 30} q 40 -12 80 0`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.6} />
    ))}
    <rect x={-200} y={820} width={2400} height={500} fill="#f2d19a" />
    <g transform="translate(260 880)">
      <path d="M 0 0 Q 30 -250 -20 -480" stroke="#6b4a2a" strokeWidth={28} fill="none" strokeLinecap="round" />
      {[-60, -10, 40, 100, 150].map((a, i) => (
        <path key={i} d={`M -20 -480 q ${Math.cos((a * Math.PI) / 180) * 160} ${Math.sin((a * Math.PI) / 180) * 60 - 40} ${Math.cos((a * Math.PI) / 180) * 260} ${80 + (i % 2) * 30}`} stroke="#2f7a3e" strokeWidth={26} fill="none" strokeLinecap="round" />
      ))}
    </g>
    <g transform="translate(1600 900)">
      <rect x={-70} y={-140} width={140} height={140} rx={16} fill="#e76f51" stroke={OUT} strokeWidth={6} />
      <rect x={-30} y={-170} width={60} height={34} rx={10} fill="none" stroke={OUT} strokeWidth={8} />
    </g>
  </g>
);
const NightDesk: React.FC<{frame: number}> = ({frame}) => (
  <g>
    <rect x={-200} y={-200} width={2400} height={1100} fill="#0e0c18" />
    <rect x={-200} y={900} width={2400} height={400} fill="#0a0910" />
    <g transform="translate(330 330)">
      <rect x={-140} y={-60} width={280} height={90} rx={8} fill="#1a1622" stroke={OUT} strokeWidth={5} />
      <text x={0} y={8} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={64} fill="#ff3434" style={{filter: 'drop-shadow(0 0 8px #ff2020)'}}>
        12:04 AM
      </text>
    </g>
    <Glow x={760} y={660} r={520} color="#7fa8ff" o={0.45} id="lapglow" />
    {frame % 40 < 20 && <circle cx={1700} cy={600} r={4} fill="#fff" opacity={0.2} />}
  </g>
);

export const S3: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  let idx = 0;
  PANELS.forEach((p, i) => {
    if (s.after(p)) idx = i;
  });
  const stopped = s.after('stop');
  const inStatement = s.after('statement') && !s.after('terrified');
  const cutAt = s.at(PANELS[idx]);
  const t = f - cutAt;
  const shScale = [0.55, 0.72, 0.9, 1.05, 1.25][idx];
  const hand = s.after('hand');
  const smile = s.after('smile') ? interpolate(f, [s.cue('smile'), s.cue('smile') + 30], [0.3, 1], clamp) : hand ? 0.6 : 0.3;
  // per-panel blocking
  const finnPos = [
    {x: 960, y: 905},
    {x: 960, y: 960},
    {x: 1100, y: 905},
    {x: 900, y: 905},
    {x: 1020, y: 960},
  ][idx];
  const shPos = {x: finnPos.x + (idx === 4 ? 300 : 280), y: finnPos.y + 5};
  const moods = ['worried', 'happy', 'happy', 'happy', 'worried'] as const;
  let mood: React.ComponentProps<typeof Finn>['mood'] = moods[idx];
  if (s.after('terrified')) mood = 'scared';
  if (s.after('relief')) mood = 'smile';
  let cam: Cam;
  if (inStatement) cam = {...INS, zoom: 1 + (f - s.cue('statement')) * 0.0012};
  else if (s.after('smile')) cam = camKeys(f, [{f: s.cue('smile'), cam: {x: 1050, y: 560, zoom: 2.1}}, {f: s.cue('smile') + 50, cam: {x: 1120, y: 560, zoom: 1.4}}]);
  else if (s.after('terrified')) cam = {x: finnPos.x, y: 560, zoom: 2.4};
  else if (stopped) cam = {x: finnPos.x + 80, y: 560, zoom: 1.6};
  else {
    // each montage cut gets its own quick camera move
    const moves: [Cam, Cam][] = [
      [{x: 900, y: 540, zoom: 1.5}, {x: 1000, y: 560, zoom: 1.3}],
      [{x: 960, y: 520, zoom: 1.2}, {x: 960, y: 560, zoom: 1.45}],
      [{x: 1250, y: 560, zoom: 1.1}, {x: 1050, y: 560, zoom: 1.25}],
      [{x: 700, y: 500, zoom: 1.05}, {x: 900, y: 540, zoom: 1.2}],
      [{x: 960, y: 520, zoom: 1.2}, {x: 1080, y: 560, zoom: 1.55}],
    ];
    const [a, b] = moves[idx];
    cam = camKeys(t, [{f: 0, cam: a}, {f: 60, cam: b, ease: Easing.out(Easing.cubic)}]);
  }
  const shadowArms: [{a: number; len: number; bend: number}, {a: number; len: number; bend: number}] = hand ? [{a: -78, len: 190, bend: -20}, {a: 20, len: 140, bend: 20}] : [{a: 25, len: 130, bend: 18}, {a: 25, len: 130, bend: 18}];
  const set = [<Boutique key="b" />, <Restaurant key="r" frame={f} />, <Showroom key="s" />, <Beach key="be" frame={f} />, <NightDesk key="n" frame={f} />][idx];
  const holdR = [
    <g key="shirt" transform="translate(0 -40)">
      <path d="M -38 10 L 38 10 L 46 40 L 32 46 L 30 130 L -30 130 L -32 46 L -46 40 Z" fill="#e74c3c" stroke={OUT} strokeWidth={4} />
      <rect x={20} y={20} width={46} height={26} rx={4} fill="#fff" stroke={OUT} strokeWidth={3} />
      <text x={43} y={39} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={15} fill="#c0141f">
        $50
      </text>
    </g>,
    <path key="fork" d="M 0 -50 L 0 20 M -8 -50 L -8 -30 M 8 -50 L 8 -30" stroke="#ddd" strokeWidth={5} />,
    undefined,
    undefined,
    undefined,
  ][idx];
  const arms: [{a: number; len?: number}, {a: number; len?: number}] = [
    [{a: 12}, {a: -130, len: 70}],
    [{a: -60, len: 60}, {a: -110, len: 60}],
    [{a: 150}, {a: 150}],
    [{a: 120}, {a: 120}],
    [{a: 60, len: 70}, {a: -125, len: 72}],
  ][idx] as [{a: number; len?: number}, {a: number; len?: number}];
  const bal = BAL[idx];
  const balShown = Math.round(interpolate(t, [0, 18], [idx ? BAL[idx - 1] : 1200, bal], clamp));
  return (
    <Stage
      theme="horror"
      cam={cam}
      speakers={{finn: head(finnPos.x, finnPos.y), shadow: head(shPos.x, shPos.y, shScale)}}
      set={set}
      front={
        <>
          <Shadow uid="s3sh" frame={f} x={shPos.x} y={shPos.y} s={shScale} smile={smile} talk={s.mouth('shadow')} aura={0.7 + idx * 0.12} look={{x: -1, y: 0.2}} arms={shadowArms} emerge={stopped ? 1 : 0.92} />
          <Finn uid="s3f" frame={f} x={finnPos.x} y={finnPos.y} mood={mood} talk={s.mouth('finn')} look={idx === 4 && !s.after('terrified') ? {x: -0.8, y: 0.7} : {x: 0.3, y: 0}} arms={stopped && !s.after('terrified') ? [{a: 12}, {a: -130, len: 70}] : arms} hold={holdR} />
          {/* table / desk in front of seated shots */}
          {idx === 1 && (
            <g>
              <rect x={600} y={760} width={720} height={40} rx={8} fill="#f6f0e0" stroke={OUT} strokeWidth={5} />
              <rect x={640} y={800} width={640} height={200} fill="#efe6d2" stroke={OUT} strokeWidth={5} />
              <ellipse cx={960} cy={770} rx={110} ry={18} fill="#fff" stroke={OUT} strokeWidth={4} />
              <path d="M 910 760 q 50 -40 100 0 z" fill="#c98a4a" stroke={OUT} strokeWidth={3} />
            </g>
          )}
          {idx === 4 && (
            <g>
              <rect x={600} y={780} width={720} height={240} fill="#1c1824" stroke={OUT} strokeWidth={5} />
              <g transform="translate(740 800) scale(0.72)">
                <path d="M -170 0 L 170 0 L 150 -20 L -150 -20 Z" fill="#3a3a48" stroke={OUT} strokeWidth={4} />
                <rect x={-150} y={-230} width={300} height={210} rx={10} fill="#22242e" stroke={OUT} strokeWidth={5} />
                <rect x={-136} y={-218} width={272} height={186} fill="#dfe8ff" />
                <rect x={-60} y={-110} width={120} height={36} rx={18} fill="#ff9f1c" stroke={OUT} strokeWidth={3} />
                <text x={0} y={-86} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={16} fill="#2a1500">
                  BUY NOW
                </text>
              </g>
            </g>
          )}
          {/* ── the statement ── */}
          <g>
            <rect x={INSERT - 1200} y={-300} width={2400} height={1700} fill="#050407" />
            <Glow x={INSERT} y={540} r={700} color="#ffffff" o={0.12} id="s3stg" />
            <Statement x={INSERT} y={560} s={1.05} reveal={s.progress('read', null)} />
          </g>
        </>
      }
      overlay={
        <>
          {idx === 4 || stopped ? <Light kind="night" strength={0.6} /> : <Light kind="warm" strength={0.35} />}
          <FilmLook frame={f} vignette={stopped ? 0.7 : 0.4} />
          {!stopped && (
            <>
              <Flash t={t} dur={5} />
              {/* purchase pop-up + running balance */}
              <div style={{position: 'absolute', right: 70, bottom: 150, fontFamily: SUB_FONT, color: '#fff', textAlign: 'right'}}>
                <div style={{fontSize: 22, letterSpacing: 4, color: '#ffb0b0'}}>CARD BALANCE</div>
                <div style={{fontSize: 64, fontWeight: 800, color: '#ff4a4a', textShadow: '0 0 20px rgba(255,40,40,0.6)'}}>${balShown.toLocaleString('en-US')}</div>
              </div>
              <div
                style={{
                  position: 'absolute',
                  left: 80,
                  top: 70,
                  padding: '14px 28px',
                  borderRadius: 16,
                  background: '#0f2a18',
                  border: '3px solid #2fd17a',
                  color: '#bff5d4',
                  fontFamily: SUB_FONT,
                  fontWeight: 800,
                  fontSize: 34,
                  transform: `scale(${interpolate(t, [0, 5, 9], [0.5, 1.1, 1], clamp)})`,
                  opacity: interpolate(t, [0, 4, 40, 52], [0, 1, 1, 0.6], clamp),
                }}
              >
                ✓ APPROVED&nbsp;&nbsp;{PRICE[idx]}
              </div>
            </>
          )}
          {s.after('terrified') && !s.after('relief') && <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 30%, rgba(60,0,0,0.55) 100%)'}} />}
        </>
      }
    />
  );
};

// ════════════ 4. IT GROWS AT NIGHT ════════════
export const S4: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const under = s.after('under');
  const inVoid = s.after('pay');
  const sleepB = s.beat('sleep');
  const underB = s.beat('under');
  // calendar days rush by during the narration
  const dayF = interpolate(f, [s.at('n10'), s.at('calc')], [0, 29], clamp);
  const day = 1 + Math.floor(dayF);
  const months = ['MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG'];
  const month = months[Math.min(5, Math.floor(interpolate(f, [s.at('calc'), s.at('pay')], [0, 5.99], clamp)))];
  const calDay = s.after('calc') ? 1 + (Math.floor((f - s.at('calc')) / 4) % 30) : day;
  const growS = 0.95 + interpolate(f, [s.at('n09'), s.at('pay')], [0, 0.3], clamp);
  const split = interpolate(f, [s.at('payAnim') + 10, s.at('payAnim') + 30], [0, 1], clamp);
  const eat = interpolate(f, [s.cue('eat'), s.cue('eat') + 22], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)});
  const wipe = s.after('wipe');
  let cam: Cam;
  if (!under) cam = camKeys(f, [{f: 0, cam: {x: 960, y: 560, zoom: 1.15}}, {f: sleepB.end, cam: {x: 960, y: 650, zoom: 1.3}}]);
  else if (!s.after('n09')) cam = camKeys(f, [{f: underB.start, cam: {x: 960, y: 650, zoom: 1.3}}, {f: underB.end, cam: {x: 960, y: 860, zoom: 4}, ease: Easing.in(Easing.cubic)}]);
  else if (!inVoid) cam = drift(camKeys(f, [{f: s.at('n09'), cam: {x: 960, y: 540, zoom: 1.3}}, {f: s.at('calc'), cam: {x: 940, y: 540, zoom: 1.05}}]), f);
  else cam = drift({x: 960, y: 540, zoom: 1.0}, f, 0.5);
  const fadeUnder = interpolate(f, [underB.end - 20, underB.end - 2, s.at('n09') + 2, s.at('n09') + 17], [0, 1, 1, 0], clamp);
  return (
    <Stage
      theme="horror"
      cam={cam}
      speakers={{finn: head(470, 905, 0.9), shadow: inVoid ? head(1560, 940, 1.2) : head(1100, 940, growS)}}
      set={
        !s.after('n09') ? (
          <Bedroom frame={f} mood="night" clock="3:58" />
        ) : (
          <g>
            <rect x={-500} y={-400} width={3000} height={1900} fill="#060408" />
            {/* the underside of the bed: slats */}
            {!inVoid && (
              <g>
                <rect x={-500} y={-400} width={3000} height={470} fill="#141016" />
                {Array.from({length: 14}).map((_, i) => (
                  <rect key={i} x={-500 + i * 230} y={30} width={180} height={50} fill="#241c22" stroke={OUT} strokeWidth={4} />
                ))}
                <rect x={-500} y={900} width={3000} height={600} fill="#0c0a0e" />
                <ellipse cx={300} cy={905} rx={60} ry={16} fill="#2a262c" />
                <rect x={1500} y={820} width={200} height={90} fill="#2a2228" stroke={OUT} strokeWidth={4} />
              </g>
            )}
          </g>
        )
      }
      front={
        <>
          {!s.after('n09') && (
            <g>
              {/* Finn asleep on the bed */}
              <g transform="translate(1130 690) rotate(-90)">
                <Finn uid="s4sleep" frame={f} eyesClosed mood="tired" arms={[{a: 10}, {a: 10}]} noPack />
              </g>
              <path d="M 840 640 Q 1100 610 1390 650 L 1390 800 L 830 800 Z" fill="#3a3d57" stroke={OUT} strokeWidth={5} />
              <text x={720} y={560} fontFamily={TITLE_FONT} fontSize={60} fill="#9fb0d0" opacity={0.6 + 0.4 * Math.sin(f / 10)}>
                z z z
              </text>
              <Dark id="s4d" o={0.6} holes={[{x: 345, y: 660, r: 170}, {x: 1610, y: 400, r: 320}]} />
              {/* red eyes under the bed */}
              {f > sleepB.start + 30 && <Shadow uid="s4peek" frame={f} x={1000} y={1060} s={0.42} eyesOnly emerge={interpolate(f, [sleepB.start + 30, sleepB.end], [0, 1], clamp)} />}
            </g>
          )}
          {s.after('n09') && !inVoid && (
            <g>
              <Glow x={1100} y={600} r={650} color="#ff1a2a" o={0.3} id="s4red" />
              <Shadow uid="s4sh" frame={f} x={1100} y={940} s={growS} smile={0.8} aura={1.2} look={{x: -0.4, y: 0.2}} arms={[{a: 70, len: 150, bend: 30}, {a: 70, len: 150, bend: 30}]} />
              <FloatingNumbers frame={f} x={760} y={280} w={900} h={620} n={16} o={0.75} />
              <Calendar x={560} y={470} month={month} day={calDay} flip={((f % 4) / 4) * (s.after('n10') ? 1 : 0)} s={1.2} />
              {s.after('calc') && (
                <g opacity={interpolate(f, [s.at('calc'), s.at('calc') + 15], [0, 1], clamp)}>
                  <rect x={560} y={130} width={1100} height={130} rx={20} fill="#120609" stroke="#ff2b2b" strokeWidth={3} />
                  <UIText x={1110} y={215} size={60} weight={800} color="#ff5a5a">
                    $10,000 × 24% ÷ 12 ≈ $200 a month
                  </UIText>
                </g>
              )}
            </g>
          )}
          {inVoid && (
            <g>
              <FloatingNumbers frame={f} x={200} y={100} w={1500} h={850} n={14} o={0.5} />
              <Finn uid="s4f" frame={f} x={470} y={905} s={0.9} mood={s.after('f05') ? 'confused' : 'worried'} talk={s.mouth('finn')} look={{x: 1, y: -0.2}} arms={s.after('f05') && !wipe ? [{a: 120}, {a: 120}] : [{a: 15}, {a: 15}]} />
              <PaymentSplit x={960} y={520} show={interpolate(f, [s.at('pay'), s.at('pay') + 12], [0, 1], clamp)} split={split} eat={eat} />
              <Shadow
                uid="s4v"
                frame={f}
                x={1560}
                y={940}
                s={1.2}
                smile={wipe ? 1 : 0.5}
                talk={s.mouth('shadow') + (eat > 0 && eat < 1 ? 0.8 : 0)}
                aura={1.1}
                look={{x: -1, y: 0}}
                arms={wipe && f < s.cue('wipe') + 40 ? [{a: 30, len: 130}, {a: -150, len: 120, bend: 40}] : [{a: 40, len: 140, bend: 20}, {a: 40, len: 140, bend: 20}]}
              />
            </g>
          )}
        </>
      }
      overlay={
        <>
          <Light kind="night" strength={inVoid ? 0.2 : 0.5} />
          <FilmLook frame={f} vignette={0.8} grain={0.1} />
          <Black v={fadeUnder} />
          {inVoid && <Flash t={f - s.cue('eat')} dur={8} color="#ff2a2a" />}
        </>
      }
    />
  );
};
