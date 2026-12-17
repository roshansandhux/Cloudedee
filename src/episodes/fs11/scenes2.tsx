// FINN STICKS #11 "DAY 1." (remake) – scenes 4–8 (the fall, everyone misses one, 26 paydays, back to the snow, day 1 again).
import React from 'react';
import {Easing, interpolate} from 'remotion';
import {useScene} from '../../engine/SceneContext';
import {Stage} from '../../stage/Stage';
import {camKeys, drift, shake, type Cam} from '../../stage/camera';
import {Finn, Shadow} from '../../finnsticks/characters';
import {Dark, FilmLook, Glow} from '../../finnsticks/kit';
import {BookPerson} from '../fs04/kit';
import {SL} from '../fs07/scenes';
import {BusStop, Caption, Counter, LinesCard, TitleCard, Whisper, clamp} from '../fs07/kit';
import {Balance} from '../fs08/kit';
import {PhoneShot} from '../fs09/scenes';
import {Bill, ChatScreen, Concert, EnvelopeStack, Estimate, Garage, Kitchen, LensView, LoanAd, Marco, SaveEnvelope, SnowRoad, TowTruck, Warehouse} from './kit';
import {CountMacro, ENV_HOLD, NL, PH, lensAt, lerp} from './scenes';

const SH_ARMS: [{a: number; len?: number; bend?: number}, {a: number; len?: number; bend?: number}] = [{a: 30, len: 160, bend: 10}, {a: 70, len: 200, bend: 20}];

/** Close-up of the open kitchen drawer with n envelopes inside (fills the frame). */
const DrawerClose: React.FC<{n: number; glow?: number}> = ({n, glow = 0}) => (
  <g>
    <rect x={-400} y={-300} width={2720} height={1400} fill="#4a4a5e" />
    <rect x={260} y={180} width={1400} height={760} rx={20} fill="#2a2a38" stroke="#16111a" strokeWidth={14} />
    <rect x={300} y={220} width={1320} height={680} fill="#14141c" />
    <rect x={260} y={900} width={1400} height={140} fill="#5a5a6e" stroke="#16111a" strokeWidth={10} />
    <rect x={880} y={950} width={160} height={30} rx={12} fill="#2a2a33" />
    {glow > 0 && <Glow x={960} y={600} r={700} color="#ffd87a" o={0.4 * glow} id="dc-g" />}
    {Array.from({length: n}).map((_, i) => (
      <g key={i} transform={`translate(${520 + (i % 4) * 300 + (Math.floor(i / 4) % 2) * 60} ${800 - Math.floor(i / 4) * 70}) rotate(${((i * 37) % 14) - 7})`}>
        <rect x={-150} y={-55} width={300} height={110} rx={8} fill={i % 2 ? '#e8d6a8' : '#dcc898'} stroke="#16111a" strokeWidth={4} />
        <text x={-120} y={20} fontFamily="'Comic Neue', cursive" fontWeight={700} fontSize={36} fill="#1d2a6a">DAY 1</text>
      </g>
    ))}
  </g>
);

// ════════════ 4. THE FALL ════════════
export const S5: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const CH = s.cue('chat');
  const TE = s.cue('tempt');
  const RI = s.cue('rip');
  const CO = s.cue('concert');
  const HU = s.cue('hush');
  const MO = s.cue('morning');
  const HG = s.cue('huge');
  const DR = s.cue('drawer');
  const phase = s.after('drawer') ? 'drawer' : s.after('huge') ? 'huge' : s.after('morning') ? 'morning' : s.after('hush') ? 'hush' : s.after('concert') ? 'concert' : s.after('rip') ? 'rip' : s.after('tempt') ? 'tempt' : 'chat';
  let cam: Cam;
  switch (phase) {
    case 'chat':
      cam = PH;
      break;
    case 'tempt':
      cam = camKeys(f, [{f: TE, cam: {x: 960, y: 540, zoom: 1.05}}, {f: RI, cam: {x: 1000, y: 500, zoom: 1.25}}]);
      break;
    case 'rip':
      cam = shake({x: 720, y: 600, zoom: 2.4}, f, RI + 4, 16, 10);
      break;
    case 'concert':
      cam = shake(camKeys(f, [{f: CO, cam: {x: 960, y: 600, zoom: 1.0}}, {f: HU, cam: {x: 960, y: 640, zoom: 1.2}}]), f, CO, 100, 3);
      break;
    case 'morning':
      cam = camKeys(f, [{f: MO, cam: {x: 820, y: 600, zoom: 1.9}}, {f: HG, cam: {x: 860, y: 560, zoom: 1.45}}]);
      break;
    case 'huge':
      cam = camKeys(f, [{f: HG, cam: {x: 960, y: 560, zoom: 1.2}}, {f: HG + 40, cam: {x: 1000, y: 500, zoom: 0.95}, ease: Easing.out(Easing.cubic)}]);
      break;
    case 'drawer':
      cam = camKeys(f, [{f: DR, cam: {x: 1000, y: 620, zoom: 1.5}}, {f: DR + 90, cam: {x: 1010, y: 660, zoom: 1.8}}]);
      break;
    default:
      cam = {x: 960, y: 540, zoom: 1};
  }
  const SX = 1360;
  const lens = lensAt(SX, 905, 1.3, -1);
  const toss = phase === 'drawer' ? lerp(f, DR + 20, DR + 40, 0, 1) : 0;
  const open = phase === 'drawer' ? (f < DR + 60 ? lerp(f, DR, DR + 14, 0, 1) : lerp(f, DR + 60, DR + 66, 1, 0)) : 0;
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.25)}
      set={
        phase === 'chat' ? (
          <PhoneShot f={f} bg={<Kitchen frame={f} sunset />} glow="#ff8ad0">
            <ChatScreen
              t={f - CH - 6}
              title="THE CREW (6)"
              msgs={[
                {who: 'MARCO', text: 'CONCERT TONIGHT!!', color: '#2f8a7c'},
                {who: 'JESS', text: '2 seats left', color: '#c0392b'},
                {who: 'DEV', text: '$175 each', color: '#5a3ab8'},
                {who: 'MARCO', text: 'finn you in??', color: '#2f8a7c'},
              ]}
            />
          </PhoneShot>
        ) : phase === 'concert' ? (
          <>
            <Concert frame={f} />
            <Finn uid="cc-f" frame={f} x={820} y={1080 - Math.abs(Math.sin(f / 5)) * 30} mood="laugh" look={{x: 0.2, y: -0.6}} arms={[{a: 160, len: 120, bend: 10}, {a: 170, len: 120, bend: 10}]} noPack blinkSeed={4} />
            <Marco frame={f} x={1180} y={1080 - Math.abs(Math.sin(f / 5 + 1)) * 30} facing={-1} mood="laugh" look={{x: -0.2, y: -0.6}} arms={[{a: 160, len: 120, bend: 10}, {a: 14}]} blinkSeed={7} />
          </>
        ) : phase === 'hush' ? (
          <rect x={-400} y={-300} width={2720} height={1400} fill="#000" />
        ) : phase === 'rip' ? (
          <>
            <Kitchen frame={f} night />
            <SaveEnvelope x={720} y={600} s={0.7} rot={-6} marks={8} fat={lerp(f, RI + 4, RI + 12, 0.3, 0)} torn={f > RI + 4} />
            {f > RI + 4 &&
              Array.from({length: 8}).map((_, i) => {
                const t = (f - RI - 4) / 30;
                return <Bill key={i} x={720 + (i - 3.5) * 60 * t * 3} y={520 - t * 300 + t * t * 260 + i * 6} s={0.45} rot={i * 40 + t * 200} v="20" />;
              })}
          </>
        ) : (
          <>
            <Kitchen frame={f} night={phase !== 'morning'} open={open} />
            {phase === 'morning' && <SaveEnvelope x={1060} y={575} s={0.42} rot={8} marks={8} fat={0} torn crumpled />}
            {phase === 'drawer' && toss > 0 && toss < 1 && <SaveEnvelope x={lerp(f, DR + 20, DR + 40, 760, 1010)} y={lerp(f, DR + 20, DR + 40, 560, 700) - Math.sin(toss * Math.PI) * 120} s={0.3} rot={toss * 300} marks={8} torn crumpled />}
            <Finn
              uid="fa-f"
              frame={f}
              x={phase === 'drawer' ? 760 : 640}
              y={905}
              legs={phase === 'morning' ? 'sit' : 'stand'}
              mood={phase === 'tempt' ? (f > s.at('b05') + 30 ? 'smile' : 'pleading') : phase === 'morning' ? 'blank' : phase === 'huge' ? 'scared' : 'crying'}
              tears={phase === 'drawer' ? 1 : phase === 'huge' ? 0.5 : 0}
              look={phase === 'tempt' ? {x: 1, y: -0.4} : phase === 'huge' ? {x: 1, y: -0.8} : {x: 0.6, y: 0.6}}
              arms={phase === 'drawer' ? [{a: 14}, {a: toss > 0 && toss < 1 ? 110 : 40, len: 140, bend: 20}] : [{a: 40, len: 100, bend: 40}, {a: 60, len: 110, bend: 40}]}
              hold={phase === 'tempt' ? ENV_HOLD(0.3, 8) : phase === 'drawer' && toss === 0 ? ENV_HOLD(0, 8, {torn: true}) : undefined}
              drain={phase === 'morning' || phase === 'huge' ? 0.5 : 0}
              scarf={phase === 'morning' || phase === 'huge' || phase === 'drawer' ? 0.4 : 1}
              noPack
              blinkSeed={4}
            />
            {phase === 'tempt' && (
              <>
                <Shadow uid="te-sh" frame={f} x={SX} y={905} s={1.3} facing={-1} emerge={lerp(f, TE, TE + 24, 0, 1)} smile={0.9} talk={s.mouth('shadow')} aura={1} magnifier={1} magTilt={-16} look={{x: -0.8, y: 0.3}} arms={SH_ARMS} />
                <LensView x={lens.x} y={lens.y} r={lens.r} kind="concert" price="$175" o={lerp(f, TE + 16, TE + 30, 0, 1)} id="te-lens" />
              </>
            )}
            {phase === 'huge' && <Shadow uid="hg-sh" frame={f} x={1380} y={1010} s={1.95} facing={-1} emerge={lerp(f, HG, HG + 26, 0.2, 1)} smile={0.9} eyes="narrow" talk={s.mouth('shadow')} aura={1.2} magnifier={1} magTilt={-30} look={{x: -0.9, y: 0.5}} arms={SH_ARMS} />}
            <Dark id="fa-d" o={phase === 'morning' ? 0.15 : 0.45} holes={[{x: 900, y: 600, r: 700}]} />
          </>
        )
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.6} grain={0.07} tint={phase === 'morning' ? '#7a8aa0' : phase === 'concert' ? undefined : '#3a3a7a'} tintMode="soft-light" />
          {phase === 'chat' && <Counter label="PAYDAY 9" pop={f - CH} />}
          {phase === 'tempt' && <SL id="b05" x={1000} y={160} size={56} />}
          {phase === 'morning' && (
            <>
              <Balance amount={0} dir={-1} pop={f - MO} />
              <NL id="n03" />
            </>
          )}
          {phase === 'huge' && <SL id="b06" x={760} y={180} size={62} />}
        </>
      }
    />
  );
};

// ════════════ 5. EVERYONE MISSES ONE ════════════
export const S6: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const ST = s.cue('steps');
  const EN = s.cue('envs');
  const CA = s.cue('card');
  const AG = s.cue('again');
  const phase = s.after('again') ? 'again' : s.after('card') ? 'card' : s.after('envs') ? 'envs' : 'steps';
  let cam: Cam;
  switch (phase) {
    case 'steps':
      cam = camKeys(f, [{f: ST, cam: {x: 960, y: 560, zoom: 1.1}}, {f: EN, cam: {x: 940, y: 560, zoom: 1.3}}]);
      break;
    case 'envs':
      cam = camKeys(f, [{f: EN, cam: {x: 960, y: 540, zoom: 1.0}}, {f: CA, cam: {x: 960, y: 540, zoom: 1.12}}]);
      break;
    case 'again':
      cam = camKeys(f, [{f: AG, cam: {x: 960, y: 540, zoom: 1.0}}, {f: AG + 120, cam: {x: 960, y: 520, zoom: 1.15}}]);
      break;
    default:
      cam = {x: 960, y: 540, zoom: 1};
  }
  const marcoX = phase === 'steps' ? lerp(f, ST, ST + 50, 1700, 1120) : 1120;
  const write = phase === 'again' ? lerp(f, AG + 30, AG + 90, 0, 1) : 0;
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.25)}
      set={
        phase === 'steps' ? (
          <>
            <Warehouse frame={f} dusk />
            <rect x={400} y={840} width={1100} height={70} fill="#5a5a66" stroke="#16111a" strokeWidth={5} />
            <Finn uid="st-f" frame={f} x={780} y={905} legs="sit" mood="sad" tears={0.4} look={{x: f > ST + 50 ? 0.8 : 0, y: 0.6}} arms={[{a: 30, len: 90, bend: 40}, {a: 30, len: 90, bend: 40}]} scarf={0.4} noPack blinkSeed={4} />
            <Marco frame={f} x={marcoX} y={905} legs={f > ST + 50 ? 'sit' : 'stand'} walking={f <= ST + 50} walkPhase={f / 5} facing={-1} mood="neutral" look={{x: -0.9, y: 0.2}} arms={[{a: 14}, {a: 60, len: 110, bend: 30}]} blinkSeed={7} />
          </>
        ) : phase === 'envs' ? (
          <>
            <rect x={-400} y={-300} width={2720} height={1400} fill="#4a4a5c" />
            <Glow x={960} y={560} r={800} color="#ffd8a0" o={0.25} id="ev-g" />
            {[
              {x: 560, rot: -10, crossed: 4},
              {x: 960, rot: 2, crossed: 2},
              {x: 1360, rot: 10, crossed: 1},
            ].map((e, i) => (
              <g key={i} opacity={lerp(f, EN + i * 12, EN + i * 12 + 10, 0, 1)}>
                <SaveEnvelope x={e.x} y={560 + lerp(f, EN + i * 12, EN + i * 12 + 14, 60, 0)} s={1.0} rot={e.rot} label="DAY 1" crossed={e.crossed} crumpled torn={i === 0} fat={0.15} />
              </g>
            ))}
          </>
        ) : phase === 'again' ? (
          <>
            <rect x={-400} y={-300} width={2720} height={1400} fill="#3a3a4e" />
            <SaveEnvelope x={960} y={560} s={1.3} rot={-3} marks={0} fat={0} torn crumpled crossed={1} label={write > 0.5 ? 'DAY 1' : ''} />
            <g transform={`translate(${780 + write * 260 + Math.sin(f / 3) * 14} ${640 + Math.cos(f / 4) * 6}) rotate(-40)`}>
              <rect x={-12} y={-200} width={24} height={200} fill="#e8c24e" stroke="#16111a" strokeWidth={4} />
              <path d="M -12 0 L 0 26 L 12 0 Z" fill="#2a2433" />
            </g>
          </>
        ) : (
          <rect x={-400} y={-300} width={2720} height={1400} fill="#000" />
        )
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.55} grain={0.07} />
          {phase === 'envs' && <NL id="n04" />}
          {phase === 'card' && (
            <LinesCard
              t={f - CA}
              dur={AG - CA}
              size={70}
              lines={[
                {text: "Missing one doesn't make it zero.", at: s.at('n05') - CA},
                {text: 'Quitting does.', at: s.at('n05') - CA + 62, red: true},
              ]}
            />
          )}
          {phase === 'again' && <Counter label="DAY 1" pop={f - AG - 46} />}
        </>
      }
    />
  );
};

// ════════════ 6. 26 PAYDAYS ════════════
export const S7: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const RA = s.cue('rain');
  const SF = s.cue('shift');
  const KI = s.cue('kitchen');
  const AD = s.cue('ad');
  const SW = s.cue('swipe');
  const FI = s.cue('fill');
  const phase = s.after('fill') ? 'fill' : s.after('swipe') ? 'swipe' : s.after('ad') ? 'ad' : s.after('kitchen') ? 'kitchen' : s.after('shift') ? 'shift' : 'rain';
  const st = {rain: RA, shift: SF, kitchen: KI, ad: AD, swipe: SW, fill: FI}[phase];
  const n =
    phase === 'rain' ? Math.floor(lerp(f, RA, SF - 4, 1, 5.99)) : phase === 'shift' ? Math.floor(lerp(f, SF, KI - 4, 6, 10.99)) : phase === 'kitchen' ? Math.floor(lerp(f, KI, AD - 4, 11, 14.99)) : phase === 'fill' ? Math.floor(lerp(f, FI, FI + 70, 15, 26.99)) : 14;
  let cam: Cam;
  switch (phase) {
    case 'rain':
      cam = camKeys(f, [{f: RA, cam: {x: 760, y: 560, zoom: 1.3}}, {f: SF, cam: {x: 820, y: 560, zoom: 1.4}}]);
      break;
    case 'shift':
      cam = camKeys(f, [{f: SF, cam: {x: 1100, y: 560, zoom: 1.25}}, {f: KI, cam: {x: 1000, y: 560, zoom: 1.35}}]);
      break;
    case 'kitchen':
      cam = camKeys(f, [{f: KI, cam: {x: 820, y: 580, zoom: 1.6}}, {f: AD, cam: {x: 840, y: 580, zoom: 1.75}}]);
      break;
    case 'ad':
    case 'swipe':
      cam = PH;
      break;
    default:
      cam = camKeys(f, [{f: FI, cam: {x: 960, y: 560, zoom: 1.0}}, {f: FI + 100, cam: {x: 960, y: 600, zoom: 1.15}}]);
  }
  const swipe = phase === 'swipe' ? lerp(f, SW + 2, SW + 14, 0, 1) : 0;
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.25)}
      set={
        phase === 'rain' ? (
          <>
            <BusStop frame={f} busX={-3000} />
            <Finn uid="ra-f" frame={f} x={760} y={905} mood="determined" look={{x: 0.3, y: 0.5}} arms={[{a: 14}, {a: 60, len: 110, bend: 30}]} hold={ENV_HOLD(0.1 + n * 0.02, n)} blinkSeed={4} />
            <Shadow uid="ra-sh" frame={f} x={1250} y={905} s={0.8} facing={-1} smile={0.5} aura={0.5} magnifier={1} look={{x: -0.8, y: 0.3}} arms={SH_ARMS} />
          </>
        ) : phase === 'shift' ? (
          <>
            <Warehouse frame={f} dusk />
            <Finn uid="sf-f" frame={f} x={lerp(f, SF, KI, 700, 1150)} y={905} walking walkPhase={f / 5} mood="gritted" sweat={0.5} look={{x: 1, y: 0.2}} arms={[{a: 80, len: 110, bend: 30}, {a: 80, len: 110, bend: 30}]} hold={<rect x={-80} y={20} width={160} height={120} fill="#c8955a" stroke="#16111a" strokeWidth={5} />} blinkSeed={4} />
            <Shadow uid="sf-sh" frame={f} x={1500} y={905} s={0.55} facing={-1} smile={0.3} aura={0.4} magnifier={1} look={{x: -0.8, y: 0.3}} arms={SH_ARMS} />
          </>
        ) : phase === 'kitchen' ? (
          <>
            <Kitchen frame={f} sunset />
            <SaveEnvelope x={1040} y={565} s={0.42} rot={-4} label="DAY 1" marks={n} fat={0.1 + n * 0.03} torn crossed={1} />
            <Bill x={lerp(f, KI + 6, KI + 26, 720, 1040)} y={560} s={0.5} rot={-10} v="20" />
            <Finn uid="kk-f" frame={f} x={620} y={905} mood="smile" look={{x: 0.8, y: 0.5}} arms={[{a: 14}, {a: 90, len: 130, bend: 20}]} blinkSeed={4} />
            <Shadow uid="kk-sh" frame={f} x={1180} y={600} s={0.3} facing={-1} smile={0} eyes="sad" aura={0.3} magnifier={1} look={{x: -0.8, y: 0.3}} arms={SH_ARMS} />
          </>
        ) : phase === 'fill' ? (
          <DrawerClose n={n} glow={lerp(f, FI + 40, FI + 80, 0, 1)} />
        ) : (
          <PhoneShot f={f} bg={<Kitchen frame={f} night />} glow="#ffcf2a">
            <g transform={`translate(${-swipe * 700} 0) rotate(${-swipe * 12})`} opacity={1 - swipe}>
              <LoanAd frame={f} />
              <Shadow uid="ad-sh" frame={f} x={175} y={230} s={0.2} facing={-1} smile={0.8} talk={s.mouth('shadow')} aura={0.5} look={{x: -0.6, y: 0.3}} arms={[{a: 30, len: 120, bend: 10}, {a: 150, len: 130, bend: 10}]} />
            </g>
          </PhoneShot>
        )
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.5} grain={0.07} tint={phase === 'rain' ? '#4a6a9a' : undefined} tintMode="soft-light" />
          {phase !== 'ad' && phase !== 'swipe' && <Counter label={`PAYDAY ${n}`} pop={(f - st) % 12} />}
          {phase === 'ad' && <Counter label="PAYDAY 14" pop={f - AD} />}
          {phase === 'ad' && (
            <>
              <Whisper text="or just borrow it." t={f - s.line('b07').start + 4} dur={s.line('b07').end - s.line('b07').start + 16} x={1560} y={460} size={52} />
              <Whisper text="like everyone does." t={f - s.line('b07').start - 26} dur={s.line('b07').end - s.line('b07').start - 14} x={1560} y={560} size={52} />
            </>
          )}
        </>
      }
    />
  );
};

// ════════════ 7. THE SNOW → THE COUNT AGAIN ════════════
export const S8: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const RO = s.cue('road');
  const KI = s.cue('kick');
  const TO = s.cue('tow');
  const ES = s.cue('est');
  const HG = s.cue('huge');
  const CT = s.cue('coat');
  const MT = s.cue('math');
  const CN = s.cue('count');
  const PS = s.cue('pause');
  const MO = s.cue('more');
  const PA = s.cue('paid');
  const SU = s.cue('sun');
  const order = ['road', 'kick', 'tow', 'est', 'huge', 'coat', 'math', 'count', 'pause', 'more', 'paid', 'sun'] as const;
  const phase = [...order].reverse().find((p) => s.after(p)) ?? 'road';
  let cam: Cam;
  switch (phase) {
    case 'road':
      cam = camKeys(f, [{f: RO, cam: {x: 960, y: 520, zoom: 1.0}}, {f: KI, cam: {x: 1250, y: 600, zoom: 1.35}}]);
      break;
    case 'kick':
      cam = shake(camKeys(f, [{f: KI, cam: {x: 1330, y: 640, zoom: 1.7}}, {f: TO, cam: {x: 1350, y: 600, zoom: 1.8}}]), f, KI + 6, 24, 14);
      break;
    case 'tow':
      cam = camKeys(f, [{f: TO, cam: {x: 1100, y: 560, zoom: 0.95}}, {f: ES, cam: {x: 1300, y: 560, zoom: 1.05}}]);
      break;
    case 'est':
      cam = camKeys(f, [{f: ES, cam: {x: 960, y: 560, zoom: 1.0}}, {f: HG, cam: {x: 960, y: 600, zoom: 1.3}}]);
      break;
    case 'huge':
      cam = camKeys(f, [{f: HG, cam: {x: 1100, y: 520, zoom: 1.15}}, {f: CT, cam: {x: 1000, y: 480, zoom: 0.95}}]);
      break;
    case 'coat':
      cam = camKeys(f, [{f: CT, cam: {x: 1300, y: 600, zoom: 1.4}}, {f: MT, cam: {x: 1350, y: 620, zoom: 1.8}}]);
      break;
    case 'count':
      cam = camKeys(f, [{f: CN, cam: {x: 960, y: 720, zoom: 1.6}}, {f: PS, cam: {x: 1060, y: 640, zoom: 1.25}}]);
      break;
    case 'pause':
      cam = camKeys(f, [{f: PS, cam: {x: 1100, y: 640, zoom: 1.35}}, {f: MO, cam: {x: 1060, y: 620, zoom: 1.3}}]);
      break;
    case 'more':
      cam = camKeys(f, [{f: MO, cam: {x: 1000, y: 640, zoom: 1.3}}, {f: PA, cam: {x: 1200, y: 500, zoom: 1.15}}]);
      break;
    case 'paid':
      cam = camKeys(f, [{f: PA, cam: {x: 1480, y: 520, zoom: 1.35}}, {f: SU, cam: {x: 1460, y: 520, zoom: 1.45}}]);
      break;
    case 'sun':
      cam = camKeys(f, [{f: SU, cam: {x: 960, y: 540, zoom: 1.0}}, {f: SU + 60, cam: {x: 960, y: 520, zoom: 1.2}}]);
      break;
    default:
      cam = {x: 960, y: 540, zoom: 1};
  }
  const towX = phase === 'tow' ? lerp(f, TO, TO + 50, 2700, 1980) : 1980;
  const tC = f - CN;
  const amount = phase === 'count' ? Math.min(600, 20 * Math.floor(30 * Math.pow(Math.min(1, tC / 90), 1.4))) : phase === 'pause' ? 600 : phase === 'more' ? (f < MO + 14 ? 600 : f < MO + 28 ? 620 : f < MO + 42 ? 640 : 650) : 650;
  const place = phase === 'count' ? (tC % 6) / 6 : phase === 'more' ? ((f - MO) % 14) / 14 : 0;
  const claws = phase === 'pause' ? lerp(f, PS + 10, PS + 30, 0, 1) : phase === 'more' ? lerp(f, MO + 10, MO + 40, 1, 0) : 0;
  const burn = phase === 'sun' ? lerp(f, SU + 20, s.at('n07') + 10, 0, 1) : 0;
  const shS = 1.0 - burn * 0.94;
  const SX = 1180;
  const lens = lensAt(SX, 905, shS, -1);
  const snowy = phase === 'road' || phase === 'kick' || phase === 'tow' || phase === 'huge' || phase === 'coat';
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.25)}
      set={
        phase === 'est' ? (
          <>
            <rect x={-400} y={-300} width={2720} height={1400} fill="#0e1424" />
            {Array.from({length: 60}).map((_, i) => <circle key={i} cx={(i * 137 + f * 4) % 2400 - 240} cy={((i * 211) % 1100 + f * 6) % 1100} r={3 + (i % 4)} fill="#fff" opacity={0.7} />)}
            <rect x={-400} y={880} width={2720} height={500} fill="#2a2a33" />
            <path d="M 200 900 L 1720 900" stroke="#1a1a22" strokeWidth={30} strokeLinecap="round" />
            <Estimate x={960} y={560} s={1.25} rot={-4} flap={Math.sin(f / 4) * 2.5} />
          </>
        ) : phase === 'math' ? (
          <rect x={-400} y={-300} width={2720} height={1400} fill="#000" />
        ) : phase === 'count' || phase === 'pause' || phase === 'more' ? (
          <CountMacro frame={f} amount={amount} place={place} hover={phase === 'pause' ? 1 : 0} claws={claws} eyes={claws} />
        ) : phase === 'paid' ? (
          <>
            <Garage frame={f} />
            <BookPerson x={1820} y={905} s={1.0} color="#6a7a8a" frame={f} facing={-1} mood="happy" talk={0} arm={60} />
            {Array.from({length: 31}).map((_, i) => <Bill key={i} x={1460 + (i % 8) * 34 + (i % 3) * 4} y={612 - Math.floor(i / 8) * 6} s={0.55} rot={((i * 37) % 20) - 10} v="20" />)}
            <Bill x={1250} y={560} s={0.5} rot={-6} v="38" />
            <Finn uid="ga-f" frame={f} x={1200} y={905} mood="smile" look={{x: 1, y: 0}} arms={[{a: 14}, {a: 14}]} blinkSeed={4} />
          </>
        ) : phase === 'sun' ? (
          <>
            <SnowRoad frame={f} dawn={1} hazards={false} carX={-300} />
            <Finn uid="su-f" frame={f} x={520} y={905} mood={burn > 0.5 ? 'smile' : 'neutral'} look={{x: 1, y: 0}} arms={[{a: 14}, {a: 14}]} blinkSeed={4} />
            {burn < 0.98 && (
              <>
                <path d={`M 1500 570 L ${lens.x} ${lens.y - lens.r} L ${lens.x} ${lens.y + lens.r} Z`} fill="#fff2b0" opacity={0.55 * (1 - burn)} />
                <path d={`M ${lens.x} ${lens.y - lens.r} L ${SX - 10 * shS} ${905 - 260 * shS} L ${lens.x} ${lens.y + lens.r} Z`} fill="#ffd060" opacity={0.9 * (1 - burn)} />
                <Glow x={SX - 10 * shS} y={905 - 260 * shS} r={160 * shS + 40} color="#ff9a2a" o={0.9 * (1 - burn)} id="su-hot" />
                <Shadow uid="su-sh" frame={f} x={SX} y={905} s={shS} facing={-1} smile={0} eyes="sad" talk={s.mouth('shadow')} aura={0.6 * (1 - burn)} magnifier={1} magTilt={-20} look={{x: -0.8, y: 0.2}} arms={SH_ARMS} />
                {Array.from({length: 10}).map((_, i) => {
                  const t = ((f + i * 9) % 50) / 50;
                  return <circle key={i} cx={SX + Math.sin(i * 2 + t * 5) * 40 * shS} cy={905 - 260 * shS - t * 260} r={(20 + t * 40) * (0.4 + shS)} fill="#2a2433" opacity={0.5 * (1 - t) * (1 - burn * 0.5)} />;
                })}
              </>
            )}
          </>
        ) : (
          <>
            <SnowRoad frame={f} smoke={1} />
            {phase === 'tow' && <TowTruck x={towX} y={905} frame={f} s={0.95} />}
            {(phase === 'huge' || phase === 'coat') && (
              <Shadow uid="sn-sh" frame={f} x={560} y={1000} s={1.9} facing={1} emerge={phase === 'huge' ? lerp(f, HG, HG + 26, 0.2, 1) : 1} smile={phase === 'coat' ? interpolate(f, [CT, CT + 40], [0.9, 0], clamp) : 0.9} eyes={phase === 'coat' && f > CT + 40 ? 'wide' : 'narrow'} talk={s.mouth('shadow')} aura={1.1} magnifier={1} magTilt={-10} look={{x: 0.9, y: 0.5}} arms={SH_ARMS} />
            )}
            <Finn
              uid="sn-f"
              frame={f}
              x={phase === 'tow' ? 1400 : 1420}
              y={phase === 'kick' ? 905 - (f < KI + 10 ? Math.max(0, Math.sin(((f - KI) / 10) * Math.PI)) * 30 : 0) : 905}
              facing={phase === 'tow' ? 1 : -1}
              mood={phase === 'coat' ? 'determined' : phase === 'kick' ? 'gritted' : phase === 'tow' ? 'blank' : 'worried'}
              sweat={phase === 'road' ? 0.5 : 0}
              look={phase === 'coat' ? {x: -1, y: 0} : phase === 'tow' ? {x: 1, y: 0} : phase === 'kick' ? {x: -0.6, y: 0.6} : {x: -0.8, y: phase === 'huge' ? -0.6 : 0.2}}
              arms={phase === 'coat' ? [{a: 14}, {a: 110, len: 140, bend: 20}] : phase === 'kick' ? [{a: 120, len: 120, bend: 30}, {a: 130, len: 120, bend: 30}] : phase === 'road' ? [{a: 60, len: 100, bend: 50}, {a: 150, len: 100, bend: 60}] : [{a: 14}, {a: 30, len: 100, bend: 20}]}
              hold={phase === 'coat' ? <g transform="translate(20 10)"><EnvelopeStack x={0} y={0} n={26} s={0.3} glow={lerp(f, CT + 10, CT + 40, 0, 1)} /></g> : undefined}
              scarf={phase === 'coat' ? 1 : 0.8}
              blinkSeed={4}
            />
          </>
        )
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={phase === 'sun' ? 0.35 : 0.6} grain={0.06} tint={snowy || phase === 'est' ? '#3a5a9a' : phase === 'count' || phase === 'pause' || phase === 'more' ? '#7a5a3a' : undefined} tintMode="soft-light" />
          {phase === 'road' && <Counter label="PAYDAY 27 · 9:47 PM" pop={f - RO} />}
          {phase === 'huge' && <SL id="b08" x={1100} y={170} size={66} />}
          {phase === 'math' && <LinesCard t={f - MT} dur={CN - MT} size={84} lines={[{text: '$25 × 26 PAYDAYS', at: 2}, {text: '= $650', at: 30, red: true}]} />}
          {(phase === 'count' || phase === 'pause' || phase === 'more') && <Counter label={`NEXT DAY · 4:58 PM · $${amount}`} pop={place < 0.2 ? 0 : 99} />}
          {phase === 'paid' && <NL id="n06" />}
          {phase === 'sun' && <SL id="b09" x={1180} y={200} size={58} />}
          {phase === 'sun' && <NL id="n07" />}
        </>
      }
    />
  );
};

// ════════════ 8. DAY 1 (AGAIN) ════════════
export const S9: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const PY = s.cue('payday');
  const CA = s.cue('card');
  const T = s.cue('title');
  const phase = s.after('title') ? 'title' : s.after('card') ? 'card' : 'payday';
  const cam: Cam = camKeys(f, [{f: PY, cam: {x: 860, y: 620, zoom: 1.8}}, {f: CA, cam: {x: 900, y: 580, zoom: 1.5}}]);
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.25)}
      set={
        <>
          <Kitchen frame={f} sunset />
          <Glow x={1510} y={315} r={700} color="#ffb070" o={0.35} id="fi-g" />
          <SaveEnvelope x={860} y={570} s={0.6} rot={-3} marks={f > PY + 50 ? 1 : 0} fat={0.1} />
          <Bill x={lerp(f, PY + 20, PY + 46, 700, 860)} y={lerp(f, PY + 20, PY + 46, 480, 560)} s={0.6} rot={-14} v="50" />
          <Finn uid="fi-f" frame={f} x={1220} y={905} facing={-1} mood="smile" look={{x: -0.8, y: 0.5}} arms={[{a: 14}, {a: 90, len: 150, bend: 10}]} blinkSeed={4} />
        </>
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.4} grain={0.05} />
          {phase === 'payday' && <Counter label="NEXT PAYDAY · DAY 1" pop={f - PY} />}
          {phase === 'payday' && <NL id="n08" />}
          {phase === 'card' && <LinesCard t={f - CA} dur={T - CA} size={84} lines={[{text: "SMALL ISN'T NOTHING.", at: s.at('n09') - CA}, {text: "IT'S HOW YOU START.", at: s.at('n10') - CA, red: true}]} />}
          {phase === 'title' && <TitleCard t={f - T} dur={s.duration - T} word="DAY 1." sub="AN ANIMATED SHORT FILM" cta="What's YOUR Day 1 amount?" />}
        </>
      }
    />
  );
};
