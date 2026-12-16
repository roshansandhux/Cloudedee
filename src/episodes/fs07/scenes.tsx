// FINN STICKS #7 "COSIGN." – sample scenes (silent-film style, no voices).
import React from 'react';
import {AbsoluteFill, Easing, interpolate} from 'remotion';
import {useScene} from '../../engine/SceneContext';
import {displayText} from '../../engine/timeline';
import {Stage} from '../../stage/Stage';
import {camKeys, drift, shake, type Cam} from '../../stage/camera';
import {Finn, OUT, Shadow, type FinnMood} from '../../finnsticks/characters';
import {Black, Dark, FilmLook, Glow, Phone, PhoneInsert} from '../../finnsticks/kit';
import {BookPerson} from '../fs04/kit';
import {INSERT, InsertBg} from '../fs04/scenesA';
import {Leo} from './cast';
import {Mailbox, BusStop, Car, Caption, ChatScreen, ClawTips, Contract, Counter, GloveGrip, LemonadeStand, LinesCard, LoanOffice, NightRoom, Pen, PizzaBox, Polaroid, Rooftop, Showroom, TitleCard, Whisper, clamp, penTip} from './kit';

const INS: Cam = {x: INSERT, y: 540, zoom: 1};

/** A voiced Shadow line shown as red words (synced to the voice, then they break apart). */
export const SL: React.FC<{id: string; x: number; y: number; size?: number; hold?: number; align?: 'left' | 'center' | 'right'}> = ({id, x, y, size, hold = 16, align}) => {
  const s = useScene();
  const l = s.line(id);
  return <Whisper text={displayText(l.text)} t={s.frame - l.start + 4} dur={l.end - l.start + hold} x={x} y={y} size={size} align={align} />;
};
const ease = Easing.inOut(Easing.sin);
const lerp = (f: number, a: number, b: number, v0: number, v1: number) => interpolate(f, [a, b], [v0, v1], {...clamp, easing: ease});

// ───────── contract macro (hook + signing) ─────────
const CX = INSERT - 120;
const CY = 640;
const CROT = -3;
const SIG = 1.15;
/** World position of a point on the signature (contract local coords). */
const onContract = (lx: number, ly: number) => {
  const a = (CROT * Math.PI) / 180;
  return {x: CX + lx * Math.cos(a) - ly * Math.sin(a), y: CY + lx * Math.sin(a) + ly * Math.cos(a)};
};

const ContractShot: React.FC<{f: number; draw: number; hover: number; tremble: number; claws: number; day?: boolean; second?: number}> = ({f, draw, hover, tremble, claws, day, second = 1}) => {
  const tip = penTip(draw);
  const p = onContract(30 + tip.x * SIG, -10 + tip.y * SIG - hover);
  const tx = p.x + Math.sin(f * 1.9) * tremble * 4;
  const ty = p.y + Math.cos(f * 2.7) * tremble * 3;
  const a = (35 * Math.PI) / 180;
  const gx = tx + Math.sin(a) * 250;
  const gy = ty - Math.cos(a) * 250;
  return (
    <InsertBg color={day ? '#cfc6b6' : '#07060a'}>
      <Contract x={CX} y={CY} rot={CROT} sign={draw} second={second} />
      {!day && <rect x={INSERT - 1400} y={-400} width={2800} height={1900} fill="#05040a" opacity={0.35} />}
      {/* pen shadow on paper */}
      <ellipse cx={tx + 60} cy={ty + 12} rx={70} ry={10} fill="#000" opacity={0.25 - hover * 0.002} />
      <Pen x={tx} y={ty} rot={35} s={1} />
      <GloveGrip x={gx} y={gy} s={0.9} frame={f} shake={tremble} />
      {claws > 0 && (
        <g transform={`translate(${INSERT - 960 - 420 + claws * 520} ${CY - 60}) scale(-1 1)`}>
          <ClawTips x={0} y={0} s={1.3} frame={f} o={Math.min(1, claws * 1.4)} />
        </g>
      )}
      {!day && <Dark id="ct-d" o={0.55} holes={[{x: CX + 300, y: CY - 40, r: 620}]} />}
    </InsertBg>
  );
};

// ════════════ 0. HOOK ════════════
export const S1: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const P = s.cue('paper');
  const C = s.cue('claw');
  const I = s.cue('ink');
  const draw = interpolate(f, [I + 4, I + 50], [0, 1], {...clamp, easing: Easing.inOut(Easing.quad)});
  const hover = s.after('ink') ? interpolate(f, [I, I + 4], [40, 0], clamp) : 40 + Math.sin(f / 9) * 6;
  const tremble = s.after('ink') ? 0.3 : interpolate(f, [P, C + 60], [0.6, 2.2], clamp);
  const claws = s.after('claw') ? interpolate(f, [C, C + 50], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)}) : 0;
  const cam: Cam = camKeys(f, [
    {f: P, cam: {x: INSERT + 120, y: 520, zoom: 1.5}},
    {f: C, cam: {x: INSERT + 60, y: 560, zoom: 1.25}},
    {f: I, cam: {x: INSERT + 80, y: 600, zoom: 1.35}},
    {f: s.cue('cut'), cam: {x: INSERT + 220, y: 620, zoom: 1.7}},
  ]);
  const cardT = f - s.cue('cut');
  return (
    <Stage
      theme="horror"
      cam={drift(s.after('ink') ? shake(cam, f, 0.6) : cam, f, 0.3)}
      set={<ContractShot f={f} draw={draw} hover={hover} tremble={tremble} claws={claws} second={1} />}
      overlay={
        <>
          <FilmLook frame={f} vignette={0.85} />
          <SL id="s01" x={560} y={250} size={60} />
          <SL id="s02" x={540} y={330} />
          <Black v={f < P ? 1 : interpolate(f, [P, P + 10], [1, 0], clamp)} />
          {s.after('cut') && !s.after('title') && (
            <LinesCard
              t={cardT}
              dur={s.cue('title') - s.cue('cut')}
              lines={[
                {text: 'One signature.', at: 8},
                {text: 'Two names.', at: 44},
                {text: 'One debt.', at: 80, red: true},
              ]}
            />
          )}
          {s.after('title') && <TitleCard t={f - s.cue('title')} dur={s.beat('title').end - s.cue('title')} word="COSIGN." sub="AN ANIMATED SHORT FILM" />}
        </>
      }
    />
  );
};

// ════════════ 1. FRIENDS ════════════
export const Bench: React.FC<{x: number; w: number}> = ({x, w}) => (
  <g>
    <rect x={x - w / 2} y={775} width={w} height={34} rx={6} fill="#7a5a44" stroke={OUT} strokeWidth={6} />
    <rect x={x - w / 2 + 20} y={805} width={26} height={100} fill="#5a4232" stroke={OUT} strokeWidth={5} />
    <rect x={x + w / 2 - 46} y={805} width={26} height={100} fill="#5a4232" stroke={OUT} strokeWidth={5} />
  </g>
);

export const S2: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const photo = s.after('photo') && !s.after('laugh');
  const laugh = s.after('laugh');
  const bumpK = s.after('bump') ? interpolate(f, [s.cue('bump'), s.cue('bump') + 6], [0, 1], clamp) : laugh ? interpolate(f, [s.cue('bump') - 14, s.cue('bump')], [0, 1], clamp) : 0;
  let cam: Cam;
  if (photo) cam = {x: INSERT, y: 560, zoom: lerp(f, s.cue('photo'), s.cue('laugh'), 1.0, 1.12)};
  else if (laugh) cam = camKeys(f, [{f: s.cue('laugh'), cam: {x: 975, y: 600, zoom: 1.75}}, {f: s.beat('l2').end, cam: {x: 975, y: 610, zoom: 1.9}}]);
  else cam = camKeys(f, [{f: 0, cam: {x: 960, y: 560, zoom: 1.0}}, {f: s.cue('photo'), cam: {x: 975, y: 590, zoom: 1.18}}]);
  const talkL = !laugh && f > 20 ? Math.max(0, Math.sin(f / 3.2)) * 0.5 * (Math.sin(f / 17) > -0.3 ? 1 : 0) : 0;
  const mood: FinnMood = laugh ? 'laugh' : 'happy';
  const bob = laugh ? Math.abs(Math.sin(f / 4)) * 0.03 : 0;
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.4)}
      set={
        photo ? (
          <InsertBg color="#140f12">
            <Polaroid x={INSERT} y={520} s={1} rot={-4 + Math.sin(f / 40) * 0.6} caption="FINN + LEO · AGE 9">
              <LemonadeStand x={0} y={140} s={0.9} />
              <Finn uid="kf" frame={f} x={-200} y={250} s={0.42} mood="happy" arms={[{a: 14}, {a: 150, len: 72}]} blinkSeed={1} />
              <Leo uid="kl" frame={f} x={190} y={250} s={0.4} facing={-1} mood="laugh" arms={[{a: 14}, {a: 60, len: 72}]} />
            </Polaroid>
          </InsertBg>
        ) : (
          <g>
            <Rooftop frame={f} />
            <Bench x={970} w={520} />
          </g>
        )
      }
      front={
        photo ? null : (
          <>
            <PizzaBox x={975} y={776} s={0.55} />
            <Finn uid="r-f" frame={f} x={820} y={905} legs="sit" mood={mood} squash={1 + bob} look={{x: 0.7, y: 0}} blinkSeed={2} blush={laugh ? 0.5 : 0} arms={laugh ? [{a: 14}, {a: interpolate(bumpK, [0, 1], [30, 80]), len: 76, bend: 10}] : [{a: 14}, {a: 24}]} />
            <Leo frame={f} x={1125} y={905} legs="sit" facing={-1} mood={laugh ? 'laugh' : talkL > 0.06 ? 'happy' : 'smile'} talk={talkL} squash={1 + bob} look={{x: 0.7, y: 0}} blinkSeed={5} arms={laugh ? [{a: 14}, {a: interpolate(bumpK, [0, 1], [30, 80]), len: 76, bend: 10}] : [{a: 14}, {a: 40 + Math.sin(f / 9) * 14, len: 72, bend: 14}]} />
            {s.after('bump') && f - s.cue('bump') < 16 && <Glow x={975} y={660} r={120 - (f - s.cue('bump')) * 4} color="#fff2c0" o={0.8} id="bump-gl" />}
          </>
        )
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.55} tint={photo ? undefined : 'rgba(255,170,90,0.10)'} tintMode="screen" />
          <Caption text="Leo was my best friend." t={f - 12} dur={s.cue('photo') - 16} />
          <Caption text="Since we were nine." t={f - s.cue('photo') - 14} dur={s.cue('laugh') - s.cue('photo') - 18} />
          <Caption text="We split everything." t={f - s.cue('laugh') - 6} dur={s.beat('l2').end - s.cue('laugh') - 8} />
          <Black v={interpolate(f, [0, 10], [1, 0], clamp)} />
        </>
      }
    />
  );
};

// ════════════ 2. THE BUS ════════════
export const S3: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const B = s.cue('bus');
  const M = s.cue('miss');
  const busX = lerp(f, B + 20, M + 20, 1700, 3400);
  const leoX = lerp(f, B, B + 70, 120, 560);
  const running = f < B + 70;
  const cam: Cam = s.after('miss') ? camKeys(f, [{f: M, cam: {x: 560, y: 560, zoom: 2.0}}, {f: s.beat('miss').end, cam: {x: 560, y: 570, zoom: 2.25}}]) : camKeys(f, [{f: B, cam: {x: 900, y: 560, zoom: 1.0}}, {f: M, cam: {x: 780, y: 560, zoom: 1.08}}]);
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.4)}
      set={<BusStop frame={f} busX={busX} />}
      front={
        <>
          <Leo frame={f} x={leoX} y={905} walking={running} walkPhase={f * 0.55} mood={s.after('miss') ? 'hurt' : running ? 'worried' : 'surprised'} tears={s.after('miss') ? interpolate(f, [M + 10, M + 60], [0, 0.45], clamp) : 0} look={s.after('miss') ? {x: 0, y: 0.6} : {x: 1, y: 0}} arms={running ? [{a: 30 + Math.sin(f * 0.55) * 30}, {a: 30 - Math.sin(f * 0.55) * 30}] : s.after('miss') ? [{a: 6}, {a: 6}] : [{a: 60, len: 80}, {a: 120, len: 80}]} blinkSeed={4} sweat={running ? 1 : 0} />
          <Dark id="bs-d" o={0.25} holes={[{x: 560, y: 640, r: 600}]} />
        </>
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.7} tint="rgba(60,80,120,0.18)" />
          <Caption text="Then he got a job. Forty minutes away." t={f - B - 14} dur={M - B - 16} />
          <Caption text="No car." t={f - M - 18} dur={s.beat('miss').end - M - 20} />
        </>
      }
    />
  );
};

// ════════════ 3. THE BANK ════════════
export const S4: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const D = s.cue('deny');
  const L = s.cue('look');
  const denied = s.after('deny') ? interpolate(f, [D - 2, D + 3], [0, 1], clamp) : 0;
  let cam: Cam;
  if (s.after('look')) cam = camKeys(f, [{f: L, cam: {x: 560, y: 560, zoom: 1.55}}, {f: s.beat('b3').end, cam: {x: 540, y: 560, zoom: 1.75}}]);
  else if (s.after('deny')) cam = camKeys(f, [{f: D, cam: {x: 1180, y: 470, zoom: 2.4}}, {f: L, cam: {x: 1180, y: 470, zoom: 2.6}}]);
  else cam = camKeys(f, [{f: 0, cam: {x: 940, y: 560, zoom: 1.0}}, {f: D, cam: {x: 1000, y: 540, zoom: 1.12}}]);
  const turn = s.after('look') && f > L + 10;
  return (
    <Stage
      theme="horror"
      cam={drift(s.after('deny') && f < D + 8 ? shake(cam, f, 1.2) : cam, f, 0.3)}
      set={<LoanOffice frame={f} denied={denied} />}
      front={
        <>
          <BookPerson x={1600} y={905} s={1.0} color="#8a8f98" frame={f} glasses facing={-1} mood={s.after('deny') ? 'cold' : 'neutral'} sitting arm={20} />
          <Finn uid="b-f" frame={f} x={300} y={905} mood={turn ? 'worried' : 'neutral'} sweat={turn ? interpolate(f, [L + 20, L + 40], [0, 1], clamp) : 0} look={turn ? {x: 1, y: 0} : {x: 1, y: 0.2}} arms={[{a: 12}, {a: 12}]} blinkSeed={3} />
          <Leo frame={f} x={700} y={905} facing={turn ? -1 : 1} mood={turn ? 'pleading' : s.after('deny') ? 'sad' : 'hopeful'} look={turn ? {x: 1, y: -0.1} : {x: 1, y: -0.2}} arms={turn ? [{a: 40, len: 70, bend: 16}, {a: 40, len: 70, bend: 16}] : [{a: 14}, {a: 30}]} blinkSeed={6} />
        </>
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.6} tint="rgba(80,110,130,0.12)" />
          <Caption text="The bank said no." t={f - D - 10} dur={L - D - 12} />
          <Caption text="Unless someone signed with him." t={f - L - 16} dur={s.beat('b3').end - L - 18} />
          <Black v={interpolate(f, [0, 8], [1, 0], clamp)} />
        </>
      }
    />
  );
};

// ════════════ 4. NIGHT CHAT ════════════
const MSGS = [
  {text: 'bro.'},
  {text: 'i need a huge favor'},
  {text: 'they need a cosigner for the car'},
  {text: "i'll pay every month. i swear."},
  {text: "you're my brother."},
  {text: "ok. i'll sign.", me: true},
];
export const Thumbs: React.FC<{f: number; typing: boolean}> = ({f, typing}) => (
  <g>
    {[-1, 1].map((sd) => {
      const tap = typing ? Math.max(0, Math.sin(f * 1.3 + (sd > 0 ? 1.6 : 0))) * 18 : 0;
      return (
        <g key={sd} transform={`translate(${INSERT + sd * 300} ${1060 - tap})`}>
          <ellipse cx={0} cy={0} rx={120} ry={170} fill="#fbf8f0" stroke={OUT} strokeWidth={8} transform={`rotate(${sd * -24})`} />
          <ellipse cx={-sd * 30} cy={-90} rx={34} ry={22} fill="#fff" opacity={0.6} />
        </g>
      );
    })}
  </g>
);

export const S5: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const R = s.cue('reply');
  const SN = s.cue('sent');
  const inPhone = f < s.cue('face') || s.after('reply');
  const nIn = f < s.beat('m1').start ? 0 : f < s.beat('m2').start ? 1 : f < s.beat('m3').start ? 2 : f < s.beat('m4').start ? 3 : f < s.cue('face') ? 4 : 5;
  const firstPop = [s.beat('m1').start, s.beat('m2').start, s.beat('m3').start, s.beat('m4').start, s.cue('face')];
  const draftFull = "ok. i'll sign.";
  const draft = s.after('reply') && !s.after('sent') ? draftFull.slice(0, Math.floor(interpolate(f, [R + 4, SN - 4], [0, draftFull.length], clamp))) : '';
  const n = s.after('sent') ? 6 : s.after('reply') ? 5 : Math.max(0, nIn);
  const pop = s.after('sent') ? f - SN : nIn > 0 && nIn <= 5 ? f - firstPop[nIn - 1] : 99;
  const SH = s.cue('shadow');
  const emerge = s.after('shadow') ? interpolate(f, [SH, SH + 50], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)}) : 0;
  const persuaded = f > s.at('s04') + 20;
  let cam: Cam;
  if (inPhone) cam = {x: INSERT, y: 600, zoom: 1.02 + (f % 400) * 0.0002};
  else if (s.after('shadow')) cam = camKeys(f, [{f: SH, cam: {x: 1130, y: 540, zoom: 1.9}}, {f: SH + 60, cam: {x: 1250, y: 520, zoom: 1.3}}, {f: R, cam: {x: 1200, y: 530, zoom: 1.45}}]);
  else cam = camKeys(f, [{f: s.cue('face'), cam: {x: 1100, y: 560, zoom: 1.8}}, {f: SH, cam: {x: 1110, y: 550, zoom: 2.0}}]);
  const finnMood: FinnMood = persuaded ? 'hopeful' : s.after('shadow') ? 'worried' : 'worried';
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.3)}
      set={
        inPhone ? (
          <InsertBg color="#05040a">
            <NightRoom frame={f} />
            <rect x={INSERT - 1400} y={-400} width={2800} height={1900} fill="#05040a" opacity={0.75} />
            <PhoneInsert cx={INSERT} cy={560} s={0.95} glow="#7fb0ff">
              <ChatScreen n={n} msgs={MSGS} title="Leo" draft={draft} pop={pop} />
            </PhoneInsert>
            <Thumbs f={f} typing={s.after('reply') && !s.after('sent')} />
          </InsertBg>
        ) : (
          <NightRoom frame={f} red={emerge} />
        )
      }
      front={
        inPhone ? null : (
          <>
            {emerge > 0 && <Shadow uid="n-sh" frame={f} x={1480} y={905} s={1.25} facing={-1} emerge={emerge} smile={0.7} talk={s.mouth('shadow')} aura={0.8 * emerge} look={{x: -0.8, y: 0.3}} arms={persuaded ? [{a: 22, len: 130, bend: 18}, {a: 72, len: 230, bend: 30}] : [{a: 22, len: 130, bend: 18}, {a: 30, len: 140, bend: 20}]} />}
            <Finn uid="n-f" frame={f} x={1100} y={905} legs="sit" mood={finnMood} sweat={persuaded ? 0 : 1} blush={persuaded ? 0.4 : 0} look={persuaded ? {x: 0, y: 0.5} : s.after('shadow') ? {x: 0.6, y: 0.2} : {x: 0.1, y: 0.6}} arms={[{a: 14}, {a: -140, len: 66}]} hold={<Phone x={0} y={-10} s={0.8} back glow={1} />} blinkSeed={2} />
            <Glow x={1100} y={600} r={260} color="#8fb8ff" o={0.35} id="n-phg" />
            <Dark id="n-d" o={0.45} holes={[{x: 1100, y: 600, r: 380}, {x: 1480, y: 560, r: 420 * emerge}]} />
          </>
        )
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.8} tint="rgba(40,50,110,0.18)" />
          <SL id="s03" x={1420} y={240} hold={6} />
          <SL id="s04" x={1420} y={240} />
          <Black v={interpolate(f, [0, 8], [1, 0], clamp)} />
        </>
      }
    />
  );
};

// ════════════ 5. SUNNY AUTOS ════════════
/** Leo's head + waving glove in the car's front window. */
const LeoInCar: React.FC<{f: number; carX: number}> = ({f, carX}) => (
  <g transform={`translate(${carX + 70} ${905 - 150}) scale(0.85)`}>
    <rect x={-40} y={-70} width={80} height={80} rx={10} fill="#8fb6e2" stroke={OUT} strokeWidth={5} />
    <path d="M -40 -60 Q -36 -100 0 -102 Q 36 -100 40 -60 Z" fill="#2c3e66" stroke={OUT} strokeWidth={5} />
    <circle cx={-12} cy={-34} r={5} fill={OUT} />
    <circle cx={14} cy={-34} r={5} fill={OUT} />
    <path d="M -12 -14 Q 2 -2 16 -14" stroke={OUT} strokeWidth={4} fill="none" strokeLinecap="round" />
    <g transform={`translate(${-80} ${-40}) rotate(${Math.sin(f / 3) * 20})`}>
      <path d="M 40 20 L 0 -30" stroke={OUT} strokeWidth={14} strokeLinecap="round" />
      <path d="M 40 20 L 0 -30" stroke="#fbf8f0" strokeWidth={8} strokeLinecap="round" />
      <circle cx={0} cy={-36} r={18} fill="#fbf8f0" stroke={OUT} strokeWidth={5} />
    </g>
  </g>
);

/** Ending of the sample: MONTH 1 → 3, the PAST DUE letter, red eyes in the slot. */
const MailboxEnd: React.FC<{f: number}> = ({f}) => {
  const s = useScene();
  const MO = s.cue('month');
  const L = s.cue('letter');
  const E = s.cue('eyes');
  const n = s.after('mo3') ? 3 : s.after('mo2') ? 2 : 1;
  const pop = f - (n === 3 ? s.cue('mo3') : n === 2 ? s.cue('mo2') : MO);
  const open = s.after('letter') ? interpolate(f, [L, L + 26], [0, 1], {...clamp, easing: Easing.out(Easing.back(1.4))}) : 0;
  const eyes = s.after('eyes') ? interpolate(f, [E, E + 20], [0, 1], clamp) : 0;
  const zoom = s.after('eyes') ? lerp(f, E, E + 40, 1.55, 2.3) : lerp(f, MO, L + 40, 1.0, 1.55);
  const endK = s.after('end') ? interpolate(f, [s.cue('end'), s.cue('end') + 8], [0, 1], clamp) : 0;
  const cx = 960 - 0 * zoom;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <g transform={`translate(${cx} 560) scale(${zoom}) translate(${-(-560 + 373)} ${-(-20)})`}>
          <Mailbox x={0} y={0} open={open} frame={f} eyes={eyes} />
        </g>
        <rect x={0} y={0} width={1920} height={1080} fill="url(#mb-vig)" />
        <defs>
          <radialGradient id="mb-vig">
            <stop offset="0.35" stopColor="#000" stopOpacity={0} />
            <stop offset="1" stopColor="#000" stopOpacity={0.85} />
          </radialGradient>
        </defs>
      </svg>
      <FilmLook frame={f} vignette={0.6} tint="rgba(40,50,90,0.25)" />
      <Counter label={`MONTH ${n}`} pop={pop} />
      <Caption text="Then the letters started." t={f - L - 18} dur={E - L} />
      <Black v={endK} />
    </AbsoluteFill>
  );
};

export const KeyRing: React.FC = () => (
  <g transform="translate(0 6)">
    <circle cx={0} cy={0} r={14} fill="none" stroke="#c9c9cf" strokeWidth={5} />
    <path d="M 6 10 L 26 56 L 18 60 L 22 70" stroke="#d9d9e0" strokeWidth={8} fill="none" strokeLinecap="round" />
    <rect x={-30} y={12} width={30} height={44} rx={8} fill="#2a2a33" stroke={OUT} strokeWidth={4} />
  </g>
);

export const S6: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const SG = s.cue('sign');
  const H = s.cue('hug');
  const D = s.cue('drive');
  const G = s.cue('glass');
  const MO = s.cue('month');
  const macro = f < H;
  const draw = interpolate(f, [SG + 6, SG + 54], [0, 1], {...clamp, easing: Easing.inOut(Easing.quad)});
  const carX = s.after('drive') ? lerp(f, D + 10, G, 1250, 3000) : 1250;
  let cam: Cam;
  if (macro) cam = {x: INSERT + 120, y: 600, zoom: 1.3 + (f - SG) * 0.0012};
  else if (s.after('glass')) cam = camKeys(f, [{f: G, cam: {x: 700, y: 560, zoom: 1.2}}, {f: G + 50, cam: {x: 380, y: 560, zoom: 1.55}}]);
  else if (s.after('drive')) cam = camKeys(f, [{f: D, cam: {x: 960, y: 560, zoom: 1.0}}, {f: G, cam: {x: 900, y: 560, zoom: 1.0}}]);
  else cam = camKeys(f, [{f: H, cam: {x: 940, y: 560, zoom: 1.7}}, {f: D, cam: {x: 940, y: 570, zoom: 1.85}}]);
  const hugging = s.after('hug') && !s.after('drive');
  const waving = s.after('drive') && !s.after('glass');
  const glassK = s.after('glass') ? interpolate(f, [G + 20, G + 70], [0, 1], clamp) : 0;
  const finnX = s.after('drive') ? 560 : 870;
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.3)}
      set={
        macro ? (
          <ContractShot f={f} draw={draw} hover={0} tremble={0} claws={0} day second={1} />
        ) : (
          <Showroom
            frame={f}
            refl={
              glassK > 0 ? (
                <g opacity={0.6 * glassK}>
                  <Shadow uid="g-sh" frame={f} x={200} y={905} s={1.0} facing={1} smile={glassK} talk={s.mouth('shadow')} aura={0.6} look={{x: 0.8, y: 0}} />
                </g>
              ) : null
            }
          />
        )
      }
      front={
        macro ? null : (
          <>
            <Car x={carX} y={905} s={0.85} frame={f} moving={s.after('drive')} color="#c0392b" />
            {false && (
              <Leo frame={f} x={1040} y={905} facing={-1} mood={hugging ? 'happy' : 'happy'} tears={hugging ? interpolate(f, [H + 10, H + 50], [0, 0.8], clamp) : 0} squash={hugging ? 1 + Math.sin(f / 3) * 0.015 : 1} look={{x: 1, y: 0}} arms={[{a: 160, len: 80}, {a: 96, len: 120, bend: -20}]} holdL={<KeyRing />} blinkSeed={4} />
            )}
            {waving && (
              <g>
                <circle cx={carX - 40} cy={680} r={0} />
              </g>
            )}
            {s.after('drive') && <LeoInCar f={f} carX={carX} />}
            <Finn uid="s-f" frame={f} x={finnX} y={905} facing={s.after('glass') ? -1 : 1} mood={s.after('glass') ? (glassK > 0.6 ? 'worried' : 'smile') : hugging ? 'laugh' : 'happy'} blush={hugging ? 0.6 : 0} look={s.after('glass') ? {x: 1, y: 0} : {x: 1, y: 0}} arms={waving ? [{a: 14}, {a: 160 + Math.sin(f / 3) * 18, len: 76}] : hugging ? [{a: 14}, {a: 96, len: 120, bend: -20}] : [{a: 14}, {a: 14}]} blinkSeed={2} />
            {!s.after('drive') && (
              <Leo frame={f} x={1030} y={905} facing={-1} mood="happy" tears={hugging ? interpolate(f, [H + 10, H + 50], [0, 0.8], clamp) : 0} squash={hugging ? 1 + Math.sin(f / 3) * 0.015 : 1} lean={hugging ? -6 + Math.sin(f / 6) * 2 : 0} look={{x: 1, y: 0}} arms={[{a: 160, len: 80}, {a: 96, len: 120, bend: -20}]} holdL={<KeyRing />} blinkSeed={4} />
            )}
          </>
        )
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={macro ? 0.6 : 0.45} tint={macro ? undefined : 'rgba(255,200,120,0.08)'} tintMode="screen" />
          <Caption text="He promised. Every month." t={f - H - 12} dur={D - H - 14} />
          <Caption text="It felt like loyalty." t={f - D - 14} dur={G - D - 16} />
          <SL id="s05" x={330} y={300} size={64} />
          {s.after('month') && <MailboxEnd f={f} />}
        </>
      }
    />
  );
};
