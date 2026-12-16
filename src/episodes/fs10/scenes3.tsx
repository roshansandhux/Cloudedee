// FINN STICKS #10 "DOPAMINE." – scenes 10–14 (the monster, breaking the loop, the recovery, another terrible Tuesday, the ending).
import React from 'react';
import {Easing} from 'remotion';
import {useScene} from '../../engine/SceneContext';
import {Stage} from '../../stage/Stage';
import {camKeys, drift, shake, type Cam} from '../../stage/camera';
import {Finn, Shadow} from '../../finnsticks/characters';
import {Black, Dark, FilmLook, Glow} from '../../finnsticks/kit';
import {TitleCard} from '../fs07/kit';
import {PhoneShot} from '../fs09/scenes';
import {
  Apartment, BigQuestion, Chip, FrontDoor, Headphones, MumCall, Park, ProductScreen, RuleTitle, RulesNotebook, ShadowWords, ShortcutsScreen,
  SnapBox, WorkFridge,
} from './kit';
import {PH, PHONE_HOLD, SHOLD, WornPhones, lerp} from './scenes';

// ════════════ 10. THE MONSTER ════════════
export const S10: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const RS = s.cue('rise');
  const KN = s.cue('kneel');
  const FA = s.cue('fade');
  const UN = s.cue('understand');
  const phase = s.after('understand') ? 'understand' : s.after('fade') ? 'fade' : s.after('kneel') ? 'kneel' : 'rise';
  const fl = s.lastLine()?.who;
  let cam: Cam;
  switch (phase) {
    case 'rise':
      cam = camKeys(f, [{f: RS, cam: {x: 760, y: 620, zoom: 1.5}}, {f: RS + 70, cam: {x: 960, y: 380, zoom: 0.85}, ease: Easing.inOut(Easing.cubic)}, {f: KN, cam: {x: 960, y: 420, zoom: 0.9}}]);
      cam = shake(cam, f, RS, 70, 8);
      break;
    case 'kneel':
      cam = fl === 'finn' ? {x: 660, y: 560, zoom: 1.8} : camKeys(f, [{f: KN, cam: {x: 1000, y: 420, zoom: 1.2}}, {f: FA, cam: {x: 1060, y: 400, zoom: 1.5}}]);
      break;
    case 'fade':
      cam = camKeys(f, [{f: FA, cam: {x: 1120, y: 360, zoom: 1.6}}, {f: UN, cam: {x: 960, y: 480, zoom: 1.0}}]);
      break;
    default:
      cam = camKeys(f, [{f: UN, cam: {x: 700, y: 520, zoom: 1.1}}, {f: UN + 240, cam: {x: 680, y: 480, zoom: 1.6}}]);
  }
  const emerge = phase === 'rise' ? lerp(f, RS + 10, RS + 70, 0, 1) : phase === 'fade' ? lerp(f, s.line('b25').end, s.line('b25').end + 30, 1, 0) : phase === 'understand' ? 0 : 1;
  const lean = phase === 'kneel' ? lerp(f, KN, KN + 40, 0, -8) : phase === 'fade' ? -8 : 0;
  const shY = phase === 'kneel' || phase === 'fade' ? lerp(f, KN, KN + 40, 905, 960) : 905;
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.3)}
      set={
        <>
          <Apartment frame={f} boxes={0.95} night />
          {emerge > 0 && (
            <Shadow uid="mo-sh" frame={f} x={1240} y={shY} s={1.8} purple stickers={1} bag={1} emerge={emerge} smile={phase === 'kneel' && s.after('b24') ? 0.4 : 0.9} eyes={phase === 'fade' ? 'narrow' : undefined} talk={s.mouth('shadow')} aura={1.2} lean={lean} facing={-1} look={{x: -0.8, y: 0.5}} arms={[{a: 30, len: 260, bend: 10}, {a: 60, len: 320, bend: 30}]} />
          )}
          <Finn
            uid="mo-f"
            frame={f}
            x={640}
            y={905}
            s={0.9}
            mood={phase === 'understand' ? 'sad' : s.after('f30') ? 'hurt' : s.after('f29') ? 'pleading' : 'scared'}
            tears={phase === 'understand' ? 0.4 : s.after('f29') ? 0.3 : 0}
            sweat={phase === 'rise' ? 1 : 0}
            talk={s.mouth('finn')}
            look={phase === 'understand' ? {x: 0.2, y: 0.4} : {x: 0.8, y: -0.6}}
            arms={phase === 'rise' ? [{a: 30}, {a: 120, len: 110, bend: 30}] : [{a: 14}, {a: 14}]}
            drain={0.5}
            blinkSeed={2}
          />
          <Dark id="mo-d" o={0.55} holes={[{x: 640, y: 640, r: 380}, {x: 1220, y: 300, r: 700 * emerge}]} color="#0a0418" />
        </>
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.75} tint="#3a1a6a" tintMode="soft-light" />
          <ShadowWords x={1250} y={160} size={62} pos={{b23: [1200, 150]}} />
        </>
      }
    />
  );
};

// ════════════ 11. BREAKING THE LOOP ════════════
const Thumb: React.FC<{x: number; y: number; label: string; children: React.ReactNode; o: number}> = ({x, y, label, children, o}) => (
  <g opacity={o} transform={`translate(${x} ${y})`}>
    <rect x={-260} y={-200} width={520} height={400} rx={24} fill="#f6f2ea" stroke="#16111a" strokeWidth={8} />
    <defs>
      <clipPath id={`th-${label}`}>
        <rect x={-246} y={-186} width={492} height={300} rx={16} />
      </clipPath>
    </defs>
    <g clipPath={`url(#th-${label})`}>{children}</g>
    <text y={170} textAnchor="middle" fontFamily="'Bebas Neue', Impact, sans-serif" fontSize={58} fill="#16111a" letterSpacing={3}>{label}</text>
  </g>
);
export const S11: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const CU = s.cue('curtain');
  const TA = s.cue('table');
  const R1 = s.cue('r1');
  const JA = s.cue('jacket');
  const TH = s.cue('thursday');
  const R2 = s.cue('r2');
  const CA = s.cue('cards');
  const R3 = s.cue('r3');
  const EN = s.cue('envelope');
  const R4 = s.cue('r4');
  const FE = s.cue('feel');
  const KI = s.cue('kitten');
  const phase = s.after('kitten')
    ? 'kitten'
    : s.after('feel')
      ? 'feel'
      : s.after('r4')
        ? 'r4'
        : s.after('envelope')
          ? 'envelope'
          : s.after('r3')
            ? 'r3'
            : s.after('cards')
              ? 'cards'
              : s.after('r2')
                ? 'r2'
                : s.after('thursday')
                  ? 'thursday'
                  : s.after('jacket')
                    ? 'jacket'
                    : s.after('r1')
                      ? 'r1'
                      : s.after('table')
                        ? 'table'
                        : 'curtain';
  const rulesN = s.after('r4') ? lerp(f, R4, R4 + 30, 3, 4) : s.after('r3') ? lerp(f, R3, R3 + 30, 2, 3) : s.after('r2') ? lerp(f, R2, R2 + 30, 1, 2) : s.after('r1') ? lerp(f, R1, R1 + 30, 0, 1) : 0;
  const book = phase === 'r1' || phase === 'r2' || phase === 'r3' || phase === 'r4' || phase === 'thursday';
  let cam: Cam;
  if (book) cam = camKeys(f, [{f: s.cue(phase === 'thursday' ? 'thursday' : phase), cam: {x: 960, y: 660, zoom: 1.7}}, {f: s.cue(phase === 'thursday' ? 'thursday' : phase) + 60, cam: {x: 960, y: 640, zoom: 1.8}}]);
  else if (phase === 'jacket' || phase === 'cards') cam = PH;
  else if (phase === 'curtain') cam = camKeys(f, [{f: CU, cam: {x: 820, y: 420, zoom: 1.4}}, {f: TA, cam: {x: 900, y: 480, zoom: 1.1}}]);
  else if (phase === 'table') cam = camKeys(f, [{f: TA, cam: {x: 960, y: 520, zoom: 1.15}}, {f: R1, cam: {x: 960, y: 560, zoom: 1.4}}]);
  else if (phase === 'envelope') cam = camKeys(f, [{f: EN, cam: {x: 960, y: 640, zoom: 1.8}}, {f: R4, cam: {x: 960, y: 620, zoom: 2.0}}]);
  else if (phase === 'feel') cam = {x: 960, y: 540, zoom: 1.0};
  else cam = camKeys(f, [{f: KI, cam: {x: 1250, y: 720, zoom: 2.2}}, {f: KI + 60, cam: {x: 1250, y: 720, zoom: 2.5}}]);
  const thanks = phase === 'feel' ? (f - FE) / Math.max(1, s.line('n33').end - FE) : 0;
  const tableScene = phase === 'curtain' || phase === 'table' || book || phase === 'envelope' || phase === 'kitten';
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.2)}
      set={
        phase === 'jacket' ? (
          <PhoneShot f={f} bg={<Apartment frame={f} boxes={0.5} />} glow="#ff4fb0">
            <ProductScreen kind="jacket" name="Field Jacket" price="$60" old="$120" badge="50% OFF" frame={f} />
            <Shadow uid="ja-sh" frame={f} x={170} y={260} s={0.16} purple bag={1} smile={0.9} talk={s.mouth('shadow')} aura={0.4} facing={-1} look={{x: -0.6, y: 0.3}} arms={[{a: 30, len: 120, bend: 10}, {a: 150, len: 130, bend: 10}]} />
          </PhoneShot>
        ) : phase === 'cards' ? (
          <PhoneShot f={f} bg={<Apartment frame={f} boxes={0.5} />} glow="#4ee8a0" typing>
            <ShortcutsScreen k={lerp(f, CA + 6, CA + 90, 0, 3)} />
          </PhoneShot>
        ) : phase === 'feel' ? (
          <>
            <rect x={-400} y={-300} width={2720} height={1400} fill="#f2e6cc" />
            {[
              {x: 420, l: 'A WALK', at: 0.1},
              {x: 960, l: 'SLEEP', at: 0.4},
              {x: 1500, l: 'A FRIEND', at: 0.7},
            ].map((t) => (
              <Thumb key={t.l} x={t.x} y={540} label={t.l} o={lerp(f, FE + thanks * 0 + t.at * (s.line('n33').end - FE), FE + t.at * (s.line('n33').end - FE) + 12, 0, 1)}>
                {t.l === 'A WALK' ? (
                  <>
                    <rect x={-260} y={-200} width={520} height={320} fill="#bfe6fa" />
                    <rect x={-260} y={40} width={520} height={90} fill="#8fd19e" />
                    <Finn uid="tw-f" frame={f} x={0} y={110} s={0.5} mood="smile" walking walkPhase={f / 5} look={{x: 1, y: 0}} arms={[{a: 30}, {a: -30}]} blinkSeed={2} />
                  </>
                ) : t.l === 'SLEEP' ? (
                  <>
                    <rect x={-260} y={-200} width={520} height={320} fill="#2a2a5a" />
                    <circle cx={160} cy={-120} r={40} fill="#fff2b0" />
                    <g transform="translate(-40 60) rotate(-90)">
                      <Finn uid="ts-f" frame={f} x={0} y={0} s={0.42} mood="neutral" eyesClosed noPack arms={[{a: 10}, {a: 10}]} />
                    </g>
                    <text x={100} y={-20} fontFamily="'Bebas Neue', Impact, sans-serif" fontSize={56} fill="#c8d4ff">Z z z</text>
                  </>
                ) : (
                  <>
                    <rect x={-260} y={-200} width={520} height={320} fill="#f4d8b0" />
                    <Finn uid="tf-f" frame={f} x={-80} y={120} s={0.42} mood="laugh" look={{x: 1, y: 0}} arms={[{a: 14}, {a: 60, len: 100, bend: 30}]} blinkSeed={2} />
                    <Finn uid="tf-g" frame={f} x={110} y={120} s={0.42} facing={-1} mood="happy" look={{x: -1, y: 0}} skin={{cover: ['#7fc8ff', '#4a90c8'], back: '#3a78a8', pages: '#fff6ea', pageLine: '#a8c8e8', scarf: ['#e8c24e', '#b8922e', '#f8d86e']}} arms={[{a: 14}, {a: 14}]} blinkSeed={5} />
                  </>
                )}
              </Thumb>
            ))}
          </>
        ) : (
          <>
            <Apartment frame={f} boxes={phase === 'curtain' ? 0.9 : 0.75} curtains={phase === 'curtain' ? lerp(f, CU + 6, CU + 30, 0, 1) : 1} />
            {phase === 'curtain' && <Glow x={820} y={360} r={700} color="#fff2c0" o={lerp(f, CU + 6, CU + 30, 0, 0.6)} id="cu-g" />}
            {tableScene && (
              <>
                <rect x={560} y={740} width={800} height={30} fill="#c98f5e" stroke="#16111a" strokeWidth={6} />
                <rect x={600} y={770} width={20} height={135} fill="#8a5a3c" />
                <rect x={1300} y={770} width={20} height={135} fill="#8a5a3c" />
              </>
            )}
            {phase !== 'curtain' && tableScene && <RulesNotebook x={960} y={600} s={0.45} n={rulesN} feel={phase === 'r4' ? lerp(f, R4 + 30, R4 + 46, 0, 1) : 0} />}
            {phase === 'envelope' && (
              <g transform="translate(1180 700) rotate(6)">
                <rect x={-130} y={-80} width={260} height={160} rx={8} fill="#e8c890" stroke="#16111a" strokeWidth={6} />
                <path d="M -130 -80 L 0 10 L 130 -80" fill="none" stroke="#16111a" strokeWidth={5} />
                <text y={60} textAnchor="middle" fontFamily="'Comic Neue', cursive" fontWeight={700} fontSize={34} fill="#16111a">FUN: $50 / month</text>
              </g>
            )}
            {(phase === 'curtain' || phase === 'table' || phase === 'kitten') && (
              <Finn
                uid="bl-f"
                frame={f}
                x={phase === 'curtain' ? 820 : 960}
                y={phase === 'curtain' ? 905 : 905}
                legs={phase === 'curtain' ? 'stand' : 'sit'}
                mood={phase === 'kitten' ? 'smile' : 'determined'}
                talk={s.mouth('finn')}
                look={phase === 'kitten' ? {x: 0.9, y: 0.4} : {x: 0, y: 0}}
                arms={phase === 'curtain' ? [{a: 150, len: 120, bend: 10}, {a: 150, len: 120, bend: 10}] : [{a: 60, len: 110, bend: 30}, {a: 60, len: 110, bend: 30}]}
                blinkSeed={2}
              />
            )}
            {phase === 'thursday' && (
              <g transform="translate(1260 500)">
                <rect x={-120} y={-90} width={240} height={180} rx={12} fill="#fff" stroke="#16111a" strokeWidth={6} />
                <rect x={-120} y={-90} width={240} height={50} rx={12} fill="#d0342c" />
                <text y={-52} textAnchor="middle" fontFamily="'Bebas Neue', Impact, sans-serif" fontSize={40} fill="#fff">THURSDAY</text>
                <text y={50} textAnchor="middle" fontFamily="'Bebas Neue', Impact, sans-serif" fontSize={80} fill="#16111a">48 H</text>
              </g>
            )}
            {phase === 'kitten' && (
              <Shadow uid="kt-sh" frame={f} x={1250} y={740} s={0.12} purple bag={0.5} eyes="sad" smile={0} aura={0.3} facing={-1} look={{x: -0.6, y: 0.2}} arms={[{a: 14}, {a: 14}]} />
            )}
          </>
        )
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.4} grain={0.05} />
          {phase === 'r1' && <RuleTitle text="1. WAIT 48 HOURS" t={f - R1} dur={s.cue('jacket') - R1} />}
          {phase === 'thursday' && <RuleTitle text="THURSDAY" t={f - TH} dur={R2 - TH} />}
          {phase === 'r2' && <RuleTitle text="2. REMOVE THE SHORTCUTS" t={f - R2} dur={CA - R2} />}
          {phase === 'r3' && <RuleTitle text="3. GIVE FUN A BUDGET" t={f - R3} dur={EN - R3} />}
          {phase === 'r4' && <RuleTitle text="4. WHAT AM I ACTUALLY FEELING?" t={f - R4} dur={FE - R4} />}
          {phase === 'jacket' && <ShadowWords x={960} y={150} size={54} />}
          {phase === 'thursday' && <BigFinn f={f} talk={s.mouth('finn')} />}
        </>
      }
    />
  );
};
/** Small inset of Finn saying "What jacket?" (screen space). */
const BigFinn: React.FC<{f: number; talk: number}> = ({f, talk}) => (
  <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
    <g transform="translate(360 760)">
      <circle r={230} fill="#efe2cc" stroke="#16111a" strokeWidth={8} />
      <defs>
        <clipPath id="bf-c">
          <circle r={222} />
        </clipPath>
      </defs>
      <g clipPath="url(#bf-c)">
        <Finn uid="bf-f" frame={f} x={0} y={420} s={0.85} mood="confused" talk={talk} look={{x: 0.4, y: -0.2}} arms={[{a: 14}, {a: 14}]} blinkSeed={2} />
      </g>
    </g>
  </svg>
);

// ════════════ 12. THE RECOVERY ════════════
export const S12: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const RE = s.cue('return');
  const NO = s.cue('notif');
  const PA = s.cue('park');
  const phase = s.after('park') ? 'park' : s.after('notif') ? 'notif' : 'return';
  const cam: Cam =
    phase === 'return'
      ? camKeys(f, [{f: RE, cam: {x: 1100, y: 540, zoom: 1.0}}, {f: NO, cam: {x: 1150, y: 520, zoom: 1.2}}])
      : phase === 'notif'
        ? camKeys(f, [{f: NO, cam: {x: 900, y: 500, zoom: 1.5}}, {f: PA, cam: {x: 900, y: 480, zoom: 1.3}}])
        : camKeys(f, [{f: PA, cam: {x: 960, y: 540, zoom: 1.3}}, {f: PA + 200, cam: {x: 960, y: 520, zoom: 1.0}}]);
  const carry = (f - RE) % 70;
  const savings = phase === 'park' ? lerp(f, PA + 20, PA + 140, 210, 640) : phase === 'notif' ? 210 : lerp(f, RE + 40, NO, 4.17, 210);
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.25)}
      set={
        phase === 'return' ? (
          <>
            <FrontDoor frame={f} open={1} block={0} />
            {Array.from({length: Math.max(0, 6 - Math.floor((f - RE) / 70))}).map((_, i) => (
              <SnapBox key={i} x={300 + (i % 3) * 170} y={905 - Math.floor(i / 3) * 135} w={150} h={130} />
            ))}
            <Finn uid="rt-f" frame={f} x={lerp(f, RE + Math.floor((f - RE) / 70) * 70, RE + Math.floor((f - RE) / 70) * 70 + 60, 600, 1150)} y={905} mood="determined" walking={carry < 60} walkPhase={f / 4} look={{x: 1, y: 0}} arms={[{a: 80, len: 110, bend: 30}, {a: 80, len: 110, bend: 30}]} hold={<SnapBox x={-30} y={70} w={120} h={90} />} blinkSeed={2} />
          </>
        ) : phase === 'notif' ? (
          <>
            <rect x={-400} y={-300} width={2720} height={1300} fill="#f4e6cc" />
            <rect x={-400} y={880} width={2720} height={300} fill="#c4a27a" />
            {/* stove + pan */}
            <rect x={400} y={600} width={500} height={305} fill="#e8e8f0" stroke="#16111a" strokeWidth={7} />
            <rect x={400} y={580} width={500} height={30} fill="#3a3a44" stroke="#16111a" strokeWidth={5} />
            <ellipse cx={600} cy={572} rx={120} ry={20} fill="#2a2a33" stroke="#16111a" strokeWidth={5} />
            <rect x={710} y={562} width={140} height={16} rx={6} fill="#2a2a33" />
            {[0, 1, 2].map((i) => <path key={i} d={`M ${560 + i * 40} 540 q 12 -30 0 -60 q -12 -30 0 -60`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.5} transform={`translate(0 ${-((f + i * 20) % 40)})`} />)}
            <Finn uid="ck-f" frame={f} x={1000} y={905} facing={-1} mood="smile" talk={s.mouth('finn')} look={{x: -0.8, y: 0.4}} arms={[{a: 14}, {a: 90, len: 130, bend: 20}]} blinkSeed={2} />
            <WornPhones x={1000} y={905} s={1} />
          </>
        ) : (
          <>
            <Park frame={f} />
            <Finn uid="pk-f" frame={f} x={1220} y={905} s={0.75} mood="laugh" look={{x: 1, y: 0}} arms={[{a: 14}, {a: 80, len: 110, bend: 30}]} blinkSeed={2} />
          </>
        )
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.35} grain={0.05} />
          <Chip lines={[['CAR SAVINGS', `$${savings.toFixed(2)}`]]} pop={99} />
          {phase === 'notif' && f > NO && f < NO + 60 && (
            <div style={{position: 'absolute', right: 120, top: 70, transform: `translateX(${lerp(f, NO + 30, NO + 50, 0, 600)}px)`, background: '#f4f0fa', borderRadius: 22, padding: '18px 28px', fontFamily: 'Inter, sans-serif', fontWeight: 800, fontSize: 30, color: '#16111a', boxShadow: '0 10px 30px rgba(0,0,0,0.4)'}}>
              SNAPCART · 🔥 Flash sale ends tonight!
            </div>
          )}
        </>
      }
    />
  );
};

// ════════════ 13. ANOTHER TERRIBLE TUESDAY ════════════
export const S13: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const RN = s.cue('rain');
  const FR = s.cue('fridge');
  const BE = s.cue('bed');
  const TI = s.cue('tiny');
  const CA = s.cue('call');
  const GL = s.cue('glow');
  const F35 = s.line('f35');
  const phase = s.after('glow') ? 'glow' : s.after('call') ? 'call' : s.after('tiny') ? 'tiny' : s.after('bed') ? 'bed' : s.after('fridge') ? 'fridge' : 'rain';
  const MC = s.at('m01');
  let cam: Cam;
  switch (phase) {
    case 'rain':
      cam = camKeys(f, [{f: RN, cam: {x: 820, y: 360, zoom: 1.6}}, {f: FR, cam: {x: 820, y: 380, zoom: 1.4}}]);
      break;
    case 'fridge':
      cam = f < F35.start ? {x: 1180, y: 660, zoom: 2.6} : {x: 760, y: 400, zoom: 2.4};
      break;
    case 'bed':
      cam = camKeys(f, [{f: BE, cam: {x: 1300, y: 600, zoom: 1.4}}, {f: TI, cam: {x: 1340, y: 620, zoom: 1.6}}]);
      break;
    case 'tiny':
      cam = camKeys(f, [{f: TI, cam: {x: 1480, y: 600, zoom: 2.0}}, {f: s.at('f37'), cam: {x: 1420, y: 560, zoom: 1.8}}, {f: CA, cam: {x: 1380, y: 520, zoom: 2.2}}]);
      break;
    case 'call':
      cam = f < MC + 4 ? PH : camKeys(f, [{f: MC, cam: {x: 1380, y: 520, zoom: 1.9}}, {f: GL, cam: {x: 1380, y: 540, zoom: 1.6}}]);
      break;
    default:
      cam = camKeys(f, [{f: GL, cam: {x: 1380, y: 540, zoom: 1.6}}, {f: GL + 60, cam: {x: 1200, y: 540, zoom: 1.0}}]);
  }
  const warm = phase === 'call' && f >= MC ? lerp(f, MC, MC + 60, 0, 0.7) : phase === 'glow' ? 0.8 : 0;
  const shFade = phase === 'call' || phase === 'glow' ? lerp(f, CA, CA + 40, 1, 0) : 1;
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.25)}
      set={
        phase === 'fridge' ? (
          <>
            <WorkFridge frame={f} camera={f >= F35.end} />
            <Finn uid="f13-f" frame={f} x={760} y={905} mood="blank" talk={s.mouth('finn')} look={{x: 0, y: 0}} arms={[{a: 14}, {a: 80, len: 140, bend: 10}]} blinkSeed={5} />
          </>
        ) : phase === 'call' && f < MC + 4 ? (
          <PhoneShot f={f} bg={<Apartment frame={f} night rain={1} />} glow="#ffcf7a">
            <MumCall t={f - CA} />
          </PhoneShot>
        ) : (
          <>
            <Apartment frame={f} night rain={1} gold={warm} />
            <Headphones x={1050} y={760} s={0.4} rot={-8} />
            {phase !== 'rain' && (
              <Finn
                uid="t13-f"
                frame={f}
                x={1350}
                y={905}
                legs="sit"
                mood={phase === 'glow' || (phase === 'call' && f >= MC) ? 'smile' : s.after('f37') ? 'determined' : 'tired'}
                talk={s.mouth('finn')}
                look={phase === 'tiny' && !s.after('f37') ? {x: 0.9, y: 0.1} : {x: 0.3, y: 0}}
                arms={phase === 'call' || phase === 'glow' ? [{a: 14}, {a: 170, len: 80, bend: 120}] : SHOLD}
                hold={phase === 'call' || phase === 'glow' ? undefined : PHONE_HOLD}
                drain={warm > 0 ? 0 : 0.3}
                noPack
                blinkSeed={5}
              />
            )}
            {(phase === 'call' || phase === 'glow') && <rect x={1395} y={430} width={30} height={60} rx={8} fill="#101117" stroke="#16111a" strokeWidth={4} transform="rotate(10 1410 460)" />}
            {(phase === 'tiny' || phase === 'call' || phase === 'glow') && shFade > 0 && (
              <Shadow uid="t13-sh" frame={f} x={1650} y={680} s={0.18 * (0.6 + 0.4 * shFade)} purple bag={1} emerge={Math.min(lerp(f, TI + 6, TI + 30, 0, 1), shFade)} smile={s.after('f37') ? 0.3 : 0.8} eyes={s.after('f37') ? 'wide' : undefined} talk={s.mouth('shadow')} aura={0.4} facing={-1} look={{x: -0.8, y: 0.1}} arms={[{a: 30, len: 120, bend: 10}, {a: 120, len: 120, bend: 20}]} />
            )}
            <Dark id="t13-d" o={0.4 * (1 - warm)} holes={[{x: 1350, y: 600, r: 520}]} />
          </>
        )
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.55} tint={warm > 0 ? undefined : '#5a6a8a'} tintMode="soft-light" />
          {phase === 'tiny' && <ShadowWords x={1250} y={250} size={56} />}
          {phase === 'rain' && <Chip lines={[['TUESDAY', 'again']]} pop={f - RN} />}
        </>
      }
    />
  );
};

// ════════════ 14. THE ENDING ════════════
export const S14: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const LK = s.cue('look');
  const Q = s.cue('q');
  const QU = s.cue('quiet');
  const T = s.cue('title');
  const phase = s.after('title') ? 'title' : s.after('quiet') ? 'quiet' : s.after('q') ? 'q' : 'look';
  const cam: Cam =
    phase === 'look'
      ? camKeys(f, [{f: LK, cam: {x: 960, y: 520, zoom: 1.2}}, {f: s.at('f40'), cam: {x: 960, y: 440, zoom: 1.7}}, {f: Q, cam: {x: 960, y: 420, zoom: 2.1}}])
      : camKeys(f, [{f: QU, cam: {x: 760, y: 700, zoom: 1.4}}, {f: T, cam: {x: 760, y: 720, zoom: 2.2}}]);
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.2)}
      set={
        <>
          <Apartment frame={f} boxes={phase === 'look' ? 0 : 0.03} night={phase !== 'look'} />
          {phase === 'look' && <Finn uid="en-f" frame={f} x={960} y={905} mood="smile" talk={s.mouth('finn')} look={{x: 0, y: 0}} arms={[{a: 14}, {a: 14}]} blinkSeed={2} />}
          {phase !== 'look' && (
            <>
              <SnapBox x={760} y={905} w={220} h={150} eyes={s.after('quiet') ? lerp(f, QU + 6, QU + 30, 0, 1) : 0} frame={f} />
              <Dark id="en-d" o={0.8} holes={[{x: 760, y: 820, r: 260}]} color="#05020c" />
            </>
          )}
        </>
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.5} />
          {phase === 'q' && <BigQuestion t={f - Q} dur={s.beat('q').end - Q} />}
          {phase === 'quiet' && <ShadowWords x={760} y={420} size={58} />}
          {phase === 'title' && <TitleCard t={f - T} dur={s.beat('title').end - T} word="DOPAMINE." sub="AN ANIMATED SHORT FILM" cta="What do YOU buy when you feel bad?" />}
          <Black v={phase === 'title' ? 0 : 0} />
        </>
      }
    />
  );
};
