import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FinnSuit} from '../../doc/FinnSuit';
import {Globe, CITIES} from '../../doc/Globe';
import {T} from '../../doc/lib';
export const DocTest: React.FC = () => (
  <AbsoluteFill style={{background: '#f6f0e6'}}>
    <div style={{position:'absolute',left:960,top:0,width:960,height:1080,background:T.bg}} />
    <FinnSuit x={170} y={1000} s={0.85} pose="cross" />
    <FinnSuit x={520} y={1000} s={0.6} pose="tap" brow="raise" mouth="o" />
    <FinnSuit x={800} y={1000} s={0.5} pose="cup" />
    <div style={{position:'absolute',left:960,top:0,width:960,height:1080,overflow:'hidden'}}>
      <div style={{position:'absolute',left:-480,top:0,width:1920,height:1080}}>
        <Globe lon={-30} lat={30} r={380} cx={960} cy={540} arcs={[{from:CITIES['New York'],to:CITIES['London'],p0:0,p1:0.7},{from:CITIES['New York'],to:CITIES['São Paulo'],p0:0,p1:1,color:T.teal}]} labels={[{name:'London',o:1},{name:'New York',o:1}]} nodes={[{p:CITIES['New York'],o:1}]} />
      </div>
    </div>
  </AbsoluteFill>
);
