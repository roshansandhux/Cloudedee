// The smallest scene. Copy this file, change it, look at it with: npm run picture -- blank 0.8
import { RUN, STAND_FRONT, STRIDE, HEAD, type Look } from "what-if-kit/characters";
import { ease, film, ground, sky, tree, at } from "what-if-kit/world";

const HERO: Look = { jacket: "#2f9e6b", trousers: "#3b4468", hair: { style: "short", color: "#6b3a1e" } };

export default film({
  title: "Hello",
  cast: { HERO },
  shots: { arrive: 1.6, hello: 1.6 },
  build: (w) => {
    w.addFar(sky());
    w.add(ground(120), at(tree(4, 1), [-3, 0, -4]), at(tree(5, 2), [4, 0, -7]));
    const hero = w.actor(HERO);
    const speed = 4.2; // meters per second. The step counter follows the way, that is why the feet do not slide.
    return {
      arrive: {
        camera: (t) => ({ from: [-1 + t * 0.4, 1.2, 5.5], to: [-1 + t * 0.8, 1, 0], lens: 40 }),
        play: (t) => {
          const x = -4 + speed * t;
          hero.show({ at: [x, 0, 0], heading: 90, pose: RUN(((x / (STRIDE * HEAD)) * 2 * Math.PI)), face: "happy" });
        },
      },
      hello: {
        camera: (_, k) => ({ from: [0, 1.25, 4.2 - 0.5 * ease(0, 1, k)], to: [0, 1.05, 0], lens: 38 }),
        play: (t) => hero.show({ at: [0, 0, 0], pose: STAND_FRONT, face: t > 0.5 ? "cheer" : "happy", wind: t }),
      },
    };
  },
});
