// fin07 original vertical Shorts: fin07s1 (snowflake vs avalanche) and fin07s2 (Grandma's 3 moves before Dec 9).
// Chunk captions; offline voices; end with cta4 (Finn, offline voice).
import React from 'react';
import {Easing, interpolate} from 'remotion';
import {useScene} from '../../engine/SceneContext';
import {Stage} from '../../stage/Stage';
import {camKeys, drift, shake} from '../../stage/camera';
import {Emote, Sparkles} from '../../fx/fx';
import {FONT, INK} from '../../lib/theme';
import {SwipeCard, clamp, pop, ramp} from '../fin02/kit';
import {CtaEnd} from '../fin03/shorts';
import {GlassCard, NEON, NeonGrade, NeonStat, NeonTag, TYLER} from '../fin05/kit';
import {NeonCounter} from '../fin05/scenesB';
import {FINN_07, RUTH_07, Snow, SnowyStreet, WrapStation, Workshop} from './kit';

const Hook: React.FC<{text: string; f: number; until: number; color?: string}> = ({text, f, until, color = NEON.pink}) =>
  f < until ? <NeonTag t={f} dur={until} text={text} x="50%" y="9%" color={color} size={44} rot={-3} /> : null;

// ============================================================== SHORT 1 – snowflake vs avalanche
export const ShortSnow: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const bal = s.cue('bal');
  const small = s.cue('small');
  const big = s.cue('big');
  const ava = s.cue('ava');
  const fix = s.cue('fix');
  const cta = s.cue('cta');
  if (f >= cta) return <CtaEnd t={f - cta} look={FINN_07} />;
  const avaP = ramp(f, ava, ava + 40);
  let cam = camKeys(f, [
    {f: 0, cam: {x: 1000, y: 520, zoom: 1.5}},
    {f: s.at('f751'), cam: {x: 760, y: 540, zoom: 1.5}, ease: Easing.out(Easing.cubic)},
    {f: s.at('t752'), cam: {x: 1000, y: 520, zoom: 1.6}, ease: Easing.out(Easing.back(1.3))},
    {f: big, cam: {x: 860, y: 540, zoom: 1.3}, ease: Easing.out(Easing.cubic)},
    {f: s.at('t753'), cam: {x: 1000, y: 520, zoom: 1.6}},
    {f: s.at('f755'), cam: {x: 760, y: 540, zoom: 1.5}},
  ]);
  cam = shake(cam, f, ava, 24, 12);
  cam = drift(cam, f, 0.5);
  return (
    <Stage
      cam={cam}
      vcam={cam}
      rim="#c8ffd8"
      set={<WrapStation frame={f} />}
      actors={[
        {who: 'tyler', look: TYLER, x: 1000, y: 900, facing: -1, pose: f < small ? 'shrug' : f < big ? 'up' : 'facepalm', mood: f < small ? 'worried' : f < big ? 'happy' : 'surprised'},
        {who: 'finn', look: FINN_07, x: 740, y: 900, facing: 1, pose: f < big ? 'point' : f < fix ? 'hips' : 'think'},
      ]}
      front={
        <>
          {f >= s.at('t752') && f < big + 30 && <g transform={`translate(1060 760) rotate(${Math.sin(f / 5) * 4})`} opacity={1 - ramp(f, big, big + 30)} stroke={INK} strokeWidth={5}><path d="M -110 0 Q -60 -60 0 -40 Q 60 -60 110 0 Q 0 30 -110 0 Z" fill="#3ff0ff" /><text y={-6} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={26} fill={INK} stroke="none">JET SKI?</text></g>}
          {f >= ava && Array.from({length: 18}, (_, i) => <circle key={i} cx={300 + (i % 6) * 110 + avaP * 200} cy={-100 + Math.floor(i / 6) * 100 + avaP * 500} r={55 + (i % 3) * 18} fill="#f2f6ff" stroke="#c9d6ee" strokeWidth={4} opacity={1 - ramp(f, fix, fix + 20)} />)}
          <Emote x={1000} y={420} t={f - big} kind="!" dur={40} />
        </>
      }
      overlay={
        <>
          <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}><Snow frame={f} n={30} /></svg>
          <Hook text="💳 Fed hike on Dec 9: is my card doomed?" f={f} until={s.at('f751')} />
          <NeonCounter t={f - bal} from={0} to={6678} dur={36} x="50%" y="13%" size={120} color={NEON.gold} sub="average card balance" hold={small - bal} />
          <NeonStat t={f - small} dur={big - small} text="+$1.39/mo" sub="what the hike adds" x="50%" y="13%" size={130} color={NEON.lime} />
          <NeonStat t={f - big} dur={ava - big + 20} text="$108/mo" sub="interest you ALREADY pay (19.5%)" x="50%" y="13%" size={130} color={NEON.red} />
          <GlassCard t={f - ava - 10} dur={fix - ava} x="50%" y="18%" w={820} color={NEON.cyan} title="❄️ vs 🏔️">
            <div>hike = snowflake</div><div style={{color: NEON.red}}>interest = avalanche</div>
          </GlassCard>
          <NeonTag t={f - fix} dur={cta - fix} text="PAY DOWN THE CARD = −19.5%" x="50%" y="14%" color={NEON.lime} size={50} rot={-3} />
          <NeonGrade />
        </>
      }
    />
  );
};

// ============================================================== SHORT 2 – Grandma's 3 moves before Dec 9
const MOVES = [['m1', '1. Pay down the card first', '≈ 20% rate – nothing comes close', NEON.red], ['m2', '2. Call & ask for a lower APR', 'be sweet · be persistent', NEON.gold], ['m3', '3. Savings → high-yield account', 'rates up = savers paid more', NEON.lime]] as const;
export const ShortRuth: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const timer = s.cue('timer');
  const done = s.cue('done');
  const cta = s.cue('cta');
  if (f >= cta) return <CtaEnd t={f - cta} look={FINN_07} />;
  const elapsed = Math.min(27, Math.floor((f - timer) / 30));
  let cam = camKeys(f, [
    {f: 0, cam: {x: 760, y: 540, zoom: 1.5}},
    {f: s.at('r761'), cam: {x: 1050, y: 520, zoom: 1.6}, ease: Easing.out(Easing.cubic)},
    {f: s.at('f762'), cam: {x: 760, y: 540, zoom: 1.5}},
    {f: s.at('r765'), cam: {x: 1050, y: 520, zoom: 1.6}},
    {f: done, cam: {x: 900, y: 540, zoom: 1.3}},
  ]);
  cam = drift(cam, f, 0.5);
  const curMove = MOVES.findIndex(([c], i) => f >= s.cue(c) && (i === 2 ? f < s.at('f762') : f < s.cue(MOVES[i + 1][0])));
  return (
    <Stage
      cam={cam}
      vcam={cam}
      rim="#ffd0c0"
      set={<Workshop frame={f} />}
      actors={[
        {who: 'ruth', look: RUTH_07, x: 1050, y: 900, facing: -1, pose: curMove >= 0 ? 'point' : f >= done ? ['down', 'up'] : 'hips', mood: 'smug'},
        {who: 'finn', look: FINN_07, x: 740, y: 900, facing: 1, pose: f < s.at('r761') ? 'point' : f >= done ? 'up' : 'think', mood: f >= done ? 'happy' : undefined},
      ]}
      front={<Sparkles x={1050} y={420} t={f - done} />}
      overlay={
        <>
          <Hook text="⏱️ Rate hike Dec 9: Grandma's 60-second plan" f={f} until={timer} color={NEON.gold} />
          {f >= timer && f < cta && (
            <div style={{position: 'absolute', left: 1700, top: 120, transform: 'translate(-50%,-50%)', fontFamily: FONT, fontWeight: 700, fontSize: 70, color: f >= done ? NEON.lime : '#fff', background: '#17110d', border: `6px solid ${f >= done ? NEON.lime : NEON.red}`, borderRadius: 18, padding: '6px 24px'}}>
              0:{String(f >= done ? 28 : Math.max(0, elapsed)).padStart(2, '0')}
            </div>
          )}
          {MOVES.map(([c, t, sub, col], i) => i === curMove && (
            <GlassCard key={c} t={f - s.cue(c)} x="50%" y="18%" w={880} color={col} title={`move ${i + 1}`}>
              <div style={{fontSize: 48}}>{t}</div><div style={{color: col}}>{sub}</div>
            </GlassCard>
          ))}
          <NeonTag t={f - s.at('r765') - 6} dur={done - s.at('r765')} text="FIXED LOAN = FED CAN'T TOUCH IT" x="50%" y="14%" color={NEON.cyan} size={46} rot={-3} />
          <NeonStat t={f - done} dur={cta - done} text="28 SEC 👵🏆" sub="Grandma wins again" x="50%" y="14%" size={120} color={NEON.lime} />
          <NeonGrade />
        </>
      }
    />
  );
};
export {SnowyStreet, SwipeCard, interpolate, clamp};
