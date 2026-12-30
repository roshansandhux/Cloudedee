// upright cameras (9:16). TALL=1 for every command. vA, vL, vC are borrowed from ../heartbeat-short (links in out/plates)
const H = require('../heartbeat-short/plates.js'), cam = (pos, look, lens) => ({ pos, look, lens }), D = { look: 1, occlude: true };
const DAY = { ...D, exposure: .75, sun: { az: -55, el: 34, power: 6.2, soft: 1.5, color: '#ffd9a0' } }, SCR = { ...DAY, set: 'scrap', fog: .004 };
module.exports = { vA: H.vA, vL: H.vL, vC: H.vC,
  jA: { ...DAY, sun: { az: 128, el: 30, power: 5.5, soft: 1.5, color: '#ffd9a0' }, set: 'market', opts: { door: 1 }, cam: cam([.5, -5.6, 1.35], [0, 0, 1.75], 36) },
  jB: { ...D, set: 'locks', sun: { az: -20, el: 32, power: 3, soft: 2, color: '#ffd9a0' }, fill: 60, ambient: 1, box: [{ pos: [-1.6, -2.4, 2.6], to: [.2, 2.0, .9], e: 80 }], cam: cam([.35, -3.0, 1.35], [0, 2.4, 1.3], 38) },
  jS: { ...SCR, cam: cam([.3, -4.4, 1.25], [0, 6, 2.1], 37) },
  jD: { ...DAY, set: 'yards', opts: { open: 1 }, cam: cam([1.2, -5.4, 1.35], [.9, 6, 1.75], 36) },
  fS: { ...SCR, fly: { cams: [cam([-5, -7, 9], [0, 6, 2.5], 30), cam([-2, -6, 5], [0, 5, 1.7], 33), cam([.3, -4.6, 1.7], [0, 5, 1.6], 36)], ease: 1, keys: 7 } } };
for (const n in module.exports) if (!module.exports[n].samples) module.exports[n].samples = 14;
