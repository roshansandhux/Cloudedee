// doc03 Short 2 – "Imagine waking up 30,000 years ago" (9:16, narrator Hope). Timed from words2.json.
// Facts (as in the full doc03): fire kept overnight; hunting reindeer/horse, gathering; Lee 1968 / Sahlins 1972 – modern hunter-gatherers often
// spent only a few hours a day getting food (debated: processing, tools and other work add hours); bone needles, bird-bone flutes (~40,000 yrs);
// Wiessner 2014 – firelight talk is mostly stories; Samson et al. 2017 (Hadza) – someone is almost always awake at night.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Beast, NightGrade, SpearProp, BasketProp, StickProp, Flint, Needle, Flute, Meat, MarrowBone, Blanket} from '../../../doc/ice';
import {NoChip} from '../common';
import {W, sec, Wd, SP, World, VSvg, Fade, Pop, Big, Kick, Chip, makeCaptions, Chrome, Root, IceCta, Recon, Spread,
  Steppe, PAL, Fire, FireGlow, Hut, Person, LOOK, Ember, ramp, easeOut, T, F, WARM} from './ivkit';
import {mixPal} from '../../../doc/ice';
import WORDS from './words2.json';

export const DOC03_SHORT2_DUR = 70 * 30;
const WD = WORDS as Wd[];
const Captions = makeCaptions(WD, ['ago', 'phone', 'money', 'job', 'day', 'light', 'fur', 'fire', 'night', 'eat', 'roots', 'starts', 'horses', 'stone', 'twist', 'today', 'food', 'agrees', 'five', 'tools', 'needles', 'kids', 'shelters', 'bones', 'starts', 'stories', 'screens', 'firelight', 'awake', 'dark', 'channel', 'title'], 1560);
const Warm: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 60% at 50% 45%, #3a2212, #0c0604)'}} />;

const Hook: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  return (
    <Fade d={d} inF={0} outF={0}>
      <World cx={960} cy={480 + ramp(f, 0, d) * 60} zoom={1.1 - ramp(f, 0, d) * 0.05}>
        <Steppe pal={PAL.night} seed="w1" stars={1} milky={0.7} moon={[1180, 430, 22]}>
          <Hut x={900} y={770} s={0.7} glow={0.7} />
          <Fire x={1080} y={880} s={0.45} k={0.4} />
        </Steppe>
      </World>
      <Recon />
      <Pop at={0} y={300}><Kick color="#cfe3ff" size={44}>imagine waking up</Kick></Pop>
      <Pop at={r(1.3)} y={440}><Big size={140} color={T.text} glow="rgba(140,190,255,0.6)">30,000</Big></Pop>
      <Pop at={r(2.5)} y={560}><Kick color={T.gold} size={44}>years ago</Kick></Pop>
    </Fade>
  );
};
const NoPhone: React.FC<SP> = ({d, o}) => {
  const r = (s: number) => sec(s) - o;
  return (
    <Fade d={d} inF={0} outF={4}>
      <World cx={960} cy={540} zoom={1.05}><Steppe pal={PAL.night} seed="w1" stars={1} milky={0.7} moon={[1180, 430, 22]}><Hut x={900} y={770} s={0.7} glow={0.7} /><Fire x={1080} y={880} s={0.45} k={0.4} /></Steppe></World>
      <AbsoluteFill style={{background: 'rgba(4,6,12,0.45)'}} />
      <NoChip x={540} y={420} text="PHONE" at={r(3.7)} strike={r(4.0)} size={70} />
      <NoChip x={540} y={640} text="MONEY" at={r(4.7)} strike={r(5.0)} size={70} />
      <NoChip x={540} y={860} text="JOB" at={r(5.7)} strike={r(6.0)} size={70} />
    </Fade>
  );
};
const Question: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  return (
    <Fade d={d} inF={4} outF={4}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 60% at 50% 40%, #1b2438, #04060c)'}} />
      <VSvg><g transform={`translate(540 1000) rotate(${Math.sin(f / 10) * 8})`}><text x={0} y={60} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={460} fill="#f2b84b" opacity={0.85} style={{filter: 'drop-shadow(0 0 40px rgba(242,184,75,0.6))'}}>?</text></g></VSvg>
      <Pop at={r(6.9)} y={360}><Big size={92} glow="rgba(242,184,75,0.5)">WHAT WOULD YOU<br />DO ALL DAY?</Big></Pop>
    </Fade>
  );
};
const Dawn: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const sky = ramp(f, 0, r(11.5)); const pal = mixPal(PAL.predawn, PAL.dawn, sky);
  return (
    <Fade d={d} inF={6} outF={4}>
      <World cx={1000} cy={605} zoom={1.15}>
        <Steppe pal={pal} seed="w2" sun={[1300, 700 - sky * 90, 34]} stars={1 - sky} snowField={0.5}>
          <Hut x={700} y={760} s={0.7} glow={0.3} />
          <Fire x={1080} y={900} s={0.55} k={0.55} />
          <Blanket x={820} y={985} w={210} h={70} c="#8a6440" />
          <circle cx={830} cy={950} r={26} fill="#c98e64" stroke="#141414" strokeWidth={5} />
        </Steppe>
        <Person x={1170} y={1015} s={0.3} look={LOOK.oru} pose="hips" mouth="smile" flip seed={2} />
      </World>
      <FireGlow x={540} y={1400} r={520} k={0.6} />
      <Recon />
      <Pop at={r(9.9)} out={r(13.0)} y={300}><Kick color={T.gold} size={44}>first light</Kick></Pop>
      <Pop at={r(11.0)} out={r(13.0)} y={410}><Big size={90} glow={WARM}>UNDER A FUR</Big></Pop>
      <Pop at={r(13.4)} y={330}><Big size={74} glow={WARM}>THE FIRE NEVER<br />WENT OUT</Big></Pop>
    </Fade>
  );
};
const Eat: React.FC<SP> = ({d, o}) => {
  const r = (s: number) => sec(s) - o;
  return (
    <Fade d={d} inF={4} outF={4}>
      <Warm />
      <VSvg><Spread x={540} y={1000} s={1.15} show={[r(17.4), r(18.8), r(18.0)]} split={1} /></VSvg>
      <Pop at={r(15.6)} y={330}><Big size={120} glow={WARM}>FIRST, EAT</Big></Pop>
      <Pop at={r(17.2)} y={470}><Kick color={T.gold} size={40}>last night's leftovers</Kick></Pop>
    </Fade>
  );
};
const Hunt: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const walk = ramp(f, 0, d) * 160;
  return (
    <Fade d={d} inF={4} outF={0}>
      <World cx={960 + walk * 0.6} cy={585} zoom={1.1}>
        <Steppe pal={PAL.day} seed="w3" sun={[1400, 300, 30]} snowField={0.7} px={walk * 0.5}>
          <Beast kind="reindeer" x={1250} y={790} s={0.55} walk={0.8} seed={1} /><Beast kind="reindeer" x={1380} y={800} s={0.6} walk={0.8} seed={2} />
          <Beast kind="horse" x={1520} y={790} s={0.55} walk={0.8} seed={3} />
        </Steppe>
        <Person x={850 + walk} y={1010} s={0.32} look={LOOK.oru} pose="give" prop={<g transform="rotate(70)"><SpearProp len={1000} /></g>} mouth="flat" seed={1} />
        <Person x={1060 + walk} y={1015} s={0.3} look={LOOK.hunter1} pose="give" prop={<g transform="rotate(70)"><SpearProp len={1000} /></g>} mouth="flat" seed={2} />
      </World>
      <Pop at={r(20.1)} y={300}><Kick color={T.gold} size={44}>then the work starts</Kick></Pop>
      <Pop at={r(21.8)} y={420}><Big size={110} glow={WARM}>HUNT</Big></Pop>
    </Fade>
  );
};
const Gather: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  return (
    <Fade d={d} inF={0} outF={4}>
      <World cx={980} cy={585} zoom={1.1}>
        <Steppe pal={PAL.day} seed="w4" sun={[600, 320, 30]} snowField={0.3}>
          {Array.from({length: 7}).map((_, i) => <g key={i} transform={`translate(${760 + i * 70} ${960 + (i % 2) * 20})`}><path d="M -30 0 Q -40 -60 0 -80 Q 40 -60 30 0 Z" fill="#4e6a3a" stroke="#141414" strokeWidth={4} /><circle cx={-8} cy={-40} r={8} fill="#b02a3a" /><circle cx={10} cy={-55} r={8} fill="#b02a3a" /></g>)}
        </Steppe>
        <Person x={860} y={1015} s={0.32} look={LOOK.neka} pose="hold" prop={<BasketProp fill={ramp(f, 0, d)} />} mouth="smile" seed={3} />
        <Person x={1130} y={1020} s={0.22} look={LOOK.tali} pose="give" prop={<StickProp />} mouth="grin" flip seed={4} />
      </World>
      <Pop at={r(24.3)} y={300}><Big size={100} glow={WARM}>GATHER</Big></Pop>
      <Pop at={r(24.9)} y={420}><Kick color={T.gold} size={40}>plants · firewood · stone</Kick></Pop>
    </Fade>
  );
};
const Twist: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const bar = (y: number, label: string, h: number, max: number, color: string, at: number) => {
    const p = ramp(f, at, at + 20, easeOut);
    return <g transform={`translate(140 ${y})`}><text x={0} y={-24} fontFamily={F.head} fontWeight={900} fontSize={42} fill={T.text}>{label}</text>
      <rect x={0} y={0} width={800} height={90} rx={18} fill="rgba(255,255,255,0.08)" /><rect x={0} y={0} width={800 * (h / max) * p} height={90} rx={18} fill={color} />
      <text x={Math.max(120, 800 * (h / max) * p) - 20} y={62} textAnchor="end" fontFamily={F.head} fontWeight={900} fontSize={44} fill="#141414" opacity={p}>{h === 8 ? '8 h' : 'a few h'}</text></g>;
  };
  return (
    <Fade d={d} inF={4} outF={4}>
      <Warm />
      <Pop at={r(27.2)} out={r(28.2)} y={330}><Big size={120} color={T.gold} glow="rgba(242,184,75,0.6)">THE TWIST</Big></Pop>
      <Pop at={r(28.4)} y={230}><Kick color={T.gold} size={36}>hunter-gatherers living today</Kick></Pop>
      <VSvg o={ramp(f, r(30.0), r(30.6))}>{bar(520, 'Finding food', 3, 8, '#45d98a', r(31.4))}{bar(760, 'A 9-to-5 job', 8, 8, '#e8742e', r(32.4))}</VSvg>
      <Pop at={r(32.3)} y={1050}><Big size={90} glow={WARM}>A FEW HOURS<br />A DAY?</Big></Pop>
      <Pop at={r(34.6)} y={1330}><Chip color={T.red} size={40}>NOT EVERYONE AGREES</Chip></Pop>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1450, textAlign: 'center', opacity: 0.75 * ramp(f, r(31), r(31.6)), fontFamily: F.body, fontWeight: 600, fontSize: 24, color: T.muted}}>Source: Lee 1968; Sahlins 1972 – still debated</div>
    </Fade>
  );
};
const NineFive: React.FC<SP> = ({d, o}) => {
  const r = (s: number) => sec(s) - o;
  return (
    <Fade d={d} inF={4} outF={4}>
      <Warm />
      <NoChip x={540} y={700} text="9 TO 5" at={r(36.1)} strike={r(37.3)} size={120} />
      <Pop at={r(36.2)} y={420}><Kick color={T.gold} size={48}>nobody worked</Kick></Pop>
    </Fade>
  );
};
const Montage: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const slots: [number, string][] = [[40.5, 'MAKING TOOLS'], [41.7, 'SEWING CLOTHES'], [43.8, 'TEACHING KIDS'], [44.9, 'FIXING SHELTERS'], [46.2, 'PLAYING MUSIC']];
  let cur = -1; slots.forEach(([t], i) => { if (f >= r(t)) cur = i; });
  const loc = cur >= 0 ? f - r(slots[cur][0]) : 0; const pop = ramp(loc, 0, 10, easeOut);
  return (
    <Fade d={d} inF={4} outF={4}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 60% at 50% 50%, #4a3622, #0e0805)'}} />
      {cur < 0 && <Pop at={r(38.3)} y={700}><Big size={100} glow={WARM}>THE REST<br />OF THE DAY?</Big></Pop>}
      {cur >= 0 && <>
        <VSvg><g transform={`translate(540 860) scale(${0.85 + 0.15 * pop})`}>
          {cur === 0 && <Flint x={-60} y={0} s={2.2} knock={loc % 18 < 6 ? 1 : 0} flakes={Math.min(4, loc / 6)} />}
          {cur === 1 && <><path d="M -360 60 Q 0 -60 360 60 L 360 220 Q 0 120 -360 220 Z" fill="#8a5a36" stroke="#141414" strokeWidth={8} /><Needle x={0} y={40 + Math.sin(loc / 4) * 30} s={1.6} rot={-12} thread={ramp(loc, 0, 30)} /></>}
          {cur === 3 && <Hut x={0} y={260} s={1.5} glow={0.2} />}
          {cur === 4 && <Flute x={0} y={0} s={1.3} rot={-10} />}
          {cur === 4 && Array.from({length: 5}).map((_, i) => { const life = ((loc + i * 9) % 45) / 45; return <text key={i} x={-200 + i * 100 + life * 80} y={-120 - life * 260} fontSize={80} fill={T.gold} opacity={1 - life} textAnchor="middle">♪</text>; })}
        </g></VSvg>
        {cur === 2 && <World cx={960} cy={640} zoom={1.25}><div style={{position: 'absolute', inset: 0}} /><Person x={860} y={1000} s={0.32} look={LOOK.sena} pose="point" mouth="o" talk seed={5} /><Person x={1100} y={1005} s={0.21} look={LOOK.tali} pose="down" mouth="smile" flip seed={6} /></World>}
        <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center', transform: `scale(${0.8 + 0.2 * pop})`}}><Big size={96} glow={WARM}>{slots[cur][1]}</Big></div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 200, display: 'flex', justifyContent: 'center', gap: 18}}>{slots.map((_, i) => <div key={i} style={{width: 22, height: 22, borderRadius: 11, background: i <= cur ? T.gold : 'rgba(255,255,255,0.2)'}} />)}</div>
      </>}
    </Fade>
  );
};
const Stories: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const night = ramp(f, 0, r(52.4)); const pal = mixPal(PAL.dusk, PAL.night, night);
  return (
    <Fade d={d} inF={6} outF={4}>
      <World cx={980} cy={600} zoom={1.15 + ramp(f, r(52.4), d) * 0.1}>
        <Steppe pal={pal} seed="w5" sun={[1300, 640 + night * 200, 34]} stars={night} snowField={0.4}>
          <Hut x={640} y={760} s={0.65} glow={night} />
          <Fire x={980} y={910} s={0.75} k={0.6 + night * 0.4} />
        </Steppe>
        <Person x={830} y={1010} s={0.3} look={LOOK.sena} pose="point" mouth="o" talk={f > r(54.2)} seed={1} />
        <Person x={1130} y={1012} s={0.3} look={LOOK.oru} pose="down" mouth="grin" flip seed={2} />
        <Person x={1060} y={1025} s={0.2} look={LOOK.tali} pose="down" mouth="o" flip seed={3} />
        <Person x={900} y={1030} s={0.2} look={LOOK.kid2} pose="down" mouth="smile" seed={4} />
      </World>
      <NightGrade o={night * 0.55} lights={[[540, 1350, 620]]} />
      <FireGlow x={540} y={1350} r={600} k={0.5 + night * 0.5} />
      <Ember seed="se" n={20} o={night} area={[300, 700, 780, 1350]} />
      <Pop at={r(50.6)} out={r(52.2)} y={300}><Kick color={T.gold} size={48}>the best part</Kick></Pop>
      <Pop at={r(54.4)} y={330}><Big size={130} glow={WARM}>STORIES</Big></Pop>
      <Pop at={r(55.8)} y={470}><Chip color={T.red} size={40}>NO SCREENS</Chip></Pop>
    </Fade>
  );
};
const Watch: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  return (
    <Fade d={d} inF={4} outF={4}>
      <World cx={1000} cy={585} zoom={1.1}>
        <Steppe pal={PAL.night} seed="w6" stars={1} milky={0.8} moon={[700, 260, 24]}>
          <Hut x={640} y={760} s={0.65} glow={0.5} />
          <Fire x={980} y={900} s={0.55} k={0.45} />
          <Blanket x={880} y={985} w={160} h={60} /><Blanket x={1040} y={990} w={140} h={52} c="#7a5838" />
          <Beast kind="lion" x={1190} y={800} s={0.32} dark={0.85} eyes seed={2} flip />
        </Steppe>
        <Person x={800} y={1015} s={0.31} look={LOOK.oru} pose="give" prop={<g transform="rotate(-10)"><SpearProp len={1000} /></g>} mouth="flat" brow="worry" gaze={1} seed={5} />
      </World>
      <NightGrade o={0.45} lights={[[460, 1350, 560]]} />
      <Pop at={r(60.1)} y={300}><Kick color="#cfe3ff" size={44}>someone is almost always</Kick></Pop>
      <Pop at={r(61.8)} y={420}><Big size={130} color="#e8f2ff" glow="rgba(140,190,255,0.6)">AWAKE</Big></Pop>
    </Fade>
  );
};
const Cta: React.FC<SP> = ({d, o}) => <IceCta d={d} at={sec(64.0) - o} btn={sec(65.9) - o} />;

const CUTS: [number, number, React.FC<SP>][] = [
  [0, 3.6, Hook], [3.6, 6.85, NoPhone], [6.85, 9.1, Question], [9.1, 15.5, Dawn], [15.5, 19.9, Eat], [19.9, 24.1, Hunt], [24.1, 27.0, Gather],
  [27.0, 35.95, Twist], [35.95, 38.1, NineFive], [38.1, 49.2, Montage], [49.2, 58.7, Stories], [58.7, 63.9, Watch], [63.9, 70, Cta],
];
export const Doc03Short2: React.FC<{withAudio?: boolean}> = ({withAudio = true}) => (
  <AbsoluteFill style={{background: '#0c0604', overflow: 'hidden'}}>
    {CUTS.map(([a, b, C], i) => { const from = sec(a), d = sec(b) - from; return <Sequence key={i} from={from} durationInFrames={d}><C d={d} o={from} /></Sequence>; })}
    <Captions />
    <Chrome dur={DOC03_SHORT2_DUR} color={T.gold} />
    {withAudio && <Audio src={staticFile('doc03/short2_mix.wav')} />}
  </AbsoluteFill>
);
