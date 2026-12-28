// the same places as in the long film, but filmed upright (9:16)
const L = require('../sleep-powers/plates.js'), cam = (pos, look, lens) => ({ pos, look, lens }), re = (n, ...c) => ({ ...L[n], cam: cam(...c) });
module.exports = {
  vA: re('bA', [-.3, -2.4, 1.05], [.18, 1.6, 1.62], 42), vC: re('bC', [.15, .0, .9], [.28, 1.55, 2.5], 30), vT: re('bT', [.7, 1.1, 2.95], [1.2, 1.85, .4], 27), vN_n: re('bN_n', [-.5, -1.9, 1.25], [1.15, 1.9, 1.0], 42),
  vK: re('kW', [.75, -2.9, 1.15], [.55, 1.0, .95], 45), vY: re('yW', [-1.2, -4.6, 1.5], [-.4, 4, 2.3], 44), vF_n: re('teG_n', [.25, -4.0, 1.1], [0, 9, 3.5], 34),
  fV: { ...L.fDive, fly: { ...L.fDive.fly, keys: 5, cams: [cam([7, -22, 9], [7, 20, 4.5], 32), cam([7, -4, 5], [7, 40, 5.5], 30), cam([7, 16, 8], [9, 70, 13], 32)] } } };
