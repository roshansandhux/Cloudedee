// fin08 original vertical Shorts: fin08s1 (sales doubled, stock crashed – Gigi) and fin08s2 (3 things to watch Thursday – Ruth).
// Every speaker on screen. Ends with cta5 (Finn, offline boy voice).
import React from 'react';
import {Easing} from 'remotion';
import {useScene} from '../../engine/SceneContext';
import {Stage} from '../../stage/Stage';
import {camKeys, drift, shake} from '../../stage/camera';
import {Sparkles} from '../../fx/fx';
import {CtaEnd} from '../fin03/shorts';
import {GlassCard, NEON, NeonGrade, NeonStat, NeonTag} from '../fin05/kit';
import {NeonCounter} from '../fin05/scenesB';
import {ChipCity, FINN_08, Gigi, HearingRoom, JacketChair, RUTH_08} from './kit';

const Hook: React.FC<{text: string; f: number; until: number; color?: string}> = ({text, f, until, color = NEON.pink}) =>
  f < until ? <NeonTag t={f} dur={until} text={text} x="50%" y="9%" color={color} size={44} rot={-3} /> : null;

export const ShortGigi: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const rev = s.cue('rev');
  const drop = s.cue('drop');
  const exp = s.cue('expect');
  const storm = s.cue('storm');
  const sen = s.cue('senate');
  const cta = s.cue('cta');
  if (f >= cta) return <CtaEnd t={f - cta} look={FINN_08} />;
  let cam = camKeys(f, [
    {f: 0, cam: {x: 1060, y: 520, zoom: 1.5}},
    {f: s.at('f851'), cam: {x: 860, y: 540, zoom: 1.45}, ease: Easing.out(Easing.cubic)},
    {f: s.at('g852'), cam: {x: 1060, y: 520, zoom: 1.55}},
    {f: s.at('f852'), cam: {x: 860, y: 540, zoom: 1.45}},
    {f: s.at('g853'), cam: {x: 1000, y: 520, zoom: 1.5}},
    {f: s.at('f854'), cam: {x: 860, y: 540, zoom: 1.45}},
  ]);
  cam = shake(cam, f, drop, 20, 10);
  cam = drift(cam, f, 0.5);
  return (
    <Stage
      cam={cam}
      vcam={cam}
      rim="#b6ff8a"
      set={<ChipCity frame={f} />}
      actors={[{who: 'finn', look: FINN_08, x: 760, y: 900, facing: 1, pose: f < drop ? 'cross' : f < storm ? 'point' : 'think', mood: f >= storm ? 'worried' : 'smug'}]}
      front={<><Gigi x={1080} y={640} s={0.62} frame={f} talk={s.mouth('gigi')} mood={f >= drop && f < s.at('g853') ? 'shock' : 'happy'} /><Sparkles x={1080} y={460} t={f - rev} /></>}
      overlay={
        <>
          <Hook text="💚 Sales doubled… so why did the stock crash?" f={f} until={rev} />
          <NeonCounter t={f - rev} from={0} to={115.8} dur={36} x="50%" y="13%" size={110} color="#76ff3a" sub="billion $ in 3 months (+103%)" hold={drop - rev} />
          <NeonStat t={f - drop} dur={exp - drop} text="−25%" sub="stock · November" x="50%" y="13%" size={150} color={NEON.red} />
          <NeonTag t={f - exp} dur={storm - exp} text="GREAT COMPANY ≠ GREAT PRICE" x="50%" y="14%" color={NEON.gold} size={46} rot={-3} />
          <GlassCard t={f - storm} dur={sen - storm} x="50%" y="18%" w={860} color={NEON.orange} title="the storm">
            <div>👔 CEO out → back in 11 days</div><div>🏛️ Congress: chips & China</div><div>🫧 AI bubble fears</div>
          </GlassCard>
          <NeonStat t={f - sen} dur={cta - sen} text="THURSDAY 🏛️" sub="CEO testifies before the Senate" x="50%" y="13%" size={120} color={NEON.gold} />
          <NeonGrade />
        </>
      }
    />
  );
};

const WATCH = [['w1', '① how Nvidia checks where chips end up', '#76ff3a'], ['w2', '② new, tighter rules on chip sales?', NEON.gold], ['w3', '③ anything new on the investigation', NEON.orange]] as const;
export const ShortWatch: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const cta = s.cue('cta');
  if (f >= cta) return <CtaEnd t={f - cta} look={FINN_08} />;
  let cam = camKeys(f, [
    {f: 0, cam: {x: 1060, y: 600, zoom: 1.5}},
    {f: s.at('f861'), cam: {x: 880, y: 620, zoom: 1.5}, ease: Easing.out(Easing.cubic)},
    {f: s.at('r852'), cam: {x: 1060, y: 600, zoom: 1.5}},
    {f: s.at('f862'), cam: {x: 880, y: 620, zoom: 1.45}},
    {f: s.at('r853'), cam: {x: 1060, y: 600, zoom: 1.5}},
    {f: s.at('f865'), cam: {x: 900, y: 620, zoom: 1.45}},
    {f: s.at('r854'), cam: {x: 1060, y: 600, zoom: 1.5}},
  ]);
  cam = drift(cam, f, 0.5);
  const shown = WATCH.filter(([c]) => f >= s.cue(c));
  return (
    <Stage
      cam={cam}
      vcam={cam}
      rim="#ffd8b0"
      set={<HearingRoom frame={f} />}
      actors={[
        {who: 'finn', look: FINN_08, x: 800, y: 980, facing: 1, pose: f < s.at('f862') ? 'think' : 'point', z: 3},
        {who: 'ruth', look: RUTH_08, x: 1100, y: 980, facing: -1, pose: ['down', 'up'], mood: 'happy', z: 3, holding: <g><path d="M -40 -10 L 40 -10 L 30 50 L -30 50 Z" fill="#e5302f" stroke="#2b2333" strokeWidth={4} /><circle cx={-14} cy={-14} r={12} fill="#fff6d0" /><circle cx={10} cy={-18} r={12} fill="#fff6d0" /></g>},
      ]}
      front={<g transform="translate(960 900)"><JacketChair x={0} y={0} s={0.6} label="WITNESS" /></g>}
      overlay={
        <>
          <Hook text="🏛️ Nvidia CEO vs the Senate: what to watch" f={f} until={s.at('f861')} color={NEON.gold} />
          <NeonTag t={f - s.at('f861')} dur={s.at('f862') - s.at('f861')} text="EXPORT CONTROLS = CHIP RULES" x="50%" y="14%" color={NEON.cyan} size={46} rot={-3} />
          {shown.length > 0 && f < s.at('r853') && (
            <GlassCard t={f - s.cue('w1')} x="50%" y="18%" w={900} color="#76ff3a" title="Thursday · 10 a.m. ET">
              {shown.map(([c, t, col]) => <div key={c} style={{color: col}}>{t}</div>)}
            </GlassCard>
          )}
          <NeonTag t={f - s.at('r853')} dur={cta - s.at('r853')} text="④ NO PANIC · NO BORROWED MONEY" x="50%" y="14%" color={NEON.pink} size={46} rot={-3} />
          <NeonGrade />
        </>
      }
    />
  );
};
