// story.js - "What If Your MOOD Controlled the WEATHER?" the full film: all shots in time order
require('./r.js'); for (const f of ['./p1.js', './p2.js', './p3.js', './p4.js', './p5.js', './p6.js']) if (require('fs').existsSync(require('path').join(__dirname, f))) require(f);
const { SHOTS, DUR, draw } = require('./fx.js'); SHOTS.sort((a, b) => a[0] - b[0]); module.exports = { DUR, SHOTS, draw };
