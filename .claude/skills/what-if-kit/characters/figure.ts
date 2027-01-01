// A figure: one canvas, one card, any pose, any angle.
import * as THREE from "three";
import { drawFront } from "./front";
import { type Face, type Look } from "./look";
import { BY, H, type Mark, U, W, card, light, marks } from "./pen";
import { type FrontPose, type Pose3 } from "./poses";
import { drawView } from "./views";

/** Size of a head in meters. A grown-up figure is about 2.7 heads = 1.7 m. */
export const HEAD = 0.637;
export type Pose = FrontPose | Pose3;
/** Flat poses are only for the front view, poses in space work from every angle. */
export const isFlat = (p: object): p is FrontPose => "armL" in p && "shoulder" in (p.armL as object);

/** One drawing: a pose and how we look at it. P = the kind of pose, people use Pose, animals and robots bring their own. */
export type Drawn<P = Pose> = {
  pose: P;
  face?: Face;
  /** where the eyes go, -0.15 (left) to 0.15 (right) */
  gaze?: number;
  /** counter for the loose ends of the headband, for example t * 2.7 */
  wind?: number;
  /** headband flies up (+1) or down (-1), for example while jumping */
  pull?: number;
  /** 0 = front, 90 = side, 180 = back */
  angle?: number;
  /** sine of the camera's angle from above, 0 to 0.6 */
  high?: number;
  /** the card is mirrored, so the figure looks to the left */
  flipped?: boolean;
};
export type Drawable<P = Pose> = { mesh: THREE.Mesh; marks: Mark[]; show: (d: Drawn<P>) => void };

export const draw = (g: CanvasRenderingContext2D, look: Look, d: Drawn) => {
  const k = d.flipped ? { ...look, flipped: true } : look, face = d.face ?? "cool";
  light.x = d.flipped ? -1 : 1;
  marks.length = 0;
  if (isFlat(d.pose)) drawFront(g, d.pose, k, face, d.gaze, d.wind, d.pull);
  else drawView(g, d.pose, k, d.angle ?? (k.strong ? 28 : 55), face, d.gaze, d.wind, d.pull, d.high);
  light.x = 1;
};

/** Canvas and card for anything drawn with the pen: figures, animals, robots. */
export const paper = <P>(paint: (g: CanvasRenderingContext2D, d: Drawn<P>) => void): Drawable<P> => {
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const g = c.getContext("2d")!, t = new THREE.CanvasTexture(c), own: Mark[] = [];
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 16;
  return {
    mesh: card(t, HEAD, W / U, H / U, (H - BY) / U),
    marks: own,
    show: (d) => {
      paint(g, d);
      own.splice(0, own.length, ...marks);
      t.needsUpdate = true;
    },
  };
};
/** A person with this look. */
export const figure = (look: Look) => paper<Pose>((g, d) => draw(g, look, d));
