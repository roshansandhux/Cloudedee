// FINN STICKS #11 "DAY 1." – scenes 4–7 (the doubt, five o'clock, the garage, day 1 again).
import React from 'react';
import {Easing} from 'remotion';
import {useScene} from '../../engine/SceneContext';
import {Stage} from '../../stage/Stage';
import {camKeys, drift, type Cam} from '../../stage/camera';
import {Finn, Shadow} from '../../finnsticks/characters';
import {Dark, FilmLook, Glow} from '../../finnsticks/kit';
import {BookPerson} from '../fs04/kit';
import {SL} from '../fs07/scenes';
import {Caption, Car, Counter, LinesCard, TitleCard} from '../fs07/kit';
import {PhoneShot} from '../fs09/scenes';
import {Bill, Garage, Kiosk, Kitchen, LoanAd, Marco, PayScreen, SaveEnvelope, SunsetRoad, WallClock, Warehouse} from './kit';
import {PH, PHONE_HOLD, SHOLD, lensAt, lerp} from './scenes';

// ════════════ 4. THE DOUBT ════════════
export const S5: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const MA = s.cue('marco');
  const TH = s.cue('thin');
  const KI = s.cue('kiosk');
  const BA = s.cue('back');
  const phase = s.after('back') ? 'back' : s.after('kiosk') ? 'kiosk' : s.after('thin') ? 'thin' : 'marco';
  let cam: Cam;
  switch (phase) {
    case 'marco':
      cam = camKeys(f, [{f: MA, cam: {x: 960, y: 520, zoom: 1.2}}, {f: TH, cam: {x: 980, y: 500, zoom: 1.35}}]);
      break;
    case 'thin':
      cam = camKeys(f, [{f: TH, cam: {x: 760, y: 620, zoom: 2.0}}, {f: KI, cam: {x: 760, y: 640, zoom: 2.3}}]);
      break;
    case 'kiosk':
      cam = camKeys(f, [{f: KI, cam: {x: 1000, y: 520, zoom: 1.1}}, {f: BA, cam: {x: 960, y: 500, zoom: 1.3}}]);
      break;
    default:
      cam = camKeys(f, [{f: BA, cam: {x: 860, y: 560, zoom: 1.7}}, {f: BA + 130, cam: {x: 900, y: 520, zoom: 1.3}}]);
  }
  const lens = lensAt(1560, 905, 1.1, -1);
  const putBack = phase === 'back' ? lerp(f, BA + 10, BA + 40, 0, 1) : 0;
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.25)}
      set={
        phase === 'marco' || phase === 'thin' ? (
          <>
            <Warehouse frame={f} />
            <Marco frame={f} x={1180} y={905} facing={-1} mood="laugh" look={{x: -0.8, y: 0}} arms={[{a: 14}, {a: 150, len: 120, bend: 10}]} hold={<g transform="rotate(-20)"><rect x={-60} y={-60} width={120} height={60} rx={6} fill="#ffcf4a" stroke="#16111a" strokeWidth={4} /><text x={0} y={-22} textAnchor="middle" fontFamily="'Bebas Neue', Impact, sans-serif" fontSize={30} fill="#b3121f">FLOOR</text></g>} blinkSeed={7} />
            <Finn uid="mc-f" frame={f} x={760} y={905} mood={phase === 'thin' ? 'sad' : 'smile'} look={phase === 'thin' ? {x: 0, y: 0.8} : {x: 0.8, y: -0.2}} arms={[{a: 14}, {a: 70, len: 110, bend: 30}]} hold={<g transform="translate(10 40) scale(0.3)"><SaveEnvelope x={0} y={0} marks={14} fat={0.3} /></g>} blinkSeed={4} />
          </>
        ) : (
          <>
            <Kiosk frame={f} />
            <Finn
              uid="ks-f"
              frame={f}
              x={phase === 'back' ? 860 : 900}
              y={905}
              mood={phase === 'back' ? 'determined' : 'worried'}
              look={phase === 'back' ? {x: -0.2, y: 0.6} : {x: 1, y: -0.3}}
              arms={phase === 'back' ? [{a: 50, len: 100, bend: 40}, {a: 60, len: 110, bend: 40}] : [{a: 14}, {a: 90, len: 160, bend: 0}]}
              hold={phase === 'back' ? <g transform={`translate(10 ${40 - putBack * 20}) scale(0.32)`}><SaveEnvelope x={0} y={0} marks={14} fat={0.3} /></g> : <Bill x={40} y={10} s={0.7} rot={-20} v="20" />}
              scarf={0.8}
              blinkSeed={4}
            />
            {phase === 'kiosk' && (
              <>
                <Shadow uid="ks-sh" frame={f} x={1560} y={905} s={1.1} facing={-1} emerge={lerp(f, KI + 20, KI + 50, 0, 1)} smile={0.8} talk={s.mouth('shadow')} aura={0.9} magnifier={1} look={{x: -0.8, y: 0.3}} arms={[{a: 30, len: 150, bend: 10}, {a: 70, len: 200, bend: 20}]} />
                <g opacity={lerp(f, KI + 40, KI + 56, 0, 1)}>
                  <circle cx={lens.x} cy={lens.y} r={lens.r} fill="#fff6e0" />
                  <text x={lens.x} y={lens.y + 20} textAnchor="middle" fontFamily="'Bebas Neue', Impact, sans-serif" fontSize={64} fill="#16111a">$350</text>
                  <circle cx={lens.x} cy={lens.y} r={lens.r} fill="none" stroke="#c9a24a" strokeWidth={16} />
                </g>
              </>
            )}
            <Dark id="ks-d" o={0.4} holes={[{x: 1000, y: 560, r: 640}]} />
          </>
        )
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.6} grain={0.07} tint={phase === 'kiosk' || phase === 'back' ? '#2a3a6a' : undefined} tintMode="soft-light" />
          <Counter label="PAYDAY 14" pop={phase === 'marco' ? f - MA : 99} />
          {phase === 'marco' && <Caption text="Marco got floor seats for the tour." t={f - MA - 14} dur={TH - MA - 14} />}
          {phase === 'thin' && <Caption text="I had $350. In an envelope." t={f - TH - 6} dur={KI - TH - 6} />}
          {phase === 'kiosk' && !s.after('b05') && <Caption text="Two tickets: $175." t={f - KI - 6} dur={s.at('b05') - KI - 6} />}
          {phase === 'kiosk' && <SL id="b05" x={1180} y={180} size={52} />}
          {phase === 'back' && (
            <>
              <Caption text="It didn't look like much." t={f - BA - 6} dur={60} />
              <Caption text="But it came back every two weeks." t={f - BA - 70} dur={52} />
              <Caption text="And so did I." t={f - BA - 126} dur={s.duration - BA - 126} size={64} />
            </>
          )}
        </>
      }
    />
  );
};

// ════════════ 5. FIVE O'CLOCK ════════════
export const S6: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const CL = s.cue('clock');
  const AD = s.cue('ad');
  const DR = s.cue('drawer');
  const FT = s.cue('fat');
  const MT = s.cue('math');
  const phase = s.after('math') ? 'math' : s.after('fat') ? 'fat' : s.after('drawer') ? 'drawer' : s.after('ad') ? 'ad' : 'clock';
  let cam: Cam;
  switch (phase) {
    case 'clock':
      cam = camKeys(f, [{f: CL, cam: {x: 960, y: 300, zoom: 2.2}}, {f: CL + 40, cam: {x: 900, y: 520, zoom: 1.1}, ease: Easing.inOut(Easing.cubic)}]);
      break;
    case 'ad':
      cam = PH;
      break;
    case 'drawer':
      cam = camKeys(f, [{f: DR, cam: {x: 1010, y: 640, zoom: 1.3}}, {f: FT, cam: {x: 1010, y: 700, zoom: 2.0}}]);
      break;
    case 'fat':
      cam = camKeys(f, [{f: FT, cam: {x: 960, y: 500, zoom: 1.3}}, {f: MT, cam: {x: 960, y: 480, zoom: 1.55}}]);
      break;
    default:
      cam = {x: 960, y: 480, zoom: 1.55};
  }
  const open = phase === 'drawer' ? lerp(f, DR + 4, DR + 26, 0, 1) : phase === 'clock' || phase === 'ad' ? 0 : 1;
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.25)}
      set={
        phase === 'ad' ? (
          <PhoneShot f={f} bg={<Kitchen frame={f} />} glow="#ffcf2a">
            <LoanAd frame={f} />
            <Shadow uid="ad-sh" frame={f} x={175} y={230} s={0.2} facing={-1} smile={0.8} talk={s.mouth('shadow')} aura={0.5} look={{x: -0.6, y: 0.3}} arms={[{a: 30, len: 120, bend: 10}, {a: 150, len: 130, bend: 10}]} />
          </PhoneShot>
        ) : (
          <>
            <Kitchen frame={f} open={open} />
            <WallClock x={960} y={300} h={3} m={10} />
            <Finn
              uid="fo-f"
              frame={f}
              x={phase === 'fat' || phase === 'math' ? 960 : 1260}
              y={905}
              facing={phase === 'fat' || phase === 'math' ? 1 : -1}
              mood={phase === 'fat' || phase === 'math' ? 'hopeful' : phase === 'drawer' ? 'determined' : 'scared'}
              sweat={phase === 'clock' ? 0.8 : 0}
              look={phase === 'drawer' ? {x: -0.6, y: 0.7} : phase === 'fat' || phase === 'math' ? {x: 0, y: 0.6} : {x: -0.4, y: -0.6}}
              arms={phase === 'fat' || phase === 'math' ? [{a: 50, len: 100, bend: 40}, {a: 50, len: 100, bend: 40}] : phase === 'drawer' ? [{a: 14}, {a: 70, len: 160, bend: 10}] : SHOLD}
              hold={phase === 'fat' || phase === 'math' ? <g transform="translate(-60 40) scale(0.55)"><SaveEnvelope x={0} y={0} marks={26} fat={1} glow={1} /></g> : phase === 'clock' ? PHONE_HOLD : undefined}
              blinkSeed={4}
            />
            {phase === 'drawer' && <SaveEnvelope x={1010} y={700 - open * 6} s={0.4} rot={4} marks={26} fat={1} glow={open} />}
          </>
        )
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.5} grain={0.07} tint={phase === 'fat' || phase === 'math' ? undefined : '#5a6a8a'} tintMode="soft-light" />
          {phase === 'clock' && <Counter label="TODAY · 3:10 PM" pop={f - CL} />}
          {phase === 'clock' && <Caption text="Two hours left. $0 in my account." t={f - CL - 20} dur={AD - CL - 20} />}
          {phase === 'ad' && <SL id="b06" x={1400} y={240} size={54} />}
          {phase === 'drawer' && <Caption text="Then I remembered the drawer." t={f - DR - 6} dur={FT - DR - 6} />}
          {phase === 'fat' && <Caption text="26 paydays. 26 envelopes' worth." t={f - FT - 10} dur={MT - FT - 10} />}
          {phase === 'math' && <LinesCard t={f - MT} dur={s.beat('math').end - MT + 10} size={84} lines={[{text: '$25 × 26 PAYDAYS', at: 2}, {text: '= $650', at: 26, red: true}]} />}
        </>
      }
    />
  );
};

// ════════════ 6. THE GARAGE ════════════
export const S7: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const GA = s.cue('garage');
  const CO = s.cue('count');
  const LE = s.cue('left');
  const DA = s.cue('dale');
  const SH = s.cue('shrink');
  const RE = s.cue('reply');
  const phase = s.after('reply') ? 'reply' : s.after('shrink') ? 'shrink' : s.after('dale') ? 'dale' : s.after('left') ? 'left' : s.after('count') ? 'count' : 'garage';
  let cam: Cam;
  switch (phase) {
    case 'garage':
      cam = camKeys(f, [{f: GA, cam: {x: 960, y: 520, zoom: 1.0}}, {f: CO, cam: {x: 1400, y: 560, zoom: 1.2}}]);
      break;
    case 'count':
    case 'left':
      cam = camKeys(f, [{f: CO, cam: {x: 1600, y: 620, zoom: 2.0}}, {f: DA, cam: {x: 1620, y: 620, zoom: 2.2}}]);
      break;
    case 'dale':
      cam = camKeys(f, [{f: DA, cam: {x: 1500, y: 520, zoom: 1.4}}, {f: SH, cam: {x: 1480, y: 520, zoom: 1.5}}]);
      break;
    case 'shrink':
      cam = camKeys(f, [{f: SH, cam: {x: 1560, y: 520, zoom: 1.6}}, {f: RE, cam: {x: 1560, y: 560, zoom: 2.4}}]);
      break;
    default:
      cam = camKeys(f, [{f: RE, cam: {x: 1300, y: 480, zoom: 1.7}}, {f: RE + 120, cam: {x: 1300, y: 500, zoom: 1.4}}]);
  }
  const nBills = phase === 'garage' ? 0 : phase === 'count' ? Math.min(31, Math.floor((f - CO) / 3)) : 31;
  const shS = phase === 'shrink' || phase === 'reply' ? lerp(f, SH, SH + 30, 1.0, 0.16) : 1.0;
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.25)}
      set={
        <>
          <Garage frame={f} />
          <BookPerson x={1820} y={905} s={1.0} color="#6a7a8a" frame={f} facing={-1} mood={phase === 'dale' || phase === 'shrink' || phase === 'reply' ? 'happy' : 'neutral'} talk={phase === 'dale' && f < DA + 60 ? Math.max(0, Math.sin(f / 2.6)) * 0.7 : 0} arm={phase === 'dale' ? 60 : 20} />
          {Array.from({length: nBills}).map((_, i) => <Bill key={i} x={1460 + (i % 8) * 34 + (i % 3) * 4} y={612 - Math.floor(i / 8) * 6} s={0.55} rot={(i * 37) % 20 - 10} v="20" />)}
          {(phase === 'left' || phase === 'dale' || phase === 'shrink' || phase === 'reply') && <Bill x={1250} y={560} s={0.5} rot={-6} v="38" />}
          <Finn
            uid="ga-f"
            frame={f}
            x={phase === 'garage' ? lerp(f, GA, GA + 50, 500, 1200) : 1200}
            y={905}
            walking={phase === 'garage' && f < GA + 50}
            walkPhase={f / 4}
            mood={phase === 'reply' ? 'smile' : phase === 'dale' ? 'happy' : 'determined'}
            look={phase === 'shrink' ? {x: 1, y: 0.4} : {x: 1, y: 0}}
            arms={phase === 'count' ? [{a: 14}, {a: 90, len: 180, bend: 10}] : [{a: 14}, {a: 14}]}
            blinkSeed={4}
          />
          {(phase === 'dale' || phase === 'shrink' || phase === 'reply') && (
            <Shadow uid="ga-sh" frame={f} x={phase === 'dale' ? 1560 : 1560} y={phase === 'dale' ? 905 : lerp(f, SH, SH + 30, 905, 620)} s={shS} facing={-1} emerge={phase === 'dale' ? lerp(f, DA + 40, DA + 70, 0, 1) : 1} smile={phase === 'dale' ? 0.7 : 0} eyes={phase === 'dale' ? 'narrow' : 'sad'} talk={s.mouth('shadow')} aura={0.4 * shS + 0.2} magnifier={1} look={{x: -0.6, y: 0.4}} arms={[{a: 30, len: 150, bend: 10}, {a: 70, len: 190, bend: 20}]} />
          )}
        </>
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.4} grain={0.06} />
          <Counter label="4:41 PM" pop={phase === 'garage' ? f - GA : 99} />
          {phase === 'count' && <Caption text="$612." t={f - CO - 70} dur={LE - CO - 70} size={70} />}
          {phase === 'left' && <Caption text="$38 left over." t={f - LE - 4} dur={DA - LE - 4} />}
          {phase === 'dale' && (
            <>
              <Caption text={'"Huh. Most folks put this on a card."'} t={f - DA - 4} dur={70} />
              <Caption text={'"I used to."'} t={f - DA - 78} dur={SH - DA - 78} size={60} />
            </>
          )}
          {phase === 'shrink' && <SL id="b07" x={1200} y={220} size={58} />}
          {phase === 'reply' && (
            <>
              <Caption text="It was. Every time." t={f - RE - 4} dur={64} size={60} />
              <Caption text="That's why it worked." t={f - RE - 72} dur={s.duration - RE - 72} size={60} />
            </>
          )}
        </>
      }
    />
  );
};

// ════════════ 7. DAY 1 (AGAIN) ════════════
export const S8: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const PY = s.cue('payday');
  const FI = s.cue('fifty');
  const DV = s.cue('drive');
  const CA = s.cue('card');
  const T = s.cue('title');
  const phase = s.after('title') ? 'title' : s.after('card') ? 'card' : s.after('drive') ? 'drive' : s.after('fifty') ? 'fifty' : 'payday';
  const cam: Cam =
    phase === 'payday'
      ? PH
      : phase === 'fifty'
        ? camKeys(f, [{f: FI, cam: {x: 860, y: 620, zoom: 1.8}}, {f: DV, cam: {x: 860, y: 620, zoom: 2.0}}])
        : camKeys(f, [{f: DV, cam: {x: 960, y: 560, zoom: 1.0}}, {f: CA, cam: {x: 1100, y: 540, zoom: 1.15}}]);
  return (
    <Stage
      theme="horror"
      cam={drift(cam, f, 0.25)}
      set={
        phase === 'payday' ? (
          <PhoneShot f={f} bg={<Kitchen frame={f} sunset />} glow="#7fe8a8">
            <PayScreen t={f - PY - 6} />
          </PhoneShot>
        ) : phase === 'fifty' ? (
          <>
            <Kitchen frame={f} sunset />
            <Glow x={1510} y={315} r={700} color="#ffb070" o={0.35} id="fi-g" />
            <SaveEnvelope x={860} y={600} s={0.6} rot={-3} marks={1} fat={0.1} />
            <Bill x={720} y={520} s={0.6} rot={-14} v="50" />
            <Finn uid="fi-f" frame={f} x={1220} y={905} facing={-1} mood="smile" look={{x: -0.8, y: 0.5}} arms={[{a: 14}, {a: 90, len: 150, bend: 10}]} blinkSeed={4} />
          </>
        ) : (
          <>
            <SunsetRoad frame={f} />
            <Car x={lerp(f, DV, CA + 60, 300, 1500)} y={905} s={0.8} color="#4e7fd8" frame={f} moving />
          </>
        )
      }
      overlay={
        <>
          <FilmLook frame={f} vignette={0.4} grain={0.05} />
          {phase === 'payday' && <Counter label="NEXT PAYDAY" pop={f - PY} />}
          {phase === 'fifty' && <Counter label="DAY 1" pop={f - FI} />}
          {phase === 'fifty' && <Caption text="New envelope. $50 this time." t={f - FI - 10} dur={DV - FI - 10} />}
          {phase === 'card' && <LinesCard t={f - CA} dur={T - CA} size={84} lines={[{text: "SMALL ISN'T NOTHING.", at: 4}, {text: "IT'S HOW YOU START.", at: 40, red: true}]} />}
          {phase === 'title' && <TitleCard t={f - T} dur={s.beat('title').end - T} word="DAY 1." sub="AN ANIMATED SHORT FILM" cta="What's YOUR Day 1 amount?" />}
        </>
      }
    />
  );
};
