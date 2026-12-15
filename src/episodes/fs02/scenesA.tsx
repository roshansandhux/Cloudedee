// FINN STICKS #2 "PANIC." – scenes 1–4
import React from 'react';
import {AbsoluteFill, Easing, interpolate} from 'remotion';
import {useScene} from '../../engine/SceneContext';
import {Stage} from '../../stage/Stage';
import {camKeys, drift, shake, walk, type Cam} from '../../stage/camera';
import {Finn, Shadow, OUT} from '../../finnsticks/characters';
import {Light} from '../../fx/lighting';
import {Black, Dark, FilmLook, Glow, Phone, PhoneInsert} from '../../finnsticks/kit';
import {SUB_FONT, TITLE_FONT} from '../../lib/theme';
import {CoffeeTable, Hill, LivingRoom, Newspaper, PaperBoat, PortfolioScreen, SellScreen, StormSea, TvNews, money} from './kit';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const INSERT = 4000; // world x of full-frame inserts
const INS: Cam = {x: INSERT, y: 540, zoom: 1};

/** Finn's gloved thumb hovering over a phone screen (insert space). */
export const Thumb: React.FC<{x: number; y: number; press?: number}> = ({x, y, press = 0}) => (
  <g transform={`translate(${x} ${y + press * 30}) rotate(-18)`}>
    <rect x={-70} y={0} width={140} height={420} rx={70} fill="#f4f1ea" stroke={OUT} strokeWidth={9} />
    <ellipse cx={0} cy={40} rx={44} ry={30} fill="#ffffff" opacity={0.6} />
    <path d="M -40 170 Q 0 185 40 170" stroke="#c9c2b6" strokeWidth={6} fill="none" />
  </g>
);

// ════════════ 1. THE RED SCREEN ════════════
export const S1: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const open = s.beat('open');
  const black = s.after('black');
  const emerge = interpolate(f, [s.cue('emerge'), s.cue('emerge') + 45], [0, 1], clamp);
  const lean = s.progress('lean');
  const thumb = s.after('thumb') && !black;
  const value = interpolate(f, [8, s.cue('tick') + 50], [16400, 13000], {...clamp, easing: Easing.in(Easing.quad)});
  let cam: Cam;
  if (f < s.at('n01')) cam = {...INS, zoom: 1.05 + f * 0.0015};
  else if (thumb) cam = {...INS, y: 600, zoom: 1.15 + (f - s.cue('thumb')) * 0.002};
  else if (!s.after('emerge')) cam = camKeys(f, [{f: s.at('n01'), cam: {x: 960, y: 540, zoom: 1}}, {f: s.cue('emerge'), cam: {x: 1000, y: 560, zoom: 1.25}}]);
  else cam = camKeys(f, [{f: s.cue('emerge'), cam: {x: 1000, y: 560, zoom: 1.25}}, {f: s.beat('lean').end, cam: {x: 1040, y: 520, zoom: 1.9}}]);
  cam = drift(cam, f, 0.6);
  if (thumb) cam = shake(cam, f, s.cue('thumb'), 14, 5);
  const sh = {x: interpolate(lean, [0, 1], [1260, 1180]), y: 1040, s: interpolate(lean, [0, 1], [2.1, 1.6])};
  const finn = {x: 1020, y: 905};
  return (
    <Stage
      theme="horror"
      cam={cam}
      set={<LivingRoom frame={f} mood="night" red={0.28} />}
      front={
        <>
          {/* phone insert */}
          <g>
            <rect x={INSERT - 1300} y={-300} width={2600} height={1700} fill="#06030a" />
            <PhoneInsert cx={INSERT} cy={560} s={0.95} glow="#ff3040">
              {thumb ? (
                <SellScreen press={0} filled={0} />
              ) : (
                <PortfolioScreen value={value} month={interpolate(value, [13000, 16400], [6, 4.4])} time="2:14 AM" crashMode />
              )}
            </PhoneInsert>
            {thumb && <Thumb x={INSERT + 120} y={720 + Math.sin(f / 2.2) * 8} />}
          </g>
          <Shadow uid="p1sh" frame={f} x={sh.x} y={sh.y} s={sh.s} emerge={emerge} smile={0.25 + lean * 0.4} talk={s.mouth('shadow')} aura={0.9} look={{x: -0.9, y: 0.4}} arms={[{a: 30 + lean * 70, len: 160, bend: 30}, {a: 20, len: 140, bend: 20}]} />
          <Finn
            uid="p1f"
            frame={f}
            x={finn.x}
            y={finn.y}
            facing={-1}
            mood="scared"
            look={{x: 0.1, y: 0.9}}
            arms={[{a: 10}, {a: -138, len: 66}]}
            hold={<Phone x={0} y={-10} s={0.8} back glow={1} />}
            scarf={0.8}
            blinkSeed={4}
          />
          <CoffeeTable x={640} y={905} night />
          <Glow x={finn.x - 10} y={finn.y - 330} r={260} color="#ff4050" o={0.45} id="p1-phone" />
          {f >= s.at('n01') && !thumb && <Dark id="p1d" o={0.62} holes={[{x: finn.x - 10, y: finn.y - 330, r: 340}, {x: 400, y: 400, r: 320}]} color="#050208" />}
          <Shadow uid="p1eyes" frame={f} x={sh.x} y={sh.y} s={sh.s} emerge={emerge * 0.9} eyesOnly look={{x: -0.9, y: 0.4}} />
        </>
      }
      overlay={
        <>
          {f >= s.at('n01') && !thumb && <Light kind="night" strength={0.55} />}
          <FilmLook frame={f} vignette={0.7} />
          <Black v={interpolate(f, [0, 12], [1, 0], clamp)} />
          {black && <TitlePanic t={f - s.cue('black')} />}
        </>
      }
    />
  );
};

const TitlePanic: React.FC<{t: number}> = ({t}) => {
  const o = interpolate(t, [6, 22], [0, 1], clamp) * interpolate(t, [118, 134], [1, 0], clamp);
  const jit = t < 40 ? (Math.floor(t / 2) % 3) * 6 - 6 : 0;
  return (
    <AbsoluteFill style={{background: '#000', justifyContent: 'center', alignItems: 'center', flexDirection: 'column'}}>
      <div style={{fontFamily: TITLE_FONT, fontSize: 320, color: '#e8202c', letterSpacing: 22, opacity: o, transform: `translateX(${jit}px) scale(${1 + t * 0.0009})`, textShadow: '0 0 30px rgba(255,20,30,0.75), 0 0 90px rgba(255,0,20,0.4)'}}>PANIC.</div>
      <div style={{fontFamily: SUB_FONT, fontWeight: 600, fontSize: 40, color: '#e9dfe6', letterSpacing: 6, opacity: interpolate(t, [30, 50], [0, 1], clamp) * o}}>The Day You Sold Everything</div>
      <div style={{fontFamily: SUB_FONT, fontWeight: 500, fontSize: 28, color: '#9b919b', letterSpacing: 12, marginTop: 18, opacity: interpolate(t, [45, 65], [0, 1], clamp) * o}}>FINN STICKS · FINANCIAL NIGHTMARES</div>
    </AbsoluteFill>
  );
};

/** A big money counter in screen space. */
const Counter: React.FC<{value: number; label: string; o: number; color?: string}> = ({value, label, o, color = '#ffffff'}) => (
  <div style={{position: 'absolute', right: 80, top: 80, textAlign: 'right', opacity: o, fontFamily: SUB_FONT}}>
    <div style={{fontSize: 24, letterSpacing: 4, color: '#e9f4ff', textShadow: '0 2px 8px rgba(0,0,0,0.5)'}}>{label}</div>
    <div style={{fontSize: 78, fontWeight: 800, color, textShadow: '0 3px 14px rgba(0,0,0,0.45)'}}>{money(value)}</div>
  </div>
);

// ════════════ 2. PLANTING ════════════
export const S2: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const fl = s.beat('flashback');
  const w = walk(f, 10, fl.end + 30, -150, 1060);
  const planted = s.after('plant');
  const kneel = planted && !s.after('n06');
  const sprout = interpolate(f, [s.cue('sprout'), s.cue('sprout') + 30], [0, 0.3], clamp);
  const growP = interpolate(f, [s.cue('grow'), s.beat('growing').end], [0, 1], {...clamp, easing: Easing.inOut(Easing.quad)});
  const tree = planted ? Math.max(0.06, sprout) + growP * 0.7 : 0;
  const reflect = s.after('reflection');
  const toPond = walk(f, s.at('n08'), s.at('n08') + 75, 1060, 760);
  const fx = reflect || s.after('n08') ? toPond.x : w.x;
  const walking = (f < fl.end + 30 && w.walking) || toPond.walking;
  const phase = f < fl.end + 30 ? w.walkPhase : toPond.walkPhase;
  // season tint during the time-lapse
  const season = growP > 0 && growP < 1 ? Math.sin(growP * Math.PI * 4) : 0;
  let cam: Cam;
  if (reflect) cam = camKeys(f, [{f: s.cue('reflection'), cam: {x: 640, y: 760, zoom: 1.6}}, {f: s.at('s03'), cam: {x: 600, y: 860, zoom: 2.6}}]);
  else if (s.after('grow')) cam = camKeys(f, [{f: s.cue('grow'), cam: {x: 1120, y: 560, zoom: 1.15}}, {f: s.beat('growing').end, cam: {x: 1120, y: 520, zoom: 1.0}}, {f: s.at('f02') + 20, cam: {x: 1100, y: 560, zoom: 1.45}}]);
  else if (planted) cam = camKeys(f, [{f: s.cue('plant'), cam: {x: 1140, y: 700, zoom: 1.8}}, {f: s.at('n07'), cam: {x: 1140, y: 640, zoom: 1.5}}]);
  else cam = camKeys(f, [{f: 0, cam: {x: 900, y: 540, zoom: 1}}, {f: s.at('f01'), cam: {x: 1060, y: 580, zoom: 1.35}}]);
  cam = drift(cam, f, 0.4);
  const coinY = interpolate(f, [s.cue('plant'), s.cue('plant') + 14], [640, 820], clamp);
  const counter = interpolate(growP, [0, 1], [0, 20000]);
  return (
    <Stage
      theme="horror"
      cam={cam}
      set={<Hill uid="p2" frame={f} sky="day" tree={tree} fruit={growP} />}
      front={
        <>
          {planted && f < s.cue('plant') + 16 && <circle cx={1240} cy={coinY} r={14} fill="#f4c542" stroke={OUT} strokeWidth={4} />}
          {/* Shadow's reflection in the pond */}
          {reflect && (
            <g>
              <defs>
                <clipPath id="p2pond">
                  <ellipse cx={560} cy={925} rx={256} ry={44} />
                </clipPath>
              </defs>
              <g clipPath="url(#p2pond)">
                <Shadow uid="p2ref" frame={f} x={575} y={925 + 350 * 0.46} s={0.46} emerge={interpolate(f, [s.cue('reflection'), s.cue('reflection') + 40], [0, 0.95], clamp)} smile={0.5} talk={s.mouth('shadow')} aura={0.6} look={{x: 0.6, y: -0.6}} />
              </g>
            </g>
          )}
          <Finn
            uid="p2f"
            frame={f}
            x={fx}
            y={905}
            facing={reflect || toPond.walking ? -1 : 1}
            mood={reflect ? 'confused' : s.after('f02') ? 'smile' : 'happy'}
            talk={s.mouth('finn')}
            walking={walking}
            walkPhase={phase}
            legs={kneel ? 'kneel' : 'stand'}
            look={reflect ? {x: -0.4, y: 1} : {x: 0.4, y: 0}}
            arms={kneel ? [{a: 30}, {a: 70, len: 90, bend: 40}] : s.after('f02') && !reflect ? [{a: 150, bend: -20}, {a: 150, bend: 20}] : [{a: 12}, {a: 12}]}
            blinkSeed={2}
          />
        </>
      }
      overlay={
        <>
          <Light kind="warm" strength={0.3} />
          {season !== 0 && <AbsoluteFill style={{background: season > 0 ? '#ffb347' : '#bfe0ff', opacity: Math.abs(season) * 0.12, mixBlendMode: 'multiply'}} />}
          <FilmLook frame={f} vignette={reflect ? 0.6 : 0.35} grain={0.06} />
          {f < fl.end && (
            <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
              <div style={{fontFamily: TITLE_FONT, fontSize: 110, letterSpacing: 14, color: '#fff', textShadow: '0 4px 20px rgba(0,0,0,0.4)', opacity: interpolate(f, [0, 12, fl.end - 14, fl.end], [0, 1, 1, 0], clamp)}}>
                TWO YEARS EARLIER
              </div>
            </AbsoluteFill>
          )}
          {s.after('grow') && !reflect && (
            <>
              <Counter value={counter} label={`INDEX FUND · YEAR ${Math.max(1, Math.ceil(growP * 5))}`} o={interpolate(f, [s.cue('grow'), s.cue('grow') + 10], [0, 1], clamp)} />
              <div style={{position: 'absolute', right: 80, top: 210, fontFamily: SUB_FONT, fontSize: 22, color: '#f4f8ff', textShadow: '0 2px 8px rgba(0,0,0,0.5)'}}>$300 a month · illustrative</div>
            </>
          )}
          <Black v={interpolate(f, [0, 8], [1, 0], clamp)} />
        </>
      }
    />
  );
};

// ════════════ 3. THE HEADLINES ════════════
const CHECKS = [
  {cue: 'check1', time: '9:02 AM', value: 18600},
  {cue: 'check2', time: '11:47 AM', value: 17100},
  {cue: 'check3', time: '2:15 PM', value: 16400},
  {cue: 'check4', time: '11:58 PM', value: 15200},
  {cue: 'check5', time: '3:31 AM', value: 14300},
];
export const S3: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const idx = CHECKS.reduce((acc, c, i) => (s.after(c.cue) ? i : acc), -1);
  const inCheck = idx >= 0 && f < s.cue(CHECKS[idx].cue) + 22 && !s.after('n11');
  const night = idx >= 3;
  const growP = s.after('grow') ? interpolate(f, [s.cue('grow'), s.cue('grow') + 60], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)}) : 0;
  const shS = s.after('s04') ? [0.55, 0.75, 0.95, 1.15, 1.35, 1.5][idx + 1] + growP * 0.8 : 0;
  const shEmerge = s.after('s04') ? interpolate(f, [s.at('s04') - 10, s.at('s04') + 20], [0, 1], clamp) : 0;
  const news = s.after('news3') ? 3 : s.after('news2') ? 2 : 1;
  const head = ['MARKETS TUMBLE', 'WORST WEEK IN YEARS', 'IS THIS THE BIG ONE?'][news - 1];
  const pct = ['−8%', '−14%', '−19%'][news - 1];
  // flying newspapers during news2/news3
  const fly = (start: number, i: number) => {
    const t = f - start;
    if (t < 0 || t > 70) return null;
    const x = interpolate(t, [0, 70], [-500 + i * 200, 2400 - i * 300]);
    const y = 300 + i * 160 + Math.sin(t / 8 + i) * 40;
    return <Newspaper key={`${start}-${i}`} x={x} y={y} s={0.75} rot={-20 + t * (i % 2 ? 1.4 : -1.2)} head={['MARKETS PLUNGE', 'SELL-OFF!', 'PANIC SPREADS'][i % 3]} />;
  };
  let cam: Cam;
  if (inCheck) cam = {...INS, zoom: 1.12};
  else if (s.after('grow')) cam = camKeys(f, [{f: s.cue('grow'), cam: {x: 1000, y: 520, zoom: 1.2}}, {f: s.cue('grow') + 60, cam: {x: 1000, y: 470, zoom: 0.95}}]);
  else if (s.after('n11')) cam = {x: 980, y: 560, zoom: 1.25};
  else if (s.after('f03')) cam = camKeys(f, [{f: s.at('f03'), cam: {x: 1020, y: 560, zoom: 1.5}}, {f: s.line('f03').end, cam: {x: 1060, y: 540, zoom: 1.75}}]);
  else if (s.after('news3')) cam = {x: 1300, y: 420, zoom: 1.9};
  else cam = camKeys(f, [{f: 0, cam: {x: 1250, y: 450, zoom: 1.7}}, {f: s.cue('news2'), cam: {x: 960, y: 540, zoom: 1}}]);
  cam = drift(cam, f, 0.5);
  if (inCheck) cam = shake(cam, f, s.cue(CHECKS[idx].cue), 8, 6);
  const c = idx >= 0 ? CHECKS[idx] : CHECKS[0];
  return (
    <Stage
      theme="horror"
      cam={cam}
      set={<LivingRoom frame={f} mood={night ? 'night' : 'day'} red={s.after('grow') ? 0.5 : night ? 0.25 : 0} tv={<TvNews frame={f} head={head} pct={pct} />} />}
      front={
        <>
          <g>
            <rect x={INSERT - 1300} y={-300} width={2600} height={1700} fill={night ? '#06030a' : '#0b0d16'} />
            <PhoneInsert cx={INSERT} cy={560} s={0.95} glow="#ff3040">
              <PortfolioScreen value={c.value} month={interpolate(c.value, [14300, 18600], [5.4, 2.6])} time={c.time} crashMode />
            </PhoneInsert>
            <Thumb x={INSERT + 150} y={760} />
          </g>
          {shS > 0 && <Shadow uid="p3sh" frame={f} x={1250} y={905 + shS * 60} s={shS} emerge={shEmerge} smile={0.2 + idx * 0.1} talk={s.mouth('shadow')} aura={0.6 + growP * 0.6} look={{x: -0.8, y: 0.2}} arms={[{a: 40 + growP * 60, len: 150, bend: 20}, {a: 20, len: 140, bend: 20}]} />}
          <Finn
            uid="p3f"
            frame={f}
            x={960}
            y={905}
            facing={1}
            mood={s.after('grow') ? 'scared' : night ? 'tired' : 'worried'}
            talk={s.mouth('finn')}
            look={s.after('news1') && !s.after('f03') ? {x: 1, y: -0.4} : {x: 0.1, y: 0.9}}
            arms={[{a: 10}, {a: -138, len: 66}]}
            hold={<Phone x={0} y={-10} s={0.8} back glow={1} />}
            scarf={interpolate(idx, [-1, 4], [1, 0.6])}
            blinkSeed={6}
          />
          <CoffeeTable x={620} y={905} night={night}>
            <rect x={-120} y={-100} width={130} height={34} fill="#efeadf" stroke={OUT} strokeWidth={4} transform="rotate(-6)" />
          </CoffeeTable>
          {s.after('news2') && fly(s.cue('news2'), 0)}
          {s.after('news2') && fly(s.cue('news2') + 10, 1)}
          {s.after('news3') && fly(s.cue('news3'), 2)}
          {s.after('news3') && fly(s.cue('news3') + 12, 3)}
          {night && !inCheck && <Dark id="p3d" o={0.55} holes={[{x: 950, y: 580, r: 360}, {x: 1420, y: 370, r: 260}]} />}
        </>
      }
      overlay={
        <>
          <Light kind={night ? 'night' : 'tv'} strength={night ? 0.5 : 0.3} />
          <FilmLook frame={f} vignette={night ? 0.7 : 0.45} />
          {s.after('n12') && !inCheck && (
            <div style={{position: 'absolute', left: 90, top: 80, fontFamily: SUB_FONT, color: '#ff6b6b'}}>
              <div style={{fontSize: 24, letterSpacing: 5}}>TIMES CHECKED TODAY</div>
              <div style={{fontFamily: TITLE_FONT, fontSize: 150, lineHeight: 1}}>{Math.round(interpolate(f, [s.at('n12'), s.at('n12') + 40], [5, 47], clamp))}</div>
            </div>
          )}
        </>
      }
    />
  );
};

// ════════════ 4. THE STORM ════════════
export const S4: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const lightningAt = [4, s.cue('grin') + 8];
  const flash = Math.max(...lightningAt.map((t) => (f >= t && f < t + 10 ? (Math.floor((f - t) / 2) % 2 ? 0.4 : 1) : 0)));
  const bob = Math.sin(f / 14) * 16;
  const roll = Math.sin(f / 19) * 6;
  const boat = {x: 780, y: 800 + bob};
  const emerge = interpolate(f, [0, 60], [0, 1], clamp);
  const grin = s.after('grin');
  let cam: Cam;
  if (s.after('n14')) cam = camKeys(f, [{f: s.at('n14'), cam: {x: 1000, y: 500, zoom: 1.1}}, {f: s.line('n15').end, cam: {x: 1000, y: 520, zoom: 0.85}}]);
  else if (grin) cam = {x: 1430, y: 330, zoom: 2.2};
  else if (s.after('f05')) cam = {x: boat.x + 20, y: 560, zoom: 2.0};
  else if (s.after('s06')) cam = camKeys(f, [{f: s.at('s06'), cam: {x: 1350, y: 420, zoom: 1.45}}, {f: s.line('s08').end, cam: {x: 1420, y: 370, zoom: 1.8}}]);
  else if (s.after('drop')) cam = camKeys(f, [{f: s.cue('drop'), cam: {x: 900, y: 520, zoom: 1.1}}, {f: s.line('f04').end, cam: {x: boat.x, y: 560, zoom: 1.8}}]);
  else cam = camKeys(f, [{f: 0, cam: {x: 1000, y: 470, zoom: 0.9}}, {f: s.cue('drop'), cam: {x: 960, y: 520, zoom: 1.05}}]);
  cam = drift(cam, f, 0.9);
  if (f < 18) cam = shake(cam, f, 4, 14, 12);
  if (grin) cam = shake(cam, f, s.cue('grin') + 8, 14, 10);
  const dropT = s.after('drop') ? f - s.cue('drop') : -1;
  return (
    <Stage
      theme="horror"
      cam={cam}
      set={<StormSea frame={f} flash={flash} />}
      front={
        <>
          <Shadow uid="p4sh" frame={f} x={1430} y={1300} s={2.9} emerge={emerge} smile={grin ? 1 : s.after('s06') ? 0.45 : 0.2} talk={s.mouth('shadow')} aura={1.3} eyes={grin ? 'narrow' : 'narrow'} look={{x: -0.9, y: 0.6}} arms={[{a: 120, len: 220, bend: 40}, {a: 60 + Math.sin(f / 20) * 10, len: 200, bend: 30}]} />
          <g transform={`rotate(${roll} ${boat.x} ${boat.y})`}>
            <Finn uid="p4f" frame={f} x={boat.x} y={boat.y - 40} s={0.62} facing={1} mood={s.after('drop') ? 'scared' : 'worried'} talk={s.mouth('finn')} look={s.after('s06') ? {x: 1, y: -0.7} : {x: 0.3, y: -0.5}} arms={[{a: 60, bend: -30}, {a: 70, bend: 30}]} scarf={0.45} blinkSeed={8} />
            <PaperBoat x={boat.x} y={boat.y} s={0.8} />
          </g>
          {/* wave spray in front of the boat */}
          <path d={`M ${boat.x - 320} ${boat.y + 40} Q ${boat.x} ${boat.y + 10 + Math.sin(f / 7) * 12} ${boat.x + 320} ${boat.y + 40} L ${boat.x + 320} ${boat.y + 200} L ${boat.x - 320} ${boat.y + 200} Z`} fill="#070205" opacity={0.92} />
        </>
      }
      overlay={
        <>
          <Light kind="night" strength={0.45} />
          <FilmLook frame={f} vignette={0.8} tint="#40000a" tintMode="screen" />
          {dropT >= 0 && !s.after('s07') && (
            <AbsoluteFill style={{justifyContent: 'flex-start', alignItems: 'center', paddingTop: 70}}>
              <div style={{fontFamily: SUB_FONT, fontWeight: 800, fontSize: 120, color: '#ff3b4a', textShadow: '0 0 30px rgba(255,30,40,0.7)', opacity: interpolate(dropT, [0, 6], [0, 1], clamp), transform: `translateY(${interpolate(dropT, [0, 10], [-60, 0], {...clamp, easing: Easing.out(Easing.back(2))})}px)`}}>
                $13,000
              </div>
              <div style={{fontFamily: SUB_FONT, fontWeight: 700, fontSize: 44, color: '#ffb3b8', opacity: interpolate(dropT, [8, 16], [0, 1], clamp)}}>▼ 35% · −$7,000</div>
            </AbsoluteFill>
          )}
          <Black v={interpolate(f, [0, 5], [1, 0], clamp)} />
        </>
      }
    />
  );
};
