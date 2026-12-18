import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Person} from '../../doc/Person';
import {Steppe, PAL, Fire, FireGlow, Hut, Beast, LOOK, BabyProp, SpearProp, CaveWall, HandStencil, LionMan, Flute, Svg, ReconTag, NightGrade} from '../../doc/ice';
export const KitTest: React.FC = () => {
  const f = useCurrentFrame(); const v = Math.floor(f / 10);
  if (v === 0) return <AbsoluteFill><Steppe pal={PAL.dawn} sun={[1400, 560, 40]} seed="t1"><Hut x={500} y={820} s={0.9} glow={0.6} /><Hut x={1450} y={800} s={0.7} bones /><Fire x={960} y={880} s={0.8} /></Steppe>
    <Person x={760} y={1000} s={0.42} look={LOOK.neka} pose="hold" prop={<BabyProp />} /><Person x={1160} y={1000} s={0.44} look={LOOK.oru} pose="give" prop={<SpearProp />} /><Person x={960} y={1010} s={0.28} look={LOOK.tali} pose="wave" /><Person x={1350} y={1000} s={0.38} look={LOOK.sena} pose="point" flip /><ReconTag /></AbsoluteFill>;
  if (v === 1) return <AbsoluteFill><Steppe pal={PAL.day} seed="t2"><Beast kind="mammoth" x={400} y={820} s={0.9} walk={1} /><Beast kind="reindeer" x={900} y={850} s={0.8} walk={1} /><Beast kind="horse" x={1250} y={860} s={0.8} /><Beast kind="bison" x={1600} y={850} s={0.8} />
    <Beast kind="lion" x={400} y={1000} s={0.8} walk={1} /><Beast kind="hyena" x={850} y={1000} s={0.8} /><Beast kind="wolf" x={1200} y={1000} s={0.8} /><Beast kind="rhino" x={1600} y={1000} s={0.8} /></Steppe></AbsoluteFill>;
  if (v === 2) return <AbsoluteFill><Steppe pal={PAL.night} stars={1} milky={1} moon={[1500, 200, 30]} seed="t3"><Hut x={600} y={820} s={0.8} glow={1} /><Fire x={1000} y={900} s={0.9} /></Steppe><NightGrade o={0.55} lights={[[1000, 820, 700]]} /><FireGlow x={1000} y={820} /></AbsoluteFill>;
  return <CaveWall light={[900, 500]}><Beast kind="horse" x={600} y={500} s={1.2} paint heads={3} /><Beast kind="lion" x={1300} y={620} s={1.1} paint /><HandStencil x={1500} y={300} s={1} /><HandStencil x={1650} y={380} s={0.9} rot={20} /><LionMan x={300} y={900} s={1} glow={1} /><Flute x={1000} y={900} s={0.8} /></CaveWall>;
};
