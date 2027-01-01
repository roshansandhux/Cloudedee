// Entry point for Remotion. "current-scene" is the scene file you named on the command line, see make.mjs.
import React, { useLayoutEffect, useRef, useState } from "react";
import { AbsoluteFill, Audio, Composition, continueRender, delayRender, registerRoot, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import scene from "current-scene";
import { drawCast, castSize } from "./cast";
import { lengthOf } from "../film";
import { Stage } from "../stage";

const [W, H] = scene.size ?? [1920, 1080];
const FPS = scene.fps ?? 30;
const even = (x: number) => 2 * Math.round(x / 2);

/** Draws once per frame and tells Remotion when it is done. */
const Drawing: React.FC<{ draw: (box: HTMLDivElement, frame: number) => void }> = ({ draw }) => {
  const box = useRef<HTMLDivElement>(null), frame = useCurrentFrame();
  const [handle] = useState(() => delayRender("Building the world", { timeoutInMilliseconds: 180000 }));
  useLayoutEffect(() => {
    draw(box.current!, frame);
    continueRender(handle);
  }, [draw, frame, handle]);
  return <div ref={box} style={{ width: "100%", height: "100%", display: "flex" }} />;
};
const put = (box: HTMLDivElement, c: HTMLCanvasElement) => {
  if (c.parentElement === box) return;
  box.replaceChildren(c);
};
const board = (w: number, h: number, back = "#17132b") => {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  g.fillStyle = back;
  g.fillRect(0, 0, w, h);
  g.fillStyle = "#ffffff";
  g.font = "600 20px Arial";
  g.imageSmoothingQuality = "high";
  return { c, g };
};

type FilmProps = { size: number; samples: number };
const FilmView: React.FC<FilmProps> = ({ samples }) => {
  const { width, height } = useVideoConfig(), stage = useRef<Stage | null>(null);
  const [draw] = useState(() => (box: HTMLDivElement, frame: number) => {
    stage.current ??= new Stage(scene, width, height);
    put(box, stage.current.canvas);
    stage.current.render(frame / FPS, { samples });
  });
  return (
    <AbsoluteFill>
      {scene.sound ? <Audio src={staticFile(scene.sound)} /> : null}
      <Drawing draw={draw} />
    </AbsoluteFill>
  );
};

/** One moment in full quality. */
const Picture: React.FC<{ time: number }> = ({ time }) => {
  const [draw] = useState(() => (box: HTMLDivElement) => {
    const s = new Stage(scene, W, H);
    s.render(time);
    put(box, s.canvas);
  });
  return <Drawing draw={draw} />;
};

/** Faces, hands and shoes of the same moment, very large. */
const BIG = 1920, TALL = 1260;
const Closeups: React.FC<{ time: number }> = ({ time }) => {
  const [draw] = useState(() => (box: HTMLDivElement) => {
    const s = new Stage(scene, W, H), { c, g } = board(BIG, TALL);
    s.render(time, { samples: 1 });
    const spots = s.spots(), size = new Map(spots.map((p) => [p.actor, p.head])), order = ["face", "hand", "foot"];
    const biggest = [...size.keys()].sort((a, b) => size.get(b)! - size.get(a)!);
    const list = biggest.flatMap((a) => spots.filter((p) => p.actor === a).sort((p, q) => order.indexOf(p.name) - order.indexOf(q.name))).slice(0, 15);
    const cols = list.length > 6 ? 5 : 3, cell = Math.floor(Math.min(BIG / cols, TALL / Math.ceil(15 / 5) / (cols === 5 ? 1 : 2 / 3) - 30)), cut = Math.min(W, H, 720);
    list.forEach((p, i) => {
      const x = (i % cols) * cell, y = Math.floor(i / cols) * (cell + 30), head = cut * (p.name === "face" ? 0.62 : 0.95);
      s.render(time, { samples: 4, crop: { x: p.x, y: p.y, zoom: Math.max(1, head / p.head) } });
      g.drawImage(s.canvas, (W - cut) / 2, (H - cut) / 2, cut, cut, x, y, cell - 4, cell - 4);
      g.fillText(`${p.name}, one head is ${Math.round(p.head)} pixels in the film`, x + 10, y + cell + 18);
    });
    put(box, c);
  });
  return <Drawing draw={draw} />;
};

/** Contact sheet: one row per shot, from its first to its last frame. */
const COLS = 4, CW = 480;
const cellHeight = Math.round((CW * H) / W);
const Sheet: React.FC = () => {
  const [draw] = useState(() => (box: HTMLDivElement) => {
    const list = Object.entries(scene.shots), { c, g } = board(CW * COLS, list.length * (cellHeight + 34));
    const s = new Stage(scene, even(CW * 1.5), even(cellHeight * 1.5));
    let from = 0;
    list.forEach(([name, seconds], row) => {
      const y = row * (cellHeight + 34);
      for (let i = 0; i < COLS; i++) {
        const t = from + Math.min(seconds - 1 / FPS, (seconds * i) / (COLS - 1));
        s.render(t, { samples: 3 });
        g.drawImage(s.canvas, i * CW, y, CW - 4, cellHeight);
        g.fillText(i ? `${t.toFixed(2)} s` : `${name}: ${+seconds.toFixed(2)} s, starts at ${+from.toFixed(2)} s`, i * CW + 8, y + cellHeight + 24);
      }
      from += seconds;
    });
    put(box, c);
  });
  return <Drawing draw={draw} />;
};

/** All characters of the scene, or of the kit. */
const Cast: React.FC = () => {
  const [draw] = useState(() => (box: HTMLDivElement) => {
    const { c, g } = board(...castSize(scene.cast), "#8fce6a");
    drawCast(g, scene.cast);
    put(box, c);
  });
  return <Drawing draw={draw} />;
};

const Root: React.FC = () => {
  const [cw, ch] = castSize(scene.cast), one = { fps: FPS, durationInFrames: 1 };
  return (
    <>
      <Composition
        id="Film"
        component={FilmView}
        fps={FPS}
        width={W}
        height={H}
        durationInFrames={Math.max(1, Math.round(lengthOf(scene) * FPS))}
        defaultProps={{ size: 1, samples: 8 }}
        calculateMetadata={({ props }) => ({ width: even(W * props.size), height: even(H * props.size) })}
      />
      <Composition id="Picture" component={Picture} {...one} width={W} height={H} defaultProps={{ time: 0 }} />
      <Composition id="Closeups" component={Closeups} {...one} width={BIG} height={TALL} defaultProps={{ time: 0 }} />
      <Composition id="Sheet" component={Sheet} {...one} width={CW * COLS} height={Object.keys(scene.shots).length * (cellHeight + 34)} />
      <Composition id="Cast" component={Cast} {...one} width={cw} height={ch} />
    </>
  );
};
registerRoot(Root);
