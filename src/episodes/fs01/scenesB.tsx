// FINN STICKS #1 "DEBT." – scenes 5–8
import React from 'react';
import {AbsoluteFill, Easing, interpolate} from 'remotion';
import {useScene} from '../../engine/SceneContext';
import {Stage} from '../../stage/Stage';
import {camKeys, drift, shake, walk, type Cam} from '../../stage/camera';
import {Finn, Shadow, OUT} from '../../finnsticks/characters';
import {Light} from '../../fx/lighting';
import {Flash, Sparkles} from '../../fx/fx';
import {SUB_FONT, TITLE_FONT} from '../../lib/theme';
import {Bedroom, Black, Corridor, CreditCard, Dark, FilmLook, FutureWindow, Glow, Lamp, Passerby, PayoffChart, Phone, PhoneInsert, Street, UIText, payoff} from '../../finnsticks/kit';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const head = (x: number, y: number, s = 1) => ({x, y: y - 500 * s});
const INSERT = 4000;
const INS: Cam = {x: INSERT, y: 540, zoom: 1};

// ════════════ 5. THE PRISON ════════════
const Door: React.FC<{frame: number; rattle: number}> = ({frame, rattle}) => {
  const dx = rattle > 0 ? Math.sin(frame * 2.3) * 4 * rattle : 0;
  return (
    <g transform={`translate(${dx} 0)`}>
      <rect x={100} y={330} width={300} height={570} fill="#2b2026" stroke={OUT} strokeWidth={8} />
      <rect x={130} y={370} width={240} height={220} fill="#241a20" stroke={OUT} strokeWidth={4} />
      <rect x={130} y={620} width={240} height={240} fill="#241a20" stroke={OUT} strokeWidth={4} />
      <circle cx={360} cy={620} r={14} fill="#b8a46a" stroke={OUT} strokeWidth={4} />
      {/* chain + padlock */}
      {Array.from({length: 7}).map((_, i) => (
        <ellipse key={i} cx={260 + i * 26} cy={610 + Math.sin(i) * 4} rx={i % 2 ? 6 : 14} ry={i % 2 ? 13 : 12} fill="none" stroke="#6a6670" strokeWidth={7} />
      ))}
      <rect x={300} y={630} width={50} height={46} rx={6} fill="#8c7a3a" stroke={OUT} strokeWidth={5} />
      <path d="M 308 632 Q 325 600 342 632" stroke="#6a6670" strokeWidth={7} fill="none" />
    </g>
  );
};

const Memory: React.FC<{x: number; y: number; t: number; kind: 'phone' | 'dinner' | 'clothes'; out: number}> = ({x, y, t, kind, out}) => {
  if (t < 0) return null;
  const o = interpolate(t, [0, 15], [0, 1], clamp) * (1 - out);
  const art: Record<string, React.ReactNode> = {
    phone: (
      <g>
        <rect x={-30} y={-50} width={60} height={100} rx={10} fill="#3a3a44" stroke={OUT} strokeWidth={4} />
        <rect x={-24} y={-42} width={48} height={80} fill="#55556a" />
        <path d="M -60 60 L 60 60" stroke="#777" strokeWidth={6} />
      </g>
    ),
    dinner: (
      <g>
        <ellipse cx={0} cy={20} rx={80} ry={22} fill="#ddd" stroke={OUT} strokeWidth={4} />
        <ellipse cx={0} cy={16} rx={50} ry={12} fill="#c9c9c9" />
        <path d="M 70 -40 L 70 30 M 90 -40 L 90 30" stroke="#aaa" strokeWidth={5} />
      </g>
    ),
    clothes: (
      <g>
        <path d="M -80 50 Q -40 -10 0 30 Q 40 -20 80 50 Z" fill="#888" stroke={OUT} strokeWidth={4} />
        <rect x={10} y={0} width={36} height={22} fill="#fff" stroke={OUT} strokeWidth={3} />
        <text x={28} y={16} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={12} fill="#c0141f">
          TAG
        </text>
      </g>
    ),
  };
  return (
    <g transform={`translate(${x} ${y - t * 0.15}) scale(1.35)`} opacity={o}>
      <rect x={-130} y={-100} width={260} height={200} rx={24} fill="#0a080c" opacity={0.78} stroke="#d8d2de" strokeWidth={3} />
      <g style={{filter: 'grayscale(1)'}}>{art[kind]}</g>
      <g transform="translate(0 78) rotate(-8)">
        <rect x={-100} y={-22} width={200} height={40} rx={6} fill="none" stroke="#e0222c" strokeWidth={4} />
        <text x={0} y={10} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={32} fill="#e0222c">
          STILL PAYING
        </text>
      </g>
    </g>
  );
};

export const S5: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const tr = s.progress('transform');
  const took = s.after('take');
  const atWindow = s.after('window') && !s.after('door');
  const atDoor = s.after('door');
  const tower = s.after('tower');
  const slideP = interpolate(f, [s.cue('slide'), s.cue('slide') + 30], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const reach = s.progress('reach');
  const memOut = interpolate(f, [s.at('memEnd') + 10, s.at('memEnd') + 50], [0, 1], clamp);
  // Finn walks to the door
  const wd = walk(f, s.cue('door') - 30, s.cue('door') + 5, 960, 520);
  const finnX = atDoor || f > s.cue('door') - 30 ? wd.x : 960;
  const facing: 1 | -1 = atDoor || f > s.cue('door') - 30 ? -1 : 1;
  const shX = tower ? 820 : 1360;
  const shS = tower ? interpolate(f, [s.cue('tower'), s.cue('tower') + 25], [1.4, 2.1], clamp) : 1.4;
  let cam: Cam;
  if (atWindow) cam = camKeys(f, [{f: s.at('window'), cam: {x: 1560, y: 470, zoom: 1.6}}, {f: s.beat('window').end, cam: {x: 1590, y: 440, zoom: 2.0}}]);
  else if (tower && !s.after('reach')) cam = {x: 620, y: 460, zoom: 1.15, rot: -3};
  else if (atDoor) cam = camKeys(f, [{f: s.cue('door'), cam: {x: 450, y: 600, zoom: 1.6}}, {f: s.cue('door') + 40, cam: {x: 480, y: 620, zoom: 1.75}}, ...(s.after('reach') ? [{f: s.at('reach'), cam: {x: 520, y: 640, zoom: 1.7}}, {f: s.beat('reach').end, cam: {x: 560, y: 760, zoom: 2.3}}] : [])]);
  else cam = drift(camKeys(f, [{f: 0, cam: {x: 960, y: 540, zoom: 1.3, rot: 2}}, {f: s.beat('transform').end, cam: {x: 960, y: 540, zoom: 1.0, rot: 0}}, {f: s.at('n15'), cam: {x: 1000, y: 560, zoom: 1.2}}]), f);
  if (tower) cam = shake(cam, f, s.cue('tower'), 18, 10);
  const paycheck = s.after('paycheck') && !s.after('mem1');
  const ripped = took ? interpolate(f, [s.cue('take'), s.cue('take') + 25], [0, 1], clamp) : 0;
  return (
    <Stage
      theme="horror"
      cam={cam}
      speakers={{finn: head(finnX, 905), shadow: head(shX, 930, Math.min(shS, 1.6))}}
      set={<Bedroom frame={f} mood="prison" papers={tr} bars={tr} />}
      front={
        <>
          <Door frame={f} rattle={atDoor && f < s.cue('door') + 40 ? 1 : 0} />
          {/* life outside the window */}
          <g>
            <clipPath id="s5win">
              <rect x={1430} y={190} width={360} height={430} />
            </clipPath>
            <g clipPath="url(#s5win)">
              <Passerby x={1380 + ((f * 1.4) % 520)} y={600} s={0.38} color="#5aa0e0" frame={f} />
              <Passerby x={1460 + ((f * 1.4) % 520)} y={600} s={0.34} color="#e88aa8" frame={f + 7} hat="#f1c40f" />
              <Passerby x={1900 - ((f * 1.1) % 560)} y={608} s={0.3} color="#7cc46a" frame={f} facing={-1} />
              <circle cx={1700} cy={260} r={36} fill="#fff6b0" />
            </g>
          </g>
          <Shadow
            uid="s5sh"
            frame={f}
            x={shX}
            y={930}
            s={shS}
            emerge={interpolate(tr, [0, 0.6], [0.3, 1], clamp)}
            smile={s.after('reach') ? 1 : tower ? 0.7 : 0.4}
            talk={s.mouth('shadow')}
            aura={1 + (tower ? 0.4 : 0)}
            look={{x: tower ? -0.6 : -1, y: tower ? 0.8 : 0.2}}
            arms={took && f < s.cue('take') + 40 ? [{a: -80, len: 220, bend: -20}, {a: 30, len: 140}] : tower ? [{a: 120, len: 170, bend: 30}, {a: 120, len: 170, bend: 30}] : [{a: 30, len: 140, bend: 20}, {a: 30, len: 140, bend: 20}]}
          />
          <Finn
            uid="s5f"
            frame={f}
            x={finnX}
            y={905}
            facing={facing}
            walking={wd.walking}
            walkPhase={wd.walkPhase}
            mood={atDoor ? 'scared' : s.after('n19') ? 'sad' : took ? 'worried' : 'scared'}
            talk={s.mouth('finn')}
            look={atWindow ? {x: 1, y: -0.6} : tower ? {x: 0.4, y: -1} : s.after('reach') ? {x: -0.5, y: 0.9} : {x: 0.4, y: 0}}
            chain={interpolate(tr, [0.4, 0.9], [0, 1], clamp)}
            stones={tr > 0.55}
            squash={tr > 0.55 ? 0.95 : 1}
            lean={tr > 0.55 ? 4 : 0}
            drain={0.15 + tr * 0.15}
            arms={
              s.after('reach')
                ? [{a: 12}, {a: interpolate(reach, [0, 1], [30, 62]), len: 80}]
                : atDoor && f < s.cue('door') + 40
                  ? [{a: 12}, {a: 92, len: 76}]
                  : paycheck
                    ? [{a: 12}, {a: -135, len: 70}]
                    : [{a: 10}, {a: 10}]
            }
            hold={
              paycheck ? (
                <g transform="translate(0 -20) rotate(-6)">
                  <rect x={-70} y={-34} width={140} height={68} rx={6} fill="#d9f2d0" stroke={OUT} strokeWidth={4} />
                  <text x={0} y={-6} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={16} fill="#1f5a2a">
                    PAYCHECK
                  </text>
                  <text x={0} y={20} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={20} fill="#1f5a2a">
                    {took ? '$1,550' : '$2,400'}
                  </text>
                </g>
              ) : undefined
            }
          />
          {/* chunk of the paycheck flies to the monster */}
          {took && ripped < 1 && (
            <g transform={`translate(${interpolate(ripped, [0, 1], [1050, 1330])} ${interpolate(ripped, [0, 1], [640, 380])}) rotate(${ripped * 40}) scale(${1 - ripped * 0.6})`} opacity={1 - ripped}>
              <rect x={-60} y={-24} width={120} height={48} rx={4} fill="#d9f2d0" stroke={OUT} strokeWidth={4} />
              <text x={0} y={10} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={24} fill="#b3121b">
                −$850
              </text>
            </g>
          )}
          {/* the second card slides under the door */}
          {slideP > 0 && (
            <g>
              <CreditCard x={interpolate(slideP, [0, 1], [300, 560])} y={888} s={0.55} kind="red" glow={0.9} rot={-2} />
            </g>
          )}
          <Memory x={560} y={330} t={f - s.cue('mem1')} kind="phone" out={memOut} />
          <Memory x={960} y={260} t={f - s.cue('mem2')} kind="dinner" out={memOut} />
          <Memory x={1360} y={330} t={f - s.cue('mem3')} kind="clothes" out={memOut} />
          <Dark id="s5d" o={0.5} holes={[{x: 1610, y: 400, r: 340}, {x: finnX, y: 600, r: 380}, {x: 560, y: 880, r: slideP * 200}]} />
        </>
      }
      overlay={
        <>
          <Light kind="night" strength={0.55} />
          <FilmLook frame={f} vignette={0.8} tint="rgba(120,110,140,0.25)" tintMode="saturation" />
          {tower && <Flash t={f - s.cue('tower')} dur={6} color="#ff2a2a" />}
        </>
      }
    />
  );
};

// ════════════ 6. THE STOLEN FUTURE ════════════
const WINS: {x: number; kind: 'house' | 'travel' | 'business' | 'retire'; cue: string}[] = [
  {x: 900, kind: 'house', cue: 'w1'},
  {x: 1700, kind: 'travel', cue: 'w2'},
  {x: 2500, kind: 'business', cue: 'w3'},
  {x: 3300, kind: 'retire', cue: 'w4'},
];
const FINAL_X = 4250;

export const S6: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  // Finn walks window to window
  const legs: [number, number, number, number][] = [
    [s.at('walk'), s.cue('w1') + 20, 200, 760],
    [s.cue('w2') - 30, s.cue('w2') + 20, 760, 1560],
    [s.cue('w3') - 30, s.cue('w3') + 20, 1560, 2360],
    [s.cue('w4') - 30, s.cue('w4') + 20, 2360, 3160],
    [s.cue('final') - 10, s.cue('final') + 45, 3160, 4000],
  ];
  let fx = 200;
  let walking = false;
  let phase = 0;
  for (const [a, b, x0, x1] of legs) {
    if (f >= a) {
      const w = walk(f, a, b, x0, x1);
      fx = w.x;
      walking = w.walking;
      phase = w.walkPhase + x0 / 19;
    }
  }
  const shutOf = (cue: string) => interpolate(f, [s.cue(cue) + 26, s.cue(cue) + 34], [0, 1], {...clamp, easing: Easing.in(Easing.quad)});
  const kneel = s.after('kneel');
  const fade = s.progress('fade');
  const scarf = kneel ? interpolate(f, [s.cue('kneel'), s.beat('fade').end], [1, 0], clamp) : 1;
  const finalLook = s.after('final') && !kneel;
  let cam: Cam;
  if (finalLook) cam = camKeys(f, [{f: s.cue('final') + 20, cam: {x: fx + 150, y: 520, zoom: 1.2}}, {f: s.line('n25').end, cam: {x: FINAL_X, y: 390, zoom: 2.0}}]);
  else if (kneel) cam = camKeys(f, [{f: s.cue('kneel'), cam: {x: 4000, y: 700, zoom: 2.0}}, {f: s.beat('fade').end, cam: {x: 4000, y: 650, zoom: 1.6}}]);
  else cam = {x: fx + 160, y: 520, zoom: 1.2};
  cam = drift(cam, f, 0.4);
  // Shadow follows high in the dark, reaching for each shutter
  const shX = fx - 330;
  const shFade = finalLook || kneel ? interpolate(f, [s.cue('final'), s.cue('final') + 40], [0.75, 0.25], clamp) : 0.75;
  const reaching = WINS.some((w) => f > s.cue(w.cue) + 10 && f < s.cue(w.cue) + 40);
  return (
    <Stage
      theme="horror"
      cam={cam}
      speakers={{finn: head(fx, 905, 0.7), shadow: head(Math.max(shX, fx - 200), 880, 1.0)}}
      set={<Corridor width={4800} />}
      front={
        <>
          {WINS.map((w) => (
            <FutureWindow key={w.kind} x={w.x} kind={w.kind} shut={shutOf(w.cue)} frame={f} />
          ))}
          <g transform="translate(0 -70)">
            <FutureWindow x={FINAL_X} kind="bills" shut={0} frame={f} w={720} h={420}>
              {/* the older Finn, still at the same desk, still paying */}
              <Glow x={560} y={250} r={380} color="#ffcf7a" o={0.45} id="s6lampglow" />
              <g transform="translate(360 560)">
                <Finn uid="s6old" frame={f} s={0.78} old={1} mood="tired" look={{x: 0, y: 0.9}} arms={[{a: -115, len: 60}, {a: -105 + Math.sin(f / 5) * 6, len: 62}]} hold={<path d="M 0 -26 L 0 26" stroke="#c9a040" strokeWidth={7} />} />
              </g>
              <rect x={0} y={330} width={720} height={90} fill="#3a2a22" stroke={OUT} strokeWidth={4} />
              {Array.from({length: 8}).map((_, i) => (
                <rect key={i} x={70} y={318 - i * 9} width={150} height={12} fill={i % 2 ? '#e9e3d6' : '#f3efe6'} stroke={OUT} strokeWidth={2} />
              ))}
              <g transform="translate(360 326)">
                <rect x={-80} y={-12} width={160} height={14} fill="#f3eee4" stroke={OUT} strokeWidth={2} />
                <text x={0} y={0} textAnchor="middle" fontFamily={SUB_FONT} fontWeight={800} fontSize={11} fill="#c0141f">
                  PAYMENT DUE
                </text>
              </g>
              <Lamp x={600} y={332} s={0.75} />
              <text x={140} y={210} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={40} fill="#c9b89a" opacity={0.8}>
                AGE 65
              </text>
            </FutureWindow>
          </g>
          <Shadow
            uid="s6sh"
            frame={f}
            x={shX}
            y={880}
            s={1.5}
            emerge={shFade}
            smile={s.after('s12') ? 0.9 : 0.5}
            talk={s.mouth('shadow')}
            aura={0.9}
            look={{x: -1, y: 0.3}}
            arms={reaching ? [{a: 30, len: 140}, {a: 125, len: 330, bend: -30}] : [{a: 30, len: 140, bend: 20}, {a: 30, len: 140, bend: 20}]}
          />
          <Finn
            uid="s6f"
            frame={f}
            x={fx}
            y={905}
            s={0.7}
            walking={walking}
            walkPhase={phase}
            legs={kneel ? 'kneel' : 'stand'}
            mood={kneel ? 'sad' : s.after('w2') ? 'sad' : 'worried'}
            talk={s.mouth('finn')}
            look={finalLook ? {x: 0.6, y: -1} : walking ? {x: 1, y: -0.5} : {x: 0.5, y: -0.9}}
            arms={kneel ? [{a: 4}, {a: 4}] : s.after('f07') && !s.after('w3') ? [{a: 80}, {a: 60}] : [{a: 12}, {a: 12}]}
            scarf={scarf}
            drain={0.15 + fade * 0.3}
            squash={kneel ? 0.95 : 1}
          />
        </>
      }
      overlay={
        <>
          <Light kind="night" strength={0.35} />
          <FilmLook frame={f} vignette={0.85} />
          <Black v={fade * 0.8} />
        </>
      }
    />
  );
};

// ════════════ 7. STARVE THE MONSTER ════════════
const PLAN = [
  'MY PLAN',
  '1. Every debt: Credit card – $10,000 – 24% APR',
  '2. Stop borrowing. No new charges.',
  '3. Cancel: StreamMax ✗   GameBox ✗   Snack Club ✗',
  '4. Pay $600 a month – highest interest first',
  '5. Keep paying the minimum on everything else',
];

export const S7: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const notif = s.after('notif');
  const declined = s.after('stops');
  const atDesk = s.after('desk');
  const inChart = s.after('chart') && !s.after('tiny');
  const tiny = s.after('tiny');
  const scarfOn = s.after('scarf');
  const scarf = scarfOn ? interpolate(f, [s.cue('scarf'), s.cue('scarf') + 40], [0.1, 1], clamp) : 0.1;
  const planP = interpolate(f, [s.at('plan'), s.line('n30').end], [0, PLAN.length], clamp);
  const chartP = interpolate(f, [s.at('chart'), s.beat('chartEnd').end - 10], [0, 1], {...clamp, easing: Easing.inOut(Easing.sin)});
  const pts = payoff();
  const bal = pts[Math.floor(chartP * (pts.length - 1))];
  const bend = s.after('bend');
  let cam: Cam;
  if (!atDesk) {
    if (s.after('pause') && !declined) cam = camKeys(f, [{f: s.at('pause'), cam: {x: 960, y: 620, zoom: 2.2}}, {f: s.beat('pause').end, cam: {x: 960, y: 640, zoom: 2.8}}]);
    else if (notif && !bend) cam = {...INS, zoom: 1};
    else cam = camKeys(f, [{f: 0, cam: {x: 1000, y: 560, zoom: 1.4}}, {f: s.cue('bend') + 40, cam: {x: 1060, y: 540, zoom: 1.25}}]);
  } else if (inChart) cam = {x: INSERT + 3000, y: 540, zoom: 1};
  else if (atDesk && !s.after('chart')) cam = f < s.at('n28') ? {x: 960, y: 560, zoom: 1.3} : {...INS, zoom: 1.02 + (f - s.at('n28')) * 0.0005};
  else cam = camKeys(f, [{f: s.cue('tiny'), cam: {x: 960, y: 600, zoom: 1.7}}, ...(scarfOn ? [{f: s.cue('scarf'), cam: {x: 960, y: 560, zoom: 1.9}}, {f: s.cue('scarf') + 70, cam: {x: 960, y: 540, zoom: 1.4}}] : [])]);
  cam = drift(cam, f, 0.5);
  const phoneUI = (
    <PhoneInsert cx={INSERT} cy={560} s={0.95} dark glow="#ffcf7a">
      <rect x={-220} y={-300} width={440} height={420} rx={30} fill="#1d150a" stroke="#ffcf5a" strokeWidth={4} />
      <UIText x={0} y={-220} size={30} color="#ffcf5a" weight={800}>
        NEW CREDIT OFFER
      </UIText>
      <UIText x={0} y={-110} size={110} weight={800} color="#ffffff">
        $15,000
      </UIText>
      <UIText x={0} y={-40} size={28} color="#d9c9a8">
        You&apos;re pre-approved!
      </UIText>
      <rect x={-190} y={20} width={180} height={70} rx={35} fill={declined ? '#333' : '#2fd17a'} />
      <UIText x={-100} y={66} size={28} weight={800} color="#05210f">
        ACCEPT
      </UIText>
      <rect x={10} y={20} width={180} height={70} rx={35} fill={declined ? '#d8262b' : '#3a3440'} stroke={declined ? '#fff' : 'none'} strokeWidth={4} />
      <UIText x={100} y={66} size={28} weight={800} color="#fff">
        DECLINE
      </UIText>
    </PhoneInsert>
  );
  return (
    <Stage
      theme="horror"
      cam={cam}
      speakers={{finn: head(960, 905), shadow: tiny ? head(1180, 742, 0.22) : inChart ? head(INSERT + 3000 + 700, 900, 0.3) : head(1250, 930, 1.6)}}
      set={
        <g>
          <rect x={-500} y={-400} width={3000} height={1900} fill="#06050a" />
          {atDesk && <Bedroom frame={f} mood="night" clock="9:15" />}
        </g>
      }
      front={
        <>
          {!atDesk && (
            <g>
              <Shadow uid="s7sh" frame={f} x={1260} y={930} s={1.7} lean={bend ? -16 : 0} emerge={1} smile={declined ? 0 : bend ? 0.9 : 0.5} eyes={declined ? 'wide' : 'narrow'} talk={s.mouth('shadow')} look={{x: -1, y: 0.8}} arms={[{a: 60, len: 200, bend: 30}, {a: 30, len: 150}]} />
              <Finn uid="s7f" frame={f} x={960} y={905} legs="kneel" mood={s.after('f08') ? 'determined' : 'sad'} talk={s.mouth('finn')} look={{x: 0, y: 0.8}} scarf={0.1} drain={0.3} arms={[{a: 10}, {a: -138, len: 66}]} hold={notif ? <Phone x={0} y={-10} s={0.8} back glow={declined ? 0.2 : 1} /> : undefined} />
              <Dark id="s7d" o={0.7} holes={notif ? [{x: 960, y: 640, r: declined ? 260 : 420}] : []} />
            </g>
          )}
          {atDesk && (
            <g>
              <Lamp x={1380} y={760} on={interpolate(f, [s.cue('desk'), s.cue('desk') + 8], [0, 1], clamp)} />
              <Finn uid="s7fd" frame={f} x={960} y={985} mood={tiny ? 'determined' : 'determined'} talk={s.mouth('finn')} look={tiny ? {x: 1, y: 0.7} : {x: 0, y: 0.8}} scarf={scarf} drain={0.3 - scarf * 0.3} arms={[{a: -110, len: 62}, {a: -100 + Math.sin(f / 4) * (tiny ? 0 : 8), len: 64}]} hold={<path d="M 0 -30 L 0 30" stroke="#f1c40f" strokeWidth={8} strokeLinecap="round" />} />
              <rect x={560} y={760} width={1000} height={40} fill="#5a3a2a" stroke={OUT} strokeWidth={6} />
              <rect x={600} y={800} width={920} height={200} fill="#3e281e" stroke={OUT} strokeWidth={6} />
              <rect x={820} y={740} width={260} height={24} fill="#f3eee4" stroke={OUT} strokeWidth={3} transform="rotate(-3 950 750)" />
              {tiny && <Shadow uid="s7tiny" frame={f} x={1180} y={742} s={0.22} eyes="sad" smile={0} talk={s.mouth('shadow')} aura={0.4} look={{x: -1, y: -0.5}} />}
              {scarfOn && <Sparkles x={960} y={720} t={f - s.cue('scarf')} r={220} color="#ffd0a0" />}
              {scarfOn && <Glow x={960} y={700} r={700} color="#ffb86a" o={0.35 * scarf} id="s7warm" />}
              <Dark id="s7dd" o={0.55 - scarf * 0.35} holes={[{x: 1300, y: 640, r: 600}]} />
            </g>
          )}
          {/* ── insert: phone offer ── */}
          <g>
            <rect x={INSERT - 1200} y={-300} width={2400} height={1700} fill="#020203" />
            {phoneUI}
            {/* the plan, handwritten */}
            {atDesk && (
              <g>
                <rect x={INSERT - 1200} y={-300} width={2400} height={1700} fill="#1a120c" />
                <Glow x={INSERT + 300} y={200} r={900} color="#ffc66e" o={0.35} id="s7plan" />
                <g transform={`translate(${INSERT} 540) rotate(-2)`}>
                  <rect x={-640} y={-420} width={1280} height={840} fill="#f6f0e2" stroke={OUT} strokeWidth={8} />
                  {Array.from({length: 11}).map((_, i) => (
                    <line key={i} x1={-640} y1={-300 + i * 70} x2={640} y2={-300 + i * 70} stroke="#9ec3e6" strokeWidth={2} />
                  ))}
                  <line x1={-520} y1={-420} x2={-520} y2={420} stroke="#e8a0a0" strokeWidth={3} />
                  {PLAN.map((line, i) => {
                    const p = Math.max(0, Math.min(1, planP - i));
                    if (p <= 0) return null;
                    const chars = Math.floor(line.length * p);
                    return (
                      <text key={i} x={i === 0 ? 0 : -490} y={-330 + i * 120 + (i ? 30 : 0)} textAnchor={i === 0 ? 'middle' : 'start'} fontFamily={i === 0 ? TITLE_FONT : SUB_FONT} fontWeight={i === 0 ? 400 : 600} fontSize={i === 0 ? 90 : 42} fill={i === 3 ? '#b3121b' : '#1f2a44'}>
                        {line.slice(0, chars)}
                      </text>
                    );
                  })}
                  {planP > 2.8 && <CreditCard x={440} y={300} s={0.9} kind="red" rot={18} label="✂  ✂  ✂" />}
                  {planP > 2.8 && <path d="M 350 240 L 540 360" stroke="#1f2a44" strokeWidth={8} />}
                </g>
              </g>
            )}
          </g>
          {/* ── insert: the payoff chart, the monster shrinking beside it ── */}
          <g>
            <rect x={INSERT + 3000 - 1200} y={-300} width={2400} height={1700} fill="#09070c" />
            <PayoffChart x={INSERT + 3000 - 230} y={475} p={chartP} s={1.22} />
            <Shadow uid="s7chart" frame={f} x={INSERT + 3000 + 760} y={880} s={0.3 + 1.0 * (bal / 10000)} smile={0} eyes={bal < 4000 ? 'sad' : 'narrow'} aura={0.4 + bal / 10000} look={{x: -1, y: 0}} />
          </g>
        </>
      }
      overlay={
        <>
          <Light kind="night" strength={atDesk ? 0.3 - scarf * 0.3 : 0.6} />
          {scarfOn && <Light kind="warm" strength={0.6 * scarf} />}
          <FilmLook frame={f} vignette={0.75} />
          {atDesk && <Flash t={f - s.cue('desk')} dur={6} color="#ffd9a0" />}
        </>
      }
    />
  );
};

// ════════════ 8. THE FINAL TEMPTATION ════════════
const INS8 = 9000; // far from the street so the long tracking shot never sees it
export const S8: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const outside = s.after('outside');
  const app = s.after('app') && !s.after('outside');
  const showZero = app && f < s.beat('zero').start + 50;
  const buzz = s.after('buzz');
  const zoom = s.after('zoom');
  const eyes = s.after('eyes');
  const dismissed = s.after('dismiss');
  const end = s.after('end');
  const insertOn = (buzz && !dismissed) || showZero;
  // Finn strolls down the street
  const w0 = walk(f, s.at('walkOut'), s.cue('buzz') - 10, 300, 900);
  const w1 = walk(f, s.cue('dismiss') + 20, s.cue('end'), 900, 2500, (t) => t);
  const fx = dismissed ? w1.x : w0.x;
  const walking = dismissed ? w1.walking : w0.walking;
  const phase = dismissed ? w1.walkPhase + 40 : w0.walkPhase;
  const slide = dismissed ? interpolate(f, [s.cue('dismiss'), s.cue('dismiss') + 10], [0, 1], clamp) : 0;
  const shadowFlash = s.after('n39') && f < s.line('n39').end + 10;
  let cam: Cam;
  if (insertOn) cam = zoom && !dismissed ? camKeys(f, [{f: s.cue('zoom'), cam: {x: INS8, y: 540, zoom: 1}}, {f: s.beat('zoomIn').end, cam: {x: INS8, y: 760, zoom: 2.7}}]) : {x: INS8, y: 540, zoom: 1};
  else if (!outside) cam = camKeys(f, [{f: 0, cam: {x: 1300, y: 540, zoom: 1.2}}, {f: s.cue('app'), cam: {x: 1250, y: 560, zoom: 1.35}}, {f: s.cue('outside') - 1, cam: {x: 1100, y: 540, zoom: 1.0}}]);
  else if (!buzz) cam = {x: fx + 200, y: 520, zoom: 1.2};
  else cam = camKeys(f, [{f: s.cue('dismiss'), cam: {x: 1000, y: 560, zoom: 1.7}}, {f: s.cue('dismiss') + 60, cam: {x: 1300, y: 520, zoom: 1.15}}, {f: s.at('n37'), cam: {x: 1800, y: 520, zoom: 1.05}}, {f: s.cue('end'), cam: {x: 2200, y: 500, zoom: 1.0}}]);
  cam = drift(cam, f, 0.4);
  const endT = end ? f - s.cue('end') : -1;
  return (
    <Stage
      theme="horror"
      cam={cam}
      speakers={{finn: head(outside ? fx : 1350, 905), shadow: {x: INS8 - 20, y: 680}}}
      set={outside ? <Street frame={f} warm={s.after('n36') ? 1 : 0} /> : <Bedroom frame={f} mood="dawn" tidy />}
      front={
        <>
          {!outside && (
            <g>
              <Glow x={1650} y={420} r={1000} color="#ffd59a" o={0.45} id="s8sun" />
              {/* sun shafts */}
              {[0, 1, 2].map((i) => (
                <path key={i} d={`M ${1460 + i * 110} 200 L ${1040 + i * 220} 1000 L ${1160 + i * 220} 1000 L ${1520 + i * 110} 200 Z`} fill="#fff3d0" opacity={0.12} />
              ))}
              <Finn uid="s8f" frame={f} x={1350} y={905} mood={s.after('zero') ? 'happy' : 'smile'} look={{x: 0, y: 0.6}} arms={[{a: 12}, {a: -138, len: 66}]} hold={<Phone x={0} y={-10} s={0.8} back />} />
            </g>
          )}
          {outside && (
            <g>
              <Passerby x={((f * 1.3) % 3600) - 300} y={905} s={0.75} color="#5aa0e0" frame={f} />
              <Passerby x={2900 - ((f * 1.0) % 3600)} y={905} s={0.7} color="#e88aa8" frame={f} facing={-1} hat="#2a9d8f" />
              {/* Finn's own shadow on the pavement – watch it */}
              <g transform={`translate(${fx + 80} 915) skewX(-50) scale(1 0.25)`} opacity={0.35}>
                <rect x={-96} y={-470} width={192} height={350} rx={14} fill="#000" />
                {shadowFlash && (
                  <g>
                    <ellipse cx={-40} cy={-380} rx={18} ry={22} fill="#ff2020" />
                    <ellipse cx={40} cy={-380} rx={18} ry={22} fill="#ff2020" />
                  </g>
                )}
              </g>
              <Finn uid="s8fo" frame={f} x={fx} y={905} walking={walking} walkPhase={phase} mood={buzz && !dismissed ? 'neutral' : 'happy'} look={buzz && !dismissed ? {x: 0, y: 0.8} : {x: 1, y: 0}} arms={buzz && !s.after('n34') ? [{a: 12}, {a: -138, len: 66}] : [{a: 14}, {a: 14}]} hold={buzz && !s.after('n34') ? <Phone x={0} y={-10} s={0.8} back /> : undefined} />
            </g>
          )}
          {/* ── insert: the phone ── */}
          <g>
            <rect x={INS8 - 1200} y={-300} width={2400} height={1700} fill={showZero ? '#2a1a12' : '#0c1a10'} />
            <PhoneInsert cx={INS8} cy={560} s={0.95} glow={showZero ? '#9fffc0' : '#7fb0ff'} dark={buzz}>
              {showZero ? (
                <g>
                  <UIText x={0} y={-260} size={32} color="#9fb3d8">
                    Credit card
                  </UIText>
                  <UIText x={0} y={-140} size={120} weight={800} color="#ffffff">
                    $0.00
                  </UIText>
                  <circle cx={0} cy={20} r={70} fill="#2fd17a" />
                  <path d="M -32 22 L -8 46 L 36 -4" stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  <UIText x={0} y={150} size={36} weight={800} color="#2fd17a">
                    PAID IN FULL
                  </UIText>
                </g>
              ) : (
                <g>
                  {/* black glass – reflection */}
                  <ellipse cx={-40} cy={180} rx={150} ry={230} fill="#1a1a22" opacity={0.6} />
                  <g transform={`translate(${slide * 600} 0)`} opacity={1 - slide}>
                    <rect x={-230} y={-400} width={460} height={150} rx={30} fill="#f2f4fa" />
                    <UIText x={-200} y={-350} size={24} anchor="start" color="#556" weight={800}>
                      BANK · now
                    </UIText>
                    <UIText x={-200} y={-310} size={28} anchor="start" color="#111" weight={800}>
                      Congratulations!
                    </UIText>
                    <UIText x={-200} y={-274} size={24} anchor="start" color="#333">
                      You&apos;re pre-approved for $25,000.
                    </UIText>
                  </g>
                  {eyes && <Shadow uid="s8eyes" frame={f} x={-20} y={400} s={0.5} eyesOnly emerge={interpolate(f, [s.cue('eyes'), s.cue('eyes') + 20], [0, 1], clamp) * (1 - slide)} />}
                </g>
              )}
            </PhoneInsert>
            {buzz && !dismissed && <g transform={`translate(${Math.sin(f * 3) * (f - s.cue('buzz') < 30 ? 6 : 0)} 0)`} />}
          </g>
        </>
      }
      overlay={
        <>
          <Light kind="sunrise" strength={outside ? 0.35 : 0.7} />
          <FilmLook frame={f} vignette={eyes && !dismissed ? 0.85 : 0.4} grain={0.06} />
          {end && <EndCard t={endT} />}
        </>
      }
    />
  );
};

const EndCard: React.FC<{t: number}> = ({t}) => {
  const a = interpolate(t, [10, 30], [0, 1], clamp);
  const b = interpolate(t, [70, 95], [0, 1], clamp);
  return (
    <AbsoluteFill style={{background: '#000', justifyContent: 'center', alignItems: 'center', flexDirection: 'column', gap: 40}}>
      <div style={{fontFamily: TITLE_FONT, fontSize: 112, letterSpacing: 8, color: '#f4ede4', opacity: a, textAlign: 'center', lineHeight: 1.05}}>
        DON&apos;T SELL YOUR TOMORROW
        <br />
        <span style={{color: '#e8202c', textShadow: '0 0 30px rgba(255,20,30,0.6)'}}>FOR TODAY.</span>
      </div>
      <div style={{opacity: b, textAlign: 'center'}}>
        <div style={{fontFamily: TITLE_FONT, fontSize: 70, letterSpacing: 18, color: '#f4ede4'}}>FINN STICKS</div>
        <div style={{fontFamily: SUB_FONT, fontWeight: 500, fontSize: 26, letterSpacing: 10, color: '#9a909c'}}>FINANCIAL NIGHTMARES</div>
      </div>
    </AbsoluteFill>
  );
};
