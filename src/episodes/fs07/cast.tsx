// COSIGN (fs07) – Leo, Finn's best friend since age nine. Same expressive rig as Finn, recoloured:
// sky-blue notebook, mustard scarf, navy backwards cap, no backpack, grey sneakers.
import React from 'react';
import {Finn, type FinnProps, type Skin} from '../../finnsticks/characters';

export const LEO_SKIN: Skin = {
  cover: ['#a9cdf0', '#6f9fd2'],
  back: '#5a86b8',
  pages: '#f4f8ff',
  pageLine: '#8fb0d6',
  scarf: ['#e8a93a', '#b07818', '#ffd27a'],
  glove: '#fbf8f0',
  boot: ['#8d8f99', '#5c5e68'],
  pack: false,
};

export const Leo: React.FC<FinnProps> = (p) => <Finn {...p} skin={LEO_SKIN} cap={p.cap ?? '#2c3e66'} uid={p.uid ?? 'leo'} />;
