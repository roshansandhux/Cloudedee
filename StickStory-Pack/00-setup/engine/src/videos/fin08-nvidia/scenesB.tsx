// fin08-nvidia scenes B: tilted night world map (export controls), Senate hearing room (no real people), AI storm map,
// "Bargain or Bomb" scale with Mr. Swipe, Ruth's greenhouse + DCA bars, recap card, outro. Every speaker on screen.
import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile} from 'remotion';
import {Cam, clamp, Depth, Flash, K, prog, S, useSec} from '../../styles/stickstory/core';
import {Character, usePose2, useExpr2} from '../../styles/stickstory/rig2';
import {HandText, Particles, Shock, Sparkle, Tag} from '../../styles/stickstory/fx';
import {RingBox, Standee} from '../../styles/stickstory/fx2';
import {Chip, Label, Slam, StageBg} from '../ai-trillion-day/kit';
import {mxy} from '../example-ram/MapPlate';
import '../ai-trillion-day/scenesA';
import {C, FINN, G, Gigi, INK, JacketChair, LINES, RUTH, Swipe, T, T2, Thermo, TYLER, useTalk, W} from './kit';

type PK = {t: number; p: string; stiff?: number}[];
const Who: React.FC<{id: string; x: number; y: number; R?: number; L: any; poses: PK; exprs: {t: number; e: any}[]; who: string; clipY?: number; prop?: React.ReactNode; sweat?: boolean}> = ({id, x, y, R = 96, L, poses, exprs, who, clipY, prop, sweat}) => {
  const {pose, impact} = usePose2(poses); const expr = useExpr2(exprs); const talk = useTalk(LINES, who);
  return <Character id={id} x={x} y={y} R={R} L={L} pose={pose} impact={impact} expr={expr} talk={talk} clipY={clipY} prop={prop} sweat={sweat} />;
};

// ================= 7. WHY CONGRESS CARES – tilted night map, chips can't cross =================
type MK = {t: number; x: number; y: number; z: number; tilt: number; rz?: number};
const mk = (keys: MK[], s: number, p: keyof MK) => interpolate(s, keys.map((k) => k.t), keys.map((k) => (k[p] as number) ?? 0), {...clamp, easing: Easing.bezier(0.65, 0, 0.35, 1)});
const SC = mxy(-121.96, 37.37), BJ = mxy(116.4, 39.9), SZ = mxy(114.06, 22.54), TW = mxy(120.97, 24.8);
const BeamUp: React.FC<{t: number; h: number; color: string; w?: number}> = ({t, h, color, w = 30}) => { const {s} = useSec(); const p = prog(s, t, 0.6, Easing.out(Easing.back(1.3))); if (p <= 0) return null;
  return <div style={{position: 'absolute', left: -w / 2, top: -h * p, width: w, height: h * p, background: `linear-gradient(to top, ${color}, rgba(255,255,255,0))`, boxShadow: `0 0 40px ${color}`, opacity: 0.9}} />; };
export const MapScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f825'); const wall = s >= T('f826');
  const mid = [(SC[0] + SZ[0]) / 2, (SC[1] + SZ[1]) / 2 - 100];
  const keys: MK[] = [{t: t0 - 0.3, x: SC[0] - 300, y: SC[1] + 80, z: 0.75, tilt: 22}, {t: T('f826'), x: mid[0], y: mid[1] + 120, z: 0.55, tilt: 30}, {t: T('f827'), x: SZ[0] + 200, y: SZ[1], z: 0.95, tilt: 45, rz: -6}, {t: T('f8a3'), x: mid[0], y: mid[1] + 120, z: 0.55, tilt: 30}, {t: T2('g806') + 0.5, x: mid[0], y: mid[1] + 120, z: 0.6, tilt: 32}];
  const x = mk(keys, s, 'x'), y = mk(keys, s, 'y'), z = mk(keys, s, 'z'), tilt = mk(keys, s, 'tilt'), rz = mk(keys, s, 'rz');
  const route = `M${SC[0]},${SC[1]} Q${mid[0]},${mid[1] - 400} ${SZ[0]},${SZ[1]}`;
  const chipU = (s * 0.35) % 1; const stopAt = 0.55;
  const q = (u: number) => { const c = [mid[0], mid[1] - 400]; return [(1 - u) ** 2 * SC[0] + 2 * (1 - u) * u * c[0] + u * u * SZ[0], (1 - u) ** 2 * SC[1] + 2 * (1 - u) * u * c[1] + u * u * SZ[1]]; };
  const wallPt = q(stopAt); const gt = useTalk(LINES, 'gigi');
  return <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 35%, #0b1f45 0%, #040b1e 70%)', perspective: 1500, perspectiveOrigin: '50% 35%'}}>
    <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: '0 0', transformStyle: 'preserve-3d', transform: `translate(960px,600px) rotateX(${tilt}deg) rotateZ(${rz}deg) scale(${z}) translate(${-x}px,${-y}px)`}}>
      <div style={{position: 'absolute', left: -3000, top: -3000, width: 9840, height: 8160, background: '#03102a'}} />
      <Img src={staticFile('example-ram/map.jpg')} style={{position: 'absolute', left: 0, top: 0, width: 3840, height: 2160}} />
      <svg width={3840} height={2160} style={{position: 'absolute', left: 0, top: 0}}>
        <path d={route} stroke={G} strokeWidth={8} strokeDasharray="20 16" strokeDashoffset={-s * 80} fill="none" opacity={prog(s, t0 + 0.6, 0.5)} />
        {!wall && <g transform={`translate(${q(chipU)[0]} ${q(chipU)[1]})`}><rect x={-22} y={-22} width={44} height={44} rx={6} fill={G} stroke={INK} strokeWidth={4} /></g>}
        {wall && <g transform={`translate(${q(Math.min(chipU, stopAt - 0.02))[0]} ${q(Math.min(chipU, stopAt - 0.02))[1]})`}><rect x={-22} y={-22} width={44} height={44} rx={6} fill={G} stroke={INK} strokeWidth={4} /></g>}
        {[BJ, SZ].map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={40 * prog(s, T('f826') + 0.4, 0.4)} fill="none" stroke={C.red} strokeWidth={6} />)}
        <circle cx={SC[0]} cy={SC[1]} r={40 * prog(s, t0, 0.4)} fill="none" stroke={G} strokeWidth={6} />
      </svg>
      <Standee x={SC[0]} y={SC[1]}><BeamUp t={t0 + 0.2} h={300} color={G} /></Standee>
      <Standee x={wallPt[0]} y={wallPt[1]}>{wall && <div style={{position: 'absolute', left: -260, top: -360 * prog(s, T('f826') + 0.3, 0.5, Easing.out(Easing.back(1.4))), width: 520, height: 360 * prog(s, T('f826') + 0.3, 0.5, Easing.out(Easing.back(1.4))), background: 'linear-gradient(rgba(255,59,48,0.75), rgba(255,59,48,0.25))', border: '6px solid #ff3b30', boxShadow: '0 0 60px #ff3b30', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: S.bold, fontWeight: 900, fontSize: 56, color: '#fff', textAlign: 'center'}}>EXPORT<br />CONTROLS</div>}</Standee>
    </div>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 300, background: 'linear-gradient(#040b1e 0%, rgba(4,11,30,0) 100%)'}} />
    <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
      <Who id="fn7" who="finn" x={250} y={780} R={80} L={FINN} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('f826'), p: 'point'}, {t: T('f827'), p: 'shrug'}, {t: T('f829'), p: 'present'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f827'), e: 'worried'}, {t: T('f829'), e: 'focused'}]} />
      {(s > T('g803') - 0.4) && <Gigi x={1680} y={720} s={0.5} talk={gt} mood={s < T('f827') ? 'sad' : 'happy'} />}
      {s > T('g803') && s < T('f827') && <g transform="translate(1500 470) rotate(-8)"><rect x={-120} y={-70} width={240} height={140} rx={12} fill="#2a4a8a" stroke={INK} strokeWidth={5} /><text y={-14} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={26} fill="#fff">PASSPORT</text><text y={30} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={24} fill={C.red}>ABSOLUTELY NOT</text></g>}
    </svg>
    <Tag x={70} y={60} text="WHY CONGRESS CARES" sub="AI CHIPS = THE QUEEN ON THE CHESSBOARD ♛" t={t0 + 0.1} cps={24} color={C.violet} size={38} />
    {s > T('f826') && s < T('g803') && <Tag x={1100} y={160} text="EXPORT CONTROLS" sub="TOP AI CHIPS CAN'T BE SOLD TO CHINA" t={W('f826', 'export')} cps={26} color={C.red} size={40} />}
    {s > T('f827') && s < T('f828') && <Tag x={1000} y={160} text="QUESTIONS: DID CHIPS SLIP PAST THE RULES?" sub="DID SECRETS LEAK? (CONCERNS RAISED, NOT PROVEN)" t={T('f827') + 0.2} cps={28} color={'#ff9a3c'} size={36} />}
    {s > T('f828') && s < T('f8a3') && <Tag x={1000} y={160} text="CHINA DENIES IT" sub="NVIDIA BOARD: NO SIGN SECRETS WERE COMPROMISED" t={T('f828') + 0.1} cps={28} color={C.cyan} size={38} />}
    {s > T('f8a3') && s < T('f829') && <Slam x={1300} y={230} t={W('f8a3', 'zero')} text="CHINA: $0 IN THE FORECAST" size={70} color={C.gold} />}
    {s > T('f829') && <Slam x={1300} y={230} t={T('f829') + 0.2} text="QUESTIONS ≠ ANSWERS" size={84} color="#ff4fa3" />}
  </AbsoluteFill>;
};

// ================= 8. THE SENATE HEARING – generic room, empty witness chair =================
export const HearingScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f830');
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 500, z: 1.0}, {t: T('f831'), x: 960, y: 560, z: 1.2}, {t: T('t809'), x: 1400, y: 600, z: 1.35}, {t: T('f8a4'), x: 560, y: 600, z: 1.35}, {t: T('f833'), x: 960, y: 540, z: 1.05}, {t: T('r801'), x: 1450, y: 600, z: 1.4}, {t: T('f834'), x: 960, y: 540, z: 1.0}, {t: T('r807'), x: 1450, y: 600, z: 1.4}];
  const flashOn = Math.floor(s * 30) % 53 < 2;
  return <AbsoluteFill style={{background: '#1a120d'}}>
    <Cam keys={cam}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'linear-gradient(#4a3628 0%, #3a2a1e 60%, #2a1c14 100%)'}} />
      <Depth d={1.3}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {Array.from({length: 12}, (_, i) => <rect key={i} x={-200 + i * 200} y={-100} width={180} height={640} fill="#5a4030" stroke="#2a1a12" strokeWidth={4} />)}
        <circle cx={960} cy={150} r={110} fill="#c9a55a" stroke={INK} strokeWidth={8} /><text x={960} y={164} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={30} fill={INK}>U.S. SENATE</text>
        <path d="M 60 470 L 1860 470 L 1900 560 L 20 560 Z" fill="#6a4a32" stroke={INK} strokeWidth={8} />
        {Array.from({length: 8}, (_, i) => <g key={i}><rect x={120 + i * 220} y={410} width={150} height={60} fill="#2a1a12" stroke={INK} strokeWidth={4} /><rect x={140 + i * 220} y={428} width={110} height={24} fill="#f4e2b8" /><text x={195 + i * 220} y={446} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={15} fill={INK}>SENATOR</text><rect x={190 + i * 220} y={380} width={10} height={40} fill="#1b1a2a" /></g>)}
      </svg></Depth>
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        <rect x={-400} y={860} width={2720} height={400} fill="#5a2a2a" />
        <rect x={700} y={760} width={520} height={40} fill="#6a4a32" stroke={INK} strokeWidth={6} /><rect x={930} y={716} width={10} height={44} fill="#1b1a2a" />
        <JacketChair x={960} y={860} s={0.9} label="WITNESS: NVIDIA CEO" />
        <Who id="fn8" who="finn" x={380} y={680} R={88} L={FINN} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('f833'), p: 'point'}, {t: T('f834'), p: 'present'}, {t: T('f835'), p: 'shrug'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f8a4'), e: 'smirk'}, {t: T('f833'), e: 'worried'}, {t: T('f835'), e: 'smirk'}]} />
        <Who id="ty8" who="tyler" x={1380} y={690} R={84} L={TYLER} clipY={1080} poses={[{t: 0, p: 'idle'}, {t: T('t809'), p: 'armsUp'}, {t: T('f8a4'), p: 'slump'}]} exprs={[{t: 0, e: 'focused'}, {t: T('t809'), e: 'laugh'}, {t: T('f8a4'), e: 'sad'}]} />
        <Who id="ru8" who="ruth" x={1620} y={700} R={82} L={RUTH} clipY={1080} poses={[{t: 0, p: 'idle'}, {t: T('r801'), p: 'holdLook'}, {t: T('r807'), p: 'present'}]} exprs={[{t: 0, e: 'smirk'}, {t: T('r801'), e: 'happy'}, {t: T('r807'), e: 'laugh'}]}
          prop={s > T('r801') - 0.3 ? <g transform="translate(-10,-40)"><path d="M -36 -10 L 36 -10 L 28 46 L -28 46 Z" fill="#e5302f" stroke={INK} strokeWidth={4} /><circle cx={-12} cy={-14} r={11} fill="#fff6d0" /><circle cx={10} cy={-18} r={11} fill="#fff6d0" /></g> : undefined} />
      </svg>
    </Cam>
    {flashOn && <AbsoluteFill style={{background: 'rgba(255,255,255,0.12)'}} />}
    <Tag x={70} y={60} text="THURSDAY · DEC 3 · 10 A.M. ET" sub="SENATE BANKING COMMITTEE · ONE WITNESS" t={t0 + 0.2} cps={24} color={C.gold} size={40} />
    {s > T('f831') && s < T('f832') && <Label x={960} y={190} t={T('f831') + 0.2} center text={'"Protecting America’s AI Advantage" – export controls'} size={46} color={C.cyan} />}
    {s > T('f832') && s < T('t809') && <Label x={960} y={190} t={T('f832') + 0.2} center text="Tue–Wed: closed doors · Thursday: PUBLIC" size={48} />}
    {s > T('f833') && s < T('r801') && <Tag x={1050} y={200} text="SEN. ELIZABETH WARREN:" sub={'HE AND THE BOARD "STILL OWE CONGRESS ANSWERS"'} t={W('f833', 'warren')} cps={28} color={C.red} size={38} />}
    {s > T('f834') && s < T('f835') && <div style={{position: 'absolute', left: 560, top: 170, width: 800, padding: '20px 34px', background: 'rgba(12,12,16,0.85)', borderLeft: `8px solid ${G}`, fontFamily: S.hand, fontWeight: 700, fontSize: 40, color: '#fff', lineHeight: 1.4}}>
      <div style={{color: G}}>WHAT TO WATCH 👀</div>
      {['① how Nvidia checks where chips end up', '② new / tighter rules on sales?', '③ anything new on the investigation'].map((x, i) => <div key={x} style={{opacity: prog(s, T('f834') + 0.5 + i * (T2('f834') - T('f834')) / 3.2, 0.3)}}>{x}</div>)}</div>}
    {s > T('f835') && s < T('r807') && <Slam x={960} y={230} t={W('f835', 'surprise')} text="SURPRISES SCARE MARKETS" size={80} color={C.gold} />}
  </AbsoluteFill>;
};

// ================= 9. NOT JUST THE DRAMA – the AI storm map =================
export const StormScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f836'); const th = useTalk(LINES, 'thermo'); const gt = useTalk(LINES, 'gigi');
  const storms: [string, number, string, string][] = [['f837', 0, '⛈️ AI BUBBLE FEARS', C.red], ['f838', 1, '🌧️ FED HIKE EXPECTED DEC 9', '#ff9a3c'], ['f839', 2, '🌩️ BORROWED MONEY → FORCED SELLING', '#ff4fa3']];
  return <AbsoluteFill style={{background: '#0b1428'}}>
    <StageBg hue="#16244a" floor="rgba(71,215,255,0.2)" />
    <svg width={1920} height={1080} style={{position: 'absolute'}}><Particles w={1920} h={1080} n={60} color="rgba(160,190,255,0.35)" seed="rain" rise={-120} size={2} /></svg>
    <div style={{position: 'absolute', left: 560, top: 140, width: 1240, height: 560, borderRadius: 20, background: '#0e1830', border: '10px solid #22304f'}}>
      <svg width={1220} height={540} style={{position: 'absolute'}}>
        <path d="M 40 420 Q 300 200 600 300 Q 900 400 1180 120" fill="none" stroke="#3b5a8a" strokeWidth={70} opacity={0.45} />
        {storms.map(([id, i, lab, col]) => s > T(id) ? <g key={id} transform={`translate(${220 + i * 380} ${200 + (i % 2) * 120}) scale(${prog(s, T(id), 0.4, Easing.out(Easing.back(1.6)))})`}>
          <ellipse rx={150} ry={70} fill="#5a6a8a" stroke={INK} strokeWidth={6} /><ellipse cx={-60} cy={-30} rx={80} ry={60} fill="#6a7a9a" stroke={INK} strokeWidth={6} /><ellipse cx={50} cy={-40} rx={90} ry={70} fill="#7a8aaa" stroke={INK} strokeWidth={6} />
          <path d="M 0 60 L -30 130 L 0 125 L -20 190 L 40 100 L 10 105 L 30 60 Z" fill={col} stroke={INK} strokeWidth={4} style={{filter: `drop-shadow(0 0 12px ${col})`}} /></g> : null)}
      </svg>
      <div style={{position: 'absolute', left: 24, top: 14, fontFamily: S.bold, fontWeight: 900, fontSize: 30, color: '#dfe6f5'}}>AI STOCK WEATHER MAP</div>
    </div>
    {storms.map(([id, , lab, col]) => s > T(id) && s < (id === 'f839' ? T('g804') : T(storms[storms.findIndex((q) => q[0] === id) + 1][0])) ? <Tag key={id} x={620} y={740} text={lab} t={T(id) + 0.1} cps={26} color={col} size={44} /> : null)}
    <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
      <Who id="fn9" who="finn" x={300} y={640} R={92} L={FINN} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('f837'), p: 'point'}, {t: T('f840'), p: 'shrug'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f837'), e: 'worried'}, {t: T('f840'), e: 'smirk'}]} />
      {s > T('h801') - 0.4 && s < T('f839') + 1 && <Thermo x={1560} y={760} s={0.5} talk={th} level={0.85} />}
      {s > T('g804') - 0.4 && <Gigi x={1560} y={760} s={0.55} talk={gt} mood={s < T('f840') ? 'sad' : 'happy'} />}
    </svg>
    <Tag x={70} y={60} text="NOT JUST THE DRAMA" sub="3 STORMS HIT ALL AI STOCKS" t={t0 + 0.1} cps={24} color={C.cyan} size={38} />
    {s > T('f840') && <Tag x={620} y={740} text="GREAT COMPANY ≠ GREAT PRICE" sub="🍋 AMAZING LEMONADE AT $200 A CUP CAN STILL FALL" t={T('f840') + 0.1} cps={28} color={C.gold} size={42} />}
  </AbsoluteFill>;
};

// ================= 10. BARGAIN OR BOMB – the balance scale, hosted by Mr. Swipe =================
export const ScaleScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('s801'); const sw = useTalk(LINES, 'swipe');
  const tiltA = s < T('f842') ? 0 : s < T('f843') ? -12 : s < T('f8a5') ? 12 : Math.sin(s * 2.5) * 3;
  return <AbsoluteFill style={{background: '#14061c'}}>
    <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 20%, #4a1a5a 0%, #1a0824 60%, #08020c 100%)'}} />
    {Array.from({length: 16}, (_, i) => <div key={i} style={{position: 'absolute', left: 960, top: -100, width: 30, height: 1300, background: i % 2 ? 'rgba(255,79,163,0.08)' : 'rgba(255,216,74,0.06)', transform: `rotate(${-60 + i * 8}deg)`, transformOrigin: '50% 0'}} />)}
    <div style={{position: 'absolute', left: 560, top: 50, width: 800, height: 130, borderRadius: 20, background: '#120a1a', border: `8px solid ${C.gold}`, fontFamily: S.bold, fontWeight: 900, fontSize: 76, color: C.gold, textAlign: 'center', lineHeight: '120px'}}>BARGAIN or BOMB?</div>
    <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
      <g transform="translate(960 980)"><path d="M -60 0 L 60 0 L 20 -420 L -20 -420 Z" fill="#8a8f9c" stroke={INK} strokeWidth={8} />
        <g transform={`translate(0,-420) rotate(${tiltA})`}><rect x={-520} y={-12} width={1040} height={24} rx={12} fill="#c9ccd6" stroke={INK} strokeWidth={7} />
          {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 480},0) rotate(${-tiltA})`}><line x1={0} y1={0} x2={-110} y2={150} stroke="#c9ccd6" strokeWidth={5} /><line x1={0} y1={0} x2={110} y2={150} stroke="#c9ccd6" strokeWidth={5} />
            <path d="M -150 150 L 150 150 Q 120 210 0 210 Q -120 210 -150 150 Z" fill={d < 0 ? '#1a5a2a' : '#7a1a1a'} stroke={INK} strokeWidth={7} /><text x={0} y={196} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={38} fill="#fff">{d < 0 ? 'BARGAIN' : 'BOMB'}</text></g>)}</g>
        <circle cx={0} cy={-420} r={26} fill="#c9ccd6" stroke={INK} strokeWidth={7} /></g>
      <Swipe x={1640} y={640} s={0.62} talk={sw} mood={s > T('s803') ? 'sad' : 'sly'} />
      <Who id="fn10" who="finn" x={280} y={660} R={92} L={FINN} clipY={1080} poses={[{t: 0, p: 'idle'}, {t: T('f841'), p: 'present'}, {t: T('f842'), p: 'point'}, {t: T('f844'), p: 'shrug'}, {t: T('f8b4'), p: 'present'}]} exprs={[{t: 0, e: 'smirk'}, {t: T('f843'), e: 'worried'}, {t: T('f844'), e: 'focused'}]} />
    </svg>
    {s > T('f842') && s < T('f843') && <Tag x={460} y={230} text="BARGAIN SIDE 🤑" sub="SALES ×2 · ≈$130B NEXT Q · AVG ANALYST TARGET ≈ $240–260" t={T('f842') + 0.1} cps={30} color={G} size={40} />}
    {s > T('f843') && s < T('f8a5') && <Tag x={460} y={230} text="WARNING SIDE ⚠️" sub="TARGETS CUT A LOT · LEADERSHIP QUESTIONS · AI SPENDING COULD SLOW" t={T('f843') + 0.1} cps={30} color={C.red} size={40} />}
    {s > T('f8a5') && s < T('s802') && <Label x={960} y={240} t={T('f8a5') + 0.2} center text="a bargain = low price vs FUTURE profits (nobody can see the future)" size={42} color={C.gold} />}
    {s > T('f844') && s < T('s803') && <Slam x={960} y={260} t={T('f844') + 0.2} text="NOBODY KNOWS 🤷" size={110} color="#ff4fa3" />}
    {s > T('f8b4') && <Tag x={460} y={230} text="THE −30% TEST" sub="IF ANOTHER 30% DROP WOULD MAKE YOU PANIC, IT'S TOO BIG A BET" t={T('f8b4') + 0.1} cps={30} color={C.cyan} size={40} />}
  </AbsoluteFill>;
};

// ================= 11. GRANDMA RUTH'S RULES – greenhouse + DCA bars =================
export const RuthScene: React.FC = () => {
  const {s} = useSec(); const t0 = T('f845');
  const rules: [string, string][] = [['r802', '1. Money you need soon ≠ one stock'], ['r803', '2. Never invest with borrowed money'], ['r804', '3. Index funds already own a slice'], ['r805', '4. Think in years, not days 🌱']];
  const cam: K[] = [{t: t0 - 0.3, x: 960, y: 540, z: 1.0}, {t: T('r802'), x: 1100, y: 540, z: 1.15}, {t: T('f8a6'), x: 960, y: 540, z: 1.0}, {t: T('r806'), x: 1250, y: 560, z: 1.3}, {t: T('f8a7'), x: 900, y: 560, z: 1.1}];
  return <AbsoluteFill style={{background: '#0d1a12'}}>
    <Cam keys={cam}>
      <div style={{position: 'absolute', left: -400, top: -300, width: 2720, height: 1680, background: 'linear-gradient(#bfe8d0 0%, #9fd8b8 70%, #6a4a32 70%)'}} />
      <Depth d={1.3}><svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>{Array.from({length: 12}, (_, i) => <line key={i} x1={-300 + i * 220} y1={-200} x2={-300 + i * 220} y2={760} stroke="#f4f6f8" strokeWidth={14} />)}<line x1={-400} y1={120} x2={2320} y2={120} stroke="#f4f6f8" strokeWidth={14} /></svg></Depth>
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {Array.from({length: 7}, (_, i) => <g key={i} transform={`translate(${120 + i * 280} 860)`} stroke={INK} strokeWidth={5}><path d="M -60 0 L 60 0 L 46 -90 L -46 -90 Z" fill="#c2603a" /><path d={`M 0 -90 Q ${Math.sin(s + i) * 8} -${150 + i * 18} 0 -${200 + i * 22 + Math.min(1, Math.max(0, s - T('r805'))) * 40}`} fill="none" stroke="#2f8f5b" strokeWidth={8} /><ellipse cx={-26} cy={-150 - i * 16} rx={26} ry={14} fill="#4ac27a" /><ellipse cx={26} cy={-180 - i * 18} rx={26} ry={14} fill="#4ac27a" /></g>)}
        <Who id="fn11" who="finn" x={620} y={600} R={92} L={FINN} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('r802'), p: 'idle'}, {t: T('f8a6'), p: 'present'}, {t: T('f8a7'), p: 'shrug'}]} exprs={[{t: 0, e: 'happy'}, {t: T('r802'), e: 'focused'}, {t: T('f8a7'), e: 'smirk'}]} />
        <Who id="ru11" who="ruth" x={1240} y={610} R={90} L={RUTH} clipY={1080} poses={[{t: 0, p: 'idle'}, {t: T('r802'), p: 'point'}, {t: T('r806'), p: 'holdLook'}]} exprs={[{t: 0, e: 'happy'}, {t: T('r803'), e: 'focused'}, {t: T('r806'), e: 'laugh'}]}
          prop={s > T('r806') ? <g transform="translate(0,-30)"><ellipse cx={0} cy={20} rx={56} ry={18} fill="#e8b46a" stroke={INK} strokeWidth={4} /><ellipse cx={0} cy={12} rx={46} ry={12} fill="#c2603a" /></g> : undefined} />
      </svg>
    </Cam>
    <Tag x={70} y={60} text="GRANDMA RUTH'S RULES" sub="FOR SCARY HEADLINES 👵" t={t0 + 0.1} cps={24} color={G} size={38} />
    {s > T('r802') && s < T('f8a6') && <div style={{position: 'absolute', left: 1180, top: 140, width: 680, padding: '22px 30px', background: 'rgba(12,12,16,0.85)', borderLeft: `8px solid ${G}`, fontFamily: S.hand, fontWeight: 700, fontSize: 38, color: '#fff', lineHeight: 1.45}}>
      {rules.map(([id, x]) => <div key={id} style={{opacity: s >= T(id) ? 1 : 0.25}}>{x}</div>)}</div>}
    {s > T('f8a6') && s < T('r806') && <DcaBars t={T('f8a6')} />}
    {s > T('r806') && s < T('f8a7') && <Slam x={1300} y={240} t={W('r806', 'pie')} text="THE PIE HELPED 🥧" size={90} color={C.gold} />}
  </AbsoluteFill>;
};
const DcaBars: React.FC<{t: number}> = ({t}) => { const {s} = useSec(); const prices = [150, 120, 100, 130, 160]; const amt = 100;
  return <div style={{position: 'absolute', left: 1140, top: 130, width: 720, height: 420, padding: 20, background: 'rgba(12,12,16,0.88)', borderLeft: `8px solid ${C.cyan}`}}>
    <div style={{fontFamily: S.bold, fontWeight: 900, fontSize: 30, color: C.cyan}}>DOLLAR-COST AVERAGING · $100 / MONTH</div>
    {prices.map((p, i) => { const sh = amt / p; const show = prog(s, t + 0.5 + i * 0.6, 0.3); return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 14, opacity: show}}>
      <div style={{width: 120, fontFamily: S.hand, fontWeight: 700, fontSize: 28, color: '#dfe6f5'}}>price ${p}</div>
      <div style={{height: 34, width: sh * 300 * show, background: p < 140 ? G : C.gold, borderRadius: 6}} />
      <div style={{fontFamily: S.bold, fontWeight: 900, fontSize: 26, color: '#fff'}}>{sh.toFixed(2)} sh</div></div>; })}
    <div style={{marginTop: 10, fontFamily: S.hand, fontWeight: 700, fontSize: 26, color: '#9fb3d9'}}>low price → more shares · example only</div>
  </div>; };

// ================= 12. RECAP + OUTRO =================
export const RecapScene: React.FC = () => {
  const {s} = useSec(); const items: [string, string, string][] = [['f847', '📉 Nov −25.5% · ≈ −36% from the record', C.red], ['f848', '💚 business growing · many storms at once', G], ['f849', '🏛️ Thursday: chips & China · investigation', C.gold], ['f850', '🤷 nobody knows → follow Grandma’s rules', C.cyan]];
  return <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #0f2a18 0%, #03080a 75%)'}}>
    <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}><Particles w={1920} h={1080} n={50} color="rgba(118,255,58,0.35)" seed="rc" rise={30} />
      <Who id="fn12" who="finn" x={330} y={620} R={100} L={FINN} clipY={1080} poses={[{t: 0, p: 'present'}, {t: T('f850'), p: 'shrug'}]} exprs={[{t: 0, e: 'focused'}, {t: T('f850'), e: 'smirk'}]} /></svg>
    <div style={{position: 'absolute', left: 700, top: 170, width: 1100, padding: '30px 44px', background: 'rgba(12,12,16,0.85)', borderLeft: `10px solid ${C.gold}`, fontFamily: S.hand, fontWeight: 700, fontSize: 50, color: '#fff', lineHeight: 1.6}}>
      <div style={{fontFamily: S.bold, fontWeight: 900, fontSize: 46, color: C.gold}}>RECAP</div>
      {items.map(([id, x, c]) => <div key={id} style={{color: c, opacity: prog(s, T(id) + 0.2, 0.3)}}>{x}</div>)}</div>
  </AbsoluteFill>;
};
export const OutroScene: React.FC = () => {
  const {s} = useSec(); const sw = useTalk(LINES, 'swipe'); const sub = W('f851', 'subscribe');
  return <AbsoluteFill style={{background: '#06040c'}}>
    <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 30%, #2a2048 0%, #120c22 60%, #06040c 100%)'}} />
    <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
      <path d="M-300,820 L2220,820 L2220,1300 L-300,1300Z" fill="#2a2238" stroke={INK} strokeWidth={8} />
      <Who id="ty12" who="tyler" x={900} y={600} R={96} L={TYLER} clipY={822} poses={[{t: 0, p: 'think'}, {t: W('t807', 'index'), p: 'armsUp'}]} exprs={[{t: 0, e: 'focused'}, {t: W('t807', 'index'), e: 'laugh'}]} />
      <Who id="fn13" who="finn" x={480} y={620} R={86} L={FINN} clipY={822} poses={[{t: 0, p: 'idle'}, {t: T('f851'), p: 'present'}]} exprs={[{t: 0, e: 'happy'}, {t: T('f851'), e: 'laugh'}]} />
      <Swipe x={1450} y={560} s={0.6} talk={sw} mood={s > T('s804') ? 'sad' : 'shock'} />
    </svg>
    {s > T('t807') && s < T('s804') && <Tag x={70} y={80} text="TYLER'S NEW PLAN ✅" sub="NO PANIC SELLING · NO LOANS · INDEX FUND" t={T('t807') + 0.3} cps={26} color={G} size={40} />}
    {s > sub && <div style={{position: 'absolute', left: 960, top: 230, transform: `translate(-50%,-50%) scale(${prog(s, sub, 0.4, Easing.out(Easing.back(1.6)))})`, padding: '28px 80px', borderRadius: 24, background: s > sub + 1.4 ? '#2a2a33' : '#ff2d2d', border: '8px solid #17110d', fontFamily: S.bold, fontWeight: 900, fontSize: 76, color: '#fff', boxShadow: '0 14px 0 #17110d'}}>{s > sub + 1.4 ? 'SUBSCRIBED ✓' : 'SUBSCRIBE'}</div>}
    {s > T('f851') + 1 && <div style={{position: 'absolute', left: 0, width: 1920, top: 330, textAlign: 'center', fontFamily: S.hand, fontWeight: 700, fontSize: 30, color: '#9fb3d9'}}>education & entertainment only · not financial advice · Finn is 14</div>}
  </AbsoluteFill>;
};
export {Chip, HandText, RingBox, Sparkle, Shock, Flash};
