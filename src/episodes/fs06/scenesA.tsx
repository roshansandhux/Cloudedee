// FINN STICKS #6 "GIFTS." – scenes 0–4 (hook, list, counter, upgrade, ribbons)
import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {useScene} from '../../engine/SceneContext';
import {Stage} from '../../stage/Stage';
import {camKeys, drift, shake, type Cam} from '../../stage/camera';
import {Finn, Shadow} from '../../finnsticks/characters';
import {Light} from '../../fx/lighting';
import {Black, Dark, FilmLook, Phone} from '../../finnsticks/kit';
import {SUB_FONT, TITLE_FONT} from '../../lib/theme';
import {INSERT, InsertBg, TimeCard, clamp} from '../fs04/scenesA';
import {PhoneShot} from '../fs05/scenesA';
import {Badge, Bag, CART_ITEMS, CartTags, CounterTop, GiftBox, ListPaper, Mall, NightFlat, PayIn4Screen, Product, SpendMeter, StatementReadyScreen, SwapCard, WrapCounter, WrapRoom} from './kit';

export {clamp, INSERT};
export const INS: Cam = {x: INSERT, y: 540, zoom: 1};

type Mood = React.ComponentProps<typeof Finn>['mood'];

/** Shadow behind the wrap counter (x 960). */
export const CounterShadow: React.FC<{f: number; talk: number; smile?: number; lean?: number; emerge?: number; eyes?: 'narrow' | 'wide' | 'sad'; look?: {x: number; y: number}; arms?: React.ComponentProps<typeof Shadow>['arms']}> = ({f, talk, smile = 0.6, lean = 0, emerge = 1, eyes = 'narrow', look = {x: 0.4, y: 0.2}, arms}) => (
  <Shadow uid="gc-sh" frame={f} x={960} y={1010} s={1.5} emerge={emerge} smile={smile} talk={talk} aura={0.7} badge="GUILT" lean={lean} eyes={eyes} look={look} arms={arms ?? [{a: 72, len: 150, bend: 26}, {a: 72, len: 150, bend: 26}]} />
);

/** Finn standing at the counter (right side), facing Shadow. */
const CounterFinn: React.FC<{f: number; talk: number; mood: Mood; ribbons?: number; hold?: React.ReactNode; look?: {x: number; y: number}}> = ({f, talk, mood, ribbons = 0, hold, look = {x: 1, y: 0.1}}) => (
  <Finn uid="gc-f" frame={f} x={1720} y={905} facing={-1} mood={mood} talk={talk} look={look} arms={[{a: 14}, {a: 40, len: 72, bend: 20}]} hold={hold} ribbons={ribbons} blinkSeed={2} />
);

// ════════════ 0. HOOK – JAN 3, 2:11 AM ════════════
export const S1: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const phone = f < s.cue('room');
  const boxShot = s.after('box');
  const bowRot = boxShot ? interpolate(f, [s.cue('box'), s.cue('box') + 30], [0, 90], clamp) : 0;
  const eyes = boxShot ? interpolate(f, [s.cue('box') + 30, s.cue('box') + 44], [0, 1], clamp) * (Math.sin(f * 0.9) > -0.6 ? 1 : 0.4) : 0;
  let cam: Cam;
  if (phone) cam = {...INS, zoom: 1.02 + f * 0.0015};
  else if (boxShot) cam = camKeys(f, [{f: s.cue('box'), cam: {x: 1250, y: 780, zoom: 2.4}}, {f: s.cue('black'), cam: {x: 1250, y: 760, zoom: 3.0}}]);
  else if (s.after('cam')) cam = camKeys(f, [{f: s.cue('cam'), cam: {x: 860, y: 560, zoom: 1.9}}, {f: s.cue('box'), cam: {x: 860, y: 560, zoom: 2.2}}]);
  else cam = camKeys(f, [{f: s.cue('room'), cam: {x: 1000, y: 540, zoom: 0.95}}, {f: s.cue('cam'), cam: {x: 920, y: 580, zoom: 1.3}}]);
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.35)}
      set={<NightFlat frame={f} />}
      front={
        <>
          <Finn uid="h-f" frame={f} x={860} y={905} legs="kneel" mood={s.after('cam') ? 'worried' : 'sad'} talk={s.mouth('finn')} look={s.after('cam') ? {x: 0, y: 0} : {x: 0.2, y: 0.7}} arms={[{a: 14}, {a: -140, len: 66}]} hold={<Phone x={0} y={-10} s={0.8} back glow={0.9} />} scarf={0.5} drain={0.3} blinkSeed={2} />
          <GiftBox x={1250} y={905} w={180} h={130} color="#3a6a4a" bowRot={bowRot} eyes={eyes} />
          <Dark id="h-d" o={0.5} holes={[{x: 860, y: 620, r: 360}, {x: 1250, y: 820, r: 200}]} />
          {phone && (
            <PhoneShot glow="#ff3040">
              <StatementReadyScreen />
            </PhoneShot>
          )}
        </>
      }
      overlay={
        <>
          <Light kind="night" strength={0.3} />
          <FilmLook frame={f} vignette={0.75} />
          <Badge text="JAN 3 · 2:11 AM" red />
          <Black v={interpolate(f, [0, 8], [1, 0], clamp)} />
          {s.after('black') && <TitleGifts t={f - s.cue('black')} />}
        </>
      }
    />
  );
};

const TitleGifts: React.FC<{t: number}> = ({t}) => {
  const o = interpolate(t, [4, 18], [0, 1], clamp) * interpolate(t, [104, 120], [1, 0], clamp);
  const rib = interpolate(t, [10, 40], [0, 1], clamp);
  return (
    <AbsoluteFill style={{background: '#000', justifyContent: 'center', alignItems: 'center', flexDirection: 'column'}}>
      <div style={{position: 'relative', opacity: o}}>
        <div style={{fontFamily: TITLE_FONT, fontSize: 340, color: '#ff3b30', letterSpacing: 26, transform: `scale(${1 + t * 0.0008})`, textShadow: '0 0 30px rgba(255,40,40,0.55), 0 0 90px rgba(255,0,0,0.25)'}}>GIFTS.</div>
        <div style={{position: 'absolute', left: 0, top: 380, height: 22, width: `${rib * 100}%`, background: '#d4142a', boxShadow: '0 0 20px rgba(255,40,40,0.6)', border: '4px solid #16111a'}} />
      </div>
      <div style={{fontFamily: SUB_FONT, fontWeight: 600, fontSize: 40, color: '#e9dfe6', letterSpacing: 6, opacity: interpolate(t, [26, 46], [0, 1], clamp) * o}}>The Christmas I Couldn't Afford</div>
      <div style={{fontFamily: SUB_FONT, fontWeight: 500, fontSize: 28, color: '#9b919b', letterSpacing: 12, marginTop: 18, opacity: interpolate(t, [40, 60], [0, 1], clamp) * o}}>FINN STICKS · FINANCIAL NIGHTMARES</div>
    </AbsoluteFill>
  );
};

// ════════════ 1. DEC 14 – THE LIST ════════════
export const S2: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const cardO = interpolate(f, [0, 8, s.beat('card').end - 10, s.beat('card').end], [0, 1, 1, 0], clamp);
  const listShot = s.after('list') && !s.after('look');
  if (listShot) {
    const ink = interpolate(f, [s.cue('list'), s.cue('list') + 70], [0, 1], clamp);
    return (
      <Stage
        theme="horror"
        cam={drift({x: INSERT, y: 540, zoom: 1.05 + (f - s.cue('list')) * 0.001}, f, 0.3)}
        front={
          <InsertBg color="#3a1a2e">
            <ListPaper x={INSERT} y={560} s={1.1} ink={ink} />
          </InsertBg>
        }
        overlay={
          <>
            <Light kind="warm" strength={0.15} />
            <FilmLook frame={f} vignette={0.5} />
            <Badge text="11 DAYS TO CHRISTMAS" />
          </>
        }
      />
    );
  }
  const look = s.after('look');
  const walkT = f - s.cue('mall');
  const fx = Math.min(760, 260 + Math.max(0, walkT) * 7);
  const walking = !look && fx < 760;
  const cam: Cam = look
    ? camKeys(f, [{f: s.cue('look'), cam: {x: 900, y: 560, zoom: 1.4}}, {f: s.cue('look') + 50, cam: {x: 1500, y: 520, zoom: 1.3}}])
    : {x: 960, y: 540, zoom: 1.0};
  const dim = look ? interpolate(f, [s.cue('look') + 20, s.cue('look') + 70], [0, 0.7], clamp) : 0;
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.3)}
      set={<Mall frame={f} />}
      front={
        <>
          <Finn uid="l-f" frame={f} x={fx} y={905} mood={look ? 'confused' : 'happy'} walking={walking} walkPhase={walkT * 0.4} look={look ? {x: 1, y: -0.1} : {x: 0.4, y: 0.3}} arms={[{a: 14}, {a: walking ? 20 : -130, len: 66}]} hold={!walking ? <ListPaper x={0} y={-20} s={0.09} ink={1} /> : undefined} blinkSeed={1} />
          {dim > 0 && <Dark id="l-d" o={dim} holes={[{x: 1700, y: 520, r: 240}]} color="#0a0208" />}
        </>
      }
      overlay={
        <>
          <Light kind="warm" strength={0.12} />
          <FilmLook frame={f} vignette={0.45} />
          <Badge text="11 DAYS TO CHRISTMAS" />
          {cardO > 0 && <TimeCard text="TWENTY DAYS EARLIER" o={cardO} />}
        </>
      }
    />
  );
};

// ════════════ 2. THE WRAPPING COUNTER (slow reveal) ════════════
export const S3: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const reveal = !s.after('two');
  let cam: Cam;
  if (reveal) {
    cam = camKeys(f, [
      {f: s.cue('hands'), cam: {x: 960, y: 700, zoom: 2.6}},
      {f: s.cue('badge'), cam: {x: 960, y: 690, zoom: 2.5}},
      {f: s.cue('badge') + 30, cam: {x: 960, y: 600, zoom: 2.4}},
      {f: s.cue('face'), cam: {x: 960, y: 590, zoom: 2.4}},
      {f: s.cue('face') + 30, cam: {x: 960, y: 450, zoom: 2.3}},
    ]);
  } else if (s.after('lean')) {
    cam = camKeys(f, [{f: s.cue('lean'), cam: {x: 1000, y: 470, zoom: 1.9}}, {f: s.line('s04').end, cam: {x: 980, y: 460, zoom: 2.4}}]);
  } else {
    cam = f >= s.at('f04') - 4 ? {x: 1560, y: 560, zoom: 1.9} : {x: 1300, y: 560, zoom: 1.15};
  }
  const lightO = reveal ? 0.82 : 0.5;
  const smile = reveal ? interpolate(f, [s.cue('face'), s.cue('face') + 20], [0, 0.8], clamp) : s.after('lean') ? 0.9 : 0.6;
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.3)}
      set={<WrapCounter frame={f} sign={reveal ? 0.3 : 1} />}
      front={
        <>
          <CounterShadow f={f} talk={s.mouth('shadow')} smile={smile} lean={s.after('lean') ? 10 : 0} eyes={f >= s.at('s03') - 4 && f < s.at('s04') - 4 ? 'sad' : 'narrow'} look={reveal ? {x: 0, y: 0.3} : {x: 0.6, y: 0.2}} />
          <CounterTop />
          <path d={`M 720 ${672 + Math.sin(f / 6) * 6} Q 960 ${600 + Math.sin(f / 5) * 20} 1200 ${672 + Math.cos(f / 6) * 6}`} stroke="#d4142a" strokeWidth={14} fill="none" strokeLinecap="round" />
          {!reveal && <CounterFinn f={f} talk={s.mouth('finn')} mood={f >= s.at('s03') - 4 ? 'worried' : 'happy'} hold={<GiftBox x={0} y={30} w={70} h={50} color="#6aa8e0" />} />}
          <Dark id="c-d" o={lightO} holes={reveal ? [{x: 960, y: 640, r: 330}] : [{x: 960, y: 560, r: 520}, {x: 1720, y: 640, r: 380}]} color="#050106" />
        </>
      }
      overlay={
        <>
          <Light kind="night" strength={0.2} />
          <FilmLook frame={f} vignette={0.7} />
          {!reveal && <Badge text="11 DAYS TO CHRISTMAS" />}
        </>
      }
    />
  );
};

// ════════════ 3. THE UPGRADE ════════════
const SWAPS = [
  {cue: 'swap1', who: 'IVY', from: 'scarf', to: 'tablet', fp: '$20', tp: '$329', spent: 329},
  {cue: 'swap2', who: 'MOM', from: 'mug', to: 'watch', fp: '$15', tp: '$180', spent: 509},
  {cue: 'swap3', who: 'DAD', from: 'socks', to: 'headphones', fp: '$12', tp: '$140', spent: 649},
  {cue: 'swap4', who: 'SECRET SANTA', from: 'smallGift', to: 'bigGift', fp: '$20 LIMIT', tp: '$120', spent: 769},
] as const;

export const S4: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  let k = -1;
  SWAPS.forEach((sw, i) => {
    if (s.after(sw.cue)) k = i;
  });
  const inCart = s.after('cart');
  const cartN = inCart ? interpolate(f, [s.cue('cart'), s.cue('pay') - 6], [0, CART_ITEMS.length], clamp) : 0;
  const cartSum = CART_ITEMS.slice(0, Math.floor(cartN)).reduce((a, [, p]) => a + p, 0);
  const prevSpent = k <= 0 ? 20 : SWAPS[k - 1].spent;
  const swapSpent = k < 0 ? 20 : interpolate(f, [s.cue(SWAPS[k].cue) + 10, s.cue(SWAPS[k].cue) + 40], [prevSpent, SWAPS[k].spent], clamp);
  const spent = inCart ? 769 + cartSum : swapSpent;
  const total = s.after('total');
  const meter = <SpendMeter spent={s.after('pay') ? 3412.67 : spent} />;
  // swap cards: first 40 frames after each cue (all of swap1)
  const cardShot = !inCart && k >= 0 && (k === 0 || f < s.cue(SWAPS[k].cue) + 40);
  if (cardShot) {
    const sw = SWAPS[k];
    const t = interpolate(f, [s.cue(sw.cue), s.cue(sw.cue) + 36], [0, 1], clamp);
    return (
      <Stage
        theme="horror"
        cam={shake({...INS, zoom: 1.0 + (f - s.cue(sw.cue)) * 0.002}, f, s.cue(sw.cue) + 12, 6, 6)}
        front={
          <InsertBg color="#3a1030">
            <circle cx={INSERT} cy={560} r={700} fill="#ff5aa0" opacity={0.08} />
            <SwapCard x={INSERT} y={600} from={sw.from} to={sw.to} who={sw.who} fromPrice={sw.fp} toPrice={sw.tp} t={t} />
          </InsertBg>
        }
        overlay={
          <>
            <FilmLook frame={f} vignette={0.5} />
            {meter}
          </>
        }
      />
    );
  }
  if (inCart && !s.after('pay')) {
    return (
      <Stage
        theme="horror"
        cam={{...INS, zoom: 0.92 + (f - s.cue('cart')) * 0.0015}}
        front={
          <InsertBg color="#2a0c22">
            <CartTags x={INSERT} y={620} n={cartN} />
          </InsertBg>
        }
        overlay={
          <>
            <FilmLook frame={f} vignette={0.55} />
            {meter}
          </>
        }
      />
    );
  }
  if (s.after('pay') && !s.after('walk')) {
    const tap = s.after('tap') ? interpolate(f, [s.cue('tap'), s.cue('tap') + 12], [0.01, 1], clamp) : 0;
    return (
      <Stage
        theme="horror"
        cam={{...INS, zoom: 1.03 + (f - s.cue('pay')) * 0.002}}
        front={
          <PhoneShot glow="#ff5aa0">
            <PayIn4Screen tap={tap} />
          </PhoneShot>
        }
        overlay={
          <>
            <FilmLook frame={f} vignette={0.55} />
            {meter}
          </>
        }
      />
    );
  }
  if (s.after('walk')) {
    const wt = f - s.cue('walk');
    const x = 300 + wt * 5.5;
    const flash = total ? Math.max(0, 0.5 - (f - s.cue('total')) / 20) : 0;
    return (
      <Stage
        theme="horror"
        cam={total ? shake({x: 960, y: 520, zoom: 1.05}, f, s.cue('total'), 14, 10) : drift({x: 960, y: 540, zoom: 1.0}, f, 0.3)}
        set={<Mall frame={f} />}
        front={<Finn uid="w-f" frame={f} x={x} y={905} mood="happy" walking walkPhase={wt * 0.4} look={{x: 0.4, y: 0}} arms={[{a: 18, len: 70}, {a: 22, len: 70}]} hold={<Bag x={0} y={110} s={0.7} c="#e0567a" text="GIFTS" />} holdL={<Bag x={0} y={110} s={0.7} c="#2a6ab8" text="TECH" />} ribbons={3.6} blinkSeed={3} />}
        overlay={
          <>
            <Light kind="warm" strength={0.12} />
            <FilmLook frame={f} vignette={0.5} />
            <SpendMeter spent={3412.67} />
            {flash > 0 && <AbsoluteFill style={{background: '#ff1020', opacity: flash, mixBlendMode: 'multiply'}} />}
          </>
        }
      />
    );
  }
  // Shadow talking over the counter while Finn gets tied up (swap2–4 after the card)
  const ribbons = k + 1 >= 4 ? 3.6 : interpolate(f, [s.cue(SWAPS[k].cue) + 40, s.cue(SWAPS[k].cue) + 56], [k, k + 1], clamp);
  return (
    <Stage
      theme="horror"
      cam={drift({x: 1340, y: 560, zoom: 1.2}, f, 0.3)}
      set={<WrapCounter frame={f} />}
      front={
        <>
          <CounterShadow f={f} talk={s.mouth('shadow')} smile={0.7} lean={6} />
          <CounterTop />
          <CounterFinn f={f} talk={0} mood="worried" ribbons={ribbons} />
          <Dark id="u-d" o={0.45} holes={[{x: 960, y: 560, r: 520}, {x: 1720, y: 640, r: 380}]} color="#050106" />
        </>
      }
      overlay={
        <>
          <Light kind="night" strength={0.15} />
          <FilmLook frame={f} vignette={0.6} />
          {meter}
        </>
      }
    />
  );
};

// ════════════ 4. DEC 23 – THE RIBBONS ════════════
export const S5: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const emerge = s.after('rise') ? interpolate(f, [s.cue('rise'), s.cue('rise') + 45], [0, 1], clamp) : 0;
  const ribbons = s.after('bow') ? interpolate(f, [s.cue('bow'), s.cue('bow') + 14], [3.6, 4], clamp) : 3.6;
  const cam: Cam = s.after('bow')
    ? camKeys(f, [{f: s.cue('bow'), cam: {x: 960, y: 600, zoom: 1.6}}, {f: s.cue('bow') + 40, cam: {x: 960, y: 700, zoom: 2.4}}])
    : s.after('rise')
      ? camKeys(f, [{f: s.cue('rise'), cam: {x: 960, y: 560, zoom: 1.5}}, {f: s.cue('rise') + 50, cam: {x: 990, y: 470, zoom: 1.25}}])
      : {x: 960, y: 580, zoom: 1.5};
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.3)}
      set={<WrapRoom frame={f} />}
      front={
        <>
          {emerge > 0 && <Shadow uid="r-sh" frame={f} x={1040} y={960} s={1.75} emerge={emerge} smile={0.75} talk={s.mouth('shadow')} aura={1} badge="GUILT" lean={-8} look={{x: -0.6, y: 0.6}} arms={[{a: 40, len: 170, bend: 40}, {a: -30, len: 170, bend: 40}]} />}
          <Finn uid="r-f" frame={f} x={960} y={905} mood={emerge > 0.5 ? 'scared' : 'tired'} look={{x: 0, y: 0.5}} arms={[{a: -32, len: 70, bend: 24}, {a: -32, len: 70, bend: 24}]} ribbons={ribbons} scarf={0.7} blinkSeed={4} />
          <Dark id="r-d" o={0.5} holes={[{x: 960, y: 560, r: 460}]} />
        </>
      }
      overlay={
        <>
          <Light kind="night" strength={0.3} />
          <FilmLook frame={f} vignette={0.7} />
          <Badge text="2 DAYS TO CHRISTMAS" />
        </>
      }
    />
  );
};

export {Product};
