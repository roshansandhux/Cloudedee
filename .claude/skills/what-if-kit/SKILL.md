---
name: what-if-kit
description: Build a short animated "What if ..." scene from one sentence. Flat drawn characters with white round heads stand in a real 3D world with sun, shadows and a moving camera, all made from code (three.js and Remotion, no Blender, no image files). Comes with characters, poses, faces, a tool to draw animals, robots and other beings, a world (meadow, trees, houses, water, ice, crowd) and all numbers for cuts and camera. Use when the user wants a What If video, a funny animated scene, a cartoon story, a cartoon Short, or asks to make a character run, jump, fly or fall in an animated scene.
---

# what-if-kit

The user describes a scene. You write one scene file, look at pictures, fix what is wrong, then render the film. `KIT` below is the folder of this file.

## Set up (once)
```
cd KIT && npm install
node KIT/world/studio/make.mjs picture kite 4.5
```
If the user pastes the GitHub link and says "install this": clone it to `~/.claude/skills/what-if-kit`, run the two lines above, show the picture, then ask for their scene. The first picture downloads Remotion's own browser once, about 200 MB, tell the user. Do not install anything globally. `npm install` prints warnings (audit, blocked install scripts), that is normal and the kit works. Never run `npm audit fix --force` here, it changes the fixed versions.

## The commands
Run them in the user's folder. Results land there in `out/<scene>/`.
```
node KIT/world/studio/make.mjs cast    scene.ts            all characters of the scene, alone and large
node KIT/world/studio/make.mjs picture scene.ts 1.2,3.4    these moments in full quality, plus "close-ups" of every face, hand and shoe
node KIT/world/studio/make.mjs sheet   scene.ts            contact sheet, one row per shot
node KIT/world/studio/make.mjs video   scene.ts --fast     small quick film to check the movement
node KIT/world/studio/make.mjs video   scene.ts            the finished MP4
node KIT/world/studio/make.mjs check   scene.ts            finds typing mistakes in seconds
```
Give the scene file a good name (`ice-race.ts`), the results are named after it. Render one thing at a time. The full film needs the most memory and time, so it comes last.

# How to work

## 1. The idea belongs to the user
- **Never invent the idea yourself.** If the user has none, ask about something from their own life: a job, a pet, a fear, something that annoyed them this week. Everybody who asks an AI for an idea gets the same ones.
- **Search YouTube for it first** (or ask the user to). If the same idea is already there many times, say so honestly and look together for a twist that only this user would tell.
- **Do not rebuild other people's work.** No characters, names, titles, logos, scenes or voices of other channels, films or games. Take the technique, bring own characters and an own story. If the user asks for a copy, offer the same feeling with something of their own.

## 2. Story and shots, in words
Write this down and show it before you code:
- One sentence: who wants what, and what goes wrong?
- 4 to 6 shots, each 1.5 to 2 seconds. For each: what do we see, how close is the camera, what changes from beginning to end?
- It must work without sound. If a shot needs an explanation, it is the wrong shot.
- Shot 1 shows the idea at once. Every shot has its own distance or angle: wide, half, face, from above, low. One short still moment before or after the biggest thing. The last shot is the answer, best with a dry face.
- Own characters: colors, hair, what makes them easy to recognize when they are tiny.

## 3. Characters alone
Write the characters and the poses first and look at them with `cast`. Do not build the world around a character that is not good yet.

## 4. One picture, very large
Build the world and one shot. Render ONE `picture` and open both files, the picture and the close-ups. Check in the close-ups:
- **Face:** is it free? No hand, rope or edge of the picture in front of it. Does it show the right feeling?
- **Hands:** five clear fingers or a closed fist, not melted into the body, the head or the other hand. A thing that is held goes THROUGH the fist.
- **Shoes:** on the ground, not in it and not above it, with a shadow. In a run the shoe on the ground must not slide.
- **Count:** two arms and two legs that you can see or that are clearly behind something.
- **Behind:** no tree, pole or horizon that grows out of the head.
Fix one thing, render again, look again. Say to the user what you fixed.

## 5. Contact sheet
Now all shots, then `sheet`. Look at each row: does something change? Does the last picture of a row fit to the first of the next (direction, height, what they hold)? Is the character big enough? Under 100 pixels per head nobody sees the face.

## 6. Movement, then the film
`video --fast` and look at single frames of the fast parts, for example with `picture` at three moments that are 0.05 seconds apart. Then show the user the sheet. Only when they are happy, render the film.

# The two finished scenes: for learning
- `KIT/scenes/kite/scene.ts`: five shots in one file. Read it once before you build: own poses, a thing in both hands, a hand that lets go and grabs again, a pond, a splash, a camera that follows.
- `KIT/scenes/obstacle-course/`: the scene from the video, 16 shots, 36 seconds. `scene.ts` has the list `RIDES`: one camera ride per shot, two to four points in round numbers, a bit simpler than in the video. `times.ts` cut list from the words of a narrator, `story.ts` who is where, `actors.ts` poses and faces, `front.ts` a second small world for the shots straight from the front. Its world is in `KIT/world/course/`, the plan with all places stands at the top of `course.ts`: a log every 3 m, the last one at z = 0, left and right the same.
If the user wants to try something, start there: change one point in `RIDES`, render the `sheet`, compare. Whoever moves things in the plan has to look at `story.ts` too, most places there are taken from the plan, a few (ramp, meadow) are numbers.

The user may open them, change them and play with them as much as they like. **They are not a video for a channel.** Drawings, world, plan and camera rides of the obstacle course are own work, but what happens in it is rebuilt from another video. If the user wants to publish the obstacle course, or the same scene with other colors or names, say that it would be a copy, and help them find their own story instead. Own characters, own place, own events. What they can always take: light, numbers, poses, tools and single parts such as a rolling log or a water jet, in a new place with a new story.
Rendering the obstacle course needs about 4 GB of free memory.

# The scene file
Start from `KIT/scenes/blank/scene.ts`.

```ts
import { RUN, STAND, STRIDE, HEAD, type Look } from "what-if-kit/characters";
import { film, ground, sky, tree, at, ease, hop, jolt } from "what-if-kit/world";

const MIA: Look = { jacket: "#1fb5ac", trousers: "#4a4f7d", pattern: "band", hair: { style: "bob", color: "#33203f" }, lashes: true };

export default film({
  title: "What if ...",
  cast: { MIA },                              // for the command cast
  shots: { run: 1.7, stop: 1.6 },             // the cut list, seconds
  build: (w) => {                             // runs once: build the world, make the characters
    w.addFar(sky());                          // far things get soft
    w.add(ground(120), at(tree(4), [3, 0, -5]));
    const mia = w.actor(MIA);
    return {                                  // one entry per shot
      run: {
        camera: (t, k) => ({ from: [t * 4, 1.2, 4.7], to: [t * 4 + 0.4, 1, 0], lens: 40 }),
        play: (t, k) => {                     // t = seconds in this shot, k = 0 to 1
          const x = 4.3 * t;
          mia.show({ at: [x, 0, 0], heading: 90, pose: RUN((x / (STRIDE * HEAD)) * 2 * Math.PI), face: "happy" });
        },
      },
      stop: { camera: () => ({ from: [7.3, 1.2, 2.6], to: [7.3, 1.3, 0] }), play: (t) => mia.show({ at: [7.3, 0, 0], heading: 30, pose: STAND(t), face: t > 0.4 ? "surprised" : "happy" }) },
    };
  },
});
```
- x goes right, y up, z toward the camera. Meters and seconds.
- **Camera:** a formula of t, or a soft ride through two to four points: `camera: (t) => ride([{ t: 0, from: [0, 1.2, 6], to: [0, 1, 0], lens: 40 }, { t: 1.6, from: [1, 1.2, 4.7], to: [0.4, 1, 0], lens: 40 }], t)`, with `ride` from "what-if-kit/world". Use round numbers, then look at the sheet. Nothing may stand between the camera and a face: first think where poles, ropes and other people are, then place the camera on the free side.
- **play() must only depend on t.** It is called several times per frame and in any order. No counters, no `Math.random` (use `noise` or `random`), no state from the frame before.
- Characters are hidden until `show()` is called. Other things stay where you put them, so set their place in every shot in which they move.
- `film({ size: [1080, 1920] })` makes an upright Short: camera further back or lens 50 to 55, characters in the middle, important things not in the lowest fifth.
- Sound: put an own recording next to the scene file and write `sound: "voice.mp3"`. The shots must then follow the words: write down when each important word is spoken and hang cuts and events on it, like `times.ts` of the obstacle course.
- Two places in one film: `build: [(w) => ({ ...shots there }), (w) => ({ ...shots here })]`. Every function gets a world of its own.

## show()
`at` point between the shoes. `heading` where it looks: 0 toward the camera, 90 right, 180 away, -90 left. The kit finds the right drawing for the camera by itself and flips it when needed (numbers stay readable). `pose`, `face`, `gaze` (-0.15 to 0.15), `size`, `wind` (loose headband ends, `t * 2.7`), `pull` (they fly up while falling), `spin` (somersault, radians), `stretch` (1.1 falling, 0.9 landing), `ahead` (0 when it stands in water), `shadow`, `flipped` (fix the side if it jumps between left and right).

**Faces:** cool, smirk, closed, strained, smile, happy, cheer, surprised, scared, hurt, sad, angry.
**Look:** jacket, trousers, stripe, pattern (sides, band, plain), shoe, sole, number, numberColor, strong (big shoulders), hair (style: spikes, bob, short, curls, beanie, and color), headband (only without hair), lashes, phone.

**Poses from every side:** `STAND(t)`, `RUN(ph, style)`, `ANGRY_RUN` (a style), `CROUCH(wobble, deep)`, `BALANCE(t, since)`, `JUMP(k)` (k from -0.35 bend down, 0 take-off, 1 landing, 1.6 up again), `HANG_SIDE(look, ph, pulling, ropeHeight)`, `FILMING(look, t)`, `FILMING_RUN(look, ph)`.
**Poses only from the front:** `STAND_FRONT`, `LOW_FRONT`, `LEAP_FRONT(1 or -1)`, `RUN_FRONT(ph)`, `TUCK_FRONT`, `HANG_FRONT(ph, pull)`, `CHEER_FRONT(ph)`, `SIT(look)`. They look best when the camera is in front.
**Blend** with `mix3(a, b, 0 to 1)` (every side) or `mix(a, b, 0 to 1)` (front). Never blend one kind with the other, cut between them.
**Own pose:** start from a finished one and change numbers: `{ ...STAND(0), lean: 0.3, armR: armTo(STAND(0), MIA, 1, [0.4, 2.2, 0.5], [1, -1, 0], "open") }`. Units are heads, z is forward. `armTo` puts the hand exactly on a point, the last vector says where the elbow goes. armL and legL are always the near side.
**Holding something:** hand kind "grip" is drawn in layers: palm, thing, four fingers with small gaps, thumb. Say what the thing looks like, then the piece inside the fist is drawn too: `const BAR = { color: "#c4472f", radius: 0.024 / HEAD }` and `armTo(pose, MIA, 1, point, pole, "grip", 0, BAR)`. After `show()`, `mia.hand(-1)` and `mia.hand(1)` give the middle of both fists in the world. Put the real thing there with the same color and thickness: `moveRod(bar, a, b, BAR.radius * HEAD)`. When both hands hold the same `BAR`, the kit tilts both fists along it and draws the piece between them, so the body never hides it. See `tie()` in the kite scene.
**Hanging on a rope:** `HANG_FRONT` holds the rope at `ROPE_HANDS` (heads beside and above the feet). Let `rope(points, { knots: 0.5, fists: [...] })` run exactly through these two places. It bends there and has no knot in a fist. See `way` in `KIT/scenes/obstacle-course/front.ts`.

## World
`sky ground path tree bush firs rock mountains cloud flower scatter house fence water splash ripples jet iceFloe crowd sign rope cord rod box ball boards painted noise`. `at(thing, [x, y, z], turn, size)` puts something somewhere. `ground(size, color, hill)` with an own height function, then stand on `hill(x, z)`. `w.sun({...})`, `w.haze(color, near, far)`, `w.farTint` for evening or night. `w.each((T) => ...)` for things that always move. More parts from the obstacle course: `import { parts, jet, basin } from "what-if-kit/world/course"`, for example `parts.log` (turn it with `userData.roll(angle)`), `parts.tent`, `parts.bunting`, `parts.cloth` (flag), `parts.sign`, `parts.rock`, `parts.forest`, `parts.gableRoof`. For anything else use three.js directly: `solid(new THREE.TorusGeometry(...), "#ff5a4d")`. Smooth simple shapes, full colors, no lines, no textures from the internet.

# Something that is not a person
A cat, a robot, a toaster with feelings: draw it with `creature()`. It gets the same ink line, the same soft light, the same faces and works from every angle, but it has its OWN shape. Never put a cat mask on a human body.

Look at `KIT/characters/cat.ts` (soft: fur, legs, tail) and `KIT/characters/robot.ts` (hard: boxes, plates, hoses). For the sentence "a cat races a robot across floating ice" you can use both as they are, with other colors: `w.actor(cat({ fur: "#5b6070", belly: "#ffffff" }))`, `w.actor(robot())`, `iceFloe()`, `water()`. For every other being, write your own file next to the scene:

```ts
import { creature, step, strideOf, type Step } from "what-if-kit/characters";
const STEP: Step = { front: 0.3, back: -0.3, hold: 0.5, raise: 0.15 };
export const DUCK_STRIDE = strideOf(STEP);
export const duck = () => creature<{ ph: number }>((s, pose, { face, gaze }) => {
  const u = pose.ph / (2 * Math.PI);
  const body = s.tube([[0, 0.55, -0.35], [0, 0.5, 0], [0, 0.72, 0.3]], [0.14, 0.32, 0.2]);   // points in heads, one radius each
  s.body("#ffffff", [body], [0, 0.5, 0]);
  for (const x of [-0.14, 0.14]) {
    const f = step(STEP, u + (x < 0 ? 0 : 0.5));
    s.limb("#ff9d2e", [[x, 0.35, 0], [x, 0.2, f.z * 0.5], [x, 0.06 + f.y, f.z]], [0.05, 0.05, 0.05], { into: [body] });
    s.solid("#ff9d2e", [[x - 0.1, 0.03 + f.y, f.z + 0.2], [x + 0.1, 0.03 + f.y, f.z + 0.2], [x, 0.05 + f.y, f.z - 0.05]]);
    s.mark("foot", [x, 0.05 + f.y, f.z]);
  }
  s.head("#ffffff", [0, 1.02, 0.36], 0.32, face, { gaze, order: 0.5 });
  s.solid("#ff9d2e", [[-0.12, 0.92, 0.64], [0.12, 0.92, 0.64], [0, 0.98, 0.64], [0, 0.9, 0.9]], { order: 0.7 });
});
```
How to think about it:
1. **Count the big shapes.** Most beings are one body, one head and a few limbs. Write their middle points in heads, seen from the side.
2. **One body, one outline.** All parts of the same color that belong together go into ONE `s.body(color, [tube, tube])`. Legs, tail and neck are `s.limb(..., { into: [body] })`, then they grow out of the body without a seam.
3. **Hard things** are `s.box` (light on top, shade at the side), `s.plate` (screens, badges) and `s.solid` (ears, beaks, shoes: the smallest shape around a few points).
4. **Face:** `s.head()` puts any of the 12 faces on a ball that turns with the head. A robot or a toaster can have its own face, see `screen()` in robot.ts.
5. **Order:** parts are sorted by depth. If one is in front by mistake, change `order` a little (plus = later, in front).
6. **Walking:** `step()` gives the way of a foot that does not slide. The counter comes from the way: `ph = way / (strideOf(STEP) * HEAD * size) * 2 * Math.PI`. Four legs: front and back pair half a cycle apart.
7. Put it into `cast: { duck: () => ({ who: duck(), poses: [{ ph: 1 }] }) }` and look at it from all six sides, next to a person, before it plays.
8. Say with `s.mark("hand", point)` and `s.mark("foot", point)` where hands and feet are, then the close-ups and `hand()` work for it too.
Never draw logos, mascots or characters of others.

# Real traps
These all happened. Check them before you show anything.
- **Hands melt.** White hand in front of a white head, two fists on top of each other, a hand in the color of the shirt. Move the hand away until you see its whole ink line, or turn the figure 10 degrees.
- **An arm goes through the face.** That happens when you blend from "hands in front" to "hands over the head". Give the hand its own way: around the outside or behind the back, a few points with `curve()`. See `pulledUp()` in the kite scene. Do not hide the arm behind the head, that looks as if it is gone.
- **Hands do not hold.** The fist lies on the rope like a sticker, or the bar ends next to the hand. Whoever holds something needs three layers: the palm behind, the thing in the middle, the fingers with small gaps in front. The gaps matter most, there you see that the thing goes through the hand. Use "grip" with its last value (what the thing looks like) and `hand()`, never type the place by eye.
- **The thing gets lost in the background.** What somebody holds needs its own bright color and quiet space behind it. No knot between two hands, no water and no pole in front of them.
- **Shoes slide.** The leg counter ran on time instead of on the way. Also when the character gets slower: take the way you really used.
- **Shoes sink or float.** On hills use `hill(x, z)`. While somebody hangs or flies, `at` is the point where the shoes would be when standing.
- **Arms like a puppet.** Never build an arm out of pieces. One shape from the shoulder to the wrist.
- **Dark box in the picture.** Contact shadows see the background picture and see-through things. The stage hides them. Mark your own see-through things with `thing.userData.noShade = true`.
- **Shadow is a rectangle.** That happens when a card throws a shadow without its picture. `actor()` does it right, so do not put own planes with pictures into the world without alphaTest.
- **Poles too thick, everything looks like a toy.** Radius 0.016 to 0.03.
- **Too many things.** Three layers are enough: something near, the character, something far.
- **Character too small.** Go closer. The world is only the stage.
- **Turning around.** Flat figures must not get thinner and thinner. Turn them at a cut, or in two frames: front, side, back.
- **Red looks orange in the film.** The color setting is right in `make.mjs`. If you cut the film with ffmpeg later, keep bt709.

# When something fails
- The commands print the mistake. Fix the first one first.
- "Cannot find module": `npm install` was not run in KIT.
- Black picture or no WebGL: try `--gl=angle`, `--gl=egl` or `--gl=swangle` (slow, but works without a graphics card).
- Computer gets slow: close other programs, `--fast` first, `--tabs=1` is already the default.

# License
The kit is MIT, by rogygt. Remotion, which makes the video, has its own license: free for individuals and small companies, details at remotion.dev/license. Tell the user once if they work for a company.
