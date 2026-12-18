// Chapter 8 (talk, games, music, art, the Lion-man) + chapter 9 (after sunset: sharing, cooking, fire, stories, sky).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {T, F, ramp, keys, easeOut, easeOutBack, clamp01} from '../../doc/lib';
import {Cam, Appear, Chip, Statement, Stamp} from '../../doc/kit';
import {Person} from '../../doc/Person';
import {Steppe, PAL, mixPal, Fire, FireGlow, Hut, Beast, LOOK, BabyProp, SpearProp, Svg, ReconTag, Ember, Meat, Flute, LionMan, CaveWall, HandStencil, Stars, TorchProp} from '../../doc/ice';
import {SP, A, B, P, Big, Lower, Src, io, Lit, NoChip, Card} from './common';

const INK = '#1b1410';
const Bubble: React.FC<{x: number; y: number; at: number; out?: number; icon: React.ReactNode; flip?: boolean}> = ({x, y, at, out, icon, flip}) => {
  const f = useCurrentFrame(); const p = ramp(f, at, at + 10, easeOutBack) * (out === undefined ? 1 : 1 - ramp(f, out, out + 8));
  if (p <= 0) return null;
  return <g transform={`translate(${x},${y + Math.sin(f / 14 + x) * 4}) scale(${p})`}><ellipse cx={0} cy={0} rx={74} ry={52} fill="#f3e4c4" stroke={INK} strokeWidth={5} /><path d={flip ? 'M 20 44 L 50 84 L 44 40 Z' : 'M -20 44 L -50 84 L -44 40 Z'} fill="#f3e4c4" stroke={INK} strokeWidth={5} /><g>{icon}</g></g>;
};
const ico = {
  meat: <g transform="scale(0.5)"><Meat x={0} y={0} s={1} /></g>,
  berry: <g>{[[-16, -6], [0, -12], [16, -6], [-8, 8], [8, 8]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={10} fill="#9a2a3a" stroke={INK} strokeWidth={3} />)}</g>,
  angry: <g><circle cx={0} cy={0} r={28} fill="#e65a3a" /><path d="M -14 -6 L -4 -2 M 14 -6 L 4 -2 M -12 14 Q 0 6 12 14" stroke={INK} strokeWidth={4} fill="none" /></g>,
  scale: <g stroke={INK} strokeWidth={4} fill="none"><line x1={0} y1={-26} x2={0} y2={24} /><line x1={-34} y1={-16} x2={34} y2={-16} /><path d="M -34 -16 L -44 8 L -24 8 Z M 34 -16 L 24 8 L 44 8 Z" fill="#f2b84b" /></g>,
};

// a reusable night camp (everyone around the fire)
const NightCamp: React.FC<{d: number; f: number; k?: number; seed: string; ks?: [number, number, number, number][]; people?: boolean; talk?: number; milky?: number; dim?: number; children?: React.ReactNode}> = ({d, f, k = 1, seed, ks, people = true, talk = -1, milky = 0.4, dim = 0, children}) => {
  const ring: [number, any, number, boolean][] = [[560, LOOK.oru, 0.4, false], [740, LOOK.tali, 0.26, false], [1180, LOOK.sena, 0.4, true], [1380, LOOK.neka, 0.4, true], [1580, LOOK.hunter1, 0.4, true], [380, LOOK.woman2, 0.38, false]];
  return (
    <Cam d={d} ks={ks ?? [[0, 1.0, 0, 0], [d, 1.08, 0, -10]]}>
      <Steppe pal={PAL.night} stars={1} milky={milky} seed={seed}>
        <Hut x={180} y={740} s={0.5} dark={0.5} glow={0.3} /><Hut x={1780} y={740} s={0.45} dark={0.5} bones glow={0.2} />
        <Fire x={960} y={880} s={0.7 * k + 0.2} k={k} />
      </Steppe>
      {people && <Lit k={0.62 + 0.25 * k - dim} warm={0.7}>{ring.map(([x, lk, s, fl], i) => <Person key={i} x={x} y={1010 - (s < 0.3 ? 0 : 10)} s={s} look={lk} pose={talk === i ? 'point' : 'down'} talk={talk === i} mouth={talk === i ? 'o' : 'smile'} flip={fl} seed={i} />)}</Lit>}
      {children}
      <FireGlow x={960} y={820} r={700 + 300 * k} k={0.6 + 0.4 * k} />
      <Ember n={24} seed={seed} o={k} area={[760, 300, 1160, 880]} />
    </Cam>
  );
};

// ---------------------------------------------------------------- CH8 talk: mostly, with each other – gossip keeps people honest
export const Talk: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const pie = ramp(f, P(L, 'h04', 0.45), P(L, 'h04', 0.75), easeOut);
  const pieO = io(f, P(L, 'h04', 0.4), A(L, 'h05', -4));
  return (
    <AbsoluteFill>
      <Cam d={d} ks={[[0, 1.0, 0, 0], [A(L, 'h03'), 1.12, -60, -20], [d, 1.18, 60, -20]]}>
        <Steppe pal={PAL.day} seed="tk" sun={[1700, 220, 30]}><Hut x={1660} y={760} s={0.5} /><Hut x={260} y={760} s={0.5} bones /></Steppe>
        {[[520, LOOK.neka, false], [760, LOOK.woman2, false], [1160, LOOK.sena, true], [1400, LOOK.oru, true]].map(([x, lk, fl], i) => {
          const spk = Math.floor(f / 40) % 4 === i && f > A(L, 'h03');
          return <Person key={i} x={x as number} y={1030} s={0.42} look={lk as any} pose={spk ? (i % 2 ? 'point' : 'hips') : 'down'} talk={spk} mouth={spk ? 'o' : 'smile'} brow={spk && f > A(L, 'h04') ? 'raise' : 'flat'} flip={fl as boolean} seed={i} />;
        })}
        <Svg>
          <Bubble x={520} y={440} at={P(L, 'h03', 0.3)} out={A(L, 'h05', 0)} icon={ico.berry} />
          <Bubble x={1160} y={420} at={P(L, 'h03', 0.5)} out={A(L, 'h05', 0)} icon={ico.meat} flip />
          <Bubble x={780} y={360} at={P(L, 'h03', 0.75)} out={A(L, 'h05', 0)} icon={ico.angry} />
          <Bubble x={1400} y={400} at={P(L, 'h04', 0.2)} out={A(L, 'h05', 0)} icon={ico.scale} flip />
        </Svg>
      </Cam>
      <Statement text="With no phones and no TV… how did people fill their free time?" at={A(L, 'h01', 0)} out={A(L, 'h02', -4)} y={140} size={54} />
      <Big at={A(L, 'h02', 0)} out={A(L, 'h03', 10)} y={140} text="Mostly, with each other." color={T.gold} size={72} />
      {pieO > 0 && <div style={{position: 'absolute', left: 1360, top: 120, width: 460, opacity: pieO, background: 'rgba(16,10,6,0.82)', borderRadius: 18, padding: 22, border: '1.5px solid rgba(242,184,75,0.4)'}}>
        <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 18, letterSpacing: 3, color: T.gold}}>DAYTIME TALK · JU/'HOANSI</div>
        <svg width="416" height="230" viewBox="0 0 416 230"><circle cx={110} cy={115} r={90} fill="#3a4a5a" />
          <path d={`M 110 115 L 110 25 A 90 90 0 ${pie * 120 > 180 ? 1 : 0} 1 ${110 + 90 * Math.sin(pie * 2.094)} ${115 - 90 * Math.cos(pie * 2.094)} Z`} fill={T.red} />
          <text x={220} y={100} fill="#fff" fontFamily={F.head} fontWeight={900} fontSize={42}>≈ ⅓</text>
          <text x={220} y={136} fill="#c6d0de" fontFamily={F.head} fontWeight={700} fontSize={18}>complaints, criticism</text><text x={220} y={160} fill="#c6d0de" fontFamily={F.head} fontWeight={700} fontSize={18}>& gossip</text></svg>
      </div>}
      <Appear at={A(L, 'h05', 4)}><Chip x={960} y={140} center text="gossip = how a small group stays honest" color={T.gold} size={32} /></Appear>
      <Appear at={P(L, 'h05', 0.6)}><Chip x={960} y={220} center text="don't share → everyone knows by tonight" color={T.red} size={30} /></Appear>
      <Src at={A(L, 'h04')} text="Wiessner 2014, PNAS – 'Embers of society'" />
      <ReconTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH8 games: wrestling, racing, string figures, laughter
export const Games: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const runX = ((f * 7) % 2600) - 400;
  const laugh = ramp(f, A(L, 'h07', 0), A(L, 'h07', 14));
  return (
    <AbsoluteFill>
      <Cam d={d} ks={[[0, 1.05, 0, 0], [d, 1.0, 0, 0]]}>
        <Steppe pal={mixPal(PAL.day, PAL.golden, 0.4)} seed="gm" sun={[1650, 300, 32]} />
        <Person x={runX} y={1040} s={0.28} look={LOOK.tali} pose="wave" mouth="grin" seed={1} style={{transform: `translateY(${-Math.abs(Math.sin(f / 4)) * 20}px)`}} />
        <Person x={runX - 160} y={1040} s={0.28} look={LOOK.kid2} pose="point" mouth="grin" seed={2} style={{transform: `translateY(${-Math.abs(Math.sin(f / 4 + 1)) * 20}px)`}} />
        <Person x={760} y={1030} s={0.42} look={LOOK.hunter1} pose="hips" mouth="grin" seed={3} style={{transform: `rotate(${Math.sin(f / 9) * 6}deg)`, transformOrigin: '760px 1030px'}} />
        <Person x={930} y={1030} s={0.42} look={LOOK.oru} pose="hips" mouth="grin" flip seed={4} style={{transform: `rotate(${-Math.sin(f / 9) * 6}deg)`, transformOrigin: '930px 1030px'}} />
        <Person x={1400} y={1030} s={0.4} look={LOOK.neka} pose="hold" seed={5} mouth={laugh > 0 ? 'grin' : 'smile'} prop={<g stroke="#e8dcc0" strokeWidth={4} fill="none"><path d="M -40 -30 L 40 30 M -40 30 L 40 -30 M -40 -30 L -40 30 M 40 -30 L 40 30" /><path d="M -40 0 L 40 0" /></g>} />
        <Person x={1600} y={1030} s={0.4} look={LOOK.sena} pose="down" seed={6} flip mouth={laugh > 0 ? 'grin' : 'smile'} />
        {laugh > 0 && <Svg>{[['HA', 1380, 560], ['HA', 1460, 520], ['HA!', 1600, 540], ['HAHA', 850, 520]].map(([t, x, y], i) => { const t0 = ((f + i * 17) % 60) / 60; return <text key={i} x={x as number} y={(y as number) - t0 * 60} opacity={laugh * Math.sin(t0 * Math.PI)} fill="#fff" fontFamily={F.head} fontWeight={900} fontSize={42}>{t}</text>; })}</Svg>}
      </Cam>
      {['WRESTLING', 'RACING', 'THROWING CONTESTS', 'GUESSING GAMES', 'STRING FIGURES'].map((t, i) => <Appear key={t} at={P(L, 'h06', 0.15 + i * 0.15)} out={A(L, 'h07', -4)}><Chip x={240 + i * 360} y={150} center text={t} color={T.gold} size={26} /></Appear>)}
      <Big at={A(L, 'h07', 4)} out={P(L, 'h07', 0.5)} y={140} text="Jokes. Teasing. Laughter." color={T.gold} size={70} />
      <Appear at={P(L, 'h07', 0.5)}><Chip x={960} y={140} center text="laughter: in every human culture – and in other apes" color={T.gold} size={30} /></Appear>
      <Appear at={P(L, 'h07', 0.75)}><Chip x={960} y={220} center text="older than our species" color={T.cyan} size={30} /></Appear>
      <Src at={A(L, 'h07')} text="Davila-Ross et al. 2009, Current Biology" />
      <ReconTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH8 music: the Hohle Fels flute
export const Music: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const play = ramp(f, A(L, 'h10', 0), A(L, 'h10', 20)); const other = ramp(f, A(L, 'h11', -6), A(L, 'h11', 14));
  const notes = (x: number, y: number, o: number) => Array.from({length: 6}).map((_, i) => { const t = ((f + i * 13) % 80) / 80; return <text key={i} x={x + t * 220 + Math.sin(t * 9 + i) * 20} y={y - t * 160} opacity={o * Math.sin(t * Math.PI)} fill={T.gold} fontSize={44} fontFamily={F.head}>{i % 2 ? '♪' : '♫'}</text>; });
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, #3e2c1c, #0b0704 78%)'}}>
      <AbsoluteFill style={{opacity: 1 - play}}>
        <Cam d={d} z={[1.0, 1.12]}>
          <Svg><Flute x={960} y={540} s={1.5 + ramp(f, A(L, 'h09'), B(L, 'h09')) * 0.3} rot={-6} />
            {[-140, -70, 0, 70, 140].map((xx, i) => <circle key={i} cx={960 + xx * 1.5} cy={540 - xx * 0.16} r={28} fill="none" stroke={T.gold} strokeWidth={4} opacity={ramp(f, P(L, 'h09', 0.55 + i * 0.05), P(L, 'h09', 0.6 + i * 0.05))} />)}</Svg>
        </Cam>
        <Big at={A(L, 'h08', 2)} out={A(L, 'h09', 0)} y={260} text="And they made music." color={T.gold} size={80} />
        <Lower at={A(L, 'h09', 6)} kicker="Hohle Fels Cave · Germany" text="Flute from a vulture's wing bone" y={110} color={T.gold} />
        <Appear at={P(L, 'h09', 0.55)}><Chip x={960} y={760} center text="5 finger holes" color={T.gold} size={34} /></Appear>
        <Appear at={P(L, 'h09', 0.8)}><Chip x={960} y={850} center text="≈ 35,000 – 40,000 years old" color={T.cyan} size={34} /></Appear>
        <Src text="Conard et al. 2009, Nature" />
      </AbsoluteFill>
      {play > 0 && <AbsoluteFill style={{opacity: play * (1 - other)}}>
        <NightCamp d={d} f={f} seed="ms" talk={-1}>
          <Lit k={0.9} warm={0.6}><Person x={960} y={1040} s={0.44} look={LOOK.hunter1} pose="hold" prop={<g transform="rotate(-80) scale(0.3)"><Flute x={0} y={0} /></g>} mouth="flat" seed={7} /></Lit>
          <Svg>{notes(1000, 520, play)}</Svg>
        </NightCamp>
        {['before writing', 'before farming', 'before cities'].map((t, i) => <Appear key={t} at={P(L, 'h10', 0.45 + i * 0.12)}><Chip x={560 + i * 400} y={150} center text={t} color={T.gold} size={30} /></Appear>)}
      </AbsoluteFill>}
      {other > 0 && <AbsoluteFill style={{opacity: other}}>
        <NightCamp d={d} f={f} seed="ms2" talk={1}>
          <Svg>{notes(560, 560, 1)}{notes(1380, 560, 1)}</Svg>
        </NightCamp>
        <Statement text="Flutes were probably the 'expensive' instruments." at={A(L, 'h11', 0)} y={130} size={52} />
        {['VOICES', 'CLAPPING', 'HIDE DRUMS', 'RATTLES'].map((t, i) => <Appear key={t} at={P(L, 'h11', 0.4 + i * 0.1)}><Chip x={420 + i * 360} y={240} center text={t} color={T.gold} size={28} /></Appear>)}
        <Appear at={P(L, 'h11', 0.82)}><Chip x={960} y={320} center text="leave almost no trace" color="#c6d0de" size={26} /></Appear>
      </AbsoluteFill>}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH8 art: Chauvet animals, multi-head horses, hand stencils
export const Art: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const hands = ramp(f, A(L, 'h15', -6), A(L, 'h15', 14));
  const torchX = keys(f, [[0, 300], [A(L, 'h13'), 500], [A(L, 'h14'), 1100], [A(L, 'h15'), 1500]]);
  const draw = (at: number) => ramp(f, at, at + 40, easeOut);
  const heads = Math.floor((f / 6) % 4);
  return (
    <AbsoluteFill style={{background: '#050302'}}>
      <AbsoluteFill style={{opacity: 1 - hands}}>
        <Cam d={d} ks={[[0, 1.25, 300, 0], [A(L, 'h13'), 1.05, 100, 0], [A(L, 'h14'), 1.3, -200, -30], [d, 1.3, -260, -30]]}>
          <CaveWall light={[torchX, 520]} seed="art" r={700 + Math.sin(f / 3) * 30}>
            <g opacity={draw(P(L, 'h13', 0.2))} transform="translate(420,520) scale(0.7)"><Beast kind="lion" x={0} y={0} s={1} paint /></g>
            <g opacity={draw(P(L, 'h13', 0.35))} transform="translate(760,470) scale(0.6)"><Beast kind="horse" x={0} y={0} s={1} paint /></g>
            <g opacity={draw(P(L, 'h13', 0.5))} transform="translate(1020,560) scale(0.55)"><Beast kind="rhino" x={0} y={0} s={1} paint /></g>
            <g opacity={draw(P(L, 'h13', 0.65))} transform="translate(1320,520) scale(0.55)"><Beast kind="mammoth" x={0} y={0} s={1} paint /></g>
            <g opacity={draw(A(L, 'h14', 10))} transform="translate(1500,360) scale(0.55)"><Beast kind="horse" x={0} y={0} s={1} paint heads={f > P(L, 'h14', 0.4) ? 1 + heads : 1} /></g>
          </CaveWall>
        </Cam>
        <Big at={A(L, 'h12', 0)} out={A(L, 'h13', 0)} y={140} text="Then there's the art." color={T.gold} size={76} />
        <Lower at={A(L, 'h13', 6)} out={A(L, 'h14', -4)} kicker="Chauvet Cave · France · > 30,000 years ago" text="Lions, horses, rhinos, mammoths – by torchlight" y={110} color={T.gold} />
        <Appear at={P(L, 'h14', 0.1)}><Chip x={960} y={150} center text="bumps in the rock → 3D shape" color={T.gold} size={30} /></Appear>
        <Big at={P(L, 'h14', 0.6)} y={930} text="An Ice Age animation?" color={T.gold} size={56} />
        <Src text="Quiles et al. 2016, PNAS" />
      </AbsoluteFill>
      {hands > 0 && <AbsoluteFill style={{opacity: hands}}>
        <CaveWall light={[960, 520]} seed="hs" r={900}>
          {Array.from({length: 14}).map((_, i) => { const at = A(L, 'h15', 10) + i * 9; const x = 240 + (i % 7) * 240 + (i > 6 ? 120 : 0); const y = i > 6 ? 660 : 380;
            const woman = [0, 1, 2, 4, 5, 7, 8, 9, 11, 12].includes(i);
            return <g key={i}><HandStencil x={x} y={y} s={0.9 + (i % 3) * 0.1} rot={-20 + (i * 13) % 40} o={ramp(f, at, at + 10)} color={i % 3 === 0 ? '#2a1a12' : '#b0301c'} />
              {f > P(L, 'h16', 0.5) && <circle cx={x} cy={y} r={92} fill="none" stroke={woman ? T.gold : '#c6d0de'} strokeWidth={4} opacity={ramp(f, P(L, 'h16', 0.5) + i * 2, P(L, 'h16', 0.55) + i * 2)} />}</g>; })}
        </CaveWall>
        <Lower at={A(L, 'h15', 6)} out={A(L, 'h16', -4)} kicker="Across Europe" text="Hand pressed to the wall, paint blown around it" y={110} color={T.gold} />
        <Big at={P(L, 'h16', 0.45)} out={A(L, 'h17', -4)} y={140} text="≈ 3 in 4 probably women" sub="based on finger lengths" color={T.gold} size={66} />
        <NoChip x={960} y={170} text="THE LONE MALE CAVE ARTIST" at={A(L, 'h17', 0)} strike={P(L, 'h17', 0.6)} size={40} />
        <Src at={A(L, 'h16')} text="Snow 2013, American Antiquity" />
      </AbsoluteFill>}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH8 lion: the Lion-man – imagining things that aren't real
export const Lion: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const show = ramp(f, A(L, 'h19', 0), A(L, 'h19', 30), easeOut);
  const split = ramp(f, A(L, 'h20', 0), A(L, 'h20', 30), easeOut);
  const rot = Math.sin(f / 50) * 6;
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle ${300 + show * 500}px at 960px 560px, #4a3420, #060403 80%)`}}>
      <Statement text="And some art went far beyond animals." at={A(L, 'h18', 0)} out={A(L, 'h19', 0)} y={440} size={64} />
      <Svg o={show}>
        <g transform={`translate(${960 + split * 380},0)`}><g transform={`translate(0,860) rotate(${rot}) translate(0,-860)`}><LionMan x={0} y={860} s={1.6} glow={show} /></g></g>
        <g opacity={split}>
          <g transform="translate(330,760) scale(0.55)"><Beast kind="lion" x={0} y={0} s={1} /></g>
          <text x={330} y={830} textAnchor="middle" fill={T.gold} fontFamily={F.head} fontWeight={900} fontSize={34}>LION</text>
          <text x={700} y={600} textAnchor="middle" fill="#fff" fontFamily={F.head} fontWeight={900} fontSize={80}>+</text>
        </g>
      </Svg>
      {split > 0 && <div style={{position: 'absolute', left: 520, top: 380, opacity: split}}><svg width="200" height="420" viewBox="-100 -420 200 420"><circle cx={0} cy={-360} r={40} fill="#f3e4c4" /><path d="M -50 0 L -40 -300 Q 0 -320 40 -300 L 50 0 Z" fill="#f3e4c4" /></svg><div style={{textAlign: 'center', fontFamily: F.head, fontWeight: 900, fontSize: 34, color: T.gold}}>HUMAN</div></div>}
      <Lower at={A(L, 'h19', 10)} out={A(L, 'h20', -4)} kicker="Hohlenstein-Stadel · Germany · ≈ 40,000 years ago" text="The Lion-man – carved from mammoth ivory" y={110} color={T.gold} />
      <Statement text="Nothing like it exists in nature. Someone imagined it." at={A(L, 'h20', 0)} out={A(L, 'h21', -4)} y={140} size={54} hi={['imagined']} />
      <Big at={A(L, 'h21', 4)} y={130} text="Stories about things that aren't real" sub="maybe one of the oldest signs of it" color={T.gold} size={60} />
      <Src at={A(L, 'h19')} text="Museum Ulm · Hohlenstein-Stadel" />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH9 dusk: the hunt worked – sharing, modesty
export const Dusk: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const walk = ramp(f, 0, A(L, 'i02', 30));
  const share = ramp(f, A(L, 'i03', 0), P(L, 'i03', 0.7));
  const brag = io(f, P(L, 'i04', 0.35), B(L, 'i04', -10));
  return (
    <AbsoluteFill>
      <Cam d={d} ks={[[0, 1.0, 0, 0], [A(L, 'i03'), 1.0, 0, 0], [d, 1.1, 0, -20]]}>
        <Steppe pal={PAL.dusk} seed="dk" sun={[1500, 660, 50]}><Hut x={700} y={760} s={0.5} glow={0.4} /><Hut x={1240} y={760} s={0.45} bones glow={0.3} /><Fire x={960} y={880} s={0.5} k={0.6} /></Steppe>
        <Lit k={0.85} warm={0.6}>
          {[[1700 - walk * 700, LOOK.oru], [1860 - walk * 700, LOOK.hunter1], [2020 - walk * 700, LOOK.hunter2]].map(([x, lk], i) =>
            <Person key={i} x={x as number} y={1030} s={0.42} look={lk as any} pose={i === 0 ? 'give' : 'hold'} prop={i === 0 ? <SpearProp /> : <g transform={`translate(0,${-30 * share})`} opacity={1 - share}><Meat x={0} y={0} s={0.8} cooked={0} /></g>} flip mouth={brag > 0 && i === 1 ? 'grin' : 'smile'} seed={i} style={{transform: walk < 1 ? `translateY(${-Math.abs(Math.sin(f / 6 + i)) * 8}px)` : undefined}} />)}
          {[[300, LOOK.neka], [470, LOOK.tali], [620, LOOK.sena]].map(([x, lk], i) => <Person key={'c' + i} x={x as number} y={1030} s={i === 1 ? 0.27 : 0.4} look={lk as any} pose={share > 0.3 ? 'hold' : 'wave'} prop={share > 0.3 + i * 0.15 ? <Meat x={0} y={0} s={0.6} cooked={0} /> : undefined} mouth="grin" seed={i + 4} />)}
        </Lit>
        <FireGlow x={960} y={820} k={0.6} />
      </Cam>
      <Lower at={A(L, 'i01', 6)} out={A(L, 'i02', -4)} kicker="Dusk" text="Oru and his friends come back to camp" y={110} color={T.gold} />
      <Big at={A(L, 'i02', 4)} out={A(L, 'i03', 0)} y={140} text="Today, the hunt worked." color={T.gold} size={72} />
      <Appear at={P(L, 'i03', 0.15)} out={A(L, 'i04', 0)}><Chip x={960} y={140} center text="shared with everyone – not just family" color={T.gold} size={32} /></Appear>
      <Appear at={P(L, 'i03', 0.7)} out={A(L, 'i04', 0)}><NoChip x={960} y={240} text="BOASTING" at={P(L, 'i03', 0.7)} strike={P(L, 'i03', 0.85)} size={36} /></Appear>
      <Big at={A(L, 'i04', 4)} y={140} text="Act modest." sub="bragging gets you mocked – it keeps big egos small" color={T.gold} size={70} />
      <Src text="Lee 1979; Wiessner 2014" />
      <ReconTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH9 cook: cooking was a superpower
export const Cook: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const cooked = ramp(f, A(L, 'i05', 10), B(L, 'i05'));
  const sup = ramp(f, A(L, 'i06', -6), A(L, 'i06', 14)); const brain = ramp(f, A(L, 'i07', -6), A(L, 'i07', 14));
  return (
    <AbsoluteFill style={{background: '#0a0604'}}>
      <AbsoluteFill style={{opacity: 1 - sup}}>
        <Cam d={d} z={[1.1, 1.2]}>
          <Svg><rect x={0} y={0} width={1920} height={1080} fill="#1a1008" /><ellipse cx={960} cy={760} rx={700} ry={180} fill="#3a2414" />
            <Fire x={960} y={800} s={1.3} k={0.8} />
            <Meat x={760} y={640} s={1.6} rot={-10} cooked={cooked} /><Meat x={1180} y={650} s={1.4} rot={14} cooked={cooked * 0.9} />
            {[[860, 830], [1060, 840], [960, 860]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={50} ry={24} fill={`rgb(${120 + cooked * 30},${80 - cooked * 20},${50 - cooked * 20})`} stroke={INK} strokeWidth={5} />)}
          </Svg>
          <FireGlow x={960} y={700} k={1} r={900} />
          <Ember n={30} seed="ck" area={[600, 300, 1320, 800]} />
        </Cam>
        <Appear at={P(L, 'i05', 0.3)}><Chip x={560} y={260} center text="meat roasted on the embers" color={T.gold} size={30} /></Appear>
        <Appear at={P(L, 'i05', 0.65)}><Chip x={1360} y={260} center text="roots baked in the ashes" color={T.gold} size={30} /></Appear>
      </AbsoluteFill>
      {sup > 0 && <AbsoluteFill style={{opacity: sup * (1 - brain), background: 'radial-gradient(ellipse at 50% 50%, #4a2e18, #0c0705 78%)'}}>
        <Big at={A(L, 'i06', 0)} y={160} text="Cooking was a superpower." color={T.gold} size={76} />
        {['SOFTER', 'SAFER', 'EASIER TO DIGEST'].map((t, i) => <Appear key={t} at={P(L, 'i06', 0.2 + i * 0.12)} pop><Chip x={480 + i * 480} y={460} center text={t} color={T.gold} size={42} /></Appear>)}
        <div style={{position: 'absolute', left: 560, top: 640, width: 800, opacity: ramp(f, P(L, 'i06', 0.6), P(L, 'i06', 0.7))}}>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 24, color: '#c6d0de', marginBottom: 10}}>energy you get from every bite</div>
          {[['RAW', 0.55, '#8d9bb0'], ['COOKED', 1, T.gold]].map(([t, w, c], i) => <div key={t as string} style={{display: 'flex', alignItems: 'center', gap: 16, marginBottom: 14}}><div style={{width: 140, fontFamily: F.head, fontWeight: 900, fontSize: 26, color: c as string}}>{t}</div>
            <div style={{height: 40, borderRadius: 8, background: c as string, width: 600 * (w as number) * ramp(f, P(L, 'i06', 0.65 + i * 0.1), P(L, 'i06', 0.8 + i * 0.1), easeOut)}} /></div>)}
          <div style={{fontFamily: F.head, fontWeight: 700, fontSize: 18, color: '#8d9bb0'}}>Illustrative – more energy, exact gain varies by food</div>
        </div>
      </AbsoluteFill>}
      {brain > 0 && <AbsoluteFill style={{opacity: brain, background: 'radial-gradient(ellipse at 50% 50%, #2a3040, #080a10 78%)'}}>
        <Statement text="Some scientists believe…" at={A(L, 'i07', 0)} y={130} size={50} />
        {[['BIGGER BRAINS', '▲', T.green], ['SMALLER TEETH', '▼', T.gold], ['SMALLER GUTS', '▼', T.gold]].map(([t, a, c], i) => <Appear key={t} at={P(L, 'i07', 0.25 + i * 0.18)} pop>
          <div style={{position: 'absolute', left: 300 + i * 480, top: 420, width: 400, textAlign: 'center', fontFamily: F.head, fontWeight: 900, color: c as string}}><div style={{fontSize: 140}}>{a}</div><div style={{fontSize: 36}}>{t}</div></div></Appear>)}
        <Src text="Wrangham 2009, Catching Fire (a hypothesis)" />
      </AbsoluteFill>}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH9 fire: Night. – up > 3 h after dark
export const FireScene: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const night = ramp(f, A(L, 'i09', -4), A(L, 'i09', 30));
  const clock = ramp(f, P(L, 'i10', 0.4), P(L, 'i10', 0.95), easeOut);
  return (
    <AbsoluteFill style={{background: '#020308'}}>
      <AbsoluteFill style={{opacity: 1 - night * 0.999}}>
        <Steppe pal={mixPal(PAL.dusk, PAL.night, ramp(f, 0, A(L, 'i09')))} seed="fs" sun={[1300, 700 + ramp(f, 0, A(L, 'i09')) * 80, 50]} />
        <Statement text="And then, the most important part of the day begins." at={A(L, 'i08', 0)} y={200} size={56} />
      </AbsoluteFill>
      {night > 0 && <AbsoluteFill style={{opacity: night}}>
        <NightCamp d={d - A(L, 'i09')} f={f} seed="fs2" k={ramp(f, A(L, 'i11', 0), A(L, 'i11', 30)) * 0.6 + 0.4} ks={[[0, 1.4, 0, 120], [A(L, 'i11') - A(L, 'i09'), 1.15, 0, 60], [d, 1.0, 0, 0]]} />
        <Big at={A(L, 'i09', 0)} out={A(L, 'i10', 0)} y={380} text="Night." color="#cfd8f0" size={140} />
        {f > A(L, 'i10') && <div style={{position: 'absolute', left: 120, top: 120, opacity: io(f, A(L, 'i10'), A(L, 'i11', 10)), background: 'rgba(8,10,20,0.8)', borderRadius: 18, padding: 24, width: 520}}>
          <div style={{fontFamily: F.head, fontWeight: 800, fontSize: 18, letterSpacing: 3, color: T.cyan}}>SLEEP STUDY · AVERAGE</div>
          <div style={{display: 'flex', alignItems: 'center', gap: 10, marginTop: 14}}><div style={{fontFamily: F.head, fontWeight: 900, fontSize: 22, color: T.gold}}>SUNSET</div>
            <div style={{flex: 1, height: 26, background: '#2a3044', borderRadius: 13, overflow: 'hidden'}}><div style={{width: `${clock * 100}%`, height: '100%', background: T.gold}} /></div>
            <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 22, color: '#cfd8f0'}}>SLEEP</div></div>
          <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 56, color: '#fff', marginTop: 8}}>&gt; 3 h awake</div>
        </div>}
        <Big at={P(L, 'i11', 0.5)} y={140} text="They sat around the fire." color={T.gold} size={66} />
        <Src at={A(L, 'i10')} text="Yetish et al. 2015, Current Biology" />
        <ReconTag />
      </AbsoluteFill>}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH9 story: by firelight the talk changes – library, cinema, school
export const Story: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const flip = ramp(f, P(L, 'i12', 0.55), P(L, 'i12', 0.7));
  const dance = io(f, A(L, 'i15', -6), A(L, 'i16', -6));
  const vis = ramp(f, A(L, 'i14', 0), B(L, 'i14'));
  const smoke = (i: number) => {
    const at = P(L, 'i14', 0.08 + i * 0.13); const p = ramp(f, at, at + 24, easeOut); const o = p * (1 - ramp(f, at + 80, at + 110));
    const kinds = ['reindeer', 'mammoth', 'lion', 'horse', 'wolf', 'bison'] as const;
    return <g key={i} opacity={o * 0.8} transform={`translate(${560 + i * 160},${420 - p * 60}) scale(0.35)`}><Beast kind={kinds[i]} x={0} y={0} s={1} paint paintColor="rgba(255,210,150,0.55)" /></g>;
  };
  return (
    <AbsoluteFill>
      <NightCamp d={d} f={f} seed="sy" talk={dance > 0 ? -1 : 2} ks={[[0, 1.0, 0, 0], [A(L, 'i13'), 1.2, 160, 40], [A(L, 'i15'), 1.0, 0, 0], [A(L, 'i16'), 1.0, 0, 0], [d, 1.12, 0, -10]]}>
        {vis > 0 && <Svg>{[0, 1, 2, 3, 4, 5].map(smoke)}</Svg>}
        {dance > 0 && <Lit k={0.9} warm={0.7}>{[700, 860, 1060, 1220].map((x, i) => <Person key={i} x={x + Math.sin(f / 10 + i) * 40} y={1000} s={0.36} look={[LOOK.woman2, LOOK.neka, LOOK.hunter2, LOOK.man3][i]} pose={i % 2 ? 'wave' : 'hips'} mouth="grin" seed={i + 10} style={{opacity: dance, transform: `translateY(${-Math.abs(Math.sin(f / 7 + i)) * 26}px)`}} />)}</Lit>}
      </NightCamp>
      {f < A(L, 'i13') && <div style={{position: 'absolute', left: 260, top: 160, width: 1400, display: 'flex', gap: 40, opacity: io(f, A(L, 'i12', 10), A(L, 'i13', -6))}}>
        {[['DAY', '#8d9bb0', ['complaints', 'practical problems', 'who shared what'], 0], ['NIGHT', T.gold, ['stories', 'songs', 'dances'], flip]].map(([t, c, items, o], i) =>
          <div key={i} style={{flex: 1, opacity: i === 0 ? 1 : (o as number), background: 'rgba(10,8,6,0.75)', borderRadius: 16, padding: 20, border: `2px solid ${c}`}}>
            <div style={{fontFamily: F.head, fontWeight: 900, fontSize: 34, color: c as string}}>{t}</div>
            {(items as string[]).map((it) => <div key={it} style={{fontFamily: F.head, fontWeight: 700, fontSize: 26, color: '#e8dcc0', marginTop: 6}}>· {it}</div>)}</div>)}
      </div>}
      <Big at={A(L, 'i13', 0)} out={A(L, 'i14', 0)} y={140} text="Around the fire, people told stories." color={T.gold} size={62} />
      {['HUNTS', 'ANCESTORS', 'LOVE', 'JEALOUSY', 'FIGHTS', 'SPIRITS', 'FARAWAY CAMPS'].map((t, i) => <Appear key={t} at={P(L, 'i14', 0.08 + i * 0.11)} out={A(L, 'i15', -4)}><Chip x={200 + i * 255} y={140 + (i % 2) * 70} center text={t} color={T.gold} size={24} /></Appear>)}
      <Appear at={A(L, 'i15', 4)} out={A(L, 'i16', -4)}><Chip x={960} y={140} center text="sometimes all night long – healing dances" color={T.gold} size={32} /></Appear>
      <Statement text="The firelight calmed the tensions of the day." at={A(L, 'i16', 0)} out={A(L, 'i17', -4)} y={140} size={52} />
      {['LIBRARY', 'CINEMA', 'SCHOOL'].map((t, i) => <Appear key={t} at={P(L, 'i17', 0.4 + i * 0.15)} pop><Chip x={560 + i * 400} y={150} center text={t} color={T.gold} size={44} solid /></Appear>)}
      <Src at={A(L, 'i12')} text="Wiessner 2014, PNAS; Katz 1982" />
      <ReconTag />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- CH9 sky: the biggest screen in the world
export const Sky: React.FC<SP> = ({d, L}) => {
  const f = useCurrentFrame();
  const tilt = ramp(f, 0, A(L, 'i19', 30), easeOut);
  return (
    <AbsoluteFill style={{background: '#01020a'}}>
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${tilt * 520}px)`}}>
        <div style={{position: 'absolute', left: 0, top: -560, width: 1920, height: 1400, background: 'linear-gradient(#01020a, #0a1430 70%, #1a2440)'}}>
          <svg width="1920" height="1400" viewBox="0 -560 1920 1400" style={{position: 'absolute', inset: 0}}><g transform="translate(0,-560) scale(1,2)"><Stars n={600} seed="sky" milky={1} h={700} o={0.6 + 0.4 * tilt} /></g></svg>
        </div>
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
          <path d="M 0 900 L 0 840 Q 300 800 600 830 Q 960 790 1300 830 Q 1600 800 1920 840 L 1920 1080 L 0 1080 Z" fill="#05060c" />
          {[[700, LOOK.neka], [860, LOOK.tali], [1040, LOOK.sena]].map(([x], i) => <g key={i} transform={`translate(${x},880)`}><circle cx={0} cy={-150} r={34} fill="#05060c" /><path d="M -40 0 L -34 -110 Q 0 -126 34 -110 L 40 0 Z" fill="#05060c" /></g>)}
          <g transform="translate(860,760)"><path d="M -14 -6 L 180 -340" stroke="#05060c" strokeWidth={14} strokeLinecap="round" opacity={ramp(f, A(L, 'i20', 10), A(L, 'i20', 30))} /></g>
        </svg>
      </div>
      <Statement text="And above them, the sky." at={A(L, 'i18', 0)} out={A(L, 'i19', 0)} y={160} size={64} />
      <Appear at={P(L, 'i19', 0.15)} out={A(L, 'i20', -4)}><Chip x={960} y={140} center text="no light pollution" color={T.cyan} size={32} /></Appear>
      <Appear at={P(L, 'i19', 0.6)} out={A(L, 'i20', -4)}><Chip x={960} y={220} center text="the river of the Milky Way" color="#cfd8f0" size={30} /></Appear>
      <Appear at={P(L, 'i20', 0.2)}><Chip x={960} y={140} center text="star stories · telling the seasons" color={T.gold} size={30} /></Appear>
      <Big at={P(L, 'i20', 0.6)} y={240} text="The biggest screen in the world" color={T.gold} size={64} />
      <ReconTag />
    </AbsoluteFill>
  );
};

export const SCENES4 = {talk: Talk, games: Games, music: Music, art: Art, lion: Lion, dusk: Dusk, cook: Cook, fire: FireScene, story: Story, sky: Sky};
