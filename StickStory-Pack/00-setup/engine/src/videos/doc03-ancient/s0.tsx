// Cold open + chapter 1 (waking up 30,000 years ago: the world, us, the clues, the family).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {T, F, ramp, keys, easeOut, clamp01} from '../../doc/lib';
import {Cam, Appear, Chip, Statement} from '../../doc/kit';
import {FlatMap, LonLat} from '../../doc/Globe';
import {Person} from '../../doc/Person';
import {Steppe, PAL, mixPal, Fire, FireGlow, NightGrade, Hut, Beast, LOOK, BabyProp, SpearProp, StickProp, Svg, ReconTag, Ember, Flint, Beads, HandStencil, Footprint} from '../../doc/ice';
import {SP, A, B, P, Big, Lower, Src, io, Lit, NoChip, Card, NameTag} from './common';

// ---------------------------------------------------------------- COLD 1: rewind 30,000 years
export const Cold1: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const yrs = Math.round(30000 * ramp(f, A(L, 'k01', 20), A(L, 'k01', 110), (x) => 1 - Math.pow(1 - x, 3)));
  const sky = ramp(f, 0, d);
  return (
    <AbsoluteFill>
      <Cam d={d} z={[1.12, 1.0]} y={[30, 0]}>
        <Steppe pal={mixPal(PAL.night, PAL.predawn, sky)} stars={1 - sky * 0.6} seed="c1" clouds={0.3}>
          <Hut x={1380} y={760} s={0.75} glow={0.5} dark={0.6} />
          <Fire x={1080} y={800} s={0.55} k={0.35} />
        </Steppe>
        <NightGrade o={0.45} lights={[[1080, 760, 520]]} />
      </Cam>
      <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center', opacity: io(f, A(L, 'k01', 10), A(L, 'k02', -20))}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 26, letterSpacing: 10, color: T.gold}}>REWINDING</div>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 150, color: T.text, letterSpacing: -2, fontVariantNumeric: 'tabular-nums', textShadow: '0 0 40px rgba(242,184,75,0.4)'}}>{yrs.toLocaleString('en-US')}</div>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 30, letterSpacing: 8, color: '#f3e4c4'}}>YEARS AGO</div>
      </div>
      <NoChip x={560} y={340} text="ALARM CLOCK" at={P(L, 'k02', 0.05)} strike={P(L, 'k02', 0.2)} />
      <NoChip x={1360} y={340} text="PHONE" at={P(L, 'k02', 0.3)} strike={P(L, 'k02', 0.42)} />
      <NoChip x={620} y={500} text="ELECTRICITY" at={P(L, 'k02', 0.48)} strike={P(L, 'k02', 0.66)} />
      <NoChip x={1300} y={500} text="JOB" at={P(L, 'k02', 0.72)} strike={P(L, 'k02', 0.86)} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- COLD 2: no fridge, no thermostat, darkness
export const Cold2: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const dark = ramp(f, A(L, 'k04', 10), B(L, 'k04', 10));
  const pal = mixPal(PAL.dawn, PAL.dusk, ramp(f, 0, A(L, 'k04')));
  const shiver = Math.sin(f * 1.7) * 3 * (1 - dark);
  return (
    <AbsoluteFill>
      <Cam d={d} z={[1.0, 1.14]} origin="50% 70%">
        <Steppe pal={mixPal(pal, PAL.night, dark)} seed="c2" sun={[1500, 560 + dark * 200, 34]} stars={dark} snowField={0.6}>
          <Hut x={420} y={780} s={0.8} dark={dark * 0.7} />
        </Steppe>
        <Lit k={1 - dark * 0.8}>
          <div style={{transform: `translateX(${shiver}px)`}}><Person x={960} y={1010} s={0.46} look={LOOK.neka} pose="hold" mouth="flat" brow="worry" prop={<BabyProp />} /></div>
        </Lit>
        <NightGrade o={dark * 0.85} />
      </Cam>
      <NoChip x={420} y={260} text="REFRIGERATOR" at={P(L, 'k03', 0.05)} strike={P(L, 'k03', 0.32)} out={A(L, 'k04', -6)} />
      <NoChip x={1480} y={260} text="THERMOSTAT" at={P(L, 'k03', 0.55)} strike={P(L, 'k03', 0.82)} out={A(L, 'k04', -6)} />
      <Appear at={P(L, 'k03', 0.6)} out={A(L, 'k04', -6)}><Chip x={1480} y={360} center text="an Ice Age winter" color={T.cyan} size={26} /></Appear>
      <Svg o={ramp(f, B(L, 'k04', -10), B(L, 'k04', 20))}>
        {[[380, 820], [1560, 760], [1250, 880]].map(([x, y], i) => <g key={i} opacity={0.6 + 0.4 * Math.sin(f / 9 + i)}><circle cx={x} cy={y} r={6} fill="#ffe08a" /><circle cx={x + 26} cy={y} r={6} fill="#ffe08a" /></g>)}
      </Svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- COLD 3: more free time than you'd expect
export const Cold3: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const night = ramp(f, A(L, 'k07', -20), A(L, 'k07', 30));
  const words = ['LAUGHED', 'PLAYED', 'MADE ART', 'FELL IN LOVE', 'TOLD STORIES'];
  return (
    <AbsoluteFill>
      <Cam d={d} ks={[[0, 1.05, 0, 0], [A(L, 'k07'), 1.0, 0, 0], [d, 1.1, -40, 10]]}>
        <Steppe pal={mixPal(PAL.golden, PAL.dusk, night)} sun={[300, 520 + night * 160, 38]} seed="c3" stars={night * 0.6}>
          <Hut x={300} y={770} s={0.7} glow={night} />
          <Hut x={1650} y={760} s={0.6} bones glow={night * 0.6} />
          <Fire x={960} y={880} s={0.85} k={0.5 + night * 0.5} />
        </Steppe>
        <Lit k={1 - night * 0.25}>
          <Person x={640} y={1040} s={0.42} look={LOOK.oru} pose="wave" mouth="grin" seed={1} />
          <Person x={800} y={1050} s={0.27} look={LOOK.tali} pose="wave" mouth="grin" seed={2} />
          <Person x={1170} y={1040} s={0.42} look={LOOK.neka} pose="hold" prop={<BabyProp />} mouth="smile" seed={3} />
          <Person x={1380} y={1040} s={0.38} look={LOOK.sena} pose="point" mouth="o" flip seed={4} />
        </Lit>
        {night > 0 && <FireGlow x={960} y={820} k={night} r={760} />}
      </Cam>
      <Big at={P(L, 'k06', 0.45)} out={B(L, 'k06', -4)} y={140} text="More free time" sub="than you'd expect" color={T.gold} size={96} />
      <Ember o={night} seed="c3e" area={[700, 300, 1220, 880]} />
      {words.map((w, i) => { const at = P(L, 'k07', 0.05 + i * 0.17); const t = io(f, at, B(L, 'k07', 30));
        return t > 0 ? <div key={w} style={{position: 'absolute', top: 120 + (i % 2) * 70, left: 200 + i * 330, transform: `translate(-50%,0) scale(${0.7 + 0.3 * ramp(f, at, at + 10, easeOut)})`, opacity: t,
          fontFamily: F.head, fontWeight: 900, fontSize: 46, color: T.text, textShadow: '0 0 30px rgba(255,150,60,0.7), 0 3px 12px rgba(0,0,0,0.8)'}}>{w}</div> : null; })}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- COLD 4: title – one whole day
export const Cold4: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const dayP = ramp(f, A(L, 'k09', 10), B(L, 'k09', -10));
  const ang = Math.PI * (1 - dayP); const sx = 960 + Math.cos(ang) * 620; const sy = 700 - Math.sin(ang) * 460;
  const pal = dayP < 0.5 ? mixPal(PAL.dawn, PAL.day, dayP * 2) : mixPal(PAL.day, PAL.dusk, (dayP - 0.5) * 2);
  const end = ramp(f, A(L, 'k10', -6), A(L, 'k10', 20));
  return (
    <AbsoluteFill>
      <Cam d={d} z={[1.0, 1.08]}>
        <Steppe pal={mixPal(dayP > 0 ? pal : PAL.dawn, PAL.night, end * 0.6)} sun={[sx, sy, 40]} seed="c4" stars={end * 0.5}>
          <Hut x={760} y={780} s={0.55} glow={end} />
          <Hut x={1180} y={770} s={0.5} bones glow={end * 0.7} />
          <Fire x={970} y={820} s={0.5} k={0.4 + end * 0.6} />
        </Steppe>
      </Cam>
      <Svg o={io(f, A(L, 'k09', 0), B(L, 'k09', 10))}>
        <path d="M 340 700 A 620 460 0 0 1 1580 700" fill="none" stroke="rgba(255,240,200,0.4)" strokeWidth={3} strokeDasharray="8 12" />
        {[['WAKE', 0.02], ['FOOD', 0.25], ['WORK & PLAY', 0.5], ['FIRE', 0.75], ['SLEEP', 0.98]].map(([t, p], i) => { const a = Math.PI * (1 - (p as number)); const x = 960 + Math.cos(a) * 620, y = 700 - Math.sin(a) * 460;
          return <g key={i} opacity={ramp(f, A(L, 'k09', 10) + (p as number) * (B(L, 'k09') - A(L, 'k09') - 20), A(L, 'k09', 24) + (p as number) * (B(L, 'k09') - A(L, 'k09') - 20))}>
            <circle cx={x} cy={y} r={9} fill={T.gold} /><text x={x} y={y - 24} textAnchor="middle" fill="#fff" fontFamily={F.head} fontWeight={900} fontSize={26} letterSpacing={3} style={{paintOrder: 'stroke'}} stroke="rgba(0,0,0,0.6)" strokeWidth={6}>{t}</text></g>; })}
      </Svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 210, textAlign: 'center', opacity: io(f, A(L, 'k08', 6), A(L, 'k09', -4))}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 26, letterSpacing: 10, color: T.gold, marginBottom: 18}}>BEFORE CIVILIZATION</div>
        <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 84, color: T.text, lineHeight: 1.05, textShadow: '0 4px 30px rgba(0,0,0,0.7)', transform: `scale(${1 + f * 0.0004})`}}>What did ancient humans<br />actually do all day?</div>
      </div>
      <Statement text="How do WE spend our days?" at={A(L, 'k10', 30)} y={230} size={76} hi={['WE']} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH1 world: Ice Age map → steppe parade
const ICE: LonLat[] = [[-11, 53], [-8, 57], [-3, 59.5], [4, 61.5], [8, 64], [12, 68], [18, 71.5], [28, 71.5], [38, 69.5], [45, 66.5], [44, 63], [36, 60], [30, 57], [24, 54.5], [16, 53], [9, 54], [2, 52.5], [-5, 51.5]];
const STEPPE: LonLat[] = [[-4, 50], [10, 51], [25, 52], [40, 55], [60, 57], [80, 58], [100, 60], [120, 62], [140, 65], [140, 55], [120, 50], [100, 47], [80, 45], [60, 44], [40, 45], [25, 45], [10, 46], [-4, 46]];
export const World: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const map = 1 - ramp(f, A(L, 'a03', -20), A(L, 'a03', 6));
  const zoom = keys(f, [[0, 420], [A(L, 'a02'), 520], [A(L, 'a03'), 700]]);
  const ice = ramp(f, P(L, 'a02', 0.05), P(L, 'a02', 0.3), easeOut); const stp = ramp(f, P(L, 'a02', 0.6), P(L, 'a02', 0.85), easeOut);
  const parade = (k: string, x0: number, y: number, s: number, at: number, dark = 0, run = false) => {
    const x = x0 + (f - at) * (run ? 4.5 : 1.6); const o = ramp(f, at - 10, at + 14); return o > 0 ? <g key={k + x0} opacity={o}><Beast kind={k as any} x={x} y={y} s={s} walk={1} run={run} dark={dark} seed={x0} /></g> : null; };
  return (
    <AbsoluteFill>
      {map < 1 && <AbsoluteFill>
        <Cam d={d} z={[1.0, 1.06]}>
          <Steppe pal={PAL.day} seed="w1" snowField={0.4}>
            {parade('mammoth', 160, 790, 0.75, A(L, 'a03', -20))}{parade('mammoth', -80, 775, 0.52, A(L, 'a03', -20))}
            {parade('rhino', 620, 830, 0.6, P(L, 'a03', 0.08))}{parade('reindeer', 1020, 800, 0.6, P(L, 'a03', 0.2))}{parade('reindeer', 1180, 790, 0.5, P(L, 'a03', 0.22))}
            {parade('horse', 1420, 830, 0.62, P(L, 'a03', 0.32))}{parade('bison', 380, 900, 0.62, P(L, 'a03', 0.42))}
            {parade('lion', -200, 1030, 0.85, P(L, 'a03', 0.62), 0, true)}{parade('hyena', -150, 970, 0.7, P(L, 'a03', 0.76), 0, true)}{parade('wolf', -120, 1060, 0.66, P(L, 'a03', 0.86), 0, true)}{parade('wolf', -300, 1045, 0.6, P(L, 'a03', 0.88), 0, true)}
          </Steppe>
        </Cam>
        {[['WOOLLY MAMMOTH', 0.0], ['WOOLLY RHINO', 0.08], ['REINDEER', 0.2], ['WILD HORSE', 0.32], ['BISON', 0.42], ['CAVE LION', 0.62], ['CAVE HYENA', 0.76], ['WOLF', 0.86]].map(([t, p]) =>
          <Appear key={t as string} at={P(L, 'a03', p as number) + 6} out={P(L, 'a03', (p as number) + 0.12)}><Chip x={960} y={150} center text={t as string} color={(p as number) >= 0.6 ? T.red : T.gold} size={34} /></Appear>)}
      </AbsoluteFill>}
      <AbsoluteFill style={{opacity: map, background: '#05080f'}}>
        <FlatMap scale={zoom} focus={[45, 55]} at={[960, 600]} lights={0} landColor={['#4a4636', '#2e2c22']} ocean="#0b1624">
          {(proj) => {
            const pth = (pts: LonLat[]) => 'M ' + pts.map((p) => proj(p).map((v) => v.toFixed(1)).join(',')).join(' L ') + ' Z';
            const ic = proj([20, 66]); const st = proj([70, 52]);
            return <g>
              <path d={pth(STEPPE)} fill="rgba(214,180,100,0.45)" opacity={stp} stroke="rgba(242,200,110,0.8)" strokeWidth={2} strokeDasharray="6 8" />
              <path d={pth(ICE)} fill="#eef4fb" opacity={ice * 0.92} stroke="#ffffff" strokeWidth={2} />
              <text x={ic[0]} y={ic[1]} textAnchor="middle" fill="#2a4a6a" opacity={ice} fontFamily={F.head} fontWeight={900} fontSize={28} letterSpacing={3}>ICE SHEET</text>
              <text x={st[0]} y={st[1]} textAnchor="middle" fill="#fff3d6" opacity={stp} fontFamily={F.head} fontWeight={900} fontSize={30} letterSpacing={4} style={{paintOrder: 'stroke'}} stroke="rgba(0,0,0,0.6)" strokeWidth={6}>MAMMOTH STEPPE</text>
            </g>;
          }}
        </FlatMap>
        <Big at={A(L, 'a01', 40)} out={A(L, 'a02', -4)} y={760} text="30,000 years ago" sub="the last ice age" color={T.cyan} size={90} />
        <Appear at={P(L, 'a02', 0.35)} out={A(L, 'a03', -20)}><Chip x={960} y={900} center text="sea levels much lower than today" color={T.cyan} size={28} /></Appear>
        <div style={{position: 'absolute', left: 72, top: 1012, opacity: 0.6 * ice, fontFamily: F.body, fontSize: 18, color: T.muted}}>Ice extent approximate</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH1 us: not cavemen – Homo sapiens
export const Us: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const myth = 1 - ramp(f, P(L, 'a04', 0.45), P(L, 'a04', 0.6));
  const kid = ramp(f, P(L, 'a05', 0.35), P(L, 'a05', 0.5));
  const pop = ramp(f, A(L, 'a06', -10), A(L, 'a06', 14));
  return (
    <AbsoluteFill>
      <Cam d={d} z={[1.0, 1.05]}>
        <Steppe pal={PAL.day} seed="us" clouds={0.4} />
      </Cam>
      {pop < 1 && <AbsoluteFill style={{opacity: 1 - pop}}>
        {/* stereotype caveman silhouette */}
        <div style={{opacity: myth * (1 - kid), filter: 'grayscale(1) brightness(0.45)'}}>
          <Person x={560} y={1000} s={0.48} look={{...LOOK.hunter1, hair: 'curly', beard: true}} pose="give" mouth="frown" prop={<g transform="rotate(30)"><ellipse cx={0} cy={-300} rx={70} ry={130} fill="#6a5a4a" stroke="#141414" strokeWidth={10} /><rect x={-20} y={-200} width={40} height={500} rx={20} fill="#6a5a4a" stroke="#141414" strokeWidth={10} /></g>} />
        </div>
        <Svg o={io(f, P(L, 'a04', 0.2), P(L, 'a04', 0.6))}><path d={`M 380 420 L ${380 + 380 * ramp(f, P(L, 'a04', 0.2), P(L, 'a04', 0.3))} ${420 + 540 * ramp(f, P(L, 'a04', 0.2), P(L, 'a04', 0.3))}`} stroke={T.red} strokeWidth={22} strokeLinecap="round" /><path d={`M 760 420 L ${760 - 380 * ramp(f, P(L, 'a04', 0.3), P(L, 'a04', 0.4))} ${420 + 540 * ramp(f, P(L, 'a04', 0.3), P(L, 'a04', 0.4))}`} stroke={T.red} strokeWidth={22} strokeLinecap="round" /></Svg>
        <Appear at={P(L, 'a04', 0.05)} out={P(L, 'a04', 0.5)}><Chip x={560} y={300} center text="“CAVEMEN WITH CLUBS”" color={T.red} size={30} /></Appear>
        {/* the real person */}
        <div style={{opacity: ramp(f, P(L, 'a04', 0.5), P(L, 'a04', 0.65)) * (1 - kid)}}>
          <Person x={1200} y={1000} s={0.5} look={LOOK.oru} pose="hips" mouth="smile" />
          <NameTag x={1200} y={430} at={P(L, 'a04', 0.62)} out={P(L, 'a05', 0.3)} name="Homo sapiens" sub="our species" />
        </div>
        {/* baby → modern careers */}
        <div style={{opacity: kid}}>
          <Person x={420} y={1000} s={0.42} look={LOOK.neka} pose="hold" prop={<BabyProp />} />
          {[['DOCTOR', {outfit: 'scrubs', top: '#3fb3a8', hair: 'short', hairColor: '#3a2418', skin: '#c98e64'}, 'hold'], ['GAMER', {top: '#6b4fd0', hair: 'cap', accent: '#ff6a3a', skin: '#c98e64'}, 'type'], ['YOUTUBER', {top: '#e04a5a', hair: 'curly', hairColor: '#3a2418', skin: '#c98e64'}, 'phone']].map(([t, lk, ps], i) => {
            const at = P(L, 'a05', 0.55 + i * 0.13);
            return <div key={t as string} style={{opacity: ramp(f, at, at + 12)}}><Person x={900 + i * 340} y={1000} s={0.4} look={lk as any} pose={ps as any} seed={i} mouth="grin" />
              <Appear at={at + 4}><Chip x={900 + i * 340} y={500} center text={t as string} color={T.gold} size={26} /></Appear></div>; })}
          <Svg o={ramp(f, P(L, 'a05', 0.5), P(L, 'a05', 0.58))}><path d="M 600 760 Q 680 700 760 760" fill="none" stroke={T.gold} strokeWidth={6} markerEnd="" /><path d="M 750 744 L 764 762 L 742 768" fill="none" stroke={T.gold} strokeWidth={6} /></Svg>
          <Big at={P(L, 'a05', 0.1)} out={P(L, 'a05', 0.5)} y={150} text="Same body. Same brain." color={T.gold} size={80} />
        </div>
      </AbsoluteFill>}
      {pop > 0 && <AbsoluteFill style={{opacity: pop, background: '#05080f'}}>
        <FlatMap scale={300} focus={[40, 20]} at={[960, 560]} lights={0} landColor={['#4a4636', '#2e2c22']} ocean="#0b1624">
          {(proj) => Array.from({length: 46}).map((_, i) => { const lon = -10 + ((i * 47) % 150); const lat = -30 + ((i * 29) % 85); const p = proj([lon, lat]); const t = ramp(f, A(L, 'a06', 10 + i * 2), A(L, 'a06', 24 + i * 2));
            return <circle key={i} cx={p[0]} cy={p[1]} r={4} fill="#ffcf7a" opacity={t * (0.5 + 0.5 * Math.sin(f / 10 + i))} />; })}
        </FlatMap>
        <Big at={A(L, 'a06', 10)} y={130} text="A few million people" sub="on the whole planet (estimate)" color={T.gold} size={82} />
        <NoChip x={600} y={900} text="CITIES" at={P(L, 'a06', 0.45)} strike={P(L, 'a06', 0.5)} size={32} />
        <NoChip x={960} y={900} text="FARMS" at={P(L, 'a06', 0.52)} strike={P(L, 'a06', 0.57)} size={32} />
        <NoChip x={1320} y={900} text="WRITING" at={P(L, 'a06', 0.6)} strike={P(L, 'a06', 0.65)} size={32} />
      </AbsoluteFill>}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH1 clues: three kinds of evidence
const PEOPLE_TODAY: [string, LonLat, string][] = [['HADZA', [35.2, -3.6], 'Tanzania'], ["JU/'HOANSI", [20.5, -19.5], 'Kalahari'], ['AGTA', [122, 16.5], 'Philippines']];
export const Clues: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const mapO = ramp(f, A(L, 'a11', -10), A(L, 'a11', 16));
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #3a2a1c, #120b06 75%)'}}>
      {/* blank diary */}
      <AbsoluteFill style={{opacity: io(f, 0, A(L, 'a08', -10))}}>
        <div style={{position: 'absolute', left: 660, top: 260, width: 600, height: 520, background: '#efe2c4', borderRadius: 10, boxShadow: '0 30px 60px rgba(0,0,0,0.5)', transform: `rotate(-3deg) scale(${1 + f * 0.0006})`}}>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 34, color: '#6a4a2a', padding: 36, letterSpacing: 3}}>DIARY · 28,000 BC</div>
          {Array.from({length: 8}).map((_, i) => <div key={i} style={{margin: '0 36px 30px', height: 2, background: 'rgba(106,74,42,0.25)'}} />)}
        </div>
        <Big at={P(L, 'a07', 0.55)} y={850} text="Nobody wrote a diary." color={T.gold} size={60} />
      </AbsoluteFill>
      {/* three clue cards */}
      <AbsoluteFill style={{opacity: 1 - mapO}}>
        <Big at={A(L, 'a08', 4)} out={A(L, 'a09', -6)} y={440} text="3 kinds of clues" color={T.gold} size={90} />
        <Card x={130} y={250} w={520} h={520} at={A(L, 'a09')} kicker="Clue 1" title="What they left behind" color={T.gold}>
          <svg width="460" height="300" viewBox="0 0 460 300">
            <Fire x={90} y={130} s={0.35} k={0.6} /><Flint x={250} y={110} s={0.55} flakes={1} />
            <g transform="translate(380,110)"><rect x={-60} y={-14} width={120} height={28} rx={14} fill="#efe4cc" stroke="#1b1410" strokeWidth={5} /><circle cx={-60} cy={-10} r={16} fill="#efe4cc" stroke="#1b1410" strokeWidth={5} /><circle cx={60} cy={10} r={16} fill="#efe4cc" stroke="#1b1410" strokeWidth={5} /></g>
            <Beads x={40} y={220} w={180} n={12} sag={20} /><HandStencil x={350} y={280} s={0.5} wall="#2a1c12" />
          </svg>
        </Card>
        <Card x={700} y={250} w={520} h={520} at={A(L, 'a10')} kicker="Clue 2" title="Their bodies" color={T.cyan}>
          <svg width="460" height="300" viewBox="0 0 460 300">
            <g transform="translate(150,150)" stroke="#1b1410" strokeWidth={5}>
              <path d="M -70 -10 Q -80 -110 0 -115 Q 80 -110 70 -10 Q 60 30 40 40 L 40 70 L -40 70 L -40 40 Q -60 30 -70 -10 Z" fill="#ece2cc" />
              <ellipse cx={-30} cy={-30} rx={20} ry={24} fill="#2a1e14" /><ellipse cx={30} cy={-30} rx={20} ry={24} fill="#2a1e14" />
              {[-24, -8, 8, 24].map((x) => <rect key={x} x={x - 7} y={48} width={14} height={20} fill="#fff" strokeWidth={3} />)}
            </g>
            <text x={320} y={110} fill="#c6d0de" fontFamily={F.head} fontWeight={800} fontSize={24}>diet</text>
            <text x={320} y={160} fill="#c6d0de" fontFamily={F.head} fontWeight={800} fontSize={24}>workload</text>
            <text x={320} y={210} fill="#c6d0de" fontFamily={F.head} fontWeight={800} fontSize={24}>injuries</text>
          </svg>
        </Card>
        <Card x={1270} y={250} w={520} h={520} at={A(L, 'a11')} kicker="Clue 3" title="People alive today" color={T.green} />
      </AbsoluteFill>
      {mapO > 0 && <AbsoluteFill style={{opacity: mapO}}>
        <FlatMap scale={keys(f, [[A(L, 'a11'), 300], [A(L, 'a12'), 330]])} focus={[70, 0]} at={[960, 520]} lights={0} landColor={['#4a4636', '#2e2c22']} ocean="#0b1624">
          {(proj) => PEOPLE_TODAY.map(([n, p, w], i) => { const xy = proj(p); const t = ramp(f, P(L, 'a11', 0.25 + i * 0.12), P(L, 'a11', 0.32 + i * 0.12), easeOut); const pulse = (f % 50) / 50;
            return <g key={n} opacity={t}><circle cx={xy[0]} cy={xy[1]} r={8 + pulse * 30} fill="none" stroke={T.green} strokeWidth={2} opacity={1 - pulse} /><circle cx={xy[0]} cy={xy[1]} r={10} fill={T.green} />
              <text x={xy[0] + 20} y={xy[1] - 16} fill="#fff" fontFamily={F.head} fontWeight={900} fontSize={30} letterSpacing={2} style={{paintOrder: 'stroke'}} stroke="rgba(0,0,0,0.7)" strokeWidth={6}>{n}</text>
              <text x={xy[0] + 20} y={xy[1] + 14} fill={T.green} fontFamily={F.head} fontWeight={800} fontSize={20} letterSpacing={3} style={{paintOrder: 'stroke'}} stroke="rgba(0,0,0,0.7)" strokeWidth={5}>{w.toUpperCase()}</text></g>; })}
        </FlatMap>
        <Card x={560} y={790} w={800} at={P(L, 'a12', 0.05)} kicker="Important" title="Not living fossils – modern people, with their own history." color={T.green} />
      </AbsoluteFill>}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH1 family: meet Neka's family
export const Family: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const members: [string, string, number, number][] = [['neka', 'Neka', 0.12, 640], ['oru', 'Oru', 0.32, 900], ['tali', 'Tali', 0.45, 1110], ['bo', 'Bo', 0.6, 640], ['sena', 'Sena', 0.75, 1350]];
  const subs: Record<string, string> = {neka: 'mother, 20s', oru: 'her partner', tali: 'daughter, 8', bo: 'the baby', sena: 'grandmother'};
  const focus = members.reduce((acc, m) => (f >= P(L, 'a14', m[2]) ? m : acc), members[0]);
  const camX = f < A(L, 'a14') || f > B(L, 'a14') ? 0 : (960 - focus[3]) * 0.35;
  return (
    <AbsoluteFill>
      <Cam d={d} ks={[[0, 1.0, 0, 0], [A(L, 'a14'), 1.08, 0, 40], [B(L, 'a14'), 1.08, 0, 40], [d, 1.0, 0, 0]]}>
        <AbsoluteFill style={{transform: `translateX(${camX}px)`}}>
          <Steppe pal={PAL.golden} seed="fam" sun={[1650, 470, 36]}>
            <Hut x={300} y={770} s={0.75} /><Hut x={1660} y={760} s={0.6} bones />
            <Fire x={1000} y={830} s={0.5} k={0.5} />
          </Steppe>
          <Person x={640} y={1010} s={0.44} look={LOOK.neka} pose="hold" prop={<BabyProp />} seed={1} />
          <Person x={900} y={1010} s={0.46} look={LOOK.oru} pose="give" prop={<SpearProp />} seed={2} />
          <Person x={1110} y={1020} s={0.29} look={LOOK.tali} pose="wave" mouth="grin" seed={3} />
          <Person x={1350} y={1010} s={0.4} look={LOOK.sena} pose="hips" flip seed={4} />
          {members.map(([k, n, p, x]) => <NameTag key={k} x={x} y={k === 'tali' ? 690 : k === 'bo' ? 740 : 500} at={P(L, 'a14', p)} out={B(L, 'a14', 30)} name={n} sub={subs[k]} />)}
        </AbsoluteFill>
      </Cam>
      <Big at={A(L, 'a13', 30)} out={A(L, 'a14', -4)} y={140} text="One imaginary family" sub="built from real evidence" color={T.gold} size={80} />
      <Appear at={A(L, 'a15')}><Chip x={960} y={150} center text="Names invented · daily life based on evidence" color={T.gold} size={30} /></Appear>
      <ReconTag o={ramp(f, A(L, 'a15'), A(L, 'a15', 20))} />
    </AbsoluteFill>
  );
};

export const SCENES0 = {cold1: Cold1, cold2: Cold2, cold3: Cold3, cold4: Cold4, world: World, us: Us, clues: Clues, family: Family};
