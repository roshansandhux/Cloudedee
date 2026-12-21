// short04 – "Why Can't You Remember Falling Asleep?" (9:16, ~67 s, Hope). Timed from words.json.
// Science: sleep onset is gradual (wake → N1 → N2); memory for information in the last minutes before sleep onset is impaired
// (Wyatt, Bootzin et al., Sleep 1994; Bonnet 1983); people woken from N1 often report they were awake (sleep-state misperception
// at onset); hypnagogic imagery and sound perception persist at sleep onset; the hippocampal-cortical "save" process changes in sleep.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, random} from 'remotion';
import {F, ramp, easeOut, easeOutBack, clamp01} from '../../doc/lib';
import {W, H, sec, Wd, SP, VSvg, Fade} from '../doc02-squid/short1/vkit';
import {makeCaptions, Glow, Motes, Particles, Head, Tag, shake, Progress, VignetteV, YEL, INK2} from '../shortkit/sk';
import WORDS from './words.json';

export const SHORT04_DUR = Math.round(67.5 * 30);
const WD = WORDS as Wd[];
const CY = '#8fd3ff', LAV = '#b8a4ff', RED = '#ff5a4e', SKIN = '#f3c4a2';
const Captions = makeCaptions(WD, {hi: ['asleep', 'second', 'why', 'security', 'camera', 'memories', 'attention', 'weird', 'sounds', 'dreamlike', 'images', 'none', 'stranger', 'earliest', 'never', 'light', 'dimmer', 'switch', 'awareness', 'fades', 'transition', 'tonight', 'missed', 'thousands', 'awake'], brk: ['life', 'night', 'right', 'why', 'experience', 'memories', 'changing', 'weird', 'off', 'sounds', 'images', 'it', 'stranger', 'sleep', 'asleep', 'light', 'switch', 'fades', 'transition']});

// ---------- props ----------
const Room: React.FC<{dim?: number; moon?: number}> = ({dim = 0, moon = 1}) => {
  const f = useCurrentFrame();
  return (
    <>
      <AbsoluteFill style={{background: `linear-gradient(180deg, #1b2148 0%, #141838 60%, #0c0f26 100%)`}} />
      <VSvg>
        <g transform="translate(740 660)"><rect x={-190} y={-230} width={380} height={460} rx={12} fill="#0b1030" stroke="#3a4170" strokeWidth={14} />
          <circle cx={60} cy={-80} r={62} fill="#fff4cf" opacity={moon} style={{filter: 'drop-shadow(0 0 30px #fff4cf)'}} />
          {Array.from({length: 14}).map((_, i) => <circle key={i} cx={-170 + random('st' + i) * 340} cy={-210 + random('sy' + i) * 420} r={2 + random('sr' + i) * 2} fill="#fff" opacity={0.3 + 0.5 * Math.abs(Math.sin(f / 30 + i))} />)}
          <line x1={0} y1={-230} x2={0} y2={230} stroke="#3a4170" strokeWidth={10} /><line x1={-190} y1={0} x2={190} y2={0} stroke="#3a4170" strokeWidth={10} /></g>
        <path d="M 560 890 L 920 890 L 1080 1500 L 360 1500 Z" fill="rgba(255,244,207,0.06)" opacity={moon} />
      </VSvg>
      <AbsoluteFill style={{background: `rgba(2,3,12,${0.55 * dim})`}} />
    </>
  );
};
/** sleeper in bed seen from the side: head on pillow + blanket; eyes 0 closed .. 1 open */
const Bed: React.FC<{x?: number; y?: number; s?: number; eyes?: number; mouth?: 'flat' | 'o' | 'smile'; jolt?: number}> = ({x = 540, y = 1180, s = 1, eyes = 0, mouth = 'flat', jolt = 0}) => {
  const f = useCurrentFrame(); const br = Math.sin(f / 22) * 6;
  return (
    <g transform={`translate(${x} ${y - jolt * 30}) scale(${s})`}>
      <rect x={-470} y={40} width={940} height={150} rx={20} fill="#5a3d30" stroke={INK2} strokeWidth={8} />
      <rect x={-490} y={-160} width={44} height={350} rx={14} fill="#6a4838" stroke={INK2} strokeWidth={8} />
      <rect x={-440} y={-40} width={880} height={100} rx={30} fill="#e9e4f4" stroke={INK2} strokeWidth={6} />
      <ellipse cx={-290} cy={-70} rx={140} ry={58} fill="#f7f4ff" stroke={INK2} strokeWidth={6} />
      <g transform={`translate(-250 -150) rotate(${-8 + jolt * 14})`}>
        <circle r={96} fill={SKIN} stroke={INK2} strokeWidth={7} />
        <path d="M -96 -10 Q -100 -110 0 -104 Q 90 -100 96 -24 Q 60 -70 0 -64 Q -60 -66 -96 -10 Z" fill="#4a3426" stroke={INK2} strokeWidth={6} />
        <ellipse cx={60} cy={30} rx={16} ry={10} fill="#f29a8a" opacity={0.55} />
        {[[10, 6], [62, 0]].map(([ex, ey], i) => eyes > 0.15 ? <g key={i}><ellipse cx={ex} cy={ey} rx={13} ry={15 * eyes} fill="#fff" stroke={INK2} strokeWidth={4} /><circle cx={ex + 2} cy={ey} r={7} fill={INK2} /></g> : <path key={i} d={`M ${ex - 13} ${ey} Q ${ex} ${ey + 10} ${ex + 13} ${ey}`} fill="none" stroke={INK2} strokeWidth={6} strokeLinecap="round" />)}
        {mouth === 'flat' && <path d="M 22 54 L 48 54" stroke={INK2} strokeWidth={6} strokeLinecap="round" />}
        {mouth === 'o' && <ellipse cx={36} cy={56} rx={11} ry={14} fill="#7a2b3a" stroke={INK2} strokeWidth={5} />}
        {mouth === 'smile' && <path d="M 20 50 Q 36 66 52 50" fill="none" stroke={INK2} strokeWidth={6} strokeLinecap="round" />}
      </g>
      <path d={`M -200 ${-40 - br} Q 40 ${-120 - br} 300 ${-70 - br * 0.6} Q 440 -60 450 40 L -200 40 Z`} fill="#6c7fd8" stroke={INK2} strokeWidth={7} />
      <path d={`M -200 ${-40 - br} L -200 40`} stroke={INK2} strokeWidth={7} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${-60 + i * 110} ${-80 - br + Math.abs(i - 1.5) * 10} q 20 30 0 60`} fill="none" stroke="#5566b8" strokeWidth={5} />)}
    </g>
  );
};
const Zzz: React.FC<{x: number; y: number; o?: number}> = ({x, y, o = 1}) => { const f = useCurrentFrame();
  return <g opacity={o}>{[0, 1, 2].map((i) => { const p = ((f / 50) + i / 3) % 1; return <text key={i} x={x + p * 120} y={y - p * 220} fontFamily={F.head} fontWeight={900} fontSize={50 + i * 14} fill={LAV} opacity={Math.sin(p * Math.PI)} stroke={INK2} strokeWidth={3}>Z</text>; })}</g>; };
const Clock: React.FC<{x: number; y: number; s?: number; time: string; glitch?: number}> = ({x, y, s = 1, time, glitch = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-300} y={-120} width={600} height={240} rx={40} fill="#14162a" stroke="#3b3f66" strokeWidth={10} />
    <text y={52} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={150} fill={RED} style={{filter: `drop-shadow(0 0 18px ${RED})`}} transform={`translate(${glitch * Math.sin(glitch * 40) * 12} 0)`}>{time}</text>
  </g>
);
/** head silhouette with a camera for an eye – the "security camera" brain */
const CamHead: React.FC<{x: number; y: number; s?: number; rec: number; dim?: number}> = ({x, y, s = 1, rec, dim = 0}) => {
  const f = useCurrentFrame(); const on = rec > 0.5 && Math.floor(f / 15) % 2 === 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -150 260 C -170 160 -230 120 -220 20 C -210 -150 -90 -240 40 -230 C 200 -220 260 -90 240 40 C 236 90 270 120 280 160 C 288 186 250 190 240 200 C 244 230 230 250 200 256 C 210 290 180 300 140 296 C 120 300 110 330 120 380 L -120 380 Z" fill="#2a3060" stroke="#8fa0ff" strokeWidth={8} />
      <g transform="translate(70 -20)">
        <rect x={-120} y={-70} width={220} height={140} rx={26} fill="#3c4378" stroke={INK2} strokeWidth={6} />
        <circle cx={-10} r={52} fill="#0b0d1e" stroke="#9aa4d8" strokeWidth={8} /><circle cx={-10} r={30} fill={`rgba(143,211,255,${0.9 - dim * 0.8})`} style={{filter: dim < 0.5 ? `drop-shadow(0 0 14px ${CY})` : undefined}} /><circle cx={-22} cy={-12} r={9} fill="#fff" opacity={0.8 - dim * 0.7} />
        <circle cx={70} cy={-40} r={14} fill={on ? RED : '#4a2020'} style={{filter: on ? `drop-shadow(0 0 10px ${RED})` : undefined}} />
      </g>
    </g>
  );
};
const ICONS = ['☕', '🐶', '📱', '🍕', '🚗', '☀️'];
const Strip: React.FC<{y: number; p: number; saved: number; gray?: number}> = ({y, p, saved, gray = 0}) => {
  const f = useCurrentFrame(); const off = -f * 5;
  return (
    <g transform={`translate(0 ${y})`} style={{filter: `grayscale(${gray})`}}>
      <rect x={-20} y={-110} width={W + 40} height={220} fill="#111" />
      {Array.from({length: 16}).map((_, i) => <g key={i}><rect x={((i * 72 + off) % (W + 72) + W + 72) % (W + 72) - 60} y={-100} width={40} height={24} rx={5} fill="#333" /><rect x={((i * 72 + off) % (W + 72) + W + 72) % (W + 72) - 60} y={76} width={40} height={24} rx={5} fill="#333" /></g>)}
      {ICONS.map((ic, i) => { const x = ((i * 230 + off * 0.8) % 1380 + 1380) % 1380 - 150; const show = i < Math.ceil(p * 6);
        return <g key={i} opacity={show ? 1 : 0.15}><rect x={x} y={-66} width={190} height={132} rx={10} fill="#f4ead8" /><text x={x + 95} y={26} textAnchor="middle" fontSize={78}>{ic}</text>
          {saved > i / 6 && <g transform={`translate(${x + 170} -56)`}><circle r={22} fill="#4ad07a" stroke={INK2} strokeWidth={4} /><path d="M -10 0 L -2 8 L 12 -8" stroke="#fff" strokeWidth={6} fill="none" /></g>}</g>; })}
    </g>
  );
};
const Slider: React.FC<{x: number; y: number; label: string; v: number; c: string}> = ({x, y, label, v, c}) => (
  <g transform={`translate(${x} ${y})`}>
    <text y={-330} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={40} fill={c}>{label}</text>
    <rect x={-30} y={-280} width={60} height={560} rx={30} fill="#0d1026" stroke="#3b3f66" strokeWidth={6} />
    <rect x={-22} y={-272 + 544 * (1 - v)} width={44} height={544 * v} rx={22} fill={c} opacity={0.85} style={{filter: `drop-shadow(0 0 ${12 * v}px ${c})`}} />
    <rect x={-70} y={260 - 540 * v} width={140} height={44} rx={14} fill="#e9ecf8" stroke={INK2} strokeWidth={5} />
    <text y={360} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={36} fill="#cfd6f0">{Math.round(v * 100)}%</text>
  </g>
);

// ================= scenes =================
const Hook: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const n = Math.round(10950 * easeOut(clamp01(f / r(2.6))));
  return (
    <Fade d={d} inF={0} outF={4}>
      <Room />
      <Motes seed="h4" c="200,210,255" />
      <VSvg><Bed y={1200} s={1.05} /><Zzz x={360} y={880} /></VSvg>
      <div style={{position: 'absolute', top: 360, left: 0, right: 0, textAlign: 'center', fontFamily: F.mono, fontWeight: 700, fontSize: 46, color: CY}}>NIGHTS SLEPT: <span style={{color: '#fff', fontSize: 64}}>{n.toLocaleString('en-US')}</span></div>
      <Head at={0} y={200} size={104} glow="rgba(143,211,255,0.5)">YOUR <span style={{color: YEL}}>MISSING</span><br />MOMENT</Head>
    </Fade>
  );
};
const ClockScene: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const sp = ramp(f, r(4.4), r(6.6)); const s = Math.floor(f * (0.3 + sp * 6)) % 60; const m = 47 + Math.floor(f * sp / 40) % 12;
  const glitch = f > r(6.3) ? (f - r(6.3)) / 10 : 0; const zoom = 1 + ramp(f, 0, d) * 0.2;
  return (
    <Fade d={d} inF={3} outF={4}>
      <Room dim={0.4} />
      <VSvg><g transform={`translate(540 800) scale(${zoom}) translate(-540 -800)`}><Clock x={540 + shake(f, r(6.3), 10)} y={800} s={1.3} time={glitch > 0.2 ? '??:??' : `11:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`} glitch={glitch} /></g></VSvg>
      <Head at={r(4.3)} y={420} size={92}>THE <span style={{color: YEL}}>EXACT</span><br />SECOND?</Head>
      <Tag at={r(6.1)} x={540} y={1120} c={RED}>last night</Tag>
    </Fade>
  );
};
const Cant: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const eyes = 0.2 + ramp(f, 2, 10) * 0.8;
  return (
    <Fade d={d} inF={3} outF={4}>
      <Room dim={0.2} />
      <VSvg><g transform="translate(540 1000) scale(1.7) translate(-340 -1080)"><Bed x={540} y={1180} eyes={eyes} mouth="o" /></g></VSvg>
      <Head at={r(7.1)} y={300} size={120} color="#fff">YOU <span style={{color: RED}}>CAN'T.</span></Head>
      <Head at={r(8.6)} y={1250} size={84} color={YEL} glow="rgba(255,210,63,0.5)">HERE'S WHY ↓</Head>
    </Fade>
  );
};
const Camera: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const k = ramp(f, 0, 14, easeOutBack);
  return (
    <Fade d={d} inF={3} outF={4}>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #121633, #070914)'}} />
      <Glow x={600} y={760} r={600} c="rgba(143,160,255,0.22)" />
      <VSvg>
        <CamHead x={500} y={760} s={1.25 * (0.7 + 0.3 * k)} rec={f > r(11.9) ? 1 : 0} />
        {f > r(12.0) && Array.from({length: 4}).map((_, i) => { const p = ((f - r(12.0)) / 40 + i / 4) % 1; return <path key={i} d={`M ${720 + p * 260} ${720 - 90 - p * 60} L ${720 + p * 260} ${720 + 90 + p * 60}`} stroke={CY} strokeWidth={5} opacity={(1 - p) * 0.8} />; })}
      </VSvg>
      <div style={{position: 'absolute', left: 80, top: 260, fontFamily: F.mono, fontWeight: 700, fontSize: 44, color: RED, opacity: f > r(11.9) && Math.floor(f / 15) % 2 === 0 ? 1 : 0.25}}>● REC</div>
      <div style={{position: 'absolute', right: 80, top: 260, fontFamily: F.mono, fontSize: 40, color: '#cfd6f0'}}>CAM 01 · YOUR BRAIN</div>
      <Tag at={r(10.9)} x={540} y={1200} c={CY} size={44}>SECURITY CAMERA</Tag>
    </Fade>
  );
};
const Awake: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const p = ramp(f, 0, r(18.2)); const saved = ramp(f, r(16.4), r(19.0));
  return (
    <Fade d={d} inF={3} outF={4}>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #ffcf8a 0%, #ffa86a 55%, #c96a4a 100%)'}} />
      <Glow x={540} y={300} r={520} c="rgba(255,250,220,0.8)" />
      <VSvg><Strip y={760} p={p} saved={saved} /></VSvg>
      <Head at={r(14.6)} y={300} size={110} color="#fff" glow="rgba(255,140,60,0.6)">AWAKE</Head>
      <Tag at={r(15.6)} x={540} y={420} c="#fff" size={38}>recording everything</Tag>
      <Tag at={r(18.3)} x={540} y={1060} c="#4ad07a" size={44}>SAVED AS MEMORIES</Tag>
    </Fade>
  );
};
const Switches: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const down = ramp(f, r(21.0), r(25.2)); const lean = ramp(f, r(19.6), r(21.0));
  return (
    <Fade d={d} inF={3} outF={4}>
      <Room dim={0.3 + 0.5 * down} moon={1 - down * 0.5} />
      <VSvg>
                <Slider x={330} y={760} label="ATTENTION" v={1 - down * 0.8} c={CY} />
        <Slider x={750} y={760} label="NEW MEMORIES" v={1 - clamp01(down * 1.2 - 0.1) * 0.9} c={YEL} />
      </VSvg>
      <Head at={r(19.4)} y={210} size={84}>FALLING <span style={{color: LAV}}>ASLEEP…</span></Head>
    </Fade>
  );
};
const Weird: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const g = f % 7 < 2 ? 10 : 0;
  return (
    <Fade d={d} inF={2} outF={3}>
      <AbsoluteFill style={{background: '#05060f'}} />
      <Glow x={540} y={900} r={600} c="rgba(184,164,255,0.25)" />
      <VSvg><g transform={`translate(${g} 0)`}><CamHead x={480} y={900} s={1.0} rec={1} dim={0.6} /></g></VSvg>
      <Head at={r(25.7)} y={330} size={120} color={LAV} glow="rgba(184,164,255,0.7)" x={540 + g}>IT GETS<br />WEIRD</Head>
    </Fade>
  );
};
const DREAMS: [string, number, number, number][] = [['🐟', 220, 700, 34.9], ['🪜', 860, 640, 35.2], ['🕰️', 300, 1080, 35.5], ['🎈', 820, 1040, 35.8]];
const NotOff: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const knock = f > r(30.8) && f < r(31.8);
  return (
    <Fade d={d} inF={3} outF={4}>
      <Room dim={0.75} moon={0.4} />
      <VSvg>
        <Bed y={1300} s={0.9} />
        <g transform="translate(330 1050)">{Array.from({length: 7}).map((_, i) => <circle key={i} r={40 + i * 26 + Math.sin(f / 5 + i) * 4} fill="none" stroke={LAV} strokeWidth={4} opacity={(0.6 - i * 0.08) * (0.5 + 0.5 * Math.sin(f / 9))} />)}</g>
        {knock && [0, 1, 2].map((i) => { const p = ((f - r(30.8)) / 18 + i / 3) % 1; return <path key={i} d={`M ${900 - p * 200} ${700} q -30 40 0 80`} fill="none" stroke={CY} strokeWidth={8} opacity={1 - p} strokeLinecap="round" />; })}
        {f > r(30.8) && <text x={900} y={640} fontFamily={F.head} fontWeight={900} fontSize={60} fill={CY} opacity={1 - ramp(f, r(31.6), r(32.4))}>knock knock</text>}
        {f > r(31.8) && <g opacity={ramp(f, r(31.8), r(32.4))}>{[[440, 820, 30], [520, 740, 44], [640, 600, 120]].map(([x, y, rr], i) => <ellipse key={i} cx={x} cy={y} rx={rr * 1.3} ry={rr} fill="#f2efff" stroke={INK2} strokeWidth={5} opacity={0.95} />)}<text x={640} y={620} textAnchor="middle" fontSize={90}>🦆❓</text></g>}
        {DREAMS.map(([e, x, y, t], i) => f > r(t) && <g key={i} transform={`translate(${x + Math.sin(f / 20 + i) * 20} ${y + Math.cos(f / 25 + i) * 20}) rotate(${Math.sin(f / 30 + i) * 15})`} opacity={0.85 * ramp(f, r(t), r(t) + 10)}><circle r={90} fill="rgba(184,164,255,0.22)" /><text y={34} textAnchor="middle" fontSize={100}>{e}</text></g>)}
      </VSvg>
      <Head at={r(27.7)} y={240} size={80}>NOT <span style={{color: RED}}>SWITCHED OFF</span></Head>
      <Tag at={r(31.0)} x={540} y={400} c={CY}>still hearing sounds</Tag>
      <Tag at={r(35.0)} x={540} y={480} c={LAV}>dreamlike images</Tag>
    </Fade>
  );
};
const Blank: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const wipe = ramp(f, r(37.4), r(38.6));
  return (
    <Fade d={d} inF={3} outF={3}>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #141833, #05060f)'}} />
      <div style={{position: 'absolute', left: 140, right: 140, top: 560, height: 560, borderRadius: 30, background: '#0d1026', border: '6px solid #3b3f66', padding: 40, fontFamily: F.mono, color: '#cfd6f0', fontSize: 40}}>
        <div style={{color: CY, fontWeight: 700, fontSize: 44}}>📁 LAST NIGHT · 11:52 PM</div>
        {['sounds.wav', 'strange_thought.txt', 'dream_image.png'].map((n, i) => <div key={i} style={{marginTop: 34, opacity: 1 - clamp01(wipe * 3 - i), textDecoration: wipe > i / 3 ? 'line-through' : 'none'}}>{n}</div>)}
        <div style={{position: 'absolute', bottom: 40, left: 40, color: RED, fontWeight: 700, fontSize: 52, opacity: ramp(f, r(38.1), r(38.4))}}>SAVED: 0 FILES</div>
      </div>
      <Head at={r(36.8)} y={300} size={96}>REMEMBERED:<br /><span style={{color: RED}}>NONE OF IT</span></Head>
    </Fade>
  );
};
const Stranger: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o;
  return (
    <Fade d={d} inF={2} outF={3}>
      <AbsoluteFill style={{background: '#090514'}} />
      <Glow x={540} y={960} r={520} c="rgba(255,90,78,0.2)" />
      <Head at={r(39.3)} y={900} size={130} color="#fff" glow="rgba(255,90,78,0.6)" x={540 + shake(f, r(40.0), 12)}>EVEN<br /><span style={{color: RED}}>STRANGER</span></Head>
    </Fade>
  );
};
const Wake: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const woke = ramp(f, r(41.7), r(42.1)); const wob = f > r(41.6) && f < r(42.6) ? Math.sin(f * 1.6) * 8 : 0;
  return (
    <Fade d={d} inF={3} outF={4}>
      <Room dim={0.4 - woke * 0.3} />
      <VSvg>
        <g transform={`translate(${wob} 0)`}><Bed y={1340} s={1} eyes={woke} mouth={woke > 0.5 ? 'o' : 'flat'} jolt={woke * (f < r(42.6) ? 1 : 0.3)} /></g>
        <g transform={`translate(${520 + woke * 20 + wob} ${1150})`}><rect x={0} y={-34} width={700} height={68} rx={34} fill="#e8b48e" stroke={INK2} strokeWidth={6} /><rect x={160} y={-44} width={600} height={88} rx={20} fill="#4a7a5a" stroke={INK2} strokeWidth={6} /><circle r={50} fill="#e8b48e" stroke={INK2} strokeWidth={6} /></g>
        {f > r(44.2) && <g transform="translate(560 620)" opacity={ramp(f, r(44.2), r(44.6))}><rect x={-380} y={-90} width={760} height={180} rx={70} fill="#fff" stroke={INK2} strokeWidth={8} /><path d="M -120 86 L -170 170 L -40 88" fill="#fff" stroke={INK2} strokeWidth={8} /><text y={24} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={58} fill={INK2}>"I WASN'T ASLEEP!"</text></g>}
      </VSvg>
      <Tag at={r(42.6)} x={540} y={300} c={LAV} size={44}>STAGE 1 SLEEP</Tag>
      <Tag at={r(46.4)} x={540} y={420} c={RED} size={40}>(you were)</Tag>
    </Fade>
  );
};
const Light: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const on = f < r(49.7) || (f > r(49.7) + 6 && f < r(49.7) + 12); const x = ramp(f, r(49.9), r(50.3));
  return (
    <Fade d={d} inF={3} outF={3}>
      <AbsoluteFill style={{background: on ? '#f4e6c8' : '#06070f'}} />
      <VSvg>
        <g transform="translate(540 860)"><rect x={-150} y={-230} width={300} height={460} rx={30} fill="#fbf7ee" stroke={INK2} strokeWidth={10} /><rect x={-50} y={-120} width={100} height={240} rx={18} fill="#ddd5c4" stroke={INK2} strokeWidth={6} />
          <rect x={-40} y={on ? -112 : 8} width={80} height={104} rx={14} fill="#fff" stroke={INK2} strokeWidth={6} /></g>
        {x > 0 && <g opacity={x} stroke={RED} strokeWidth={30} strokeLinecap="round"><line x1={300} y1={600} x2={780} y2={1120} /><line x1={780} y1={600} x2={300} y2={1120} /></g>}
      </VSvg>
      <Head at={r(47.5)} y={300} size={92} color={on ? INK2 : '#fff'} glow="rgba(255,255,255,0.2)">NOT A<br />LIGHT SWITCH</Head>
    </Fade>
  );
};
const Dimmer: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const v = 1 - ramp(f, r(51.4), r(53.9)) * 0.92; const ang = -130 + 260 * v;
  return (
    <Fade d={d} inF={3} outF={4}>
      <AbsoluteFill style={{background: `rgb(${Math.round(6 + 238 * v)},${Math.round(7 + 223 * v)},${Math.round(15 + 185 * v)})`}} />
      <Glow x={540} y={420} r={500} c={`rgba(255,230,170,${0.8 * v})`} />
      <VSvg>
        <g transform="translate(540 420)"><path d="M -14 -260 L 14 -260 L 14 -130 L -14 -130 Z" fill="#555" /><path d="M -110 -40 Q -100 -130 0 -136 Q 100 -130 110 -40 Z" fill="#e9dcc0" stroke={INK2} strokeWidth={6} /><circle cy={10} r={50} fill={`rgba(255,240,190,${0.2 + 0.8 * v})`} style={{filter: `drop-shadow(0 0 ${60 * v}px #ffe9a8)`}} /></g>
        <g transform="translate(540 960)"><rect x={-200} y={-260} width={400} height={520} rx={36} fill="#fbf7ee" stroke={INK2} strokeWidth={10} />
          {Array.from({length: 11}).map((_, i) => { const a = (-130 + i * 26) * Math.PI / 180; return <line key={i} x1={Math.sin(a) * 150} y1={-Math.cos(a) * 150} x2={Math.sin(a) * 175} y2={-Math.cos(a) * 175} stroke={INK2} strokeWidth={6} />; })}
          <circle r={120} fill="#e3dccd" stroke={INK2} strokeWidth={8} /><g transform={`rotate(${ang})`}><rect x={-12} y={-112} width={24} height={60} rx={10} fill={YEL} stroke={INK2} strokeWidth={4} /></g></g>
      </VSvg>
      <Head at={r(50.8)} y={1360} size={96} color="#fff" glow="rgba(255,210,63,0.4)">A <span style={{color: YEL}}>DIMMER</span></Head>
    </Fade>
  );
};
const Graph: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const draw = ramp(f, 4, r(56.5)); const q = ramp(f, r(58.2), r(58.8), easeOutBack);
  const pts = Array.from({length: 61}).map((_, i) => { const x = 120 + i * 14; const t = i / 60; const y = 520 + 560 / (1 + Math.exp(-(t - 0.5) * 10)); return [x, y]; });
  const n = Math.max(2, Math.round(draw * 61));
  return (
    <Fade d={d} inF={3} outF={4}>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #1a1f44, #07081a)'}} />
      <VSvg>
        <defs><linearGradient id="aw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={YEL} /><stop offset="1" stopColor={LAV} /></linearGradient></defs>
        <line x1={110} y1={1120} x2={980} y2={1120} stroke="#4a5080" strokeWidth={5} /><line x1={110} y1={480} x2={110} y2={1120} stroke="#4a5080" strokeWidth={5} />
        <text x={130} y={460} fontFamily={F.head} fontWeight={800} fontSize={40} fill={YEL}>AWAKE</text><text x={980} y={1180} textAnchor="end" fontFamily={F.head} fontWeight={800} fontSize={40} fill={LAV}>ASLEEP</text>
        <rect x={400} y={480} width={280} height={640} fill="rgba(184,164,255,0.12)" opacity={q} />
        <polyline points={pts.slice(0, n).map((p) => p.join(',')).join(' ')} fill="none" stroke="url(#aw)" strokeWidth={14} strokeLinecap="round" style={{filter: 'drop-shadow(0 0 10px rgba(184,164,255,0.6))'}} />
        <text x={540} y={860} textAnchor="middle" fontFamily={F.head} fontWeight={900} fontSize={170} fill={YEL} opacity={q} transform={`translate(540 800) scale(${0.6 + 0.4 * q}) translate(-540 -800)`}>?</text>
      </VSvg>
      <Head at={r(54.1)} y={260} size={88}>AWARENESS<br /><span style={{color: LAV}}>FADES</span></Head>
      <Tag at={r(58.2)} x={540} y={1250} c={LAV} size={40}>no clear "moment"</Tag>
    </Fade>
  );
};
const Tonight: React.FC<SP> = ({d, o}) => {
  const f = useCurrentFrame(); const r = (s: number) => sec(s) - o; const close = ramp(f, r(63.6), r(64.6)); const eyes = 1 - close;
  const z = 1 + ramp(f, 0, d) * 0.25;
  return (
    <Fade d={d} inF={3} outF={0}>
      <Room dim={0.3 + close * 0.6} />
      <VSvg><g transform={`translate(540 1100) scale(${z}) translate(-540 -1100)`}><Bed y={1260} s={1.1} eyes={eyes * (0.75 + 0.25 * Math.sin(f / 4))} mouth="flat" /></g>{close > 0.5 && <Zzz x={360} y={900} o={close} />}</VSvg>
      <Head at={r(59.5)} out={r(63.3)} y={300} size={90}>TONIGHT:<br /><span style={{color: YEL}}>CATCH IT</span></Head>
      <Head at={r(64.6)} y={330} size={130} color={LAV} glow="rgba(184,164,255,0.7)">MISSED IT.</Head>
    </Fade>
  );
};

const CUTS: [number, number, React.FC<SP>][] = [
  [0, 3.1, Hook], [3.1, 7.0, ClockScene], [7.0, 9.6, Cant], [9.6, 14.5, Camera], [14.5, 19.3, Awake], [19.3, 25.5, Switches], [25.5, 27.6, Weird],
  [27.6, 36.6, NotOff], [36.6, 39.2, Blank], [39.2, 41.1, Stranger], [41.1, 47.3, Wake], [47.3, 50.6, Light], [50.6, 54.0, Dimmer], [54.0, 59.3, Graph], [59.3, 67.5, Tonight],
];

export const Short04Sleep: React.FC<{withAudio?: boolean}> = ({withAudio = true}) => (
  <AbsoluteFill style={{background: '#05060a', overflow: 'hidden'}}>
    {CUTS.map(([a, b, C], i) => { const from = sec(a), d = sec(b) - from; return <Sequence key={i} from={from} durationInFrames={d}><C d={d} o={from} /></Sequence>; })}
    <Captions />
    <VignetteV />
    <Progress dur={SHORT04_DUR} c={LAV} />
    {withAudio && <Audio src={staticFile('short04/full_mix.wav')} />}
  </AbsoluteFill>
);
