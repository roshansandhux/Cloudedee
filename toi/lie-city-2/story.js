// "What If Every Lie Made You TALLER?" - the 18-minute film. Every shot is a pure function of t.
const B = require('./base.js'), fs = require('fs'); for (const f of ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7']) if (fs.existsSync(__dirname + '/' + f + '.js')) require('./' + f + '.js');
B.SHOTS.sort((a, b) => a[0] - b[0]); module.exports = { DUR: B.DUR, SHOTS: B.SHOTS, draw: B.draw };
