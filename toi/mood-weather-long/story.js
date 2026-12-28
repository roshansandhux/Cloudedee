// story.js - "What If Your MOOD Controlled the WEATHER?" the full film: all shots in time order
require('./r.js'); for (const f of ['./p1.js', './p2.js', './p3.js', './p4.js', './p5.js', './p6.js']) if (require('fs').existsSync(require('path').join(__dirname, f))) require(f);
const { SHOTS, DUR, draw } = require('./fx.js'); SHOTS.sort((a, b) => a[0] - b[0]); 
// 60 frames a second; f counts in 1/30 s and may be a half. life.js needs to know where in the shot we are
const FPS = 60, live = (cv, c, f) => { const t = f / 30; let i = 0; while (i < SHOTS.length - 1 && t >= SHOTS[i + 1][0] - 1e-6) i++; global.LIFE = { t, u: t - SHOTS[i][0], D: (i < SHOTS.length - 1 ? SHOTS[i + 1][0] : DUR) - SHOTS[i][0] }; draw(cv, c, f); };
module.exports = { DUR, SHOTS, FPS, draw: live };
