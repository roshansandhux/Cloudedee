// fin08 scenes – every speaking character is on screen while speaking (owner rule). Real people are not drawn.
import React from 'react';
import {Easing, interpolate} from 'remotion';
import {useScene} from '../../engine/SceneContext';
import {Stage} from '../../stage/Stage';
import {camKeys, drift, shake} from '../../stage/camera';
import {Emote, Sparkles, SoundWord, SweatDrop} from '../../fx/fx';
import {FONT, INK} from '../../lib/theme';
import {Confetti, OfficeChair, SwipeCard, clamp, pop, ramp} from '../fin02/kit';
import {BarRow, GarageScreen, GlassCard, NEON, NeonChip, NeonGarage, NeonGrade, NeonStat, NeonTag, NeonTitle, TYLER} from '../fin05/kit';
import {NeonCounter} from '../fin05/scenesB';
import {Thermo} from '../fin07/kit';
import {Chessboard, ChipCity, Coaster, coasterPt, FINN_08, Gigi, Greenhouse, HearingRoom, JacketChair, PriceLine, RUTH_08, Ship, ShowSet, ShrineRoom, StormSea, WeatherStation} from './kit';

const G = '#76ff3a';

// =============================================================== 1. COLD OPEN – Tyler's GPU shrine
export const ColdOpen: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const app = s.cue('app');
  const hook = s.cue('hook');
  const title = s.beat('titleCard');
  let cam = camKeys(f, [
    {f: 0, cam: {x: 960, y: 540, zoom: 1.0}},
    {f: s.at('t801') + 20, cam: {x: 820, y: 560, zoom: 1.35}, ease: Easing.out(Easing.cubic)},
    {f: app, cam: {x: 1110, y: 520, zoom: 1.9}, ease: Easing.out(Easing.back(1.3))},
    {f: s.at('f802'), cam: {x: 700, y: 560, zoom: 1.45}, ease: Easing.out(Easing.cubic)},
    {f: s.at('t803'), cam: {x: 860, y: 540, zoom: 1.6}},
    {f: hook, cam: {x: 560, y: 540, zoom: 1.75}, ease: Easing.out(Easing.cubic)},
    {f: s.at('f804'), cam: {x: 800, y: 540, zoom: 1.2}},
  ]);
  cam = drift(cam, f, 0.5);
  const red = f >= app ? 1 : 0;
  return (
    <Stage
      cam={cam}
      vcam={{x: 820, zoom: 1.6}}
      rim="#b6ff8a"
      set={<ShrineRoom frame={f} red={red} />}
      actors={[
        {who: 'tyler', look: TYLER, x: 860, y: 900, facing: -1, pose: f < app ? ['down', 'up'] : f < hook ? 'facepalm' : 'shrug', mood: f < app ? 'happy' : f < hook ? 'sad' : 'worried'},
        {who: 'finn', look: FINN_08, x: 520, y: 900, facing: 1, pose: f < app ? 'think' : f < hook ? 'point' : 'point', mood: f >= hook ? 'determined' : undefined},
      ]}
      front={<>{f >= s.at('t803') && f < hook && <SweatDrop x={900} y={440} t={(f - s.at('t803')) % 40} />}</>}
      overlay={
        <>
          <NeonTag t={f - s.at('t802') - 20} dur={app - s.at('t802')} text="BOUGHT AT $239 (THE TOP) 🫠" x="64%" y="20%" color={NEON.gold} size={58} rot={-4} />
          <NeonStat t={f - s.at('f802') - 10} dur={hook - s.at('f802')} text="$152 · −36%" sub="from the October record" x="66%" y="20%" size={130} color={NEON.red} />
          <NeonStat t={f - hook - 10} dur={s.at('f804') - hook} text="−25% IN NOVEMBER" sub="CEO out → back · Senate on Thursday" x="66%" y="20%" size={110} color={NEON.red} />
          <NeonTag t={f - s.at('f804') - 10} dur={title.start - s.at('f804')} text="BARGAIN 🤑 or WARNING ⚠️ ?" x="64%" y="22%" color={G} size={62} rot={-4} />
          <NeonGrade />
          {f >= title.start && <NeonTitle t={f - title.start} dur={title.end - title.start} kicker="FINNOMICS 💚" title="Nvidia Just Lost 25% — What's REALLY Going On?" />}
        </>
      }
    />
  );
};

// =============================================================== 2. STUDIO – green GPU edition
const SEAT = {x: 470, y: 862};
export const Intro: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const moth = s.cue('moth');
  let cam = camKeys(f, [
    {f: 0, cam: {x: 960, y: 480, zoom: 1.25}},
    {f: 24, cam: {x: 960, y: 540, zoom: 1.0}, ease: Easing.out(Easing.cubic)},
    {f: moth, cam: {x: 1180, y: 480, zoom: 1.45}, ease: Easing.out(Easing.cubic)},
    {f: s.at('f807'), cam: {x: 600, y: 540, zoom: 1.5}, ease: Easing.out(Easing.cubic)},
    {f: s.at('f808'), cam: {x: 960, y: 540, zoom: 1.05}},
  ]);
  cam = drift(cam, f, 0.6);
  const agenda = f >= s.at('f808');
  return (
    <Stage
      cam={cam}
      vcam={{x: 760, zoom: 1.9}}
      rim="#b6ff8a"
      set={<><NeonGarage frame={f} sign="FINNOMICS" /><OfficeChair x={SEAT.x} frame={f} color={G} /></>}
      actors={[{who: 'finn', look: FINN_08, ...SEAT, sitting: true, facing: 1, pose: f < moth ? 'wave' : f < s.at('f807') ? 'point' : f < s.at('f808') ? 'shrug' : 'think'}]}
      front={
        <GarageScreen x={820} y={250} w={760} h={540} s={pop(f - 6, 12)} color={agenda ? NEON.gold : G} title={agenda ? 'TODAY' : 'GPU MODE 💚'}>
          {!agenda && (
            <g>
              <g transform={`translate(380 300) scale(0.75)`}><Gigi x={0} y={0} frame={f} mood="happy" /></g>
              <g transform={`translate(${380 + Math.sin(f / 7) * 120} ${110 + Math.cos(f / 5) * 14})`} stroke={INK} strokeWidth={3}><ellipse cx={-14} cy={-10} rx={22} ry={16 * Math.abs(Math.sin(f * 0.9)) + 3} fill="#b9ae9e" /><ellipse cx={14} cy={-10} rx={22} ry={16 * Math.abs(Math.sin(f * 0.9)) + 3} fill="#cfc4b4" /><ellipse rx={8} ry={18} fill="#8d8273" /><rect x={20} y={-4} width={110} height={40} rx={6} fill="#fff" /><text x={75} y={24} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={20} fill="#e5302f" stroke="none">BUY 1 SHARE</text></g>
            </g>
          )}
          {agenda && (
            <g fontFamily={FONT} fontWeight={700} fontSize={40} fill="#fff">
              {['① what Nvidia does', '② the crash in numbers', '③ the CEO drama + Senate', '④ bargain or warning? 🤔'].map((t, i) => <text key={t} x={60} y={160 + i * 100} opacity={pop(f - s.at('f808') - 30 - i * 40, 10)}>{t}</text>)}
            </g>
          )}
        </GarageScreen>
      }
      overlay={
        <>
          <NeonChip t={f - 10} label="Finnomics · Nvidia special 💚" color={G} dur={120} />
          <NeonTag t={f - s.at('f807') - 6} dur={s.at('f808') - s.at('f807')} text="NOT FINANCIAL ADVICE (I'M 14)" x="66%" y="24%" color={NEON.orange} size={58} rot={-6} />
          <NeonGrade />
        </>
      }
    />
  );
};

// =============================================================== 3. WHAT IS NVIDIA – chip city with Gigi
export const WhatScene: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const gigi = s.cue('gigi');
  const rev = s.cue('rev');
  let cam = camKeys(f, [
    {f: 0, cam: {x: 960, y: 540, zoom: 1.0}},
    {f: gigi, cam: {x: 1150, y: 540, zoom: 1.35}, ease: Easing.out(Easing.back(1.3))},
    {f: s.at('f8a1'), cam: {x: 900, y: 540, zoom: 1.15}},
    {f: rev, cam: {x: 960, y: 540, zoom: 1.0}},
    {f: s.at('f812'), cam: {x: 760, y: 560, zoom: 1.4}, ease: Easing.out(Easing.cubic)},
  ]);
  cam = drift(cam, f, 0.5);
  return (
    <Stage
      cam={cam}
      vcam={{x: 960, zoom: 1.5}}
      rim="#b6ff8a"
      set={<ChipCity frame={f} />}
      actors={[{who: 'finn', look: FINN_08, x: 680, y: 900, facing: 1, pose: f < gigi ? 'point' : f < rev ? 'hips' : f < s.at('f812') ? 'up' : 'shrug', mood: f >= s.at('f812') ? 'confused' : undefined}]}
      front={<>{f >= gigi - 4 && <Gigi x={1240} y={620} s={0.85 * pop(f - gigi + 4, 14)} frame={f} talk={s.mouth('gigi')} mood="happy" />}<Sparkles x={1240} y={420} t={f - gigi} /></>}
      overlay={
        <>
          <NeonChip t={f - 8} label="What does Nvidia do?" color={G} />
          <GlassCard t={f - s.at('f809') - 30} dur={gigi - s.at('f809') - 20} x="32%" y="22%" w={680} color={G} title="Nvidia">
            <div>🧠 designs the chips AI runs on</div><div>🤖 chatbots · AI images · everything</div>
          </GlassCard>
          <NeonTag t={f - s.at('f8a1') - 10} dur={rev - s.at('f8a1') - 120} text="1993: VIDEO-GAME CHIPS 🎮" x="32%" y="20%" color={NEON.cyan} size={58} rot={-4} />
          <NeonCounter t={f - rev} from={0} to={115.8} dur={40} x="32%" y="18%" size={130} color={G} sub="billion $ revenue · one quarter (+103%)" hold={s.at('f811') - rev} />
          <GlassCard t={f - s.at('f811') - 6} dur={s.at('f812') - s.at('f811') + 10} x="32%" y="22%" w={700} color={NEON.cyan} title="last quarter">
            <BarRow t={f - s.at('f811') - 12} label="data centers" value="$107.6B" frac={0.93} color={G} />
            <BarRow t={f - s.at('f811') - 32} label="everything else" value="$8.2B" frac={0.07} color={NEON.cyan} />
            <BarRow t={f - s.at('g802') - 10} label="next qtr (forecast)" value="≈ $130B" frac={1} color={NEON.gold} />
          </GlassCard>
          <NeonTag t={f - s.at('f812') - 10} dur={300} text="SALES ×2 … STOCK ↓ ?!" x="32%" y="20%" color={NEON.red} size={62} rot={-4} />
          <NeonGrade />
        </>
      }
    />
  );
};

// =============================================================== 4. THE CRASH IN NUMBERS – night roller coaster
export const CrashScene: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const top = s.cue('top');
  const drop = s.cue('drop');
  const bottom = s.cue('bottom');
  const month = s.cue('month');
  const u = f < top ? interpolate(f, [0, top], [0, 0.18], clamp)
    : f < drop ? interpolate(f, [top, drop], [0.18, 0.3], clamp)
    : f < bottom ? interpolate(f, [drop, bottom], [0.3, 0.66], {...clamp, easing: Easing.in(Easing.quad)})
    : interpolate(f, [bottom, month], [0.66, 0.78], clamp);
  const [cx, cy] = coasterPt(u);
  let cam = camKeys(f, [
    {f: 0, cam: {x: 600, y: 540, zoom: 1.2}},
    {f: top, cam: {x: Math.max(720, cx), y: 460, zoom: 1.3}},
    {f: drop + 30, cam: {x: 900, y: 560, zoom: 1.15}},
    {f: bottom, cam: {x: 1180, y: 640, zoom: 1.3}},
    {f: month, cam: {x: 960, y: 540, zoom: 1.0}},
  ]);
  cam = shake(cam, f, bottom, 18, 12);
  cam = drift(cam, f, 0.4);
  const car = (
    <g transform={`translate(${cx} ${cy - 10})`} stroke={INK} strokeWidth={6}>
      <rect x={-150} y={-60} width={300} height={70} rx={20} fill={G} />
      <circle cx={-90} cy={14} r={18} fill="#1b1a2a" /><circle cx={90} cy={14} r={18} fill="#1b1a2a" />
    </g>
  );
  return (
    <Stage
      cam={cam}
      vcam={{x: 960, zoom: 1.5}}
      rim="#ffd0f0"
      set={<Coaster frame={f} />}
      actors={[
        {who: 'finn', look: FINN_08, x: cx - 60, y: cy - 30, facing: 1, pose: f < drop ? 'wave' : 'up', mood: f >= drop && f < month ? 'scared' : 'happy', scale: 0.75, z: 1},
        {who: 'tyler', look: TYLER, x: cx + 70, y: cy - 30, facing: 1, pose: f < drop ? 'up' : 'up', mood: f < drop ? 'happy' : 'scared', scale: 0.75, z: 1},
      ]}
      front={car}
      overlay={
        <>
          <NeonChip t={f - 8} label="The crash in numbers" color={NEON.pink} />
          <NeonStat t={f - top} dur={s.at('f814') - top} text="OCT 6: $239.24" sub="record close" x="50%" y="16%" size={110} color={G} />
          <NeonStat t={f - s.at('f814')} dur={s.at('f815') - s.at('f814')} text="OCT 30: $204.64" sub="end of October" x="50%" y="16%" size={110} color={NEON.gold} />
          <NeonStat t={f - s.at('f815')} dur={s.at('f816') - s.at('f815')} text="NOV 5: −9.3%" sub="the big AI selloff" x="50%" y="16%" size={110} color={NEON.red} />
          <NeonStat t={f - s.at('f816')} dur={s.at('f817') - s.at('f816')} text="NOV 20: −14% → $125.53" sub="lowest close of 2026" x="50%" y="16%" size={100} color={NEON.red} />
          <NeonStat t={f - month} dur={s.at('f818') - month} text="NOVEMBER: −25.5%" sub="worst month since April 2022 · Nov 30: $152.55" x="50%" y="16%" size={110} color={NEON.red} />
          <NeonStat t={f - s.at('f818')} dur={300} text="≈ −36%" sub="vs the October record" x="50%" y="16%" size={140} color={NEON.orange} />
          <NeonGrade />
        </>
      }
    />
  );
};

// =============================================================== 5. LEADERSHIP CRISIS – ship in a storm
export const ShipScene: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const ship = s.cue('ship');
  const over = s.cue('overboard');
  const back = s.cue('back');
  const jacketY = f < over ? 0 : f < back ? Math.min(260, (f - over) * 12) : 260 - ramp(f, back, back + 30) * 260;
  let cam = camKeys(f, [
    {f: 0, cam: {x: 960, y: 520, zoom: 1.0}},
    {f: over, cam: {x: 1060, y: 520, zoom: 1.3}, ease: Easing.out(Easing.cubic)},
    {f: s.at('t806'), cam: {x: 640, y: 560, zoom: 1.45}, ease: Easing.out(Easing.cubic)},
    {f: back, cam: {x: 1000, y: 500, zoom: 1.1}},
    {f: s.at('t810'), cam: {x: 640, y: 560, zoom: 1.45}},
  ]);
  cam = shake(cam, f, s.at('f822'), 30, 10);
  cam = drift(cam, f, 0.6);
  return (
    <Stage
      cam={cam}
      vcam={{x: 960, zoom: 1.5}}
      rim="#9fb3d9"
      set={<StormSea frame={f} calm={f >= back ? 1 : 0} />}
      actors={[
        {who: 'finn', look: FINN_08, x: 520, y: 820, facing: 1, pose: f < over ? 'point' : f < back ? 'facepalm' : 'up', mood: f >= over && f < back ? 'worried' : undefined, z: 2},
        {who: 'tyler', look: TYLER, x: 760, y: 820, facing: -1, pose: f < s.at('t806') ? 'cross' : f < back ? 'up' : 'shrug', mood: f >= s.at('t806') && f < back ? 'scared' : 'happy', z: 2},
      ]}
      front={
        <>
          <Ship x={1100} y={700} frame={f} tilt={f >= back ? 0.3 : 1} />
          <g transform={`translate(1100 ${380 + jacketY})`}><JacketChair x={0} y={0} s={0.55} label={f < over || f >= back ? 'CAPTAIN' : 'INTERIM: CFO'} /></g>
        </>
      }
      overlay={
        <>
          <NeonChip t={f - 8} label="The leadership crisis" color={NEON.cyan} />
          <NeonTag t={f - ship - 6} dur={s.at('f820') - ship} text="CO-FOUNDER · CEO FOR 30+ YEARS" x="34%" y="20%" color={NEON.cyan} size={56} rot={-4} />
          <GlassCard t={f - s.at('f820') - 10} dur={s.at('f821') - s.at('f820') + 30} x="34%" y="22%" w={760} color={NEON.red} title="Nov 12 · CEO steps down">
            <div>board chair: personal behavior that broke</div><div>the company’s code of conduct</div>
          </GlassCard>
          <NeonTag t={f - s.at('f821') - 20} dur={s.at('t806') - s.at('f821')} text="INTERIM CEO: COLETTE KRESS (CFO)" x="34%" y="20%" color={NEON.gold} size={52} rot={-4} />
          <NeonStat t={f - back} dur={s.at('f824') - back} text="NOV 23: BACK ✅" sub="board vote: unanimous · stock ≈ +31% that day" x="34%" y="18%" size={110} color={G} />
          <NeonTag t={f - s.at('f824') - 10} dur={400} text="INVESTIGATION: ONGOING 🔍" x="34%" y="20%" color={NEON.orange} size={58} rot={-4} />
          <NeonGrade />
        </>
      }
    />
  );
};

// =============================================================== 6. WHY CONGRESS CARES – chip chessboard
export const ChessScene: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const wall = ramp(f, s.cue('wall'), s.cue('wall') + 30);
  let cam = camKeys(f, [
    {f: 0, cam: {x: 960, y: 560, zoom: 1.0}},
    {f: s.at('g803'), cam: {x: 1250, y: 560, zoom: 1.4}, ease: Easing.out(Easing.cubic)},
    {f: s.at('f827'), cam: {x: 960, y: 560, zoom: 1.0}},
    {f: s.at('f829'), cam: {x: 600, y: 560, zoom: 1.4}},
  ]);
  cam = drift(cam, f, 0.5);
  return (
    <Stage
      cam={cam}
      vcam={{x: 960, zoom: 1.5}}
      rim="#cfc0ff"
      set={<Chessboard frame={f} wall={wall} />}
      actors={[{who: 'finn', look: FINN_08, x: 520, y: 960, facing: 1, pose: f < s.cue('wall') ? 'point' : f < s.at('f827') ? 'hips' : 'think', mood: f >= s.at('f827') && f < s.at('f828') ? 'worried' : undefined}]}
      front={<>
        <Gigi x={1300} y={700} s={0.55} frame={f} talk={s.mouth('gigi')} mood={f >= s.at('g803') && f < s.at('f827') ? 'sad' : 'happy'} />
        {f >= s.at('g803') && f < s.at('f827') && <g transform="translate(1460 520) rotate(8)"><rect x={-90} y={-60} width={180} height={120} rx={10} fill="#2a4a8a" stroke={INK} strokeWidth={5} /><text y={-10} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={22} fill="#fff">PASSPORT</text><text y={30} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={24} fill={NEON.red}>ABSOLUTELY NOT</text></g>}
      </>}
      overlay={
        <>
          <NeonChip t={f - 8} label="Why Congress cares" color={NEON.violet} />
          <NeonTag t={f - s.at('f825') - 20} dur={s.cue('wall') - s.at('f825')} text="BEST AI CHIPS = THE QUEEN ♛" x="34%" y="18%" color={NEON.gold} size={58} rot={-4} />
          <GlassCard t={f - s.at('f827') - 10} dur={s.at('f828') - s.at('f827')} x="34%" y="22%" w={760} color={NEON.orange} title="lawmakers’ questions">
            <div>❓ did chips slip past the rules?</div><div>❓ did any secrets leak?</div><div style={{fontSize: 30}}>(concerns about a woman they allege is linked to Chinese intelligence)</div>
          </GlassCard>
          <GlassCard t={f - s.at('f828') - 10} dur={s.at('f8a3') - s.at('f828')} x="34%" y="22%" w={760} color={NEON.cyan} title="the other side">
            <div>🇨🇳 China denies it</div><div>🏢 Nvidia board: no reason to believe secrets were compromised</div>
          </GlassCard>
          <NeonStat t={f - s.at('f8a3') - 10} dur={s.at('f829') - s.at('f8a3')} text="CHINA: $0" sub="already assumed in next quarter’s forecast" x="34%" y="18%" size={120} color={NEON.gold} />
          <NeonTag t={f - s.at('f829') - 10} dur={300} text="QUESTIONS ≠ ANSWERS" x="34%" y="20%" color={NEON.pink} size={62} rot={-4} />
          <NeonGrade />
        </>
      }
    />
  );
};

// =============================================================== 7. HEARING PREVIEW – Senate room (no real people)
export const HearingScene: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const room = s.cue('room');
  const watch = s.cue('watch');
  let cam = camKeys(f, [
    {f: 0, cam: {x: 960, y: 500, zoom: 1.0}},
    {f: room + 40, cam: {x: 960, y: 620, zoom: 1.35}, ease: Easing.inOut(Easing.cubic)},
    {f: s.at('t809'), cam: {x: 1460, y: 620, zoom: 1.4}, ease: Easing.out(Easing.cubic)},
    {f: s.at('f8a4'), cam: {x: 520, y: 620, zoom: 1.4}},
    {f: s.at('r801'), cam: {x: 1460, y: 620, zoom: 1.45}, ease: Easing.out(Easing.cubic)},
    {f: s.at('f834'), cam: {x: 960, y: 540, zoom: 1.0}},
  ]);
  cam = drift(cam, f, 0.4);
  return (
    <Stage
      cam={cam}
      vcam={{x: 960, zoom: 1.5}}
      rim="#ffd8b0"
      set={<HearingRoom frame={f} />}
      actors={[
        {who: 'finn', look: FINN_08, x: 480, y: 980, facing: 1, pose: f < watch ? 'point' : 'think', z: 3},
        {who: 'tyler', look: TYLER, x: 1330, y: 980, facing: -1, pose: f < s.at('f8a4') ? 'hips' : 'shrug', mood: f < s.at('f8a4') ? 'happy' : 'sad', z: 3},
        {who: 'ruth', look: RUTH_08, x: 1600, y: 980, facing: -1, pose: ['down', 'up'], mood: 'happy', z: 3},
      ]}
      front={<g transform="translate(960 900)"><JacketChair x={0} y={0} s={0.7} label="WITNESS: NVIDIA CEO" /></g>}
      overlay={
        <>
          <NeonChip t={f - 8} label="Thursday’s Senate hearing" color={NEON.gold} />
          <GlassCard t={f - room - 6} dur={s.at('f831') - room + 20} x="66%" y="22%" w={680} color={NEON.gold} title="the hearing">
            <div>📅 Thu Dec 3 · 10 a.m. ET</div><div>🏛️ Senate Banking Committee</div><div>🎤 one witness: Nvidia’s CEO</div>
          </GlassCard>
          <NeonTag t={f - s.at('f831') - 10} dur={s.at('f832') - s.at('f831')} text="“PROTECTING AMERICA’S AI ADVANTAGE”" x="50%" y="16%" color={NEON.cyan} size={54} rot={-3} />
          <NeonTag t={f - s.at('f832') - 10} dur={s.at('t809') - s.at('f832')} text="TUE–WED: CLOSED DOORS · THU: PUBLIC" x="50%" y="16%" color={NEON.orange} size={52} rot={-3} />
          <GlassCard t={f - s.at('f833') - 10} dur={s.at('r801') - s.at('f833')} x="50%" y="20%" w={820} color={NEON.red} title="Sen. Elizabeth Warren">
            <div>he and the board “still owe Congress answers”</div>
          </GlassCard>
          <GlassCard t={f - watch - 6} dur={s.at('f835') - watch + 30} x="50%" y="20%" w={820} color={G} title="what to watch 👀">
            <div>① how Nvidia checks where chips end up</div><div>② new / tighter rules on sales?</div><div>③ anything new on the investigation</div>
          </GlassCard>
          <NeonTag t={f - s.at('f835') - 10} dur={300} text="SURPRISES SCARE MARKETS MOST" x="50%" y="16%" color={NEON.pink} size={56} rot={-3} />
          <NeonGrade />
        </>
      }
    />
  );
};

// =============================================================== 8. NOT ONLY DRAMA – AI weather station
export const WeatherScene: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const map = s.cue('map');
  const th = s.cue('thermo');
  let cam = camKeys(f, [
    {f: 0, cam: {x: 900, y: 540, zoom: 1.0}},
    {f: th, cam: {x: 600, y: 560, zoom: 1.35}, ease: Easing.out(Easing.cubic)},
    {f: s.at('f839'), cam: {x: 960, y: 540, zoom: 1.0}},
    {f: s.at('g804'), cam: {x: 1300, y: 600, zoom: 1.3}, ease: Easing.out(Easing.cubic)},
    {f: s.at('f840'), cam: {x: 760, y: 560, zoom: 1.2}},
  ]);
  cam = drift(cam, f, 0.4);
  return (
    <Stage
      cam={cam}
      vcam={{x: 960, zoom: 1.5}}
      rim="#bfe8ff"
      set={<WeatherStation frame={f} />}
      actors={[{who: 'finn', look: FINN_08, x: 760, y: 900, facing: 1, pose: f < map ? 'point' : f < s.at('f840') ? 'think' : 'hips', mood: f >= s.at('f840') ? 'smug' : undefined}]}
      front={<>
        {f >= th - 6 && f < s.at('f839') + 30 && <Thermo x={330} y={640} s={0.55 * pop(f - th + 6, 12)} frame={f} talk={s.mouth('thermo')} level={0.85} mood="serious" />}
        {f >= s.at('g804') - 10 && <Gigi x={1320} y={660} s={0.6 * pop(f - s.at('g804') + 10, 12)} frame={f} talk={s.mouth('gigi')} mood={f < s.at('f840') ? 'happy' : 'happy'} />}
      </>}
      overlay={
        <>
          <NeonChip t={f - 8} label="Not just the drama" color={NEON.cyan} />
          <NeonTag t={f - s.at('f837') - 6} dur={s.at('f838') - s.at('f837')} text="⛈️ 1: AI BUBBLE FEARS" x="34%" y="16%" color={NEON.red} size={58} rot={-3} />
          <NeonTag t={f - s.at('f838') - 6} dur={s.at('f839') - s.at('f838')} text="🌧️ 2: FED HIKE EXPECTED DEC 9" x="50%" y="16%" color={NEON.orange} size={56} rot={-3} />
          <NeonTag t={f - s.at('f839') - 6} dur={s.at('g804') - s.at('f839')} text="🌩️ 3: BORROWED MONEY → FORCED SELLING" x="50%" y="16%" color={NEON.pink} size={52} rot={-3} />
          <GlassCard t={f - s.at('f840') - 10} dur={300} x="34%" y="22%" w={700} color={NEON.gold} title="great company ≠ great price">
            <div>🍋 amazing lemonade</div><div>…at $200 a cup can still fall</div>
          </GlassCard>
          <NeonGrade />
        </>
      }
    />
  );
};

// =============================================================== 9. BARGAIN OR BOMB – Mr. Swipe's show
export const ShowScene: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const bull = s.cue('bull');
  const bear = s.cue('bear');
  const mode = f >= bear ? 'bear' : f >= bull ? 'bull' : 'none';
  let cam = camKeys(f, [
    {f: 0, cam: {x: 1250, y: 520, zoom: 1.4}},
    {f: s.at('f841'), cam: {x: 960, y: 540, zoom: 1.0}, ease: Easing.inOut(Easing.cubic)},
    {f: bull, cam: {x: 600, y: 560, zoom: 1.25}},
    {f: bear, cam: {x: 1300, y: 560, zoom: 1.25}},
    {f: s.at('s802'), cam: {x: 1250, y: 520, zoom: 1.4}},
    {f: s.at('f844'), cam: {x: 720, y: 560, zoom: 1.45}, ease: Easing.out(Easing.cubic)},
    {f: s.at('s803'), cam: {x: 1250, y: 520, zoom: 1.4}},
  ]);
  cam = drift(cam, f, 0.5);
  return (
    <Stage
      cam={cam}
      vcam={{x: 960, zoom: 1.5}}
      rim="#ffd0ff"
      set={<ShowSet frame={f} mode={mode} />}
      actors={[{who: 'finn', look: FINN_08, x: 720, y: 900, facing: 1, pose: f < bull ? 'cross' : f < bear ? 'up' : f < s.at('f844') ? 'think' : 'point', mood: f >= s.at('f844') ? 'determined' : undefined}]}
      front={<SwipeCard x={1250} y={600} s={0.75} frame={f} talk={s.mouth('swipe')} mood={f >= s.at('s803') ? 'sad' : 'sly'} arms={f < s.at('f841') ? 'mic' : 'rub'} hat="host" />}
      overlay={
        <>
          <NeonChip t={f - 8} label="Bargain or warning sign?" color={NEON.gold} />
          <GlassCard t={f - bull - 6} dur={s.at('f843') - bull + 10} x="34%" y="22%" w={700} color={NEON.lime} title="the bargain side 🤑">
            <div>📈 revenue more than doubled</div><div>🔮 company expects ≈ $130B next quarter</div><div>🎯 avg analyst target ≈ $240–260</div>
          </GlassCard>
          <GlassCard t={f - s.at('f843') - 6} dur={s.at('f8a5') - s.at('f843') + 10} x="66%" y="22%" w={700} color={NEON.red} title="the warning side ⚠️">
            <div>✂️ analysts cut targets a lot</div><div>❓ leadership questions not settled</div><div>📉 AI spending could slow</div>
          </GlassCard>
          <GlassCard t={f - s.at('f8a5') - 6} dur={s.at('s802') - s.at('f8a5')} x="50%" y="22%" w={820} color={NEON.gold} title="bargain = price vs FUTURE profits">
            <div>a stock is not cheap just because it fell</div>
          </GlassCard>
          <NeonStat t={f - s.at('f844') - 6} dur={300} text="NOBODY KNOWS 🤷" sub="anyone who is sure is selling something" x="34%" y="18%" size={110} color={NEON.pink} />
          <NeonGrade />
        </>
      }
    />
  );
};

// =============================================================== 10. RUTH'S RULES – greenhouse
const RULES = [['r802', '1. Money you need soon ≠ one stock'], ['r803', '2. Never invest with borrowed money'], ['r804', '3. Index funds already own a slice'], ['r805', '4. Think in years, not days 🌱']] as const;
export const RuthScene: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const gh = s.cue('greenhouse');
  let cam = camKeys(f, [
    {f: 0, cam: {x: 760, y: 560, zoom: 1.3}},
    {f: gh, cam: {x: 1080, y: 560, zoom: 1.3}, ease: Easing.out(Easing.cubic)},
    {f: s.at('f8a6'), cam: {x: 960, y: 540, zoom: 1.0}},
    {f: s.at('r806'), cam: {x: 1150, y: 560, zoom: 1.4}},
    {f: s.at('f8a7'), cam: {x: 800, y: 560, zoom: 1.3}},
  ]);
  cam = drift(cam, f, 0.4);
  return (
    <Stage
      cam={cam}
      vcam={{x: 960, zoom: 1.5}}
      rim="#fff0c0"
      set={<Greenhouse frame={f} />}
      actors={[
        {who: 'finn', look: FINN_08, x: 760, y: 900, facing: 1, pose: f < gh ? 'wave' : f < s.at('f8a6') ? 'think' : 'point'},
        {who: 'ruth', look: RUTH_08, x: 1150, y: 900, facing: -1, pose: f < s.at('r806') ? 'point' : ['down', 'up'], mood: 'happy', holding: f >= s.at('r806') ? <g><ellipse cx={0} cy={30} rx={60} ry={20} fill="#e8b46a" stroke={INK} strokeWidth={4} /><ellipse cx={0} cy={22} rx={50} ry={14} fill="#c2603a" /></g> : undefined},
      ]}
      front={<Sparkles x={1150} y={460} t={f - gh} />}
      overlay={
        <>
          <NeonChip t={f - 8} label="Grandma Ruth’s rules for scary headlines" color={NEON.lime} />
          {f >= s.at('r802') && f < s.at('f8a6') && (
            <GlassCard t={f - s.at('r802')} x="34%" y="22%" w={760} color={NEON.lime} title="Ruth’s rules 👵">
              {RULES.map(([id, t]) => <div key={id} style={{opacity: f >= s.at(id) ? 1 : 0.25}}>{t}</div>)}
            </GlassCard>
          )}
          <GlassCard t={f - s.at('f8a6') - 6} dur={s.at('r806') - s.at('f8a6')} x="34%" y="22%" w={760} color={NEON.cyan} title="dollar-cost averaging">
            <div>💵 same amount every month</div><div>📈 high price → buy less · 📉 low price → buy more</div>
          </GlassCard>
          <NeonTag t={f - s.at('r806') - 10} dur={300} text="🥧 THE PIE HELPED THE MOST" x="34%" y="20%" color={NEON.gold} size={58} rot={-4} />
          <NeonGrade />
        </>
      }
    />
  );
};

// =============================================================== 11. RECAP
export const Recap: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const lines = [['f847', '📉 Nov −25.5% · ≈ −36% from record', NEON.red], ['f848', '💚 business growing · 5 storms hit at once', G], ['f849', '🏛️ Thu: chips & China · investigation', NEON.gold], ['f850', '🤷 nobody knows → follow Grandma’s rules', NEON.cyan]];
  let cam = camKeys(f, [{f: 0, cam: {x: 960, y: 540, zoom: 1.0}}, {f: s.at('f850'), cam: {x: 1150, y: 500, zoom: 1.2}, ease: Easing.inOut(Easing.cubic)}]);
  cam = drift(cam, f, 0.5);
  return (
    <Stage
      cam={cam}
      vcam={{x: 760, zoom: 1.9}}
      rim="#b6ff8a"
      set={<><NeonGarage frame={f} sign="FINNOMICS" /><OfficeChair x={SEAT.x} frame={f} color={G} /></>}
      actors={[{who: 'finn', look: FINN_08, ...SEAT, sitting: true, facing: 1, pose: f < s.at('f850') ? 'point' : 'shrug', mood: f >= s.at('f850') ? 'smug' : undefined}]}
      front={
        <GarageScreen x={760} y={240} w={900} h={560} s={pop(f - 4, 12)} color={NEON.gold} title="RECAP">
          <g fontFamily={FONT} fontWeight={700} fontSize={38}>{lines.map(([id, t, c], i) => <text key={id} x={40} y={150 + i * 110} fill={c} opacity={pop(f - s.at(id) - 8, 10)}>{t}</text>)}</g>
        </GarageScreen>
      }
      overlay={<><NeonChip t={f - 8} label="Recap" color={NEON.gold} /><NeonGrade /></>}
    />
  );
};

// =============================================================== 12. OUTRO – shrine again, calm Tyler
export const Outro: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const calm = s.cue('calm');
  const sub = s.cue('sub');
  let cam = camKeys(f, [
    {f: 0, cam: {x: 860, y: 560, zoom: 1.45}},
    {f: s.at('s804'), cam: {x: 1350, y: 520, zoom: 1.45}, ease: Easing.out(Easing.cubic)},
    {f: s.at('f851'), cam: {x: 600, y: 540, zoom: 1.45}, ease: Easing.out(Easing.cubic)},
    {f: sub, cam: {x: 960, y: 540, zoom: 1.1}},
  ]);
  cam = drift(cam, f, 0.5);
  return (
    <Stage
      cam={cam}
      vcam={{x: 860, zoom: 1.6}}
      rim="#b6ff8a"
      set={<ShrineRoom frame={f} />}
      actors={[
        {who: 'tyler', look: TYLER, x: 880, y: 900, facing: -1, pose: f < calm ? 'think' : 'up', mood: 'happy'},
        {who: 'finn', look: FINN_08, x: 560, y: 900, facing: 1, pose: f < s.at('f851') ? 'hips' : 'wave', mood: 'happy'},
      ]}
      front={<SwipeCard x={1380} y={600} s={0.65} frame={f} talk={s.mouth('swipe')} mood={f < s.at('s804') ? 'shock' : 'cry'} arms="down" hat="tophat" />}
      overlay={
        <>
          <NeonTag t={f - calm - 6} dur={sub - calm} text="NO PANIC · NO LOANS · INDEX FUND ✅" x="50%" y="16%" color={G} size={54} rot={-3} />
          {f >= sub && (
            <div style={{position: 'absolute', left: 960, top: 300, transform: `translate(-50%,-50%) scale(${pop(f - sub, 14)})`, padding: '30px 80px', borderRadius: 24, background: f > sub + 40 ? '#2a2a33' : '#ff2d2d', border: '8px solid #17110d', fontFamily: FONT, fontWeight: 700, fontSize: 80, color: '#fff', boxShadow: '0 14px 0 #17110d'}}>
              {f > sub + 40 ? 'SUBSCRIBED ✓' : 'SUBSCRIBE'}
            </div>
          )}
          <NeonGrade />
        </>
      }
    />
  );
};
export {Confetti, Emote, SoundWord, PriceLine, NeonTitle};
