// Shared vertical (1080×1920) helpers for the doc03 (Ice Age) Shorts.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {T, F, ramp, easeOut} from '../../../doc/lib';
import {Steppe, PAL, Fire, FireGlow, Hut, Meat, MarrowBone, Ember} from '../../../doc/ice';
import {Person} from '../../../doc/Person';
import {LOOK} from '../../../doc/ice';
import {World, Fade, Pop, Big, Kick} from '../../doc02-squid/short1/vkit';
export {W, H, sec, World, VSvg, Fade, Pop, Big, Kick, Chip, makeCaptions, Chrome} from '../../doc02-squid/short1/vkit';
export type {Wd, SP} from '../../doc02-squid/short1/vkit';

const INK = '#141414';
export const WARM = 'rgba(255,170,80,0.55)';

/** roasted root / tuber (svg) */
export const Root: React.FC<{x: number; y: number; s?: number; rot?: number; cooked?: number}> = ({x, y, s = 1, rot = 0, cooked = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -110 0 Q -100 -40 -20 -38 Q 70 -36 110 -8 Q 120 10 100 20 Q 40 40 -40 34 Q -110 30 -110 0 Z" fill={cooked > 0.5 ? '#8a5a2e' : '#b88552'} stroke={INK} strokeWidth={6} />
    <path d="M 110 -8 Q 150 -20 170 -6" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
    {[-60, -10, 40].map((xx) => <path key={xx} d={`M ${xx} -24 q 6 8 0 16`} fill="none" stroke="#6b4424" strokeWidth={4} />)}
    {cooked > 0 && <path d="M -80 -10 Q -10 -30 80 -6" fill="none" stroke="#3a2412" strokeWidth={8} opacity={cooked * 0.6} strokeLinecap="round" />}
  </g>
);
/** modern cereal bowl (svg) */
export const Bowl: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={150} rx={230} ry={30} fill="rgba(0,0,0,0.3)" />
      <path d="M -260 -20 Q -250 150 0 160 Q 250 150 260 -20 Z" fill="#4f8cff" stroke={INK} strokeWidth={8} />
      <ellipse cx={0} cy={-20} rx={260} ry={60} fill="#f6f3ea" stroke={INK} strokeWidth={8} />
      {Array.from({length: 16}).map((_, i) => { const a = i * 2.4; const r = 40 + (i % 4) * 45; return <circle key={i} cx={Math.cos(a) * r * 1.6} cy={-20 + Math.sin(a) * r * 0.32 + Math.sin(f / 9 + i) * 3} r={22} fill="none" stroke={['#f2b84b', '#e8742e', '#d9a441'][i % 3]} strokeWidth={13} />; })}
      <path d="M 150 -60 L 330 -260" stroke="#c9ccd2" strokeWidth={26} strokeLinecap="round" />
    </g>
  );
};
/** flat stone + moving hand-stone + flour pile (svg) */
export const Grinder: React.FC<{x: number; y: number; s?: number; p?: number; active?: boolean}> = ({x, y, s = 1, p = 0, active = true}) => {
  const f = useCurrentFrame(); const hx = active ? Math.sin(f / 5) * 120 : 0;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={0} cy={60} rx={340} ry={50} fill="rgba(0,0,0,0.35)" />
      <path d="M -320 20 Q -300 -50 0 -60 Q 300 -50 320 20 Q 300 70 0 74 Q -300 70 -320 20 Z" fill="#8a8178" stroke={INK} strokeWidth={8} />
      <ellipse cx={0} cy={-30} rx={260} ry={34} fill="#9d958b" />
      <ellipse cx={0} cy={-34} rx={200 * p} ry={22 * p} fill="#efe6d2" opacity={0.95} />
      {Array.from({length: Math.round(14 * p)}).map((_, i) => <circle key={i} cx={-200 + ((i * 53) % 400)} cy={-40 - ((i * 17) % 20)} r={8} fill="#f6efde" />)}
      <g transform={`translate(${hx},-90)`}><path d="M -110 0 Q -100 -60 0 -64 Q 100 -60 110 0 Q 90 30 0 32 Q -90 30 -110 0 Z" fill="#a39686" stroke={INK} strokeWidth={8} /><path d="M -60 -36 Q 0 -54 60 -36" fill="none" stroke="#c9bfb0" strokeWidth={8} /></g>
      {active && Array.from({length: 6}).map((_, i) => { const life = ((f + i * 7) % 30) / 30; return <circle key={'d' + i} cx={hx + (i - 2.5) * 40} cy={-70 - life * 90} r={6 * (1 - life)} fill="#f6efde" opacity={1 - life} />; })}
    </g>
  );
};
/** food spread on a hide (svg): meat, roots, marrow (each appears at its own frame) */
export const Spread: React.FC<{x: number; y: number; s?: number; show: [number, number, number]; split?: number}> = ({x, y, s = 1, show, split = 0}) => {
  const f = useCurrentFrame(); const k = (a: number) => ramp(f, a, a + 10, easeOut);
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M -420 -40 Q -440 -160 -300 -190 Q 0 -240 300 -190 Q 440 -160 420 -40 Q 400 120 0 140 Q -400 120 -420 -40 Z" fill="#8a5a36" stroke={INK} strokeWidth={8} />
      <path d="M -360 -60 Q 0 -200 360 -60" fill="none" stroke="#a87650" strokeWidth={10} strokeDasharray="16 18" />
      <g opacity={k(show[0])} transform={`translate(-170,-60) scale(${0.6 + 0.4 * k(show[0])}) scale(1.3)`}><Meat x={0} y={0} /></g>
      <g opacity={k(show[1])} transform={`translate(190,-110) scale(${0.6 + 0.4 * k(show[1])})`}><Root x={0} y={0} s={1.1} rot={-8} cooked={1} /><Root x={30} y={60} s={0.9} rot={12} cooked={1} /></g>
      <g opacity={k(show[2])} transform={`translate(40,60) scale(${0.6 + 0.4 * k(show[2])})`}><MarrowBone x={0} y={0} s={1.1} k={split} /></g>
    </g>
  );
};
/** end card: the full documentary + button + arrow */
export const IceCta: React.FC<{d: number; at: number; btn: number}> = ({d, at, btn}) => {
  const f = useCurrentFrame(); const bob = Math.sin(f / 8) * 14;
  return (
    <Fade d={d} inF={8} outF={0}>
      <World cx={960} cy={540}>
        <Steppe pal={PAL.dusk} seed="cta" stars={0.5} sun={[900, 600, 30]}>
          <Hut x={760} y={780} s={0.6} glow={0.8} />
          <Fire x={1080} y={900} s={0.6} k={1} />
        </Steppe>
        <Person x={880} y={1010} s={0.3} look={LOOK.neka} pose="down" mouth="smile" seed={1} />
        <Person x={1250} y={1010} s={0.3} look={LOOK.oru} pose="hips" mouth="smile" flip seed={2} />
        <Person x={1150} y={1015} s={0.2} look={LOOK.tali} pose="wave" mouth="grin" flip seed={3} />
        <FireGlow x={1080} y={840} r={420} k={0.9} />
        <Ember seed="ctae" n={16} area={[900, 500, 1260, 900]} />
      </World>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(10,6,4,0.75) 0%, rgba(10,6,4,0) 40%)'}} />
      <Pop at={2} y={150}><Kick color={T.gold} size={40}>the full story</Kick></Pop>
      <Pop at={at} y={380}><Big size={84} glow={WARM}>WHAT DID ANCIENT<br />HUMANS ACTUALLY<br />DO ALL DAY?</Big></Pop>
      <Pop at={btn} y={880}><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 46, color: T.text, background: '#e8322e', padding: '18px 40px', borderRadius: 20, boxShadow: '0 0 40px rgba(232,50,46,0.5)'}}>▶ WATCH THE FULL VIDEO</div></Pop>
      <Pop at={btn + 10} y={1040 + bob}><div style={{fontSize: 110, color: T.gold, textShadow: '0 0 30px rgba(242,184,75,0.6)'}}>↓</div></Pop>
    </Fade>
  );
};
/** small "reconstruction" tag, top-right */
export const Recon: React.FC = () => (
  <div style={{position: 'absolute', right: 36, top: 40, opacity: 0.7, fontFamily: F.head, fontWeight: 800, fontSize: 18, letterSpacing: 3, color: '#f3e4c4', textTransform: 'uppercase',
    padding: '6px 12px', border: '1.5px solid rgba(243,228,196,0.5)', borderRadius: 6, background: 'rgba(20,12,6,0.35)'}}>Reconstruction</div>
);
export {Steppe, PAL, Fire, FireGlow, Hut, Person, LOOK, Ember, ramp, easeOut, T, F};
