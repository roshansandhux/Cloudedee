// doc03 Short 1 – "Ice Age Breakfast" (9:16, narrator Hope). Timed from words1.json.
// Facts: Upper Palaeolithic Europe (~30,000 years ago) – reindeer/horse hunting, bone marrow cracking (split long bones at many sites),
// roasted plant roots; starch grains on grinding stones ≈ 30,000 years old (Revedin et al. 2010, PNAS: Bilancino, Kostenki 16, Pavlov VI).
// No dairy (no domestic herd animals), no refined sugar. ≈ 1,000+ generations at ~25–30 years each.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {MarrowBone, Meat, Beast, NightGrade} from '../../../doc/ice';
import {NoChip} from '../common';
import {W, sec, Wd, SP, World, VSvg, Fade, Pop, Big, Kick, Chip, makeCaptions, Chrome, Root, Bowl, Grinder, Spread, IceCta, Recon,
  Steppe, PAL, Fire, FireGlow, Hut, Person, LOOK, Ember, ramp, easeOut, T, F, WARM} from './ivkit';
import WORDS from './words1.json';

export const DOC03_SHORT1_DUR = 64 * 30;
const WD = WORDS as Wd[];
const Captions = makeCaptions(WD, ['milk', 'ago', 'marrow', 'morning', 'freezing', 'embers', 'time', 'hour', 'food', 'night', 'meat', 'stone', 'part', 'bone', 'energy', 'gold', 'plants', 'warm', 'surprise', 'flour', 'stones', 'sugar', 'cereal', 'roots', 'generations', 'channel', 'title'], 1560);
const Warm: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 60% at 50% 45%, #3a2212, #0c0604)'}} />;

const Hook: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  return (
    <Fade d={d} inF={0} outF={4}>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #ffe9c4, #f7c98a)'}} />
      <VSvg><g transform={`translate(0 ${(1 - ramp(f, 0, 8, easeOut)) * 80})`}><Bowl x={540} y={980} s={1.25} /></g></VSvg>
      <Pop at={0} y={300}><Kick color="#7a4a1a" size={44}>your breakfast</Kick></Pop>
      <Pop at={r(0.9)} y={420}><Big size={120} color="#2b1a0c" glow="rgba(255,255,255,0.4)">CEREAL + MILK</Big></Pop>
    </Fade>
  );
};
const ThenAgo: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  return (
    <Fade d={d} inF={0} outF={6}>
      <Warm />
      <VSvg><g transform={`translate(0 ${Math.sin(f / 30) * 6})`}><Spread x={540} y={1000} s={1.15} show={[r(5.4), r(6.0), r(7.2)]} /></g></VSvg>
      <FireGlowV />
      <Pop at={0} y={260}><Big size={150} color={T.text} glow={WARM}>30,000</Big></Pop>
      <Pop at={r(3.4)} y={390}><Kick color={T.gold} size={44}>years ago</Kick></Pop>
      <Pop at={r(5.5)} y={620} x={300}><Chip color="#e8742e" size={40}>MEAT</Chip></Pop>
      <Pop at={r(6.1)} y={620} x={780}><Chip color="#c9a060" size={40}>ROOTS</Chip></Pop>
      <Pop at={r(7.3)} y={1330}><Chip color={T.gold} size={40}>BONE MARROW</Chip></Pop>
    </Fade>
  );
};
const FireGlowV: React.FC = () => { const f = useCurrentFrame(); const fl = 1 + 0.06 * Math.sin(f / 3.3);
  return <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'screen', background: `radial-gradient(circle ${700 * fl}px at 540px 1300px, rgba(255,140,50,0.35), rgba(0,0,0,0) 70%)`}} />; };

const Morning: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const zoom = 1 + ramp(f, r(12.1), r(13.6), easeOut) * 0.9; const cy = 560 + ramp(f, r(12.1), r(13.6), easeOut) * 230;
  return (
    <Fade d={d} inF={6} outF={4}>
      <World cx={1040} cy={cy} zoom={zoom}>
        <Steppe pal={PAL.predawn} seed="m1" stars={0.6} snowField={0.8} clouds={0.2}>
          <Hut x={1240} y={770} s={0.75} glow={0.3} />
          <Fire x={980} y={880} s={0.45} k={0.25} />
        </Steppe>
        <Person x={1270} y={960} s={0.27} look={LOOK.sena} pose="down" mouth="flat" brow="worry" seed={4} />
      </World>
      <NightGrade o={0.35} lights={[[540, 1500, 500]]} />
      <Recon />
      <Pop at={r(9.3)} out={r(12.0)} y={300}><Kick color="#cfe3ff" size={44}>an ice age morning</Kick></Pop>
      <Pop at={r(10.8)} out={r(12.0)} y={420}><Big size={120} color="#e8f2ff" glow="rgba(140,190,255,0.6)">FREEZING</Big></Pop>
      <Pop at={r(13.3)} y={330}><Kick color={T.gold} size={44}>down to embers</Kick></Pop>
    </Fade>
  );
};
const NoClock: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  return (
    <Fade d={d} inF={4} outF={4}>
      <World cx={980} cy={640} zoom={1.25}>
        <Steppe pal={PAL.dawn} seed="m2" sun={[700, 640, 30]} snowField={0.5}><Fire x={980} y={880} s={0.6} k={0.55} /></Steppe>
      </World>
      <VSvg><g transform="translate(540 820)" opacity={0.9}><circle r={150} fill="rgba(10,6,4,0.6)" stroke="#f3e4c4" strokeWidth={8} />
        <line x1={0} y1={0} x2={0} y2={-100} stroke="#f3e4c4" strokeWidth={10} strokeLinecap="round" transform={`rotate(${f * 6})`} /><line x1={0} y1={0} x2={70} y2={0} stroke="#f3e4c4" strokeWidth={10} strokeLinecap="round" transform={`rotate(${f * 0.5})`} />
        {f >= r(14.7) && <line x1={-170} y1={-170} x2={170} y2={170} stroke={T.red} strokeWidth={22} strokeLinecap="round" strokeDasharray={480} strokeDashoffset={480 * (1 - ramp(f, r(14.8), r(15.2)))} />}</g></VSvg>
      <NoChip x={540} y={330} text="BREAKFAST HOUR" at={r(15.7)} strike={r(16.4)} size={56} />
      <Pop at={r(17.2)} y={1220}><Big size={76} glow={WARM}>EAT WHEN THERE'S FOOD</Big></Pop>
    </Fade>
  );
};
const Leftover: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const warm = ramp(f, r(23.5), r(24.6));
  return (
    <Fade d={d} inF={4} outF={4}>
      <World cx={960} cy={560} zoom={1.05}>
        <Steppe pal={PAL.dawn} seed="m3" sun={[1300, 610, 34]} snowField={0.4}>
          <Hut x={600} y={770} s={0.7} />
          <Fire x={960} y={890} s={0.7} k={0.6} />
          <ellipse cx={1090} cy={905} rx={90} ry={26} fill="#6f6860" stroke="#141414" strokeWidth={6} />
          <g transform={`translate(1090 ${870 - warm * 4})`}><Meat x={0} y={0} s={0.55} cooked={0.5 + warm * 0.5} /></g>
          {warm > 0 && [0, 1, 2].map((i) => { const life = ((f + i * 12) % 36) / 36; return <path key={i} d={`M ${1070 + i * 22} ${850 - life * 90} q 12 -14 0 -28`} fill="none" stroke="#f3e4c4" strokeWidth={4} opacity={(1 - life) * warm * 0.8} />; })}
        </Steppe>
        <Person x={820} y={1010} s={0.34} look={LOOK.neka} pose="give" mouth={f > r(23) ? 'grin' : 'smile'} seed={1} />
        <Person x={1200} y={1015} s={0.24} look={LOOK.tali} pose="point" mouth="o" flip seed={2} />
      </World>
      <FireGlowV />
      <Recon />
      <Pop at={r(19.1)} out={r(22.0)} y={300}><Kick color={T.gold} size={44}>first food</Kick></Pop>
      <Pop at={r(19.9)} out={r(22.0)} y={410}><Big size={110} glow={WARM}>LEFTOVERS</Big></Pop>
      <Pop at={r(22.3)} y={330}><Big size={86} glow={WARM}>REINDEER MEAT</Big></Pop>
      <Pop at={r(23.6)} y={450}><Kick color="#ffc06a" size={40}>warmed on a hot stone</Kick></Pop>
    </Fade>
  );
};
const Marrow: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const k = ramp(f, r(27.6), r(28.4), easeOut); const shake = f >= r(27.6) && f < r(27.6) + 8 ? Math.sin(f * 3) * 10 : 0;
  return (
    <Fade d={d} inF={4} outF={0}>
      <Warm />
      <VSvg><g transform={`translate(${540 + shake} 860) scale(${1.9 + ramp(f, r(29.4), r(31), easeOut) * 0.3})`}><MarrowBone x={0} y={0} s={1} k={k} /></g>
        {f >= r(27.6) && f < r(28.4) && <g transform="translate(540 860)">{Array.from({length: 8}).map((_, i) => { const a = i / 8 * Math.PI * 2; return <line key={i} x1={Math.cos(a) * 140} y1={Math.sin(a) * 100} x2={Math.cos(a) * 240} y2={Math.sin(a) * 170} stroke="#fff3c0" strokeWidth={8} strokeLinecap="round" />; })}</g>}
      </VSvg>
      <Pop at={r(25.5)} out={r(27.0)} y={300}><Kick color={T.gold} size={48}>the best part</Kick></Pop>
      <Pop at={r(27.7)} y={300}><Big size={120} color={T.gold} glow="rgba(242,184,75,0.6)">CRACK!</Big></Pop>
      <Pop at={r(30.2)} y={560}><Chip color={T.gold} size={52}>MARROW</Chip></Pop>
      <Pop at={r(31.1)} y={1150} x={240}><Kick color={T.text} size={40}>soft</Kick></Pop>
      <Pop at={r(31.8)} y={1150} x={540}><Kick color={T.text} size={40}>fatty</Kick></Pop>
      <Pop at={r(32.5)} y={1150} x={850}><Kick color={T.gold} size={40}>energy</Kick></Pop>
    </Fade>
  );
};
const Gold: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  return (
    <Fade d={d} inF={0} outF={4}>
      <World cx={980} cy={585} zoom={1.1}>
        <Steppe pal={PAL.day} seed="m4" sun={[1100, 400, 30]} snowField={1} clouds={0.5}>
          <Beast kind="reindeer" x={820} y={820} s={0.7} walk={0.6} seed={1} /><Beast kind="reindeer" x={1120} y={840} s={0.8} walk={0.6} seed={2} flip />
        </Steppe>
      </World>
      <AbsoluteFill style={{background: 'rgba(200,225,255,0.18)'}} />
      <Pop at={r(33.9)} y={330}><Kick color="#e8f2ff" size={44}>in the cold</Kick></Pop>
      <Pop at={r(34.8)} y={480}><Big size={130} color={T.gold} glow="rgba(242,184,75,0.8)">FAT = GOLD</Big></Pop>
    </Fade>
  );
};
const Roots: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const drop = ramp(f, r(37.9), r(38.8), easeOut); const out = ramp(f, r(39.3), r(40.2), easeOut);
  return (
    <Fade d={d} inF={4} outF={4}>
      <Warm />
      <VSvg>
        <g transform="translate(540 1180) scale(1.9)"><Fire x={0} y={0} s={1} k={0.5} /></g>
        {[[-130, 0], [0, 40], [140, 10]].map(([dx, dy], i) => <Root key={i} x={540 + dx + out * (i - 1) * 200} y={760 + drop * 380 + dy - out * 520} s={1.3} rot={-20 + i * 18} cooked={out} />)}
      </VSvg>
      <FireGlowV />
      <Pop at={r(36.6)} y={300}><Big size={110} glow={WARM}>THE PLANTS</Big></Pop>
      <Pop at={r(38.7)} out={r(39.5)} y={460}><Kick color="#ffc06a" size={44}>into the ashes</Kick></Pop>
      <Pop at={r(39.6)} y={460}><Kick color={T.gold} size={44}>soft and warm</Kick></Pop>
    </Fade>
  );
};
const Flour: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  return (
    <Fade d={d} inF={4} outF={4}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 60% at 50% 55%, #4a3622, #0e0805)'}} />
      <VSvg><Grinder x={540} y={1000} s={1.3} p={ramp(f, r(44.5), r(47.5))} active={f >= r(44.9)} /></VSvg>
      <Pop at={r(41.5)} out={r(42.6)} y={330}><Big size={100} color={T.gold} glow="rgba(242,184,75,0.6)">SURPRISE</Big></Pop>
      <Pop at={r(42.8)} y={260}><Kick color={T.gold} size={44}>30,000 years ago</Kick></Pop>
      <Pop at={r(45.2)} y={420}><Big size={96} glow={WARM}>ROOTS → FLOUR</Big></Pop>
      <Pop at={r(46.8)} y={1330}><Kick color="#f3e4c4" size={36}>ground on stones</Kick></Pop>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1460, textAlign: 'center', opacity: 0.75 * ramp(f, r(45.5), r(46.2)), fontFamily: F.body, fontWeight: 600, fontSize: 24, color: T.muted}}>Source: Revedin et al. 2010, PNAS (starch on grinding stones)</div>
    </Fade>
  );
};
const Nos: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  const items: [string, string, number][] = [['🔥', 'FIRE', 50.7], ['🍖', 'MEAT', 51.5], ['🦴', 'MARROW', 52.1], ['🥔', 'ROOTS', 52.9]];
  return (
    <Fade d={d} inF={4} outF={4}>
      <Warm />
      <NoChip x={540} y={260} text="MILK" at={r(48.0)} strike={r(48.3)} out={r(50.4)} size={64} />
      <NoChip x={540} y={420} text="SUGAR" at={r(48.7)} strike={r(49.0)} out={r(50.4)} size={64} />
      <NoChip x={540} y={580} text="CEREAL" at={r(49.6)} strike={r(49.9)} out={r(50.4)} size={64} />
      <VSvg o={ramp(f, r(50.6), r(51.0))}>
        <g transform="translate(270 1060) scale(0.9)"><Fire x={0} y={60} s={0.9} k={0.8} /></g>
        <g transform="translate(800 1040)"><Meat x={0} y={0} s={1.3} /></g>
        <g transform="translate(300 1380)"><MarrowBone x={0} y={0} s={0.9} k={0.8} /></g>
        <g transform="translate(800 1380)"><Root x={0} y={0} s={1.5} cooked={1} /></g>
      </VSvg>
      {items.map(([, t, at], i) => <Pop key={t} at={r(at)} y={i < 2 ? 1180 : 1500} x={i % 2 === 0 ? 290 : 800}><Kick color={T.gold} size={36}>{t}</Kick></Pop>)}
      <Pop at={r(50.6)} y={350}><Big size={110} glow={WARM}>JUST</Big></Pop>
    </Fade>
  );
};
const Family: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  return (
    <Fade d={d} inF={4} outF={4}>
      <World cx={960 + ramp(f, 0, d) * 60} cy={560} zoom={1.05}>
        <Steppe pal={PAL.golden} seed="m5" sun={[1250, 560, 36]} snowField={0.3}>
          <Hut x={640} y={760} s={0.65} glow={0.4} />
          <Fire x={980} y={900} s={0.6} k={0.8} />
        </Steppe>
        <Person x={800} y={1010} s={0.3} look={LOOK.oru} pose="hold" prop={<g transform="scale(1.1)"><MarrowBone x={0} y={0} s={0.8} k={1} /></g>} mouth="grin" seed={1} />
        <Person x={1160} y={1012} s={0.3} look={LOOK.neka} pose="give" prop={<Meat x={0} y={0} s={1.2} />} mouth="smile" flip seed={2} />
        <Person x={1010} y={1020} s={0.2} look={LOOK.tali} pose="hold" prop={<Root x={0} y={0} s={1.3} cooked={1} />} mouth="grin" seed={3} />
      </World>
      <FireGlowV />
      <Recon />
      <Pop at={r(53.8)} y={300}><Kick color={T.gold} size={44}>that was breakfast</Kick></Pop>
      <Pop at={r(55.1)} y={420}><Big size={84} glow={WARM}>~1,000 GENERATIONS AGO</Big></Pop>
    </Fade>
  );
};
const Cta: React.FC<SP> = ({d, o}) => <IceCta d={d} at={sec(57.1) - o} btn={sec(59.9) - o} />;

const CUTS: [number, number, React.FC<SP>][] = [
  [0, 2.65, Hook], [2.65, 8.3, ThenAgo], [8.3, 14.2, Morning], [14.2, 18.9, NoClock], [18.9, 25.3, Leftover], [25.3, 33.7, Marrow],
  [33.7, 36.4, Gold], [36.4, 41.2, Roots], [41.2, 47.9, Flour], [47.9, 53.6, Nos], [53.6, 56.9, Family], [56.9, 64, Cta],
];
export const Doc03Short1: React.FC<{withAudio?: boolean}> = ({withAudio = true}) => (
  <AbsoluteFill style={{background: '#0c0604', overflow: 'hidden'}}>
    {CUTS.map(([a, b, C], i) => { const from = sec(a), d = sec(b) - from; return <Sequence key={i} from={from} durationInFrames={d}><C d={d} o={from} /></Sequence>; })}
    <Captions />
    <Chrome dur={DOC03_SHORT1_DUR} color={T.gold} />
    {withAudio && <Audio src={staticFile('doc03/short1_mix.wav')} />}
  </AbsoluteFill>
);
