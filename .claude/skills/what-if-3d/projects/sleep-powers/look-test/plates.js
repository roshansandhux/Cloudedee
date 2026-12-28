const cam = (pos, look, lens, x) => ({ pos, look, lens, ...x }), D = { look: 1 };
const BED = { ...D, set: 'pbed', sun: { az: -78, el: 27, power: 7, soft: 2, color: '#ffd9a0' }, fill: 40, ambient: 1, box: [{ pos: [-1.6, -2.4, 2.6], to: [.4, 2.2, .8], e: 70 }], occlude: true };
const GAR = { ...D, set: 'garden', exposure: .75, sun: { az: -62, el: 30, power: 6, soft: 1.5, color: '#ffd29a' }, occlude: true };
const KIT = { ...D, set: 'kitch', sun: { az: -14, el: 30, power: 6, soft: 2, color: '#ffd9a0' }, fill: 50, box: [{ pos: [2.2, -2.2, 2.5], to: [0, 2, .8], e: 60 }], occlude: true };
const FES = { ...D, set: 'festival', bare: 1, exposure: .55, ambient: .8, fog: .022, sky: ['#5a4a80', '#33306b', '#15173f'], sun: { az: 140, el: 40, power: .25, color: '#8fa8ff' }, occlude: true };
module.exports = {
  bed: { ...BED, cam: cam([-.45, -2.3, .75], [.15, 2.2, 1.75], 23) },
  gar: { ...GAR, cam: cam([1.3, -2.9, 1.25], [-.75, 3.0, .85], 33) },
  kit: { ...KIT, cam: cam([.95, -3.0, 1.25], [.3, 2.2, .85], 28) },
  fes: { ...FES, fly: { cams: [cam([.3, -6.5, 1.1], [0, 10, 4.4], 26), cam([.1, -2.5, 3.0], [0, 12, 4.6], 25), cam([-.5, 1.5, 6.2], [.3, 14, 6.4], 25)], ease: 1, keys: 5 } },
  fesC: { ...FES, cam: cam([.25, -4.0, 1.0], [0, 9, 1.75], 27) } };
