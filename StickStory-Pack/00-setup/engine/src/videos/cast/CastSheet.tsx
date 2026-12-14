// Finnomics character sheet: Finn (host) big + expressions, plus Tyler, Grandma Ruth and the fin23 film-style bean Finn.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Character, P2, Look2, Expr} from '../../styles/stickstory/rig2';
import {S} from '../../styles/stickstory/core';
import {FINN, TYLER, RUTH, Moth} from '../fin22-tax-dollar/kit';
import {Egg, InkDefs, FontFace} from '../fin23-later/kit';

const C: React.FC<{id: string; x: number; y: number; R: number; L: Look2; e: Expr; pose?: string}> = ({id, x, y, R, L, e, pose = 'idle'}) =>
  <Character id={id} x={x} y={y} R={R} L={L} pose={P2[pose]} impact={0} expr={{e, at: -5}} talk={0} rim="#ffe08a" />;
const Label: React.FC<{x: number; y: number; t: string; sub?: string; big?: boolean}> = ({x, y, t, sub, big}) => <div style={{position: 'absolute', left: x - 300, width: 600, top: y, textAlign: 'center', fontFamily: S.bold}}>
  <div style={{fontWeight: 900, fontSize: big ? 64 : 34, color: '#fff', textShadow: '0 4px 0 #17110d'}}>{t}</div>{sub && <div style={{fontSize: big ? 26 : 20, color: '#ffe9a8', fontWeight: 700, marginTop: 4}}>{sub}</div>}</div>;

export const CastSheet: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 80% at 32% 55%, #3a6a4a 0%, #1c3326 55%, #0f1c15 100%)'}}><FontFace />
  <svg width={1920} height={1080} style={{position: 'absolute'}}><InkDefs />
        <C id="finnBig" x={600} y={880} R={175} L={FINN} e="happy" pose="point" />
    {/* expressions */}
    {([['shock', 1110], ['smirk', 1330], ['worried', 1550], ['laugh', 1770]] as [Expr, number][]).map(([e, x]) =>
      <g key={e}><circle cx={x} cy={300} r={92} fill="#ffffff" opacity={0.07} /><C id={'fx' + e} x={x} y={360} R={58} L={FINN} e={e} /></g>)}
    {/* friends */}
    <C id="tyler" x={1160} y={760} R={80} L={TYLER} e="happy" pose="shrug" />
    <C id="ruth" x={1440} y={760} R={80} L={RUTH} e="smirk" />
    <g transform="translate(1720,905)"><Egg x={0} y={0} s={0.85} look="finn" mood="smile" band="#3fbf6a" /></g>
    <Moth x={300} y={420} s={1.3} />
  </svg>
  <div style={{position: 'absolute', left: 50, top: 40, padding: '8px 20px', background: '#ffe600', border: '5px solid #17110d', borderRadius: 12, fontFamily: S.bold, fontWeight: 900, fontSize: 34, color: '#17110d'}}>FINNOMICS</div>
  <Label x={600} y={150} t="FINN" sub="14 · host of Finnomics" big /><Label x={600} y={300} t="" sub="“Not financial advice – I'm 14!”" />
  <Label x={1440} y={110} t="FINN'S FACES" />
  <Label x={1160} y={930} t="TYLER" sub="the friend who learns" />
  <Label x={1440} y={930} t="GRANDMA RUTH" sub="the smart one" />
  <Label x={1720} y={930} t="FILM FINN" sub="short-film style" />
</AbsoluteFill>;
