// upright cameras (9:16). TALL=1 for every command. Places marked reuse come from the older Shorts (bash link.sh)
const L = require('../drawing-real/plates.js'), H = require('../heartbeat-short/plates.js'), Q = require('../handshake-short/plates.js'), cam = (pos, look, lens) => ({ pos, look, lens }), re = (n, ...c) => { const o = { ...L[n], cam: cam(...c), samples: 14 }; delete o.fly; delete o.reuse; return o; }, old = (M, f, names) => Object.fromEntries(names.split(' ').map(n => [n, { ...M[n], reuse: f }]));
module.exports = { ...old(H, 'heartbeat-short', 'vC vP vT vL vN_n vM'), ...old(Q, 'handshake-short', 'qL'),
  rL: re('laC', [1.2, 5, 1.3], [-.3, 40, 3.2], 36), rM: re('maW', [-1.6, -4.6, 1.6], [.4, 16, 7.2], 36) };
