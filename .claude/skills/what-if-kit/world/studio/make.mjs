// The commands. Everything runs with Node, nothing has to be installed globally.
//   npm run picture -- <scene> <seconds>      one moment in full quality, plus close-ups of faces, hands and shoes
//   npm run sheet   -- <scene>                contact sheet: one row per shot
//   npm run video   -- <scene>                the finished MP4   (--fast = small and quick, to check the movement)
//   npm run cast    -- [scene]                all characters, alone and large
//   npm run check   -- [scene]                type check without rendering
// <scene> is the name of a folder in scenes/ or the path of your own scene file. Without a scene you get the example.
// Results go to out/<scene>/ in the folder you are in.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const studio = path.dirname(fileURLToPath(import.meta.url));
const kit = path.resolve(studio, "../..");
const here = process.env.INIT_CWD ?? process.cwd();
const modules = [path.join(kit, "node_modules"), path.join(kit, "..", "..", "node_modules")].find((d) => fs.existsSync(path.join(d, "@remotion", "renderer")));
const stop = (text) => {
  console.error("\n" + text + "\n");
  process.exit(1);
};
if (!modules) stop(`Please run "npm install" in this folder first:\n${kit}`);

const args = process.argv.slice(2), command = args.shift(), options = {}, words = []; // prettier-ignore
for (const a of args) {
  const m = /^--([a-z]+)(?:=(.*))?$/.exec(a);
  if (m) options[m[1]] = m[2] ?? true;
  else words.push(a);
}
if (!["picture", "sheet", "video", "cast", "check"].includes(command)) stop(fs.readFileSync(fileURLToPath(import.meta.url), "utf8").split("\n").slice(0, 9).join("\n").replace(/^\/\/ ?/gm, ""));

// ---- which scene? ----
const EXAMPLE = "kite";
const isTime = (w) => /^[\d.,]+$/.test(w);
const wanted = words.find((w) => !isTime(w));
const findScene = () => {
  if (!wanted && command === "cast") return path.join(studio, "none.ts");
  const w = wanted ?? EXAMPLE;
  const places = [path.resolve(here, w), path.resolve(here, w + ".ts"), path.resolve(here, w, "scene.ts"), path.join(kit, "scenes", w, "scene.ts")];
  return places.find((p) => fs.existsSync(p) && fs.statSync(p).isFile()) ?? stop(`I cannot find the scene "${w}". Looked here:\n${places.join("\n")}`);
};
const scene = findScene();
const base = path.basename(scene).replace(/\.tsx?$/, "");
const name = wanted || command !== "cast" ? (base === "scene" ? path.basename(path.dirname(scene)) : base) : "cast";
const out = path.join(here, "out", name);
fs.mkdirSync(out, { recursive: true });

// ---- type check: finds most mistakes in seconds ----
const check = () => {
  const inside = scene.startsWith(kit + path.sep), config = path.join(out, "tsconfig.check.json"); // prettier-ignore
  const slash = (p) => p.split(path.sep).join("/");
  if (!inside)
    fs.writeFileSync(
      config,
      JSON.stringify({
        extends: slash(path.join(studio, "tsconfig.json")),
        compilerOptions: { typeRoots: [slash(path.join(modules, "@types"))], paths: { "what-if-kit/*": [slash(kit) + "/*"], three: [slash(path.join(modules, "@types/three"))], "three/*": [slash(path.join(modules, "@types/three")) + "/*"] } },
        include: [],
        files: [slash(scene), slash(path.join(studio, "index.tsx")), slash(path.join(studio, "current-scene.d.ts"))],
      }),
    );
  try {
    execFileSync(process.execPath, [path.join(modules, "typescript/bin/tsc"), "-p", inside ? path.join(studio, "tsconfig.json") : config], { cwd: kit, stdio: "pipe" });
  } catch (e) {
    stop(`The code has a mistake:\n${e.stdout}`);
  } finally {
    if (!inside) fs.rmSync(config, { force: true });
  }
  console.log("Types are fine.");
};
if (!options.skipcheck) check();
if (command === "check") process.exit(0);

// ---- render ----
process.chdir(kit); // Remotion looks for its browser from here, so it is downloaded once and not again for every project
const { bundle } = await import("@remotion/bundler");
const { ensureBrowser, openBrowser, renderMedia, renderStill, selectComposition } = await import("@remotion/renderer");
const started = Date.now(), took = () => `${((Date.now() - started) / 1000).toFixed(0)} s`; // prettier-ignore
// a browser that is already on this computer (cloud machine); otherwise Remotion downloads its own
const browserExecutable = [process.env.REMOTION_BROWSER, "/opt/pw-browsers/headless_shell_as_downloaded/chrome-headless-shell", ...(fs.existsSync("/opt/pw-browsers") ? fs.readdirSync("/opt/pw-browsers").filter((d) => d.startsWith("chromium_headless_shell-")).map((d) => `/opt/pw-browsers/${d}/chrome-headless-shell-linux64/chrome-headless-shell`) : [])].find((p) => p && fs.existsSync(p)) ?? null;
if (!browserExecutable) await ensureBrowser({ onBrowserDownload: () => (console.log("First run: Remotion downloads its own browser (one time, about 200 MB)."), { onProgress: () => {}, version: null }) });
// only the sound file is handed over, never the whole folder of the user
const sound = /\bsound:\s*["'`]([^"'`]+)["'`]/.exec(fs.readFileSync(scene, "utf8"))?.[1], pub = fs.mkdtempSync(path.join(os.tmpdir(), "what-if-")); // prettier-ignore
if (sound) {
  const from = path.join(path.dirname(scene), sound);
  if (!fs.existsSync(from)) stop(`The scene wants the sound "${sound}", but it is not next to the scene file.`);
  fs.mkdirSync(path.dirname(path.join(pub, sound)), { recursive: true });
  fs.copyFileSync(from, path.join(pub, sound));
}
const serveUrl = await bundle({
  entryPoint: path.join(studio, "index.tsx"),
  rootDir: kit,
  publicDir: pub,
  rspack: true,
  rspackOverride: (c) => ({ ...c, resolve: { ...c.resolve, alias: { ...c.resolve?.alias, "current-scene$": scene, "what-if-kit": kit }, modules: [modules, "node_modules"] } }),
});
const chromiumOptions = { gl: options.gl ?? (process.platform === "linux" ? "swangle" : "angle") };
const browser = await openBrowser("chrome", { chromiumOptions, browserExecutable });
const errors = [];
const common = { serveUrl, puppeteerInstance: browser, browserExecutable, chromiumOptions, timeoutInMilliseconds: 180000, logLevel: "error", onBrowserLog: (l) => l.type === "error" && errors.push(l.text) };
const still = async (id, inputProps, file) => {
  const composition = await selectComposition({ ...common, id, inputProps });
  await renderStill({ ...common, composition, inputProps, output: path.join(out, file), overwrite: true });
  console.log(path.join(out, file));
};
let failed = "";
try {
  if (command === "picture") {
    const times = words.filter(isTime).flatMap((w) => w.split(",")).map(Number); // prettier-ignore
    for (const time of times.length ? times : [1]) {
      await still("Picture", { time }, `picture ${time}.png`);
      if (!options.plain) await still("Closeups", { time }, `picture ${time} close-ups.png`);
    }
  }
  if (command === "sheet") await still("Sheet", {}, "sheet.png");
  if (command === "cast") await still("Cast", {}, "cast.png");
  if (command === "video") {
    const inputProps = options.fast ? { size: 0.5, samples: 2 } : { size: 1, samples: Number(options.samples ?? 8) };
    const composition = await selectComposition({ ...common, id: "Film", inputProps });
    const file = path.join(out, options.fast ? `${name} preview.mp4` : `${name}.mp4`);
    let shown = -1;
    await renderMedia({
      ...common,
      composition,
      inputProps,
      codec: "h264",
      crf: 16,
      imageFormat: "jpeg",
      jpegQuality: 96,
      colorSpace: "bt709", // without this, red turns orange in some players
      concurrency: Number(options.tabs ?? 1),
      outputLocation: file,
      overwrite: true,
      ...(options.from !== undefined ? { frameRange: [Number(options.from), Number(options.to)], outputLocation: path.join(out, `part-${options.from}.mp4`), muted: true } : {}), // a piece of the film, in frames
      onProgress: ({ progress }) => {
        const p = Math.floor(progress * 10) * 10;
        if (p > shown) console.log(`${(shown = p)} %, ${took()}`);
      },
    });
    console.log(file);
  }
} catch (e) {
  failed = [...new Set(errors), String(e?.message ?? e)].join("\n");
} finally {
  await browser.close({ silent: true }).catch(() => {});
  for (const d of [serveUrl, pub]) fs.rmSync(d, { recursive: true, force: true });
}
if (failed) stop(failed);
console.log(`Done in ${took()}.`);
process.exit(0);
