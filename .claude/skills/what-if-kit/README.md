# what-if-kit

**Free. MIT license.**

Make a What If scene like the one in the video. You describe it, Claude Code builds it: simple white characters in a colorful 3D world, a moving camera and a cut every one and a half to two seconds.

You get:
- **Characters:** three finished ones, and everything you need to make your own. 12 faces, 5 hair styles, running, jumping, hanging on a rope, sitting, cheering, most of it from every side. Hands that really close around things. A cat and a robot show how to draw something completely different.
- **World:** the whole obstacle course from the video, with rolling logs, water jets, slide, treadmill and crowd. Plus simple parts for your own place: sky, meadow, trees, mountains, houses, water, ice, people who cheer. Real light and real shadows.
- **Numbers:** how long a shot is, where the camera stands, how thick a line is, how fast a run is. All in `NUMBERS.md`.

Everything is code. No Blender, no After Effects, no image files.

## Install
You need [Claude Code](https://claude.com/claude-code) and [Node.js](https://nodejs.org) 18 or newer. Made for Mac and Windows, tested on a Mac.

Open Claude Code in a new folder and paste this:

> https://github.com/rogygt/what-if-kit
> Install this for me.

Claude puts the kit into your skills folder, runs `npm install` once and shows you a first picture. The first picture takes longer, because Remotion downloads its own browser once (about 200 MB).

By hand: put the folder `what-if-kit` into `~/.claude/skills/` and run `npm install` inside it.

## Then describe your own scene
> A cat races a robot across floating ice.

> A boy tries to cook dinner, but gravity is switched off in his kitchen. Four shots, no words.

> My grandpa mows the lawn and the lawn mower runs away. Make it an upright Short.

Claude first tells you the story and the shots. Then you see one picture, then all shots on one sheet, then the film. Say exactly what is wrong, one thing at a time. That works much better than "make it better".

**Bring your own idea.** Take something from your own life, search for it on YouTube, and if nobody has done it yet, build it. If everybody asks Claude for an idea, everybody gets the same one.

## Commands
Inside the folder `what-if-kit`:
```
npm run picture -- kite 4.5     one moment, plus close-ups of faces, hands and shoes
npm run sheet -- kite           all shots on one sheet
npm run video -- kite           the finished MP4
npm run cast                    all characters
```
Two scenes are in the kit:
- `kite` is the one to start with: *What if your kite was stronger than you?* Five shots, one file, easy to read.
- `obstacle-course` is the scene from the video: 16 shots, 36 seconds, without the narrator's voice. The camera rides are new and simpler than in the video, so you can read and change them. It needs a strong computer (about 4 GB of free memory).

## Learn from it, then make your own
The obstacle course is there so you can look inside, change things and see what happens. A good start is the list `RIDES` in `scenes/obstacle-course/scene.ts`: every camera ride is two to four points in round numbers. Move one point, render the sheet, look again.

I built that scene to understand how the look works. The drawings, the world, the plan of the course and the camera rides are my own code. What happens in it is not a new story, I rebuilt it from a video of another channel. **So it is not a video for your channel.** For your own videos use your own characters and your own story. The light, the numbers and the tools are yours to use for everything.

## Good to know
- `npm install` prints a few warnings about the tools behind Remotion. The kit runs fine with them. Do not run `npm audit fix --force`, it changes the versions and can break the kit.
- The kit has no voices, no music and no sounds. Record your own voice, it is worth it.
- The code of this kit is free to use, also for videos that make money (MIT license, see `LICENSE`).
- The kit uses [Remotion](https://www.remotion.dev) to make the video. Remotion has its own license. It is free for individuals and small companies, please read the [Remotion license](https://www.remotion.dev/license) yourself.
