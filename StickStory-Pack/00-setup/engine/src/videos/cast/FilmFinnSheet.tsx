// Film Finn (short-film style bean hero) character sheet + his villain shadow.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Egg, Later, InkDefs, FontFace, HAND, MAG, Grain, Vig} from '../fin23-later/kit';

const G = '#3fbf6a';
const T: React.FC<{x: number; y: number; t: string; size?: number; color?: string}> = ({x, y, t, size = 40, color = '#f2efe8'}) =>
  <div style={{position: 'absolute', left: x - 300, width: 600, top: y, textAlign: 'center', fontFamily: HAND, fontSize: size, color, textShadow: '0 2px 10px #000'}}>{t}</div>;

export const FilmFinnSheet: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(ellipse 60% 70% at 30% 60%, #2a2830 0%, #141216 70%)'}}><FontFace />
  <svg width={1920} height={1080} style={{position: 'absolute'}}><InkDefs />
    <path d="M330,-20 L590,-20 L800,900 L120,900 Z" fill="#fff" opacity={0.05} />
    <ellipse cx={460} cy={900} rx={230} ry={26} fill="#fff" opacity={0.06} />
    <g transform="translate(460,900)"><Egg x={0} y={0} s={1.9} look="finn" mood="smile" band={G} pose="wave" /></g>
    {/* moods row */}
    {([['happy', 1000], ['shock', 1220], ['sad', 1440], ['determined', 1660]] as [any, number][]).map(([m, x]) =>
      <g key={m} transform={`translate(${x},470)`}><Egg x={0} y={0} s={0.8} look="finn" mood={m} band={m === 'determined' ? G : undefined} pose={m === 'shock' ? 'up' : m === 'determined' ? 'fist' : 'down'} sweat={m === 'shock'} /></g>)}
    {/* villain */}
    <Later x={1500} y={860} s={0.62} eyes={1} mood="smug" />
  </svg>
  <T x={460} y={70} t="FILM FINN" size={110} />
  <T x={460} y={190} t="the short-film hero" size={40} color="#cfcbd6" />
  <T x={1330} y={130} t="his moods" size={46} color="#cfcbd6" />
  <T x={1000} y={490} t="happy" size={30} /><T x={1220} y={490} t="shock" size={30} /><T x={1440} y={490} t="sad" size={30} /><T x={1660} y={490} t="determined" size={30} color={G} />
  <T x={1100} y={720} t="green band = he changes" size={32} color={G} />
  <T x={1500} y={930} t="his shadow (the villain)" size={34} color={MAG} />
  <div style={{position: 'absolute', left: 40, top: 30, padding: '4px 12px', border: '3px solid rgba(255,255,255,0.55)', borderRadius: 8, fontFamily: "Montserrat, 'Arial Black', sans-serif", fontWeight: 900, fontSize: 22, color: 'rgba(255,255,255,0.75)', letterSpacing: 2}}>FINNOMICS</div>
  <Grain /><Vig o={0.45} />
</AbsoluteFill>;
