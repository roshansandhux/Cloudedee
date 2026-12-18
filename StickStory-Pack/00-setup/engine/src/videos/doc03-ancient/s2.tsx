// Chapter 4 (hunting, gathering, tracking) + chapter 5 (how much did they work?).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {T, F, ramp, keys, easeOut, easeOutBack, clamp01, Illustrative} from '../../doc/lib';
import {Cam, Appear, Chip, Statement, Stamp, HBar} from '../../doc/kit';
import {Person} from '../../doc/Person';
import {FlatMap} from '../../doc/Globe';
import {Steppe, PAL, mixPal, Fire, Hut, Beast, LOOK, BabyProp, SpearProp, StickProp, BasketProp, Svg, ReconTag, Berries, Tree, Footprint, Meat, Flint} from '../../doc/ice';
import {SP, A, B, P, Big, Lower, Src, io, Lit, NoChip, Card, NameTag} from './common';

const Hoof: React.FC<{x: number; y: number; s?: number; o?: number; rot?: number}> = ({x, y, s = 1, o = 1, rot = 0}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o} fill="rgba(50,34,20,0.75)"><path d="M -4 -30 Q -26 -26 -24 6 Q -20 30 -4 26 Z" /><path d="M 4 -30 Q 26 -26 24 6 Q 20 30 4 26 Z" /></g>
);

// ---------------------------------------------------------------- CH4 track: spears, spear throwers, reading tracks
export const Track: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const thrower = io(f, A(L, 'd02', -6), A(L, 'd03', -6)); const ground = ramp(f, A(L, 'd03', -6), A(L, 'd03', 20));
  const walkX = (f - 0) * 1.6;
  const throwT = (f - P(L, 'd02', 0.45)) / 50;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: 1 - Math.max(thrower, ground)}}>
        <Cam d={d} z={[1.0, 1.08]}>
          <Steppe pal={PAL.day} seed="tr" px={walkX * 0.6} sun={[1700, 160, 30]} />
          {[[220, LOOK.oru], [-40, LOOK.hunter1], [-300, LOOK.hunter2]].map(([dx, lk], i) => <Person key={i} x={420 + (dx as number) + walkX * 0.4} y={1020 + i * 6} s={0.46} look={lk as any} pose="give" prop={<SpearProp />} seed={i} style={{transform: `translateY(${Math.abs(Math.sin(f / 7 + i)) * -8}px)`}} />)}
        </Cam>
        <Card x={1180} y={180} w={620} at={P(L, 'd01', 0.45)} out={A(L, 'd02', -6)} kicker="A hunting spear" title="Stone point, tied on with sinew + resin glue" color={T.gold}>
          <svg width="560" height="120" viewBox="0 0 560 120"><line x1={20} y1={60} x2={440} y2={60} stroke="#1b1410" strokeWidth={16} strokeLinecap="round" /><line x1={20} y1={60} x2={440} y2={60} stroke="#8a6238" strokeWidth={8} strokeLinecap="round" />
            <path d="M 430 40 L 540 60 L 430 80 Z" fill="#c9c3b6" stroke="#1b1410" strokeWidth={5} /><rect x={400} y={46} width={40} height={28} fill="#5a3a20" stroke="#1b1410" strokeWidth={4} />
            <text x={420} y={110} textAnchor="middle" fill={T.gold} fontFamily={F.head} fontWeight={800} fontSize={18}>SINEW + RESIN</text><text x={500} y={28} textAnchor="middle" fill="#c6d0de" fontFamily={F.head} fontWeight={800} fontSize={18}>STONE</text></svg>
        </Card>
      </AbsoluteFill>
      {thrower > 0 && <AbsoluteFill style={{opacity: thrower}}>
        <Steppe pal={PAL.day} seed="tr2" grass={false} />
        <Svg>
          {[[0, 'BY HAND', 0.45, '#c6d0de'], [1, 'WITH A SPEAR THROWER', 1.0, T.gold]].map(([i, t, dist, c]) => { const y0 = 520 + (i as number) * 260; const p = clamp01(throwT); const len = 1300 * (dist as number);
            const x = 300 + len * p; const y = y0 - Math.sin(p * Math.PI) * 140 * (dist as number);
            return <g key={i as number}>
              <path d={`M 300 ${y0} Q ${300 + len / 2} ${y0 - 280 * (dist as number)} ${300 + len} ${y0}`} fill="none" stroke={c as string} strokeWidth={3} strokeDasharray="10 10" opacity={0.6} />
              <g transform={`translate(${x},${y}) rotate(${-30 * (dist as number) * (1 - 2 * p)})`}><line x1={-80} y1={0} x2={80} y2={0} stroke="#1b1410" strokeWidth={10} /><path d="M 80 -10 L 120 0 L 80 10 Z" fill="#c9c3b6" stroke="#1b1410" strokeWidth={4} /></g>
              <text x={300} y={y0 + 60} fill={c as string} fontFamily={F.head} fontWeight={900} fontSize={34}>{t}</text>
            </g>; })}
        </Svg>
        <Big at={A(L, 'd02', 8)} y={150} text="Spear thrower" sub="works like a longer arm" color={T.gold} size={80} />
        <Illustrative text="Illustrative · distances not to scale" />
      </AbsoluteFill>}
      {ground > 0 && <AbsoluteFill style={{opacity: ground}}>
        <AbsoluteFill style={{background: 'linear-gradient(180deg,#8a7a50,#5e5236)'}} />
        <Cam d={d - A(L, 'd03')} z={[1.0, 1.1]}>
          <Svg>
            {Array.from({length: 80}).map((_, i) => <circle key={i} cx={(i * 97) % 1920} cy={(i * 53) % 1080} r={3 + (i % 5)} fill="rgba(60,48,30,0.35)" />)}
            {Array.from({length: 9}).map((_, i) => { const at = P(L, 'd03', 0.6) + i * 8; return <Hoof key={i} x={260 + i * 180} y={700 - (i % 2) * 120} s={1.6} rot={80} o={ramp(f, at, at + 10) * (1 - i * 0.04)} />; })}
            {Array.from({length: 4}).map((_, i) => <Footprint key={'p' + i} x={300 + i * 200} y={930 - (i % 2) * 50} s={1.1} rot={80} o={ramp(f, A(L, 'd05', 0), A(L, 'd05', 20)) * 0.8} />)}
          </Svg>
        </Cam>
        {['How old?', 'Tired?', 'Limping?', 'Which way is the wind?'].map((q, i) => <Appear key={q} at={P(L, 'd04', 0.25 + i * 0.17)} out={B(L, 'd04', 4)}><Chip x={420 + i * 380} y={260 + (i % 2) * 90} center text={q} color={T.gold} size={34} /></Appear>)}
        <Lower at={A(L, 'd05', 10)} kicker="Ju/'hoansi trackers can read" text="Species · Age · Sex · Condition" y={140} color={T.gold} />
        <Statement text="Read tracks like messages" at={A(L, 'd04', 4)} out={P(L, 'd04', 0.22)} y={160} size={70} />
        <Src at={A(L, 'd05', 10)} text="Liebenberg, The Art of Tracking (Kalahari trackers)" />
      </AbsoluteFill>}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH4 hunt: most hunts fail
export const Hunt: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const stalkO = ramp(f, A(L, 'd08', -10), A(L, 'd08', 14)); const mamO = ramp(f, A(L, 'd09', -10), A(L, 'd09', 14));
  const flee = ramp(f, P(L, 'd08', 0.62), P(L, 'd08', 0.64)); const fleeT = Math.max(0, f - P(L, 'd08', 0.62));
  const days = ['✗', '✗', '✓', '✗', '✗', '✗', '✓', '✗'];
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: 1 - stalkO, background: 'radial-gradient(ellipse at 50% 40%, #3a2a1c, #0e0805 78%)'}}>
        <Statement text="Most hunts fail." at={A(L, 'd06', 30)} y={200} size={110} hi={['fail.']} hiColor={T.red} />
        {days.map((dd, i) => { const at = A(L, 'd07', 10) + i * 14; const t = ramp(f, at, at + 10, easeOutBack); return <div key={i} style={{position: 'absolute', left: 300 + i * 170, top: 520, width: 140, height: 170, borderRadius: 18, background: 'rgba(255,255,255,0.06)', border: '2px solid rgba(255,255,255,0.15)', textAlign: 'center', transform: `scale(${t})`, opacity: clamp01(t)}}>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 20, letterSpacing: 3, color: T.muted, marginTop: 14}}>DAY {i + 1}</div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 80, color: dd === '✓' ? T.green : T.red}}>{dd}</div></div>; })}
        <Illustrative y={760} x={300} text="Illustrative · big-game hunters come home empty-handed on most days" />
      </AbsoluteFill>
      {stalkO > 0 && <AbsoluteFill style={{opacity: stalkO * (1 - mamO)}}>
        <Cam d={d} ks={[[A(L, 'd08'), 1.15, 0, 40], [P(L, 'd08', 0.6), 1.05, 0, 0], [B(L, 'd08'), 1.0, 0, 0]]}>
          <Steppe pal={PAL.golden} seed="hu" sun={[300, 400, 28]}>
            {[[1100, 820, 0.55], [1280, 840, 0.6], [1450, 815, 0.5], [1600, 850, 0.62], [1350, 870, 0.66]].map(([x, y, s], i) => <Beast key={i} kind={i === 4 ? 'horse' : 'reindeer'} x={x + fleeT * (9 + i)} y={y} s={s} walk={flee > 0 ? 1 : 0.15} run={flee > 0} seed={i} head={flee > 0 ? 0 : 25} />)}
          </Steppe>
          {[[260, LOOK.oru], [470, LOOK.hunter1]].map(([x, lk], i) => <Person key={i} x={x as number} y={1080 + 120} s={0.5} look={lk as any} pose="give" prop={<SpearProp />} mouth={flee > 0 ? 'o' : 'flat'} brow={flee > 0 ? 'worry' : 'flat'} seed={i} />)}
          <Svg>{Array.from({length: 30}).map((_, i) => <path key={i} d={`M ${i * 70} 1080 q 10 -120 ${20 + (i % 3) * 10} -${180 + (i % 4) * 30}`} stroke="#7a6a3a" strokeWidth={10} fill="none" strokeLinecap="round" />)}</Svg>
        </Cam>
        <Appear at={P(L, 'd08', 0.1)} out={P(L, 'd08', 0.55)}><Chip x={960} y={160} center text="hours of walking · waiting · sneaking" color={T.gold} size={32} /></Appear>
        <Appear at={P(L, 'd08', 0.6)}><div style={{position: 'absolute', left: 620, top: 560, fontFamily: F.head, fontWeight: 900, fontSize: 70, color: '#fff', transform: `rotate(-8deg) scale(${0.6 + 0.4 * ramp(f, P(L, 'd08', 0.6), P(L, 'd08', 0.64), easeOutBack)})`, textShadow: '0 0 20px rgba(255,93,93,0.8)'}}>SNAP!</div></Appear>
      </AbsoluteFill>}
      {mamO > 0 && <AbsoluteFill style={{opacity: mamO}}>
        <Cam d={d - A(L, 'd09')} z={[1.0, 1.08]} origin="60% 70%">
          <Steppe pal={mixPal(PAL.day, PAL.dusk, 0.3)} seed="mam" snowField={0.5}>
            <Beast kind="mammoth" x={1180} y={900} s={1.6} walk={0.3} />
          </Steppe>
          {[180, 330, 480, 1650, 1800].map((x, i) => <Person key={i} x={x} y={1040 - (i % 2) * 20} s={0.3} look={[LOOK.oru, LOOK.hunter1, LOOK.hunter2, LOOK.man3, LOOK.hunter1][i]} pose="give" prop={<SpearProp />} flip={x > 1000} seed={i} />)}
        </Cam>
        {['RARE', 'DANGEROUS', 'GROUP EFFORT'].map((t, i) => <Appear key={t} at={P(L, 'd09', 0.3 + i * 0.18)}><Chip x={420 + i * 540} y={150} center text={t} color={i === 1 ? T.red : T.gold} size={40} /></Appear>)}
      </AbsoluteFill>}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH4 gather: the part documentaries forget
export const Gather: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const cmp = io(f, A(L, 'd12', -6), A(L, 'd13', -6)); const dig = ramp(f, A(L, 'd13', -6), A(L, 'd13', 14));
  const eaten = Math.floor(ramp(f, P(L, 'd13', 0.55), B(L, 'd13')) * 5);
  const sena = ramp(f, A(L, 'd14', -6), A(L, 'd14', 14));
  return (
    <AbsoluteFill>
      <Cam d={d} ks={[[0, 1.0, 0, 0], [A(L, 'd13'), 1.0, 0, 0], [A(L, 'd13', 30), 1.25, 200, -60], [A(L, 'd14'), 1.25, 200, -60], [A(L, 'd14', 30), 1.3, -280, -60], [d, 1.32, -290, -60]]}>
        <Steppe pal={PAL.day} seed="ga" sun={[1650, 200, 30]}>
          {[[300, 860], [1500, 850], [1760, 880], [140, 900]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y - 40} rx={120} ry={70} fill="#5a7a3a" stroke="#1b1410" strokeWidth={6} /><Berries x={x - 20} y={y - 40} s={0.8} n={7} /></g>)}
          <Tree x={1180} y={760} s={0.9} seed={1} />
          {dig > 0 && <g opacity={dig}><ellipse cx={790} cy={1010} rx={80} ry={20} fill="#4a3420" />{[0, 1, 2].map((i) => <path key={i} d={`M ${760 + i * 26} 1010 q 6 30 -4 60`} stroke="#c9a060" strokeWidth={10} fill="none" strokeLinecap="round" opacity={ramp(f, P(L, 'd13', 0.2 + i * 0.1), P(L, 'd13', 0.3 + i * 0.1))} />)}</g>}
        </Steppe>
        <Person x={720} y={1030} s={0.44} look={LOOK.neka} pose={dig > 0 ? 'give' : 'hold'} prop={dig > 0 ? <g transform="rotate(-25)"><StickProp /></g> : <BasketProp fill={0.6} />} seed={1} />
        <Person x={1040} y={1040} s={0.29} look={LOOK.tali} pose="hold" mouth={eaten > 0 && f % 30 < 15 ? 'o' : 'grin'} prop={<BasketProp fill={1 - eaten * 0.12} />} seed={2} />
        <Person x={1350} y={1030} s={0.4} look={LOOK.sena} pose={sena > 0 ? 'point' : 'hold'} prop={sena > 0 ? undefined : <BasketProp fill={0.8} />} seed={3} flip />
        {sena > 0 && <Svg o={sena}>{[['HEALS', '#6fd68a', 1530, 640], ['FILLS YOU UP', '#f2b84b', 1700, 760], ['KILLS', '#ff5d5d', 1530, 880]].map(([t, c, x, y], i) => { const at = P(L, 'd14', 0.25 + i * 0.15);
          return <g key={t as string} opacity={ramp(f, at, at + 10)}><path d={`M ${(x as number) - 40} ${y} q 30 -40 60 0 q -30 40 -60 0`} fill={c as string} stroke="#1b1410" strokeWidth={4} /><text x={(x as number) + 40} y={(y as number) + 10} fill="#fff" fontFamily={F.head} fontWeight={900} fontSize={30} style={{paintOrder: 'stroke'}} stroke="rgba(0,0,0,0.7)" strokeWidth={6}>{t}</text></g>; })}</Svg>}
      </Cam>
      <Statement text="The part most documentaries forget" at={A(L, 'd11', 2)} out={B(L, 'd11', 20)} y={130} size={62} hi={['forget']} />
      {cmp > 0 && <AbsoluteFill style={{opacity: cmp, background: 'rgba(8,6,4,0.7)'}}>
        <Card x={300} y={300} w={600} at={A(L, 'd12', 0)} kicker="Hunting" title="Fails on most days" color={T.red} />
        <Card x={1020} y={300} w={600} at={P(L, 'd12', 0.25)} kicker="Gathering" title="Roots, nuts, fruit, small animals" color={T.green} />
        <Appear at={P(L, 'd12', 0.5)}><Chip x={1320} y={560} center text="a large share of the calories" color={T.green} size={30} /></Appear>
        <Appear at={P(L, 'd12', 0.78)}><Chip x={1320} y={640} center text="almost never fails" color={T.green} size={30} /></Appear>
      </AbsoluteFill>}
      {eaten > 0 && <Appear at={P(L, 'd13', 0.6)} out={B(L, 'd13', 10)}><Chip x={1040} y={560} center text="eats about half on the spot" color={T.gold} size={26} /></Appear>}
      <Appear at={P(L, 'd14', 0.8)}><Chip x={960} y={140} center text="knowledge > any spear" color={T.gold} size={34} /></Appear>
      <ReconTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH4 grandma: the grandmother hypothesis
export const Grandma: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const hyp = ramp(f, A(L, 'd16', -6), A(L, 'd16', 16));
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #3a2a1c, #0e0805 78%)'}}>
      <AbsoluteFill style={{opacity: 1 - hyp}}>
        <div style={{position: 'absolute', left: 260, top: 140, fontFamily: F.head, fontWeight: 900, fontSize: 60, color: T.text}}>Time spent foraging (Hadza study)</div>
        <HBar x={260} y={340} w={1100} frac={0.62} at={P(L, 'd15', 0.35)} label="Younger mothers" value="" color={T.cyan} h={70} />
        <HBar x={260} y={500} w={1100} frac={0.74} at={P(L, 'd15', 0.55)} label="Older women (grandmothers)" value="as much – or more" color={T.gold} h={70} />
        <Person x={1640} y={900} s={0.42} look={LOOK.sena} pose="hold" prop={<BasketProp fill={1} />} />
        <Illustrative y={700} x={260} text="Schematic · bar lengths not exact" />
        <Src text="Hawkes, O'Connell & Blurton Jones 1989/1997" />
      </AbsoluteFill>
      {hyp > 0 && <AbsoluteFill style={{opacity: hyp}}>
        <Cam d={d - A(L, 'd16')} z={[1.0, 1.06]}>
          <Steppe pal={PAL.golden} seed="gm" sun={[1700, 400, 30]}><Hut x={1560} y={760} s={0.55} /><Fire x={300} y={850} s={0.35} k={0.5} /></Steppe>
          <Person x={700} y={1030} s={0.42} look={LOOK.sena} pose="give" prop={<Berries x={0} y={0} s={4} n={8} />} seed={1} />
          <Person x={1080} y={1040} s={0.29} look={LOOK.tali} pose="wave" mouth="grin" seed={2} />
          <Person x={1300} y={1040} s={0.24} look={LOOK.kid2} pose="wave" mouth="grin" seed={3} />
        </Cam>
        <Big at={P(L, 'd16', 0.55)} y={130} text="The grandmother hypothesis" color={T.gold} size={80} />
        <Appear at={P(L, 'd16', 0.25)}><Chip x={960} y={300} center text="grandma's food → grandchildren" color={T.gold} size={30} /></Appear>
        <Appear at={P(L, 'd16', 0.75)}><Chip x={960} y={380} center text="one idea for why humans live long after having children" color={T.cyan} size={26} /></Appear>
      </AbsoluteFill>}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH4 walk: 11 km / 6 km, activity, calories
export const Walk: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const act = io(f, A(L, 'd19', -6), A(L, 'd20', -6)); const cal = ramp(f, A(L, 'd20', -6), A(L, 'd20', 14));
  const km = (to: number, at: number) => (to * ramp(f, at, at + 60, easeOut)).toFixed(0);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: 1 - Math.max(act, cal)}}>
        <Steppe pal={PAL.day} seed="wa" px={f * 2} sun={[1700, 180, 30]} />
        <Person x={600} y={1020} s={0.46} look={LOOK.oru} pose="give" prop={<SpearProp />} style={{transform: `translateY(${Math.abs(Math.sin(f / 7)) * -8}px)`}} />
        <Person x={1300} y={1020} s={0.44} look={LOOK.neka} pose="hold" prop={<BabyProp />} seed={2} style={{transform: `translateY(${Math.abs(Math.sin(f / 7 + 1)) * -8}px)`}} />
        <div style={{position: 'absolute', left: 600, top: 300, transform: 'translateX(-50%)', textAlign: 'center', opacity: ramp(f, A(L, 'd18'), A(L, 'd18', 12))}}>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 110, color: T.text}}>≈ {km(11, A(L, 'd18'))} km</div><div style={{fontFamily: F.head, fontWeight: 800, fontSize: 26, letterSpacing: 5, color: T.gold}}>MEN · PER DAY</div></div>
        <div style={{position: 'absolute', left: 1300, top: 300, transform: 'translateX(-50%)', textAlign: 'center', opacity: ramp(f, P(L, 'd18', 0.3), P(L, 'd18', 0.35))}}>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 110, color: T.text}}>≈ {km(6, P(L, 'd18', 0.3))} km</div><div style={{fontFamily: F.head, fontWeight: 800, fontSize: 26, letterSpacing: 5, color: T.gold}}>WOMEN · PER DAY</div></div>
        <Appear at={P(L, 'd18', 0.6)}><Chip x={960} y={150} center text="+ digging · climbing · carrying firewood and children" color={T.gold} size={28} /></Appear>
        <Big at={A(L, 'd17', 2)} out={A(L, 'd18', -4)} y={200} text="A lot of walking" color={T.gold} size={80} />
        <Src at={A(L, 'd18')} text="Pontzer et al. 2012 (Hadza)" />
      </AbsoluteFill>
      {act > 0 && <AbsoluteFill style={{opacity: act, background: 'radial-gradient(ellipse at 50% 40%, #2a2a1c, #0b0a06 78%)'}}>
        <div style={{position: 'absolute', left: 260, top: 150, fontFamily: F.head, fontWeight: 900, fontSize: 58, color: T.text}}>Moderate-to-vigorous activity</div>
        <HBar x={260} y={330} w={1150} frac={1} at={P(L, 'd19', 0.15)} label="Hadza · every DAY" value="≈ 135 min" color={T.gold} h={70} />
        <HBar x={260} y={500} w={1150} frac={150 / 135 / 7} at={P(L, 'd19', 0.6)} label="Health guideline · per WEEK" value="150 min" color={T.cyan} h={70} />
        <Appear at={P(L, 'd19', 0.8)}><Chip x={960} y={760} center text="many people today don't reach it" color={T.cyan} size={30} /></Appear>
        <Src text="Raichlen et al. 2017; WHO activity guidelines" />
      </AbsoluteFill>}
      {cal > 0 && <AbsoluteFill style={{opacity: cal, background: 'radial-gradient(ellipse at 50% 40%, #3a2416, #0e0705 78%)'}}>
        <Statement text="Here's the twist" at={A(L, 'd20', 0)} y={110} size={60} color={T.gold} />
        {[[560, 'HADZA', LOOK.oru], [1360, 'OFFICE WORKER', {top: '#4a6aa0', bottom: '#2c3446', hair: 'short' as const, hairColor: '#3a2418', skin: '#e0b090', outfit: 'shirt' as const}]].map(([x, t, lk], i) => {
          const fill = ramp(f, P(L, 'd20', 0.5), P(L, 'd20', 0.85), easeOut);
          return <div key={i}>
            <Person x={(x as number) - 170} y={920} s={0.4} look={lk as any} pose={i === 0 ? 'give' : 'type'} prop={i === 0 ? <SpearProp /> : undefined} seed={i} />
            <div style={{position: 'absolute', left: (x as number) + 20, top: 360, width: 90, height: 460, borderRadius: 45, background: 'rgba(255,255,255,0.08)', border: '3px solid rgba(255,255,255,0.2)', overflow: 'hidden'}}>
              <div style={{position: 'absolute', bottom: 0, left: 0, right: 0, height: `${fill * 82}%`, background: 'linear-gradient(0deg,#ff5a1a,#ffc04a)'}} /></div>
            <div style={{position: 'absolute', left: (x as number) - 200, top: 940, width: 420, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 32, color: T.text}}>{t as string}</div>
          </div>; })}
        <div style={{position: 'absolute', left: 860, top: 560, fontFamily: F.head, fontWeight: 900, fontSize: 110, color: T.gold, opacity: ramp(f, P(L, 'd20', 0.85), P(L, 'd20', 0.95))}}>≈</div>
        <Appear at={P(L, 'd20', 0.4)}><Chip x={960} y={250} center text="calories burned per day" color={T.gold} size={30} /></Appear>
        <Statement text="Busy, but not exhausted." at={A(L, 'd21', 4)} y={1000 - 80} size={44} color="#c6d0de" />
        <Src text="Pontzer et al. 2012, PLoS ONE" />
      </AbsoluteFill>}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH5 q: how much did they work?
export const Q: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const count = io(f, A(L, 'e03', -6), d);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #3a2416, #0c0604 78%)'}}>
      <Statement text="How much did ancient humans actually work?" at={A(L, 'e01', 0)} out={A(L, 'e02', 0)} y={380} size={80} hi={['work?']} />
      <AbsoluteFill style={{opacity: io(f, A(L, 'e02', 0), A(L, 'e03', -6))}}>
        <Steppe pal={mixPal(PAL.dusk, PAL.night, 0.4)} seed="qq" />
        <Person x={960} y={1030} s={0.46} look={LOOK.hunter1} pose="give" prop={<SpearProp />} mouth="frown" brow="worry" style={{transform: `translateX(${Math.sin(f / 4) * 6}px)`}} />
        <Stamp x={960} y={230} at={A(L, 'e02', 20)} text="CONSTANTLY?" color={T.red} size={90} rot={-6} />
        <Appear at={P(L, 'e02', 0.5)}><Chip x={960} y={380} center text="the old assumption: a nonstop struggle" color={T.red} size={30} /></Appear>
      </AbsoluteFill>
      {count > 0 && <AbsoluteFill style={{opacity: count}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 220, textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 130, color: T.gold}}>1960s</div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 400, textAlign: 'center', fontFamily: F.head, fontWeight: 800, fontSize: 40, color: T.text, letterSpacing: 4}}>RESEARCHERS START COUNTING THE HOURS</div>
        <Svg>{Array.from({length: 12}).map((_, i) => { const at = A(L, 'e03', 30) + i * 6; const g = Math.floor(i / 5); const k = i % 5;
          return <line key={i} x1={k === 4 ? 620 + g * 260 - 10 : 620 + g * 260 + k * 40} y1={k === 4 ? 680 : 600} x2={k === 4 ? 620 + g * 260 + 170 : 620 + g * 260 + k * 40} y2={k === 4 ? 600 : 760} stroke="#f3e4c4" strokeWidth={10} strokeLinecap="round" opacity={ramp(f, at, at + 6)} />; })}</Svg>
      </AbsoluteFill>}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH5 lee: 2–2.5 days a week, the original affluent society
export const Lee: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const book = ramp(f, A(L, 'e06', -6), A(L, 'e06', 20));
  const DAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
  const fill = ramp(f, P(L, 'e05', 0.45), P(L, 'e05', 0.85), easeOut) * 2.25;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #4a3420, #120a05 80%)'}}>
      <AbsoluteFill style={{opacity: 1 - book}}>
        <Cam d={d} z={[1.0, 1.05]}>
          <Steppe pal={{...PAL.golden, ground: '#c0a060', grass: '#d8b870', mid: '#b09050', far: '#b09878', snow: '#d8c4a8'}} seed="kal" sun={[1600, 300, 40]} clouds={0.2}>
            <Tree x={1580} y={820} s={0.8} c="#7a8a4a" />
          </Steppe>
          <Person x={420} y={1040} s={0.42} look={{skin: '#e0b090', hair: 'cap', accent: '#c8b080', top: '#d8c8a0', bottom: '#7a6a4a', outfit: 'shirt', glasses: true}} pose="type" seed={1} />
          <Person x={760} y={1040} s={0.42} look={{...LOOK.hunter1, fur: undefined, top: '#8a6a44'}} pose="point" seed={2} flip />
        </Cam>
        <Lower at={A(L, 'e04', 10)} kicker="Kalahari Desert · 1960s" text="Anthropologist Richard Lee & the Ju/'hoansi" y={110} color={T.gold} />
        <div style={{position: 'absolute', left: 960, top: 300, display: 'flex', gap: 14, opacity: ramp(f, A(L, 'e05', 0), A(L, 'e05', 14))}}>
          {DAYS.map((dd, i) => <div key={dd} style={{position: 'relative', width: 116, height: 150, borderRadius: 14, background: 'rgba(20,12,6,0.6)', border: '2px solid rgba(243,228,196,0.3)', overflow: 'hidden'}}>
            <div style={{position: 'absolute', left: 0, bottom: 0, top: 0, width: `${clamp01(fill - i) * 100}%`, background: 'linear-gradient(90deg,#c98a2a,#f2b84b)'}} />
            <div style={{position: 'relative', textAlign: 'center', marginTop: 56, fontFamily: F.head, fontWeight: 900, fontSize: 28, color: '#fff'}}>{dd}</div></div>)}
        </div>
        <div style={{position: 'absolute', left: 960, top: 480, width: 900, opacity: ramp(f, P(L, 'e05', 0.8), P(L, 'e05', 0.9)), fontFamily: F.head, fontWeight: 900, fontSize: 48, color: T.gold, textAlign: 'center'}}>≈ 2–2.5 days a week finding food</div>
        <Src text="Lee 1968, 1979" />
      </AbsoluteFill>
      {book > 0 && <AbsoluteFill style={{opacity: book}}>
        <div style={{position: 'absolute', left: 620, top: 160, width: 680, height: 560, borderRadius: 12, background: 'linear-gradient(160deg,#e8d8b0,#c8b080)', boxShadow: '0 30px 60px rgba(0,0,0,0.6)', transform: `rotate(-2deg) scale(${0.9 + 0.1 * book})`, textAlign: 'center'}}>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 26, letterSpacing: 6, color: '#7a5a30', marginTop: 70}}>MARSHALL SAHLINS · 1966</div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 76, color: '#2a1a0e', lineHeight: 1.05, marginTop: 40}}>The Original<br />Affluent<br />Society</div>
        </div>
        <Statement text="Rich because they wanted little" at={A(L, 'e07', 10)} y={790} size={64} hi={['little']} />
        <Appear at={P(L, 'e07', 0.7)}><Chip x={960} y={940} center text="…and could get it in a few hours a day" color={T.gold} size={30} /></Appear>
      </AbsoluteFill>}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH5 critic: ≈ 40 hours with all the chores
const CHORES: [string, number, string][] = [['Getting food', 17, '#f2b84b'], ['Carrying it home', 3, '#e09a4a'], ['Cracking nuts, cutting meat', 6, '#d0804a'], ['Making tools', 5, '#a0a0b0'], ['Fixing the shelter', 3, '#8a6a4a'], ['Firewood & water', 6, '#6fd6ff']];
export const Critic: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  let acc = 0; const W = 1300 / 42;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #2c2a24, #0a0906 78%)'}}>
      <Statement text="But hold on." at={A(L, 'e08', 0)} out={A(L, 'e09', 10)} y={400} size={100} color={T.gold} />
      <div style={{position: 'absolute', left: 300, top: 180, fontFamily: F.head, fontWeight: 900, fontSize: 56, color: T.text, opacity: ramp(f, A(L, 'e09', 10), A(L, 'e09', 30))}}>A hunter-gatherer work week (schematic)</div>
      <Svg>
        {CHORES.map(([t, h, c], i) => { const at = i === 0 ? A(L, 'e09', 10) : P(L, 'e09', 0.2 + i * 0.13); const p = ramp(f, at, at + 18, easeOut); const x = 300 + acc * W; acc += h;
          return <g key={t} opacity={ramp(f, at, at + 6)}>
            <rect x={x} y={420} width={h * W * p} height={120} fill={c} stroke="#0a0906" strokeWidth={3} rx={6} />
            <text x={x + 10} y={590 + (i % 2) * 40} fill={c} fontFamily={F.head} fontWeight={800} fontSize={22}>{t}</text>
          </g>; })}
        <g opacity={ramp(f, A(L, 'e10', 10), A(L, 'e10', 30))}>
          <line x1={300 + 40 * W} y1={380} x2={300 + 40 * W} y2={720} stroke="#fff" strokeWidth={4} strokeDasharray="10 8" />
          <text x={300 + 40 * W} y={760} textAnchor="middle" fill="#fff" fontFamily={F.head} fontWeight={900} fontSize={34}>≈ 40 h / week</text>
        </g>
      </Svg>
      <Appear at={A(L, 'e11', 0)}><Chip x={960} y={880} center text="≈ a full-time job" color={T.gold} size={40} /></Appear>
      <NoChip x={960} y={980} text="2-DAY WORK WEEK" at={P(L, 'e11', 0.5)} strike={P(L, 'e11', 0.75)} size={32} />
      <Src text="Lee 1979; Hawkes & O'Connell 1981" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH5 agta: foragers vs farmers
export const Agta: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const mapO = io(f, A(L, 'e13', -6), A(L, 'e14', -6)); const barsO = io(f, A(L, 'e14', -6), A(L, 'e16', -6)); const warn = io(f, A(L, 'e16', -6), A(L, 'e17', -6)); const end = ramp(f, A(L, 'e17', -6), A(L, 'e17', 14));
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #1c2a24, #060a08 78%)'}}>
      <Statement text="But how did those hours feel?" at={A(L, 'e12', 0)} out={A(L, 'e13', -6)} y={420} size={76} hi={['feel?']} />
      {mapO > 0 && <AbsoluteFill style={{opacity: mapO}}>
        <FlatMap scale={keys(f, [[A(L, 'e13'), 600], [B(L, 'e13'), 1300]])} focus={[121.5, 16.5]} at={[960, 560]} lights={0} landColor={['#3a5a3a', '#24382a']} ocean="#08131a">
          {(proj) => { const p = proj([121.5, 16.8]); return <g><circle cx={p[0]} cy={p[1]} r={14} fill={T.green} /><text x={p[0] + 24} y={p[1] + 10} fill="#fff" fontFamily={F.head} fontWeight={900} fontSize={34} style={{paintOrder: 'stroke'}} stroke="rgba(0,0,0,0.7)" strokeWidth={6}>AGTA · PHILIPPINES</text></g>; }}
        </FlatMap>
        <Lower at={A(L, 'e13', 10)} kicker="2019 study" text="Some camps forage, some have started farming" y={110} color={T.green} />
      </AbsoluteFill>}
      {barsO > 0 && <AbsoluteFill style={{opacity: barsO}}>
        <div style={{position: 'absolute', left: 300, top: 150, fontFamily: F.head, fontWeight: 900, fontSize: 56, color: T.text}}>Work outside camp, per week</div>
        <HBar x={300} y={300} w={1200} frac={20 / 32} at={P(L, 'e14', 0.25)} label="Mostly foraging" value="≈ 20 h" color={T.green} h={70} />
        <HBar x={300} y={450} w={1200} frac={30 / 32} at={P(L, 'e14', 0.65)} label="Farming more" value="≈ 30 h" color={T.gold} h={70} />
        <div style={{position: 'absolute', left: 300, top: 640, opacity: ramp(f, A(L, 'e15', 0), A(L, 'e15', 14)), fontFamily: F.head, fontWeight: 900, fontSize: 44, color: T.text}}>Women's free time in the most farming camps</div>
        <div style={{position: 'absolute', left: 300, top: 720, display: 'flex', gap: 30, alignItems: 'center', opacity: ramp(f, P(L, 'e15', 0.4), P(L, 'e15', 0.5))}}>
          <div style={{width: 300, height: 60, borderRadius: 12, background: T.green}} /><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 60, color: T.gold}}>→</div>
          <div style={{width: 300 * (1 - 0.5 * ramp(f, P(L, 'e15', 0.55), P(L, 'e15', 0.8))), height: 60, borderRadius: 12, background: T.gold}} />
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 44, color: T.text}}>≈ half</div></div>
        <Src text="Dyble et al. 2019, Nature Human Behaviour" />
      </AbsoluteFill>}
      {warn > 0 && <AbsoluteFill style={{opacity: warn}}>
        <Card x={460} y={330} w={1000} at={A(L, 'e16', 0)} kicker="The researchers' own warning" title="Don't copy these numbers onto the Ice Age." color={T.red}>
          <div style={{fontFamily: F.body, fontSize: 30, color: '#c6d0de'}}>But the pattern is striking.</div></Card>
      </AbsoluteFill>}
      {end > 0 && <AbsoluteFill style={{opacity: end}}>
        <Steppe pal={PAL.day} seed="farm" clouds={0.3}>
          {Array.from({length: 7}).map((_, i) => <path key={i} d={`M ${200 + i * 230} 1080 L ${700 + i * 90} 720`} stroke="#6a5030" strokeWidth={14} />)}
        </Steppe>
        <Person x={760} y={1030} s={0.44} look={LOOK.hunter2} pose="give" prop={<g transform="rotate(20)"><StickProp /></g>} mouth="frown" brow="worry" />
        <Person x={1180} y={1030} s={0.42} look={LOOK.woman2} pose="hold" prop={<BasketProp fill={0.5} />} mouth="flat" brow="worry" seed={2} />
        <Statement text="Farming often meant working harder, not less." at={A(L, 'e17', 4)} y={140} size={60} hi={['harder,']} hiColor={T.red} />
      </AbsoluteFill>}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH5 mix: no line between work and life
export const Mix: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const merge = ramp(f, P(L, 'e18', 0.3), B(L, 'e18'), easeOut);
  const net = ramp(f, A(L, 'e21', -6), A(L, 'e21', 14));
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: 1 - net}}>
        <Steppe pal={PAL.golden} seed="mx" sun={[1650, 420, 34]}><Hut x={220} y={760} s={0.5} /><Fire x={960} y={850} s={0.4} k={0.4} /></Steppe>
        <Svg o={io(f, A(L, 'e18', 0), A(L, 'e19', 10))}>
          <circle cx={960 - 220 * (1 - merge)} cy={420} r={220} fill="rgba(242,184,75,0.35)" stroke={T.gold} strokeWidth={4} />
          <circle cx={960 + 220 * (1 - merge)} cy={420} r={220} fill="rgba(69,217,138,0.35)" stroke={T.green} strokeWidth={4} />
          <text x={960 - 260 * (1 - merge)} y={430} textAnchor="middle" fill="#fff" fontFamily={F.head} fontWeight={900} fontSize={46}>{merge > 0.9 ? '' : 'WORK'}</text>
          <text x={960 + 260 * (1 - merge)} y={430} textAnchor="middle" fill="#fff" fontFamily={F.head} fontWeight={900} fontSize={46}>{merge > 0.9 ? '' : 'LIFE'}</text>
          {merge > 0.9 && <text x={960} y={436} textAnchor="middle" fill="#fff" fontFamily={F.head} fontWeight={900} fontSize={52}>WORK = LIFE</text>}
        </Svg>
        {[['Gathering', 'a walk with friends'], ['Making tools', 'chatting by the fire'], ['Watching the kids', "everyone's job"]].map(([a, b], i) => <Appear key={a} at={P(L, 'e19', 0.05 + i * 0.3)} out={B(L, 'e19', 10)}>
          <div style={{position: 'absolute', left: 260 + i * 500, top: 260, width: 440, textAlign: 'center', padding: 20, borderRadius: 18, background: 'rgba(20,12,6,0.62)', border: '2px solid rgba(243,228,196,0.3)'}}>
            <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 38, color: T.gold}}>{a}</div><div style={{fontFamily: F.head, fontWeight: 700, fontSize: 30, color: T.text}}>= {b}</div></div></Appear>)}
        <Person x={520} y={1030} s={0.42} look={LOOK.oru} pose="type" seed={1} /><Person x={760} y={1040} s={0.28} look={LOOK.tali} pose="wave" mouth="grin" seed={2} />
        <Person x={1200} y={1030} s={0.42} look={LOOK.woman2} pose="hold" prop={<BabyProp />} seed={3} flip /><Person x={1440} y={1030} s={0.4} look={LOOK.sena} pose="point" seed={4} flip />
        <NoChip x={500} y={300} text="COMMUTE" at={P(L, 'e20', 0.05)} strike={P(L, 'e20', 0.2)} size={40} />
        <NoChip x={960} y={300} text="BOSS" at={P(L, 'e20', 0.3)} strike={P(L, 'e20', 0.45)} size={40} />
        <NoChip x={1420} y={300} text="9 P.M. EMAIL" at={P(L, 'e20', 0.55)} strike={P(L, 'e20', 0.8)} size={40} />
      </AbsoluteFill>
      {net > 0 && <AbsoluteFill style={{opacity: net}}>
        <Steppe pal={mixPal(PAL.dusk, PAL.night, 0.2)} seed="mx2" stars={0.3}><Fire x={960} y={880} s={0.6} k={0.8} /></Steppe>
        {[LOOK.oru, LOOK.neka, LOOK.sena, LOOK.hunter1, LOOK.woman2, LOOK.hunter2].map((lk, i) => <Person key={i} x={360 + i * 240} y={1040} s={0.38} look={lk} pose={i % 2 ? 'wave' : 'down'} seed={i} flip={i > 2} />)}
        <Svg><path d="M 360 680 Q 960 600 1560 680" fill="none" stroke={T.gold} strokeWidth={6} strokeDasharray="12 12" opacity={ramp(f, P(L, 'e21', 0.6), P(L, 'e21', 0.8))} /></Svg>
        <NoChip x={700} y={220} text="BANK ACCOUNT" at={P(L, 'e21', 0.45)} strike={P(L, 'e21', 0.6)} size={36} />
        <Big at={P(L, 'e21', 0.7)} y={320} text="Their safety net: each other" color={T.gold} size={70} />
      </AbsoluteFill>}
    </AbsoluteFill>
  );
};

export const SCENES2 = {track: Track, hunt: Hunt, gather: Gather, grandma: Grandma, walk: Walk, q: Q, lee: Lee, critic: Critic, agta: Agta, mix: Mix};
