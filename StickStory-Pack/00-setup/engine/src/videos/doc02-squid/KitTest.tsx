import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Ocean, MarineSnow, Bio, Squid, Whale, Diver, Sub, BigEye, HumanFig, Bus, ELure} from '../../doc/sea';
export const Doc02KitTest: React.FC = () => (
  <AbsoluteFill>
    <Ocean depth={700} glowColor="rgba(40,120,180,0.25)" />
    <MarineSnow />
    <Bio />
    <svg width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
      <Squid x={760} y={300} s={0.75} spread={0.3} reach={0} suckers />
      <Squid x={1500} y={260} s={0.45} spread={0.9} reach={1} reachLen={700} seed={3} />
      <Whale x={140} y={760} s={0.55} scars={1} />
      <Diver x={1180} y={620} s={0.8} torch={1} />
      <Sub x={1560} y={820} s={0.6} />
      <Squid x={1100} y={900} s={0.35} colossal seed={5} />
      <HumanFig x={900} y={1060} h={120} />
      <Bus x={300} y={1070} w={300} />
      <ELure x={1700} y={560} />
    </svg>
  </AbsoluteFill>
);
export const Doc02EyeTest: React.FC = () => (
  <AbsoluteFill><Ocean depth={900} /><BigEye x={960} y={540} r={330} /><MarineSnow /></AbsoluteFill>
);
