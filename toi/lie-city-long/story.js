// "In This City, Every LIE Makes You TALLER" - the full film. Every shot is a pure function of t.
const B = require('./base.js'), fs = require('fs'); for (const f of ['a', 'b', 'd', 'e', 'f']) if (fs.existsSync(__dirname + '/' + f + '.js')) require('./' + f + '.js');
B.SHOTS.sort((a, b) => a[0] - b[0]); module.exports = { DUR: B.DUR, SHOTS: B.SHOTS, draw: B.draw };
