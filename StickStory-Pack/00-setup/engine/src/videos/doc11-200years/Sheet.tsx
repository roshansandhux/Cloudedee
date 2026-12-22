import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Svg} from './common';
import * as K from '../../doc/life';
export const Doc11Sheet: React.FC = () => { const f = useCurrentFrame(); const p = Math.floor(f / 100);
  return <AbsoluteFill style={{background: '#152033'}}>
    {p === 0 && <Svg>{[1, 8, 25, 45, 60, 80, 120, 200].map((a, i) => <K.AgeHead key={a} x={230 + (i % 4) * 480} y={250 + Math.floor(i / 4) * 530} s={0.85} age={a} />)}</Svg>}
    {p === 1 && <Svg><K.FutureCity y={760} /><K.Cake x={960} y={1000} s={0.95} /></Svg>}
    {p === 2 && <><K.Micro /><Svg>{(['ok', 'zombie', 'cancer', 'stem', 'hurt', 'immune'] as const).map((k, i) => <K.Cell key={k} x={180 + i * 300} y={230} r={100} kind={k} seed={i} face={i === 1 ? 'grumpy' : i === 2 ? 'evil' : undefined} />)}<K.DNA x={100} y={560} w={1000} bad={[12]} marks={1} messy={0.6} /><K.Mito x={1450} y={520} /><K.Mito x={1450} y={860} h={0.2} s={0.8} /><K.Chromo x={400} y={880} s={0.45} /><K.Chromo x={800} y={880} s={0.45} tip={0.1} alarm={1} fray={1} /></Svg></>}
    {p === 3 && <Svg><K.Body x={400} y={1040} health={{heart: 0.8, brain: 0.5, kidneys: 0.2, lungs: 0.9}} rings bones={0.7} /><K.LensEye x={1000} y={300} r={130} cloud={0.7} /><K.Lock x={800} y={700} /><K.Lock x={980} y={700} open={1} label="DNA" /><K.DoorBig x={1250} y={1040} open={0.8} label="100" /><K.Mirror x={1640} y={540}><K.AgeHead x={0} y={40} s={1} age={52} /></K.Mirror></Svg>}
    {p === 4 && <Svg><K.BodyCity dmg={0.05} day={1} /><K.RepairTruck x={600} y={900} /></Svg>}
    {p === 5 && <Svg><K.BodyCity dmg={0.9} /><K.RepairTruck x={600} y={900} broken={1} /></Svg>}
    {p === 6 && <Svg><K.FactoryHall /><K.Machine x={400} y={900} /><K.Machine x={900} y={900} on={0} fume={1} /><K.Mouse x={1400} y={900} /><K.Elephant x={1500} y={600} s={0.7} /></Svg>}
    {p === 7 && <><AbsoluteFill style={{background: '#0d3a55'}} /><Svg><K.Shark x={700} y={330} /><K.Bowhead x={1100} y={770} lance={1} heart={1} /><K.Ice y={60} /></Svg></>}
  </AbsoluteFill>; };
