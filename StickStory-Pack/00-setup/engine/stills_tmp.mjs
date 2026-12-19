// usage: node stills.mjs <comp> <outdir> <frame,frame,...> [scale]
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import fs from "node:fs"; import path from "node:path";
const [comp, out, frames, scale = "0.5"] = process.argv.slice(2);
const root = process.cwd();
const b = fs.readdirSync("/opt/pw-browsers").filter((d) => /^chromium_headless_shell-\d/.test(d)).map((d) => { const base = `/opt/pw-browsers/${d}`; const sub = fs.readdirSync(base).find((x) => x.startsWith("chrome-headless-shell")); return `${base}/${sub}/chrome-headless-shell`; })[0];
const serveUrl = await bundle({ entryPoint: path.join(root, "src/index.ts"), publicDir: process.env.PUBLIC_DIR || path.join(root, "public") });
const c = await selectComposition({ serveUrl, id: comp, browserExecutable: b });
fs.mkdirSync(out, { recursive: true });
for (const f of frames.split(",").map(Number)) { const fr = Math.min(f, c.durationInFrames - 1);
  await renderStill({ serveUrl, composition: c, frame: fr, output: `${out}/${comp}_${String(fr).padStart(5, "0")}.jpg`, imageFormat: "jpeg", jpegQuality: 80, scale: Number(scale), browserExecutable: b }); process.stdout.write(fr + " "); }
fs.rmSync(serveUrl, { recursive: true, force: true }); console.log("done");
