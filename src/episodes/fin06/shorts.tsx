// fin06 original vertical Shorts: fin06s1 (is that deal fake?) and fin06s2 ("I saved $400!"). Chunk captions; end with cta3 (owner's voice).
import React from 'react';
import {Easing, interpolate} from 'remotion';
import {useScene} from '../../engine/SceneContext';
import {Stage} from '../../stage/Stage';
import {camKeys, drift} from '../../stage/camera';
import {Emote, SoundWord} from '../../fx/fx';
import {FONT, INK} from '../../lib/theme';
import {clamp, pop, ramp} from '../fin02/kit';
import {CtaEnd} from '../fin03/shorts';
import {BarRow, GlassCard, NEON, NeonGrade, NeonStat, NeonTag, TYLER} from '../fin05/kit';
import {BoxRoom, FINN_06, NoirOffice} from './kit';

const Hook: React.FC<{text: string; f: number; until: number; color?: string}> = ({text, f, until, color = NEON.pink}) =>
  f < until ? <NeonTag t={f} dur={until} text={text} x="50%" y="9%" color={color} size={44} rot={-3} /> : null;

// ============================================================== SHORT 1 – is that deal fake?
export const ShortFake: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const tag = s.cue('tag');
  const hist = s.cue('history');
  const tips = s.cue('tips');
  const cta = s.cue('cta');
  if (f >= cta) return <CtaEnd t={f - cta} look={FINN_06} />;
  const cross = ramp(f, s.at('f702') + 40, s.at('f702') + 60);
  let cam = camKeys(f, [
    {f: 0, cam: {x: 1150, y: 520, zoom: 1.5}},
    {f: s.at('f701'), cam: {x: 700, y: 540, zoom: 1.6}, ease: Easing.out(Easing.back(1.4))},
    {f: hist, cam: {x: 950, y: 560, zoom: 1.3}, ease: Easing.out(Easing.cubic)},
    {f: s.at('t702'), cam: {x: 1050, y: 540, zoom: 1.6}, ease: Easing.out(Easing.cubic)},
    {f: s.at('f703'), cam: {x: 800, y: 540, zoom: 1.35}},
  ]);
  cam = drift(cam, f, 0.5);
  return (
    <Stage
      cam={cam}
      vcam={cam}
      rim="#ffb0c0"
      set={
        <>
          <NoirOffice frame={f} />
          <g transform="translate(1300 880)" stroke={INK} strokeWidth={6}>
            <rect x={-20} y={-200} width={40} height={200} fill="#3a3456" />
            <rect x={-260} y={-520} width={520} height={320} rx={16} fill="#120c2c" />
            <rect x={-240} y={-500} width={480} height={280} rx={10} fill="#2a4a8a" />
            <g transform={`translate(120 -440) rotate(12) scale(${pop(f - tag, 12)})`}>
              <rect x={-140} y={-70} width={280} height={170} rx={14} fill="#ffd84a" />
              <text y={-10} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={34} fill={INK} stroke="none">
                WAS $1,250
              </text>
              <line x1={-110} y1={-22} x2={110} y2={-22} stroke="#e5302f" strokeWidth={8 * cross} />
              <text y={50} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={56} fill="#e5302f" stroke="none">
                $499!
              </text>
            </g>
          </g>
        </>
      }
      actors={[
        {who: 'tyler', look: TYLER, x: 1050, y: 900, facing: 1, pose: f < s.at('t702') ? 'up' : 'facepalm', mood: f >= s.at('t702') ? 'surprised' : 'happy'},
        {who: 'finn', look: FINN_06, x: 650, y: 900, facing: 1, pose: f < s.at('f701') ? 'think' : f < tips ? 'point' : 'hips'},
      ]}
      front={<Emote x={1050} y={420} t={f - s.at('t702')} kind="!" dur={40} />}
      overlay={
        <>
          <Hook text="🕵️ Is that deal actually fake?" f={f} until={s.at('f701')} />
          <NeonStat t={f - tag} dur={hist - tag} text="−60%?!" x="50%" y="14%" size={130} color={NEON.gold} />
          {f >= hist && f < tips && (
            <GlassCard t={f - hist} x="50%" y="22%" w={900} color={NEON.cyan} title="price history">
              <BarRow t={f - hist - 10} label="“was”" value="$1,250 (never!)" frac={1} color={NEON.red} dim />
              <BarRow t={f - hist - 40} label="usual price" value="~$549" frac={0.44} color={NEON.gold} />
              <BarRow t={f - hist - 70} label="Black Friday" value="$499" frac={0.4} color={NEON.lime} />
              {f >= s.at('f702') + 100 && <div style={{textAlign: 'center', fontSize: 50, fontWeight: 700, color: NEON.gold}}>real discount ≈ 9%</div>}
            </GlassCard>
          )}
          <GlassCard t={f - tips + 6} x="50%" y="22%" w={900} color={NEON.lime} title="before you buy">
            <div>⚓ big “was” prices are anchors</div>
            <div>📈 check a price tracker</div>
            <div>🏪 compare a few stores</div>
          </GlassCard>
          <NeonGrade amount={0.6} />
        </>
      }
    />
  );
};

// ============================================================== SHORT 2 – "I saved $400!"
export const ShortSaved: React.FC = () => {
  const s = useScene();
  const f = s.frame;
  const receipt = s.cue('receipt');
  const card = s.cue('card');
  const ret = s.cue('return');
  const cta = s.cue('cta');
  if (f >= cta) return <CtaEnd t={f - cta} look={FINN_06} />;
  let cam = camKeys(f, [
    {f: 0, cam: {x: 700, y: 520, zoom: 1.7}},
    {f: receipt, cam: {x: 560, y: 540, zoom: 1.5}, ease: Easing.out(Easing.cubic)},
    {f: s.at('t712'), cam: {x: 700, y: 520, zoom: 1.7}},
    {f: ret, cam: {x: 1100, y: 600, zoom: 1.3}, ease: Easing.out(Easing.cubic)},
    {f: s.at('t713'), cam: {x: 700, y: 520, zoom: 1.7}},
  ]);
  cam = drift(cam, f, 0.5);
  return (
    <Stage
      cam={cam}
      vcam={cam}
      rim="#ffe0c0"
      set={<BoxRoom frame={f} boxes={f >= ret ? 1 - ramp(f, ret + 20, ret + 50) : 1} />}
      actors={[
        {who: 'tyler', look: TYLER, x: 700, y: 900, facing: -1, pose: f < s.at('t712') ? 'hold' : f < ret ? 'facepalm' : 'up', mood: f >= s.at('t712') && f < ret ? 'sad' : 'happy'},
        {who: 'finn', look: FINN_06, x: 400, y: 900, facing: 1, pose: f < receipt ? 'down' : f < ret ? 'point' : 'up'},
      ]}
      front={<SoundWord text="ZAP" t={f - card} x={700} y={300} color={NEON.gold} size={90} />}
      overlay={
        <>
          <Hook text="🧾 “I saved $400!” … did you?" f={f} until={s.at('f711')} />
          {f >= receipt && f < card && (
            <div style={{position: 'absolute', left: 90, right: 90, top: 120, transform: `rotate(2deg) scale(${pop(f - receipt, 12)})`, background: '#fffaf1', border: `5px solid ${INK}`, borderRadius: 6, padding: '18px 26px', fontFamily: '"Courier New", monospace', fontWeight: 700, color: INK, boxShadow: `0 0 26px ${NEON.pink}`}}>
              <div style={{textAlign: 'center', fontSize: 40}}>MEGA MART</div>
              <div style={{fontSize: 44, marginTop: 6, color: '#5fb35f'}}>YOU SAVED $400!!!</div>
              {f >= s.at('f711') + 40 && <div style={{fontSize: 48, marginTop: 10, color: '#e5302f', borderTop: `3px dashed ${INK}`, paddingTop: 8}}>TOTAL SPENT $1,100</div>}
            </div>
          )}
          <GlassCard t={f - card} dur={ret - card} x="50%" y="22%" w={900} color={NEON.red} title="$1,000 on a card @ 22%">
            <div>paying $50 a month →</div>
            <div style={{fontSize: 50, fontWeight: 700, color: NEON.gold}}>⏳ ≈ 26 months</div>
            {f >= s.at('f713') + 150 && <div style={{fontSize: 54, fontWeight: 700, color: NEON.red}}>≈ $257 interest</div>}
          </GlassCard>
          <NeonTag t={f - ret - 10} text="↩️ RETURN IT BEFORE THE WINDOW CLOSES" x="50%" y="12%" color={NEON.lime} size={42} />
          <NeonGrade warm amount={0.5} />
        </>
      }
    />
  );
};
