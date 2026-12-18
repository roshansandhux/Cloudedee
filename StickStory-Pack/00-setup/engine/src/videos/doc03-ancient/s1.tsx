// Chapter 2 (where they slept) + chapter 3 (breakfast without supermarkets).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {T, F, ramp, keys, easeOut, easeOutBack, clamp01} from '../../doc/lib';
import {Cam, Appear, Chip, Statement, Stamp} from '../../doc/kit';
import {Person} from '../../doc/Person';
import {Steppe, PAL, mixPal, Fire, FireGlow, NightGrade, Hut, Beast, LOOK, BabyProp, SpearProp, Svg, ReconTag, Ember, CaveMouth, Blanket, Meat, Berries, MarrowBone, Tree, Bird, Hive, BasketProp} from '../../doc/ice';
import {FlatMap, LonLat} from '../../doc/Globe';
import {SP, A, B, P, Big, Lower, Src, io, Lit, NoChip, Card, NameTag} from './common';

const Lying: React.FC<{x: number; y: number; children: React.ReactNode}> = ({x, y, children}) => (
  <div style={{position: 'absolute', inset: 0, transform: 'rotate(-90deg)', transformOrigin: `${x}px ${y}px`}}>{children}</div>
);

// ---------------------------------------------------------------- CH2 camp: not deep caves
export const Camp: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const out = ramp(f, A(L, 'b03', -10), A(L, 'b03', 20));
  return (
    <AbsoluteFill>
      <Cam d={d} ks={[[0, 1.25, 0, 60], [A(L, 'b02', 40), 1.05, 0, 0], [A(L, 'b03'), 1.0, 0, 0], [d, 1.06, -40, 0]]}>
        <Steppe pal={mixPal(PAL.dusk, PAL.day, out)} seed="camp" sun={[1700, 300, 32]}>
          <CaveMouth x={960 - out * 500} y={760} s={1 - out * 0.35} eyes={ramp(f, P(L, 'b02', 0.7), P(L, 'b02', 0.8)) * (1 - out)} light={out} />
          {out > 0 && <g opacity={out}><Hut x={1250} y={800} s={0.6} /><Hut x={1620} y={790} s={0.5} bones /><Fire x={600} y={830} s={0.4} k={0.6} /><Fire x={1440} y={840} s={0.45} k={0.7} /></g>}
        </Steppe>
        {out > 0 && <div style={{opacity: out}}><Person x={680} y={900} s={0.3} look={LOOK.hunter2} pose="hips" seed={3} /><Person x={1350} y={960} s={0.36} look={LOOK.woman2} pose="wave" seed={4} /></div>}
      </Cam>
      <Stamp x={960} y={300} at={A(L, 'b02', 6)} out={A(L, 'b03', -10)} text="MYTH" color={T.red} size={110} rot={-8} />
      {['COLD', 'WET', 'DARK'].map((t, i) => <NoChip key={t} x={560 + i * 400} y={520} text={t} at={P(L, 'b02', 0.42 + i * 0.07)} out={P(L, 'b02', 0.72)} size={42} />)}
      <Appear at={P(L, 'b02', 0.75)} out={A(L, 'b03', -10)}><Chip x={960} y={180} center text="already taken: cave bears & hyenas" color={T.red} size={30} /></Appear>
      {['NEAR THE ENTRANCE', 'UNDER ROCK OVERHANGS', 'OPEN-AIR CAMPS'].map((t, i) => <Appear key={t} at={P(L, 'b03', 0.3 + i * 0.2)}><Chip x={420 + i * 540} y={150} center text={t} color={T.green} size={28} /></Appear>)}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH2 hut: poles, hides, mammoth bones
export const HutScene: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const poles = ramp(f, P(L, 'b04', 0.25), P(L, 'b04', 0.45), easeOut); const hides = ramp(f, P(L, 'b04', 0.55), P(L, 'b04', 0.95));
  const bone = ramp(f, A(L, 'b05', -6), A(L, 'b05', 20)); const floor = ramp(f, A(L, 'b06', -6), A(L, 'b06', 20));
  return (
    <AbsoluteFill>
      <Cam d={d} ks={[[0, 1.1, 0, 30], [A(L, 'b05'), 1.0, 0, 0], [A(L, 'b06'), 1.35, 0, -120], [d, 1.4, 0, -130]]}>
        <Steppe pal={PAL.golden} seed="hut" sun={[260, 420, 30]} snowField={0.3}>
          <g opacity={1 - bone}>
            <g stroke="#1b1410" strokeWidth={14} strokeLinecap="round">
              {[[-220, 0], [-110, 10], [0, 12], [110, 10], [220, 0]].map(([dx, dy], i) => { const tx = 960 + dx * 0.08; const ty = 400; const bx = 960 + dx, by = 860 + dy;
                return <g key={i}><line x1={bx} y1={by} x2={bx + (tx - bx) * poles} y2={by + (ty - by) * poles} /><line x1={bx} y1={by} x2={bx + (tx - bx) * poles} y2={by + (ty - by) * poles} stroke="#7a5634" strokeWidth={8} /></g>; })}
            </g>
            <g style={{clipPath: `inset(${(1 - hides) * 100}% 0 0 0)`}}><Hut x={960} y={860} s={1.0} glow={0} /></g>
            {[[-230, 870], [235, 868], [-120, 890], [140, 892]].map(([dx, y], i) => <g key={i} opacity={ramp(f, P(L, 'b04', 0.75 + i * 0.05), P(L, 'b04', 0.8 + i * 0.05))}>
              <rect x={960 + dx - 40} y={y - 16} width={80} height={26} rx={13} fill="#efe4cc" stroke="#1b1410" strokeWidth={5} /></g>)}
          </g>
          <g opacity={bone}><Hut x={960} y={860} s={1.0} bones /></g>
        </Steppe>
        <AbsoluteFill style={{opacity: floor}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, background: 'radial-gradient(ellipse at 50% 65%, rgba(80,50,26,0.95), rgba(20,12,6,0.98) 70%)'}} />
          <Svg>
            <ellipse cx={960} cy={760} rx={600} ry={130} fill="#6a4a2a" stroke="#1b1410" strokeWidth={6} />
            {Array.from({length: 40}).map((_, i) => <path key={i} d={`M ${420 + (i * 29) % 1080} ${720 + (i * 17) % 80} q 20 -10 40 0`} stroke="#c9b06a" strokeWidth={4} fill="none" />)}
            <ellipse cx={720} cy={760} rx={170} ry={46} fill="#8a6440" stroke="#1b1410" strokeWidth={5} /><ellipse cx={1200} cy={760} rx={170} ry={46} fill="#9a7048" stroke="#1b1410" strokeWidth={5} />
            <Fire x={960} y={780} s={0.45} k={0.6} />
          </Svg>
        </AbsoluteFill>
      </Cam>
      <Appear at={P(L, 'b04', 0.25)} out={A(L, 'b05', -6)}><Chip x={500} y={300} center text="wooden poles" color={T.gold} size={28} /></Appear>
      <Appear at={P(L, 'b04', 0.55)} out={A(L, 'b05', -6)}><Chip x={1420} y={300} center text="animal hides" color={T.gold} size={28} /></Appear>
      <Appear at={P(L, 'b04', 0.78)} out={A(L, 'b05', -6)}><Chip x={960} y={980} center text="weighed down with bones" color={T.gold} size={28} /></Appear>
      <Lower at={A(L, 'b05', 20)} out={B(L, 'b05')} kicker="Eastern Europe · later in the Ice Age" text="Huts framed with mammoth bones" color={T.gold} y={120} />
      <Statement text="The floor = the most important furniture" at={A(L, 'b06', 10)} y={150} size={60} hi={['floor']} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH2 bed: Border Cave grass beds on ash, Sibudu leaves
export const Bed: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const grass = ramp(f, P(L, 'b07', 0.35), P(L, 'b07', 0.7), easeOut); const ash = ramp(f, A(L, 'b08', 0), P(L, 'b08', 0.5), easeOut); const leaves = ramp(f, P(L, 'b09', 0.4), P(L, 'b09', 0.8), easeOut);
  const bugs = ramp(f, P(L, 'b08', 0.6), B(L, 'b08'));
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #3c2a1a, #0e0805 78%)'}}>
      <Cam d={d} z={[1.0, 1.08]}>
        <Svg>
          {/* soil cross-section */}
          <rect x={260} y={620} width={1400} height={300} rx={20} fill="#5a4026" stroke="#1b1410" strokeWidth={6} />
          {Array.from({length: 24}).map((_, i) => <circle key={i} cx={300 + (i * 61) % 1320} cy={700 + (i * 37) % 200} r={6 + (i % 4) * 3} fill="#6e5034" />)}
          <rect x={260} y={600 - 40 * ash} width={1400} height={40 * ash} fill="#9a9690" stroke="#1b1410" strokeWidth={ash > 0 ? 5 : 0} />
          <g opacity={grass}>{Array.from({length: 60}).map((_, i) => { const x = 280 + i * 23; const top = 600 - 40 * ash; return <path key={i} d={`M ${x} ${top} q ${10 + (i % 3) * 6} ${-40 * grass} ${30 + (i % 4) * 8} ${-70 * grass}`} stroke={i % 2 ? '#c9b46a' : '#a89a4e'} strokeWidth={7} fill="none" strokeLinecap="round" />; })}</g>
          <g opacity={leaves}>{Array.from({length: 22}).map((_, i) => { const x = 300 + i * 62; const y = 600 - 40 * ash - 60 - (i % 3) * 12; return <ellipse key={i} cx={x} cy={y} rx={34} ry={13} fill={i % 2 ? '#5a8a3a' : '#6c9a44'} stroke="#1b1410" strokeWidth={4} transform={`rotate(${(i * 37) % 60 - 30} ${x} ${y})`} />; })}</g>
          {/* crawling insects stopped by the ash */}
          {Array.from({length: 7}).map((_, i) => { const x = 230 + i * 220; const y = 940 - Math.min(300, (f - P(L, 'b08', 0.4)) * 3) * (i % 2 ? 1 : 0.8); const stop = Math.max(y, 610);
            return bugs > 0 ? <g key={i} opacity={bugs * (stop <= 612 ? 1 - ramp(f, B(L, 'b08', -20), B(L, 'b08')) : 1)}><ellipse cx={x} cy={stop + 40} rx={14} ry={9} fill="#2a1e14" /><circle cx={x + 14} cy={stop + 40} r={6} fill="#2a1e14" />
              {[-8, 0, 8].map((dx) => <line key={dx} x1={x + dx} y1={stop + 40} x2={x + dx - 4} y2={stop + 54} stroke="#2a1e14" strokeWidth={3} />)}</g> : null; })}
          {/* mosquitoes flying away from the leaves */}
          {leaves > 0.5 && Array.from({length: 6}).map((_, i) => { const t = (f - P(L, 'b09', 0.8)) * 4; const x = 400 + i * 220 + t * (i % 2 ? 1 : -1); const y = 420 - t * 0.6 + Math.sin(f / 3 + i) * 10;
            return <g key={i} opacity={clamp01(1 - t / 400)}><circle cx={x} cy={y} r={5} fill="#2a1e14" /><path d={`M ${x - 10} ${y - 8} L ${x} ${y} L ${x + 10} ${y - 8}`} stroke="#ddd" strokeWidth={2} fill="none" opacity={0.6} /></g>; })}
        </Svg>
      </Cam>
      <Lower at={A(L, 'b07', 10)} out={A(L, 'b09', -10)} kicker="Border Cave · South Africa" text="Grass beds ≈ 200,000 years old" y={120} />
      <Appear at={A(L, 'b08', 10)} out={A(L, 'b09', -10)}><Chip x={1500} y={540} center text="ASH LAYER" color="#d8d4ce" size={28} /></Appear>
      <Lower at={A(L, 'b09', 10)} kicker="Sibudu · South Africa" text="Bedding with insect-repelling leaves" y={120} color={T.green} />
      <Stamp x={1450} y={300} at={A(L, 'b10', 6)} text="BUILT-IN BUG SPRAY" color={T.green} size={46} rot={-6} />
      <Src at={A(L, 'b07', 20)} text="Wadley et al., Science 2020 · Wadley et al., Science 2011" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH2 sleep: together around the fire
export const Sleep: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const zzz = (x: number, y: number, k: number) => <g key={'z' + x}>{[0, 1, 2].map((i) => { const t = ((f + k * 20 + i * 30) % 90) / 90; return <text key={i} x={x + t * 40} y={y - t * 90} fill="#cfd8f0" opacity={Math.sin(t * Math.PI)} fontFamily={F.head} fontWeight={900} fontSize={30 + i * 6}>z</text>; })}</g>;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 60%, #4a2e18, #0c0705 75%)'}}>
      <Cam d={d} ks={[[0, 1.0, 0, 0], [A(L, 'b12', -10), 1.0, 0, 0], [A(L, 'b12', 30), 1.6, 300, -80], [d, 1.65, 310, -90]]}>
        <Svg><ellipse cx={960} cy={820} rx={900} ry={160} fill="#5a3c22" />
          {Array.from({length: 50}).map((_, i) => <path key={i} d={`M ${120 + (i * 37) % 1700} ${760 + (i * 23) % 120} q 20 -10 40 0`} stroke="#b89a5a" strokeWidth={4} fill="none" opacity={0.6} />)}
          <Fire x={960} y={830} s={0.5} k={0.45} />
        </Svg>
        <Lit k={0.7} warm={0.6}>
          <Lying x={560} y={800}><Person x={560} y={800} s={0.36} look={LOOK.oru} sleep mouth="flat" /></Lying>
          <Lying x={760} y={840}><Person x={760} y={840} s={0.24} look={LOOK.tali} sleep mouth="flat" /></Lying>
          <Lying x={1460} y={800}><Person x={1460} y={800} s={0.36} look={LOOK.neka} sleep mouth="smile" /></Lying>
          <Lying x={1760} y={830}><Person x={1760} y={830} s={0.32} look={LOOK.sena} sleep mouth="flat" /></Lying>
        </Lit>
        <Svg>
          <g opacity={0.92}><Blanket x={250} y={820} w={330} h={70} c="#7a5634" /><Blanket x={560} y={850} w={220} h={50} c="#8a6440" /><Blanket x={1150} y={820} w={330} h={70} c="#946a44" /><Blanket x={1480} y={846} w={300} h={64} c="#7a5634" /></g>
          <g transform="translate(1110,760) scale(0.28)"><BabyProp /></g>
          {zzz(300, 650, 0)}{zzz(1200, 650, 1)}{zzz(1540, 680, 2)}
        </Svg>
        <FireGlow x={960} y={760} r={800} k={0.8} />
      </Cam>
      <Big at={P(L, 'b11', 0.05)} out={B(L, 'b11')} y={130} text="Nobody slept alone" color={T.gold} size={86} />
      <Appear at={P(L, 'b12', 0.3)}><Chip x={960} y={140} center text="baby Bo, pressed against his mother" color={T.gold} size={30} /></Appear>
      <ReconTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH2 wake: the 2015 sleep study
const SITES: [string, LonLat][] = [['TANZANIA · Hadza', [35.2, -3.6]], ["NAMIBIA · San", [19.5, -19.5]], ['BOLIVIA · Tsimane', [-66.5, -14.5]]];
export const Wake: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const chartO = io(f, A(L, 'b16', -10), A(L, 'b18', -10)); const mapO = io(f, A(L, 'b15', -6), A(L, 'b16', -10));
  const endO = ramp(f, A(L, 'b19', -10), A(L, 'b19', 20));
  // chart: 18:00 → 09:00 (15 h) across 1300 px
  const X = (h: number) => 310 + ((h - 18 + 24) % 24) / 15 * 1300;
  const draw = ramp(f, A(L, 'b16', 0), P(L, 'b16', 0.8), easeOut);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #1a2440, #05070e 75%)'}}>
      <AbsoluteFill style={{opacity: io(f, 0, A(L, 'b15', -6))}}>
        <Steppe pal={PAL.predawn} stars={0.8} seed="wk" />
        <Statement text="What time do they wake up?" at={A(L, 'b13', 2)} y={330} size={80} />
        <Statement text="Not at sunrise." at={A(L, 'b14', 4)} y={470} size={64} color={T.gold} />
      </AbsoluteFill>
      {mapO > 0 && <AbsoluteFill style={{opacity: mapO}}>
        <FlatMap scale={300} focus={[-10, -10]} at={[960, 560]} lights={0} landColor={['#2a3550', '#1a2338']} ocean="#070c18">
          {(proj) => SITES.map(([n, p], i) => { const xy = proj(p); const t = ramp(f, P(L, 'b15', 0.55 + i * 0.12), P(L, 'b15', 0.6 + i * 0.12));
            return <g key={n} opacity={t}><circle cx={xy[0]} cy={xy[1]} r={12} fill={T.cyan} /><text x={xy[0] + 20} y={xy[1] + 8} fill="#fff" fontFamily={F.head} fontWeight={900} fontSize={26} style={{paintOrder: 'stroke'}} stroke="rgba(0,0,0,0.7)" strokeWidth={6}>{n}</text></g>; })}
        </FlatMap>
        <Lower at={A(L, 'b15', 10)} kicker="2015 study" text="Sleep trackers on 3 pre-industrial societies" color={T.cyan} y={110} />
      </AbsoluteFill>}
      {chartO > 0 && <AbsoluteFill style={{opacity: chartO}}>
        <Svg>
          <rect x={310} y={380} width={1300} height={360} rx={16} fill="rgba(255,255,255,0.04)" />
          {[18, 21, 0, 3, 6, 9].map((h) => <g key={h}><line x1={X(h)} y1={380} x2={X(h)} y2={760} stroke="rgba(255,255,255,0.12)" /><text x={X(h)} y={800} textAnchor="middle" fill="#a9b4c6" fontFamily={F.mono} fontSize={24}>{String(h).padStart(2, '0')}:00</text></g>)}
          {/* sunset & sunrise */}
          <g opacity={ramp(f, A(L, 'b16'), A(L, 'b16', 20))}><circle cx={X(18.5)} cy={360} r={18} fill="#ff9a5a" /><text x={X(18.5)} y={330} textAnchor="middle" fill="#ff9a5a" fontFamily={F.head} fontWeight={800} fontSize={20}>SUNSET</text>
            <circle cx={X(6.5)} cy={360} r={18} fill="#ffd27a" /><text x={X(6.5)} y={330} textAnchor="middle" fill="#ffd27a" fontFamily={F.head} fontWeight={800} fontSize={20}>SUNRISE</text></g>
          {/* temperature curve (simplified): falls through the night, lowest just before dawn */}
          <path d={Array.from({length: 61}).map((_, i) => { const h = 18 + i * 0.25; const temp = Math.cos(((h - 15) / 24) * 2 * Math.PI); const y = 470 + (1 - temp) * 110; return `${i === 0 ? 'M' : 'L'} ${X(h % 24)} ${y}`; }).join(' ')}
            fill="none" stroke={T.cyan} strokeWidth={5} strokeDasharray="2000" strokeDashoffset={2000 * (1 - draw)} />
          <text x={X(4)} y={720} fill={T.cyan} fontFamily={F.head} fontWeight={800} fontSize={22} opacity={draw}>COLDEST</text>
          {/* sleep bar */}
          <rect x={X(21.8)} y={600} width={(X(5.8) - X(21.8)) * ramp(f, P(L, 'b16', 0.2), P(L, 'b16', 0.6), easeOut)} height={56} rx={28} fill="url(#sleepG)" />
          <defs><linearGradient id="sleepG" x1="0" x2="1"><stop offset="0" stopColor="#6a5ad0" /><stop offset="1" stopColor="#a08aff" /></linearGradient></defs>
          <text x={X(1.8)} y={638} textAnchor="middle" fill="#fff" fontFamily={F.head} fontWeight={900} fontSize={28} opacity={ramp(f, P(L, 'b16', 0.6), P(L, 'b16', 0.7))}>ASLEEP</text>
          <g opacity={ramp(f, P(L, 'b16', 0.5), P(L, 'b16', 0.6))}><line x1={X(5.8)} y1={590} x2={X(5.8)} y2={540} stroke={T.gold} strokeWidth={4} /><text x={X(5.8)} y={530} textAnchor="middle" fill={T.gold} fontFamily={F.head} fontWeight={900} fontSize={24}>WAKE ↑ before sunrise</text></g>
        </Svg>
        <div style={{position: 'absolute', left: 310, top: 180, fontFamily: F.head, fontWeight: 900, fontSize: 56, color: T.text}}>A night in the study (simplified)</div>
        <div style={{position: 'absolute', left: 1100, top: 840, opacity: ramp(f, A(L, 'b17', 10), A(L, 'b17', 30)), fontFamily: F.head, fontWeight: 900, fontSize: 70, color: T.gold}}>≈ 6.5 h<span style={{fontSize: 28, color: '#c6d0de', marginLeft: 16}}>a night on average</span></div>
        <Appear at={P(L, 'b17', 0.75)}><Chip x={600} y={890} center text="a little more in winter" color={T.cyan} size={26} /></Appear>
        <Src text="Yetish et al., Current Biology 2015" />
      </AbsoluteFill>}
      <AbsoluteFill style={{opacity: io(f, A(L, 'b18', -10), A(L, 'b19', -10))}}>
        <Steppe pal={PAL.night} stars={1} milky={0.5} seed="wk2" />
        <Statement text="No word for INSOMNIA" at={A(L, 'b18', 30)} y={380} size={96} hi={['INSOMNIA']} />
        <Statement text="They didn't need one." at={P(L, 'b18', 0.75)} y={520} size={56} color="#c6d0de" />
        <Src text="Yetish et al. 2015 (San and Tsimane languages)" />
      </AbsoluteFill>
      {endO > 0 && <AbsoluteFill style={{opacity: endO}}>
        <Cam d={d - A(L, 'b19')} z={[1.0, 1.15]} origin="45% 80%">
          <Steppe pal={PAL.predawn} stars={0.6} seed="wk3"><Hut x={1400} y={760} s={0.7} dark={0.5} /><Fire x={860} y={860} s={0.7} k={0.3 + ramp(f, A(L, 'b19', 20), B(L, 'b19')) * 0.5} /></Steppe>
          <Lit k={0.6} warm={0.5}><Person x={1040} y={1060} s={0.44} look={LOOK.oru} pose="give" mouth="o" flip /></Lit>
          <FireGlow x={860} y={800} k={0.7} />
        </Cam>
      </AbsoluteFill>}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH3 embers: the first job of the morning
export const Embers: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const k = keys(f, [[0, 0.12], [A(L, 'c02', 20), 0.15], [P(L, 'c02', 0.5), 0.7], [B(L, 'c02'), 1]]);
  const blow = io(f, A(L, 'c02', 10), P(L, 'c02', 0.5));
  const uses = ['HEATER', 'STOVE', 'LIGHT', 'SECURITY'];
  return (
    <AbsoluteFill>
      <Cam d={d} ks={[[0, 1.3, 0, 120], [A(L, 'c03'), 1.0, 0, 0], [d, 1.04, 0, 0]]}>
        <Steppe pal={mixPal(PAL.predawn, PAL.dawn, ramp(f, 0, d))} seed="emb" stars={0.4}>
          <Hut x={1500} y={760} s={0.7} glow={0.3} />
          <Fire x={900} y={860} s={0.9} k={k} />
          {blow > 0 && Array.from({length: 8}).map((_, i) => { const t = ((f + i * 7) % 40) / 40; return <circle key={i} cx={1040 - t * 120} cy={760 + t * 60} r={6 * (1 - t)} fill="#fff" opacity={blow * 0.4 * (1 - t)} />; })}
        </Steppe>
        <Lit k={0.55 + 0.4 * k} warm={0.4}>
          <Person x={1130} y={1080} s={0.5} look={LOOK.oru} pose={f < P(L, 'c02', 0.5) ? 'give' : 'hold'} mouth={blow > 0.5 ? 'o' : 'smile'} flip />
        </Lit>
        <FireGlow x={900} y={780} k={k} r={800} />
        <Ember o={k} seed="emb" area={[700, 300, 1100, 860]} />
      </Cam>
      <Big at={A(L, 'c01', 4)} out={A(L, 'c02', 30)} y={130} text="Job #1: the fire" color={T.gold} size={90} />
      <Appear at={P(L, 'c02', 0.55)} out={A(L, 'c03', -10)}><Chip x={600} y={200} center text="keeping it alive > starting a new one" color={T.gold} size={28} /></Appear>
      {uses.map((u, i) => { const at = P(L, 'c03', 0.05 + i * 0.13); const t = ramp(f, at, at + 12, easeOutBack);
        return t > 0 ? <div key={u} style={{position: 'absolute', left: 330 + i * 420, top: 160, transform: `translate(-50%,0) scale(${t})`, fontFamily: F.head, fontWeight: 900, fontSize: 44, color: T.text, padding: '12px 26px', borderRadius: 14, background: 'rgba(30,16,6,0.6)', border: '2px solid rgba(255,170,80,0.6)'}}>{u}</div> : null; })}
      <Appear at={P(L, 'c03', 0.7)}><Chip x={960} y={290} center text="used by humans for hundreds of thousands of years" color={T.gold} size={26} /></Appear>
      <ReconTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH3 leftovers + marrow = Ice Age butter
export const Leftover: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const split = ramp(f, P(L, 'c05', 0.75), P(L, 'c05', 0.95), easeOutBack);
  const zoom = ramp(f, A(L, 'c06', -10), A(L, 'c06', 30));
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 55%, #6a4a2a, #1a0f07 78%)'}}>
      <Cam d={d} ks={[[0, 1.0, 0, 0], [A(L, 'c06'), 1.0, 0, 0], [A(L, 'c06', 40), 1.4, -100, -20], [d, 1.45, -110, -20]]}>
        <Svg>
          <ellipse cx={960} cy={640} rx={760} ry={300} fill="#8a6440" stroke="#1b1410" strokeWidth={8} />
          <ellipse cx={960} cy={640} rx={700} ry={260} fill="none" stroke="#a87e54" strokeWidth={6} strokeDasharray="20 16" />
          <g opacity={ramp(f, P(L, 'c05', 0.05), P(L, 'c05', 0.15))}><Meat x={600} y={600} s={1.4} rot={-10} /><text x={560} y={470} textAnchor="middle" fill="#fff3d6" fontFamily={F.head} fontWeight={900} fontSize={34}>ROASTED MEAT</text></g>
          <g opacity={ramp(f, P(L, 'c05', 0.4), P(L, 'c05', 0.5))}><Berries x={1000} y={700} s={1.6} n={12} /><text x={980} y={560} textAnchor="middle" fill="#fff3d6" fontFamily={F.head} fontWeight={900} fontSize={34}>DRIED BERRIES</text></g>
          <g opacity={ramp(f, P(L, 'c05', 0.62), P(L, 'c05', 0.72))}><MarrowBone x={1300} y={640} s={1.1} k={split} /><text x={1300} y={500} textAnchor="middle" fill="#fff3d6" fontFamily={F.head} fontWeight={900} fontSize={34}>BONE MARROW</text></g>
        </Svg>
      </Cam>
      <Big at={A(L, 'c04', 4)} out={A(L, 'c05', -2)} y={130} text="Breakfast = yesterday's leftovers" color={T.gold} size={70} />
      <div style={{position: 'absolute', left: 1180, top: 760, opacity: zoom}}>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 84, color: '#f2c060', textShadow: '0 4px 24px rgba(0,0,0,0.7)'}}>ICE AGE BUTTER</div>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 28, letterSpacing: 4, color: '#fff3d6'}}>FATTY · RICH · ENERGY</div>
      </div>
      <Appear at={P(L, 'c06', 0.6)}><Chip x={720} y={180} center text="bones split exactly where the marrow sits" color={T.gold} size={28} /></Appear>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH3 fridge: winter + sharing
export const Fridge: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const share = ramp(f, A(L, 'c09', -10), A(L, 'c09', 16));
  const fly = (i: number) => ramp(f, P(L, 'c09', 0.25 + i * 0.06), P(L, 'c09', 0.4 + i * 0.06), easeOut);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: 1 - share}}>
        <Cam d={d} z={[1.0, 1.1]}>
          <Steppe pal={mixPal(PAL.day, PAL.night, 0.15)} seed="fr" snowField={1} clouds={0.8}>
            {/* snow fridge pit */}
            <ellipse cx={760} cy={880} rx={260} ry={60} fill="#e6eef6" stroke="#1b1410" strokeWidth={6} />
            <ellipse cx={760} cy={880} rx={190} ry={38} fill="#5a6a7a" />
            <g opacity={ramp(f, A(L, 'c08', 0), A(L, 'c08', 20))}><Meat x={720} y={870} s={0.8} cooked={0} rot={8} /></g>
            <rect x={540} y={560} width={440} height={300} rx={24} fill="none" stroke="#fff" strokeWidth={5} strokeDasharray="16 12" opacity={ramp(f, P(L, 'c07', 0.6), P(L, 'c07', 0.8))} />
            {/* drying rack + smoke */}
            <g opacity={ramp(f, P(L, 'c08', 0.55), P(L, 'c08', 0.7))}>
              <line x1={1260} y1={880} x2={1300} y2={620} stroke="#1b1410" strokeWidth={14} /><line x1={1560} y1={880} x2={1520} y2={620} stroke="#1b1410" strokeWidth={14} /><line x1={1280} y1={640} x2={1540} y2={640} stroke="#6a4a2c" strokeWidth={12} />
              {[1320, 1390, 1460].map((x) => <rect key={x} x={x - 18} y={650} width={36} height={110} rx={10} fill="#7a2e1e" stroke="#1b1410" strokeWidth={5} />)}
              <Fire x={1410} y={890} s={0.35} k={0.5} />
              {Array.from({length: 6}).map((_, i) => { const t = ((f + i * 20) % 120) / 120; return <circle key={i} cx={1410 + Math.sin(f / 20 + i) * 30 + t * 40} cy={820 - t * 360} r={20 + t * 40} fill="#c8c8c8" opacity={(1 - t) * 0.35} />; })}
            </g>
          </Steppe>
        </Cam>
        <div style={{position: 'absolute', left: 560, top: 400, width: 400, textAlign: 'center', opacity: ramp(f, P(L, 'c07', 0.6), P(L, 'c07', 0.8)), fontFamily: F.head, fontWeight: 900, fontSize: 54, color: '#fff', textShadow: '0 3px 14px rgba(0,0,0,0.7)'}}>FRIDGE:<br /><span style={{color: T.cyan}}>WINTER</span></div>
        <NoChip x={960} y={160} text="SUPERMARKET" at={A(L, 'c07', 4)} strike={P(L, 'c07', 0.3)} out={A(L, 'c08', 0)} size={44} />
        <Appear at={A(L, 'c08', 10)}><Chip x={760} y={1000} center text="frozen in pits" color={T.cyan} size={28} /></Appear>
        <Appear at={P(L, 'c08', 0.65)}><Chip x={1410} y={1000} center text="dried & smoked" color={T.gold} size={28} /></Appear>
      </AbsoluteFill>
      {share > 0 && <AbsoluteFill style={{opacity: share}}>
        <Cam d={d - A(L, 'c09')} z={[1.0, 1.05]}>
          <Steppe pal={PAL.golden} seed="fr2" sun={[1700, 420, 30]}>
            <Beast kind="reindeer" x={960} y={890} s={0.6} dark={0.05} head={20} />
            {[[320, 760], [620, 720], [1300, 720], [1600, 760]].map(([x, y], i) => <Hut key={i} x={x} y={y} s={0.45} bones={i % 2 === 1} />)}
            {[[320, 760], [620, 720], [1300, 720], [1600, 760]].map(([x, y], i) => { const t = fly(i); const mx = 960 + (x - 960) * t; const my = 820 + (y - 120 - 820) * t - Math.sin(t * Math.PI) * 160;
              return t > 0 && t < 1 ? <Meat key={'m' + i} x={mx} y={my} s={0.5} rot={f * 4} /> : t >= 1 ? <Meat key={'m' + i} x={x + 70} y={y + 30} s={0.4} /> : null; })}
          </Steppe>
        </Cam>
        <Statement text="Store the meat in your neighbors' stomachs" at={P(L, 'c09', 0.35)} y={130} size={60} hi={["neighbors'", 'stomachs']} />
        <Appear at={P(L, 'c09', 0.78)}><Chip x={960} y={300} center text="tomorrow, they share with you" color={T.green} size={30} /></Appear>
      </AbsoluteFill>}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH3 menu + honey + honeyguide
const MENU = ['Plants', 'Roots', 'Nuts', 'Seeds', 'Mushrooms', "Birds' eggs", 'Fish', 'Shellfish', 'Insects', 'Honey'];
export const Menu: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const honey = ramp(f, A(L, 'c12', -6), A(L, 'c12', 20));
  const guide = ramp(f, A(L, 'c13', -10), A(L, 'c13', 16));
  const bp = ramp(f, P(L, 'c13', 0.2), P(L, 'c13', 0.6));
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, #4a3420, #120a05 80%)'}}>
      <AbsoluteFill style={{opacity: 1 - guide}}>
        <div style={{position: 'absolute', left: 560, top: 120, width: 800, height: 840, borderRadius: 24, background: 'linear-gradient(180deg,#7a5634,#5a3e24)', border: '6px solid #2a1a0e', boxShadow: '0 30px 60px rgba(0,0,0,0.6)'}}>
          <div style={{textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 56, color: '#f6e6c4', marginTop: 28, letterSpacing: 6}}>ICE AGE MENU</div>
          <div style={{width: 500, height: 3, background: '#f2b84b', margin: '14px auto 20px', opacity: 0.7}} />
          {MENU.map((m, i) => { const at = i === 9 ? P(L, 'c11', 0.9) : P(L, 'c11', 0.04 + i * 0.095); const t = ramp(f, at, at + 10, easeOut); const isH = i === 9;
            return <div key={m} style={{display: 'flex', justifyContent: 'space-between', padding: '0 90px', marginBottom: 6, opacity: t, transform: `translateX(${(1 - t) * -30}px) scale(${isH ? 1 + honey * 0.25 : 1})`, transformOrigin: '50% 50%',
              fontFamily: F.head, fontWeight: isH ? 900 : 700, fontSize: 40, color: isH ? '#f2b630' : '#f6e6c4'}}><span>{m}</span><span style={{opacity: 0.4}}>· · ·</span></div>; })}
        </div>
        <NoChip x={960} y={80} text="JUST STEAK" at={A(L, 'c10', 4)} strike={P(L, 'c10', 0.6)} out={A(L, 'c11', 10)} size={36} />
        {honey > 0 && <div style={{position: 'absolute', left: 1400, top: 760, opacity: honey, transform: `rotate(-8deg) scale(${0.8 + 0.2 * honey})`, padding: '16px 26px', borderRadius: 16, background: '#f2b630', fontFamily: F.head, fontWeight: 900, fontSize: 34, color: '#2a1a0e'}}>HADZA FAVORITE #1</div>}
        <Src at={A(L, 'c12')} text="Berbesque &amp; Marlowe 2009, Hadza food preferences" />
      </AbsoluteFill>
      {guide > 0 && <AbsoluteFill style={{opacity: guide}}>
        <Cam d={d - A(L, 'c13')} z={[1.0, 1.06]}>
          <Steppe pal={PAL.day} seed="hg" sun={[300, 200, 30]}>
            <Tree x={1500} y={860} s={1.4} />
            <Hive x={1530} y={520} s={1.1} open={ramp(f, B(L, 'c13', -60), B(L, 'c13', -20))} />
            <Bird x={300 + bp * 1100} y={420 + Math.sin(bp * 12) * 40 - bp * 40} s={1.6} c="#8a7a5a" />
          </Steppe>
          <Person x={500 + bp * 650} y={1040} s={0.44} look={LOOK.hunter1} pose="point" seed={2} />
          <Person x={320 + bp * 650} y={1040} s={0.42} look={LOOK.woman2} pose="hold" prop={<BasketProp fill={0} />} seed={3} />
        </Cam>
        <Lower at={A(L, 'c13', 20)} kicker="The honeyguide bird" text="Leads people to bees' nests" y={110} color={T.gold} />
        <Appear at={P(L, 'c13', 0.7)}><Chip x={560} y={330} center text="PEOPLE → HONEY" color={T.gold} size={30} /></Appear>
        <Appear at={P(L, 'c13', 0.85)}><Chip x={560} y={410} center text="BIRD → WAX" color={T.green} size={30} /></Appear>
        <Statement text="Older than any farm" at={A(L, 'c14', 30)} y={880} size={60} hi={['farm']} />
        <Src text="Wood et al. 2014; Spottiswoode et al. 2016" />
      </AbsoluteFill>}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH3 plan: talking, no bosses, the camp splits
export const Plan: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const split = ramp(f, A(L, 'c18', 10), B(L, 'c18', -10));
  const bubble = (x: number, y: number, at: number, out: number, icon: React.ReactNode) => { const t = io(f, at, out); return t > 0 ? <g opacity={t} transform={`translate(${x},${y}) scale(${0.7 + 0.3 * ramp(f, at, at + 10, easeOutBack)})`}>
    <path d="M -110 -70 Q -110 -130 0 -130 Q 110 -130 110 -70 Q 110 -10 0 -10 L -20 30 L -30 -14 Q -110 -20 -110 -70 Z" fill="#f6efe0" stroke="#1b1410" strokeWidth={6} />{icon}</g> : null; };
  return (
    <AbsoluteFill>
      <Cam d={d} ks={[[0, 1.1, 0, 30], [A(L, 'c18'), 1.0, 0, 0], [d, 0.95, 0, 0]]}>
        <Steppe pal={PAL.dawn} seed="pl" sun={[1650, 560, 36]}>
          <Hut x={240} y={760} s={0.55} /><Hut x={1720} y={760} s={0.5} bones />
          <Fire x={960} y={880} s={0.45} k={0.5} />
          {bubble(560, 560, P(L, 'c16', 0.0), P(L, 'c16', 0.5), <g transform="translate(0,-60) scale(0.32)"><Beast kind="reindeer" x={0} y={120} s={1} /></g>)}
          {bubble(1000, 500, P(L, 'c16', 0.35), P(L, 'c16', 0.85), <Berries x={10} y={-50} s={1} n={8} />)}
          {bubble(1400, 560, P(L, 'c16', 0.65), B(L, 'c16', 20), <g transform="translate(0,-75)"><ellipse cx={0} cy={0} rx={50} ry={24} fill="#9aa6b6" /><ellipse cx={-26} cy={-10} rx={30} ry={22} fill="#9aa6b6" />{[-30, 0, 30].map((x) => <text key={x} x={x} y={40} textAnchor="middle" fontSize={22} fill="#5a7aa0">*</text>)}</g>)}
        </Steppe>
        {[[380, LOOK.hunter1, 'point'], [560, LOOK.oru, 'hips'], [760, LOOK.woman2, 'wave'], [1180, LOOK.neka, 'hold'], [1380, LOOK.sena, 'point'], [1560, LOOK.hunter2, 'down']].map(([x, lk, ps], i) => {
          const grp = i < 2 || i === 5 ? -1 : i === 3 || i === 4 ? 1 : 0; const dx = grp * split * 700;
          return <Person key={i} x={(x as number) + dx} y={1030} s={0.4} look={lk as any} pose={ps as any} flip={(x as number) > 960} talk={f > A(L, 'c16') && f < B(L, 'c17') && ((Math.floor(f / 40) + i) % 3 === 0)} seed={i}
            prop={ps === 'hold' ? <BabyProp /> : undefined} />; })}
      </Cam>
      <Statement text="No bosses here." at={A(L, 'c17', 4)} out={B(L, 'c17', 10)} y={140} size={80} hi={['bosses']} />
      <Appear at={P(L, 'c17', 0.55)} out={B(L, 'c17', 10)}><Chip x={960} y={270} center text="too bossy? → teased or ignored" color={T.gold} size={30} /></Appear>
      {[['HUNT', 300, T.red], ['STAY AT CAMP', 960, T.gold], ['GATHER', 1620, T.green]].map(([t, x, c], i) => <Appear key={t as string} at={P(L, 'c18', 0.3 + i * 0.2)}><Chip x={x as number} y={200} center text={t as string} color={c as string} size={40} /></Appear>)}
      <ReconTag />
    </AbsoluteFill>
  );
};

export const SCENES1 = {camp: Camp, hut: HutScene, bed: Bed, sleep: Sleep, wake: Wake, embers: Embers, leftover: Leftover, fridge: Fridge, menu: Menu, plan: Plan};
