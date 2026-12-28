// every 3D picture of the film. Sun az: 0 behind the set, 90 right, 180 behind the camera
const S1 = { az: 136, el: 11 }, S2 = { az: -138, el: 12 }, LOW = { az: -12, el: 19, power: 5.5 }, DAWN = { az: -138, el: 17, power: 8, color: '#ffb866' }, EVE = { az: 128, el: 8, color: '#ffab66', power: 3.6 }, IN = { az: -120, el: 30 };
const NIGHT = { sky: ['#6b5a8a', '#3f3f7a', '#22244f'], ambient: .5, sun: { az: 150, el: 34, power: 1.5, color: '#9fb0ff' } }, LIT = { sky: ['#6b5a8a', '#3f3f7a', '#22244f'], ambient: .3, sun: { az: 60, el: 30, power: .3, color: '#9fb0ff' } }, DUSK = { sky: ['#ffb27a', '#e58a86', '#7a6a9c'], ambient: .55 };
const c = (pos, look, lens, focus, fstop) => ({ pos, look, lens, ...(focus ? { focus, fstop: fstop || 2 } : {}) });
module.exports = {
  // Monday
  avL: { set: 'avenue', opts: { clear: [-6, 9] }, sun: LOW, exposure: .7, samples: 7, live: { from: { pos: [3.1, -4.6, .75], look: [3.6, 6, 1.5], lens: 24 }, to: { pos: [3.35, -4.1, 1.05], look: [3.75, 6, 1.35], lens: 27 }, ease: 0 } },
  av: { set: 'avenue', opts: { clear: [-6, 9] }, sun: LOW, exposure: .7, cam: c([3.2, -4.6, .95], [3.7, 6, 1.45], 26) }, avRun: { set: 'avenue', seed: 8, opts: { clear: [-6, 6] }, sun: LOW, exposure: .7, cam: c([2.6, -5, .5], [3.7, 6, 1.5], 24) },
  homeW: { set: 'home', sun: S1, cam: c([.4, -7.0, 1.1], [.1, 0, 1.75], 30) }, homeM: { set: 'home', sun: S1, cam: c([.5, -5.6, 1.05], [.2, 0, 1.2], 34) }, homeC: { set: 'home', sun: S1, cam: c([-1.3, -4.6, 1.15], [.6, 0, 1.25], 36, 2.6, 1.4) }, homeT: { set: 'home', sun: { az: 150, el: 34 }, cam: c([.3, -5.2, 4.3], [.1, -1.9, .1], 30) }, homeUp: { set: 'home', sun: S1, occlude: true, cam: c([1.3, -3.4, 2.4], [.25, 0, 3.55], 40) }, homeLo: { set: 'home', sun: S1, cam: c([-1.6, -3.9, .28], [.6, -.6, 1.0], 26) },
  street: { set: 'street', sun: S2, cam: c([.6, -6.9, .55], [0, 0, 1.6], 26) },
  // school
  schW: { set: 'school', sun: S2, cam: c([-.3, -6.9, 1.2], [0, 0, 1.6], 30) }, schC: { set: 'school', sun: S2, cam: c([1.2, -4.4, 1.1], [-.4, 0, 1.3], 36, 2.5, 1.4) }, bell: { set: 'school', sun: S2, cam: c([-2.6, -2.2, 1.7], [-3.6, 0, 2.45], 40) },
  gymW: { set: 'gym', sun: { az: 150, el: 30, power: 3 }, fill: 260, cam: c([0, -2.9, 1.5], [0, 4, 1.35], 24) }, gymL: { set: 'gym', sun: { az: 150, el: 30, power: 3 }, fill: 260, cam: c([1.6, -2.4, .35], [-.4, 4, 1.7], 25) },
  lunW: { set: 'canteen', sun: IN, fill: 200, occlude: true, cam: c([0, -2.85, 1.5], [0, 2, 1.15], 27) }, lunC: { set: 'canteen', sun: IN, fill: 200, occlude: true, cam: c([.75, -1.5, 1.45], [-.15, 2, 1.1], 33) },
  clsF: { set: 'classroom', sun: DAWN, cam: c([-.3, -2.8, 1.5], [.1, 3, 1.35], 28) }, clsFc: { set: 'classroom', sun: DAWN, cam: c([-.9, -.6, 1.35], [.2, 3, 1.55], 34) }, clsP: { set: 'classroom', sun: DAWN, opts: { side: 'pupils' }, occlude: true, cam: c([.2, -2.85, 1.5], [0, 3, 1.2], 28) }, clsPc: { set: 'classroom', sun: DAWN, opts: { side: 'pupils' }, occlude: true, cam: c([.7, -1.5, 1.3], [-.15, 3, 1.35], 34) },
  // Wednesday
  fame: { set: 'street', seed: 6, opts: { first: 2 }, sun: S1, cam: c([1.6, -8.6, 1.3], [-.3, 0, 1.7], 28) }, kit: { set: 'kitchen', sun: IN, cam: c([-.5, -2.6, 1.35], [-.2, 3, 1.3], 28) }, shopW: { set: 'shop', sun: S2, cam: c([0, -6.6, 1.1], [0, 0, 1.6], 30) }, tree: { set: 'park', sun: { az: 120, el: 35 }, cam: c([0, -5.6, .9], [0, 4, 2.2], 28) }, treeC: { set: 'park', sun: { az: 120, el: 35 }, cam: c([1.0, -4, 1.3], [0, 4, 1.5], 40, 3.2, 1.6) },
  sqW: { set: 'square', sun: S2, cam: c([0, -8.2, 2.3], [0, 3, 1.75], 28) }, sqM: { set: 'square', sun: S2, cam: c([.6, -2.6, 1.5], [0, 3.4, 1.75], 30) }, sqC: { set: 'square', sun: S2, cam: c([-.9, -.9, 1.7], [.2, 3.4, 1.85], 33) },
  // Thursday
  lampW: { set: 'lampst', sun: { az: 130, el: 14 }, cam: c([.5, -7.6, 1.2], [0, 0, 1.75], 29) }, lampC: { set: 'lampst', sun: { az: 130, el: 14 }, cam: c([1.1, -4.9, .95], [0, -.5, 1.4], 31) }, pud: { set: 'shop', sun: S2, cam: c([.6, -6.3, 1.5], [0, -.3, 1.1], 28) }, shopC: { set: 'shop', sun: S2, cam: c([1.3, -4.4, 1.2], [-.3, 0, 1.35], 36, 2.6, 1.6) },
  kitN: { set: 'kitchen', sun: { ...IN, el: 20, color: '#ffb866' }, occlude: true, cam: c([.3, -2.8, 1.45], [.1, 3, 1.05], 29) }, kitH: { set: 'kitchen', sun: { ...IN, el: 20, color: '#ffb866' }, occlude: true, cam: c([.6, -1.3, 1.3], [-1.0, 2.6, 1.15], 36) }, kitG: { set: 'kitchen', sun: { ...IN, el: 20, color: '#ffb866' }, occlude: true, cam: c([-.4, -1.3, 1.3], [1.1, 2.6, 1.1], 36) },
  bedN: { set: 'bedroom', sun: { az: -138, el: 24, power: 3, color: '#8fa8ff' }, ambient: .5, fill: 10, sky: ['#4a4a80', '#33356b', '#22244f'], occlude: true, cam: c([-.9, -3.4, 1.7], [.6, 2, 1.0], 29) },
  // Friday
  dawn: { set: 'bedroom', sun: DAWN, occlude: true, cam: c([-.9, -3.9, 1.75], [.35, 2, 1.05], 27) }, pack: { set: 'bedroom', sun: DAWN, cam: c([-.3, -1.5, 1.0], [-.95, 3, 1.02], 31) }, bedE: { set: 'bedroom', sun: DAWN, cam: c([.7, -1.6, 2.35], [-.75, 1.9, .62], 30) },
  frW: { set: 'street', seed: 11, opts: { first: 4 }, sun: { az: -142, el: 30 }, cam: c([-.6, -7.4, 1.2], [.2, 0, 1.5], 28) }, frT: { set: 'street', seed: 11, opts: { first: 4 }, sun: { az: -142, el: 30 }, cam: c([.2, -4.9, 4.4], [.1, -2.1, .1], 30) }, door: { set: 'shop', opts: { door: 1 }, sun: { az: 130, el: 26 }, cam: c([.5, -5.6, 1.25], [0, 0, 1.45], 30) }, doorS: { set: 'home', seed: 4, sun: S2, cam: c([-3.2, -4.6, 1.2], [-4.3, 0, 1.25], 34) },
  parkD: { set: 'park', seed: 9, sun: { az: 40, el: 40 }, cam: c([.4, -5.2, 1.1], [0, 4, 1.4], 30) }, parkT: { set: 'park', seed: 9, sun: { az: 40, el: 40 }, cam: c([.2, -2.6, 3.4], [.1, -.2, .2], 30) },
  // the search
  seaT: { set: 'avenue', seed: 5, sun: { az: -140, el: 30 }, occlude: true, cam: c([5.0, -.3, 1.3], [2.6, 7, 1.3], 28) }, seaC: { set: 'avenue', seed: 5, sun: { az: -140, el: 30 }, occlude: true, cam: c([3.3, 1.6, .55], [.7, 7, .7], 30) }, dark: { set: 'lampst', sun: { az: 20, el: 25 }, cam: c([-1.2, -6.4, 1.0], [.9, 0, 1.6], 32) },
  pkW: { set: 'parkwall', sun: EVE, ...DUSK, cam: c([-1.5, -9.2, 1.9], [0, 2, 1.7], 27) }, pkM: { set: 'parkwall', sun: EVE, ...DUSK, cam: c([-.2, -4.6, 1.1], [-.25, 2, 1.2], 31) }, pkC: { set: 'parkwall', sun: EVE, ...DUSK, cam: c([-.5, -2.5, .95], [1.1, 2, 1.05], 36) }, pkS: { set: 'parkwall', sun: EVE, ...DUSK, cam: c([.5, -1.9, 1.0], [-1.05, 2, 1.05], 34) }, pkT: { set: 'home', seed: 3, sun: { az: 150, el: 34 }, cam: c([-1.6, -4.4, 3.2], [-1.5, -1.9, .1], 32) },
  pkN: { set: 'parkwall', sun: { az: 128, el: 4, color: '#ff7a5a', power: 1.5 }, sky: ['#ff9a6a', '#a8648c', '#45407c'], ambient: .42, cam: c([-.2, -4.6, 1.1], [-.25, 2, 1.2], 31) }, pkNc: { set: 'parkwall', sun: { az: 128, el: 4, color: '#ff7a5a', power: 1.5 }, sky: ['#ff9a6a', '#a8648c', '#45407c'], ambient: .42, cam: c([-.5, -2.5, .95], [1.1, 2, 1.05], 36) },
  // the light
  run: { set: 'avenue', seed: 5, opts: { clear: [-6, 9] }, ...NIGHT, cam: c([3.1, -4.6, .8], [3.7, 6, 1.4], 26) }, runS: { set: 'street', seed: 6, ...NIGHT, cam: c([0, -7.6, 1.2], [0, 0, 1.6], 28) },
  lmB: { set: 'lampst', opts: { state: 'broken' }, ...NIGHT, cam: c([.5, -7.2, 1.1], [0, 0, 1.75], 29) }, lmBu: { set: 'lampst', opts: { state: 'broken' }, ...NIGHT, cam: c([.9, -4.2, 1.0], [0, -1.4, 2.3], 32) }, lmBc: { set: 'lampst', opts: { state: 'broken' }, ...NIGHT, cam: c([1.5, -4.6, 1.15], [.1, 0, 1.4], 36) },
  lmL: { set: 'lampst', opts: { state: 'lit' }, ...LIT, cam: c([.5, -7.2, 1.1], [0, 0, 1.75], 29) }, lmLt: { set: 'lampst', opts: { state: 'lit' }, ...LIT, cam: c([.2, -7.2, 4.4], [.1, -2.6, .3], 30) }, lmLc: { set: 'lampst', opts: { state: 'lit' }, ...LIT, cam: c([1.5, -5.4, 1.1], [.1, 0, 1.35], 36) },
  // Saturday
  satA: { set: 'avenue', seed: 12, opts: { clear: [-6, 9] }, sun: LOW, exposure: .7, cam: c([4.6, -4.4, 1.1], [3.2, 6, 1.4], 27) }, satW: { set: 'school', sun: S1, cam: c([.3, -5.8, 1.1], [.1, 0, 1.3], 33) }, satC: { set: 'school', sun: S1, cam: c([-1.3, -4.5, 1.15], [.6, 0, 1.3], 36, 2.6, 1.4) }, nanaW: { set: 'home', sun: S1, cam: c([-.2, -5.0, 1.15], [-.2, 0, 1.25], 34) }, nanaC: { set: 'home', sun: S1, cam: c([.7, -3.9, 1.05], [-.2, 0, 1.2], 38) },
  // Tuesday
  ctW: { set: 'court', sun: S2, cam: c([0, -6.6, 1.1], [.2, 0, 1.45], 30) },
  ctC: { set: 'court', sun: S2, cam: c([-1.4, -4.4, 1.05], [.5, 0, 1.25], 35, 2.5, 1.6) },
  ctR: { set: 'court', sun: S2, cam: c([4.6, -7, 1.2], [4.4, 0, 1.6], 30) },
  bus0: { set: 'busstop', sun: { az: -145, el: 28 }, cam: c([0, -5.6, 1.25], [.1, 3, 1.35], 27) },
  bus1: { set: 'busstop', opts: { bus: 1 }, sun: { az: -145, el: 28 }, cam: c([0, -5.6, 1.25], [.1, 3, 1.35], 27) },
  chW: { set: 'chess', sun: { az: 140, el: 16 }, occlude: true, cam: c([0, -4.5, 1.35], [0, 1.6, .95], 30) },
  chC: { set: 'chess', sun: { az: 140, el: 16 }, occlude: true, cam: c([-1.0, -2.9, 1.25], [.75, 1, 1.05], 38) },
  chH: { set: 'chess', sun: { az: 140, el: 16 }, occlude: true, cam: c([1.0, -2.9, 1.25], [-.75, 1, 1.0], 36) },
  rab: { set: 'bednight', sun: { az: -138, el: 24, power: .8, color: '#8fa8ff' }, ambient: .3, fill: 8, sky: ['#4a4a80', '#33356b', '#22244f'], cam: c([-.3, -1.5, 1.0], [-.95, 3, 1.02], 31) },
  rabW: { set: 'bednight', sun: { az: -138, el: 24, power: .8, color: '#8fa8ff' }, ambient: .3, fill: 8, sky: ['#4a4a80', '#33356b', '#22244f'], occlude: true, cam: c([-.3, -3.9, 1.6], [.1, 2, 1.05], 27) },
  eve: { set: 'court', opts: { plain: 1 }, sun: { ...EVE, az: -128 }, ...DUSK, cam: c([0, -7.2, 1.3], [0, 0, 1.7], 29) },
  // the photo studio
  stW: { set: 'studio', sun: { az: -146, el: 22, power: 3 }, fill: 70, cam: c([0, -3, 1.5], [0, 3, 1.4], 26) },
  stC: { set: 'studio', sun: { az: -146, el: 22, power: 3 }, fill: 70, cam: c([-.8, -1.5, 1.35], [.35, 3, 1.25], 34) },
  stL: { set: 'studio', opts: { lit: 1 }, sun: { az: -146, el: 22, power: .4 }, fill: 40, exposure: .1, cam: c([0, -3, 1.5], [0, 3, 1.4], 26) },
  stLc: { set: 'studio', opts: { lit: 1 }, sun: { az: -146, el: 22, power: .4 }, fill: 40, exposure: .1, cam: c([-.8, -1.5, 1.35], [.35, 3, 1.25], 34) },
  stT: { set: 'studio', opts: { lit: 1 }, sun: { az: -146, el: 22, power: .4 }, fill: 40, exposure: .1, cam: c([.2, -.6, 3.6], [0, 1.7, .1], 30) },
  clsS: { set: 'classroom', sun: DAWN, cam: c([.9, -1.6, 1.35], [-.5, 3, 1.45], 30) },
  // police, lost property
  polW: { set: 'police', sun: DAWN, fill: 150, occlude: true, cam: c([.2, -2.85, 1.5], [0, 3, 1.35], 27) },
  polC: { set: 'police', sun: DAWN, fill: 150, occlude: true, cam: c([-.6, -1.2, 1.35], [.3, 3, 1.55], 34) },
  polH: { set: 'police', sun: DAWN, fill: 150, occlude: true, cam: c([1.0, -2.2, 1.3], [-.7, 3, 1.15], 33) },
  losW: { set: 'lost', sun: DAWN, fill: 110, occlude: true, cam: c([.3, -2.9, 1.6], [0, 3, 1.35], 26) },
  losB: { set: 'lost', sun: DAWN, fill: 110, occlude: true, cam: c([-.35, -.9, 1.15], [.05, 2, .7], 33) },
  fitW: { set: 'lost', opts: { fit: 1 }, sun: DAWN, fill: 130, cam: c([-.2, -2.7, 1.35], [-.2, 3, 1.25], 27) },
  fitC: { set: 'lost', opts: { fit: 1 }, sun: DAWN, fill: 130, cam: c([.6, -1.5, 1.3], [-.55, 3, 1.25], 32) },
  // the way home
  nwW: { set: 'lamps', ...LIT, cam: c([0, -7.6, 1.5], [0, 0, 1.75], 27) },
  nwC: { set: 'lamps', ...LIT, cam: c([2.2, -5.0, 1.1], [2.9, 0, 1.4], 33) },
  nwT: { set: 'lamps', ...LIT, cam: c([2.9, -6.6, 4.0], [2.9, -2, .2], 30) },
  // the party
  pyW: { set: 'party', sun: S2, cam: c([0, -8.4, 1.5], [0, 3, 2.5], 25) },
  pyM: { set: 'party', sun: S2, cam: c([.5, -5.6, 1.15], [0, 3, 1.6], 31) },
  pyL: { set: 'party', sun: S2, cam: c([-1.2, -5.0, .4], [.5, 3, 1.9], 28) },
  pyU: { set: 'party', sun: S2, cam: c([.4, -4.6, .7], [0, 3, 4.2], 24) },
  pyT: { set: 'party', sun: { az: -145, el: 34 }, cam: c([.2, -6.0, 4.2], [.1, -2, .1], 30) },
  pyC: { set: 'party', sun: S2, cam: c([1.4, -4.2, 1.2], [-.9, 3, 1.4], 38) },
};
