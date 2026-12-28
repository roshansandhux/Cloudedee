# "What If..." videos: the complete guide

Everything learned while making the "What if..." films: characters, look, camera, script formula, voices, sound, thumbnails and ready prompts.

## What is in this zip
| Folder | What it holds |
|---|---|
| `1-characters` | Pictures of the whole cast: ages, faces, side and back view |
| `2-style-guides` | The style studies: lighting, colours, cameras, pacing, movement, sound |
| `3-scripts` | Eight finished scripts with emotion tags (good examples to copy the structure from) |
| `4-examples-thumbnails-brand` | Thumbnails, logo, banner, channel text, YouTube titles and descriptions |
| `5-skills` | The skills themselves, with all code: `what-if-3d` (main one), `toi-style`, `inkorama-animation`, `make-toi-thumbnail`, `voice-cleanup`, `sculta` |

**To use a skill:** 1. Copy its folder from `5-skills` into `.claude/skills/` of your project. 2. Open Claude Code there. 3. Type `/what-if-3d` and paste your script. The first time, Claude lists the programs that are missing (Blender, ffmpeg and others) and asks before installing.

Not in the zip: finished videos and voice recordings (too big). The code of the old films is there to learn from; to render one again you also need its voice files from the project.

---
## 1. Characters
Always the same people, so viewers recognise the channel.

| Name | Look | Personality |
|---|---|---|
| **Pip** (hero, code name `hero`) | Round white head, **yellow cap worn backwards with a purple strap (always!)**, bright blue hoodie with yellow strings, dark navy trousers, white and yellow shoes | Deadpan, a bit sarcastic. The world is mad, he stays calm |
| **Nana Bo** | Small and round, grey-brown braided crown of hair, star-shaped glasses, coral red tracksuit, white shoes | Knows everything, admits nothing |
| **Finn** (best friend) | Brown curls, teal track jacket, blue trousers, coral shoes | Loud, turns every miracle into a business plan |
| **Lily** (little sister, 5 to 7) | Round white head, orange pigtails with yellow bands, pink hoodie, purple trousers, yellow shoes | Sweet, honest, dangerous with a pencil |
| **Mum** | Brown bob, coral dress with dots | Tired of all this |
| **Dad (David)** | Moustache, olive shirt with a stripe | Quiet, hides a secret |
| **Mr. Pickett** (neighbour) | Tall, long head, big moustache, sage green suit | Always complaining |
| **Teacher** | High bun, teal jacket | Wants one normal lesson |
| **Biscuit** | Orange dog, cream belly, teal collar | Thinks only about food |
| **Juno** | Tall square head, teal curls, mustard duffel coat | Older character, for other stories |

**Body rules:** head about a third of the height and wider than the body; whole figure 3 to 3.5 heads tall; short legs, simple hands; small features low on a big face; one even dark outline (`#3b1526`), flat colours, one simple shade.

**Faces:** calm, smug, happy, doubt, worry, shock, sad, angry, sleepy, think.

**Prompt for one character picture**
> Original 2D cartoon boy, round pure white head, half-closed deadpan eyes, tiny mouth, bright yellow snapback cap worn backwards with a purple strap, oversized bright blue hoodie with yellow strings, dark navy trousers, white and yellow sneakers. Head is one third of the body height. Thick even dark plum outline, flat colours with one soft shade, plain apricot background, full body, front view.

---
## 2. The look
- **Drawn 2D people inside real 3D places.** Their shadows fall on the 3D floor and walls. That is what makes them belong there.
- **Colours:** coral `#ef5b4c`, mustard `#eda91e`, teal `#1f8a86`, plum `#6a3358`, apricot `#ff9e5e`, cream `#fff2dc`. Outline `#3b1526`. Shade is coloured, never grey or black.
- **Light:** one low warm sun (golden hour), long shadows with a clear shape. Night: blue, with lamps and windows really lighting the scene.
- **Air:** light beams, floating dust, haze, a warm rim of light on hair and shoulders, blurred background in close-ups.
- **Detail:** rounded edges, clutter, plants, wood and brick with grain, every tile its own shade.
- **Always** something near, something in the middle, something far. Thin black bars top and bottom.
- **No subtitles.** Words only on signs, notebooks, or as one short joke.

**Prompt for one scene**
> [PLACE] as a detailed 3D cartoon set, rounded edges, real wood and brick textures, warm low golden-hour sun from the left, long soft shadows, light beams with floating dust, palette of coral, mustard, teal and plum on apricot and cream. Inside it, flat 2D cartoon characters with thick dark plum outlines: [WHO], [DOING WHAT], [FEELING]. Camera: [LOW ANGLE / DRONE / CLOSE-UP / OVER THE SHOULDER], 35 mm, something out of focus in front. 16:9, thin black bars, no text.

---
## 3. Camera and speed
- One shot lasts **about 1.5 seconds** (1.0 to 2.3). A cut on almost every phrase, 0.03 to 0.15 s **before** the word.
- The picture shows exactly what the sentence says, while it is said.
- Never more than two shots of the same size in a row: wide, close, medium, close.
- **Something always moves:** every shot has a slow push, slide or roll, and people breathe, blink and shift their weight.

| Move | Use it for |
|---|---|
| Drone / fly-over | A new place, a new chapter |
| Orbit | A big moment or a decision |
| Crane up | Surprise, loneliness, scale |
| Punch zoom | A joke or a shocked face |
| Whip pan | Jumping to another place |
| Low angle | Someone powerful or huge |
| Slow push-in | Emotion, a secret |
| Shake | Impact, shouting |

**Every action has four parts:** getting ready, action, going a little too far, settling.

---
## 4. Script formula
Written to the viewer: **"You are six years old. You open your eyes..."**

1. **0:00 The question**, plus "and the worst part?" (first 10 seconds).
2. **0:10 Straight into the crazy moment.** No introduction, no greeting.
3. **Fun part:** the idea makes life better. Three quick examples, the third one is stupid.
4. **It grows:** every chapter is bigger (age, days or numbers that go up on screen).
5. **It goes wrong:** first funny, then serious.
6. **The secret:** somebody (usually Nana) knew all along.
7. **The big test:** the magic is gone. Only love or courage is left.
8. **Warm ending** with one line people remember.
9. **Last joke** that points back to an early detail.

**Rules that keep people watching**
- Short sentences. A surprise or a joke every 10 to 15 seconds.
- End every chapter with an open question.
- Exact silly details: "eleven years", "a $4 sweater", "Seventeen. Twenty-three. Twenty-one."
- Characters answer in one to five words. Nana's lines are the driest.
- Plant small things early, use them at the end.
- About 150 spoken words fill one minute.

**Prompt for a new script**
> Write a [10]-minute script for an animated cartoon called "What If [IDEA]?". Speak to the viewer as "you"; the viewer is Pip, a deadpan boy with a yellow cap. Start with the question and one worrying sentence, then jump straight into the craziest moment. Go through at least five ages or days, each bigger than the last. Regular cast: Nana Bo (knows more than she says), Finn (best friend, wants to make money from it), Mr. Pickett (angry neighbour), Mum, Dad, Lily (little sister), Biscuit the dog. Short sentences, a joke or a surprise every 10 to 15 seconds, exact silly details. In the middle it turns serious, near the end the magic fails and Pip must win without it. Finish warm, then one last joke that calls back to the start. Give every line a number and a speaker (a01 | N | text) and an emotion tag like [whispering], [shouting], [warm], [dry]. Original story and jokes only, about [1,500] words.

---
## 5. Voices (ElevenLabs, model `eleven_v4`)
| Who | Voice | voice_id |
|---|---|---|
| **Narrator (always)** | Hugo - Punchy French Creator, speaking English with emotion | `3Tp5mYhT9wrfnry9pzvV` |
| Pip | VALF - Child, Young, Playful & Sarcastic | `loY1uopAz31XyhAEhNSa` |
| Nana Bo | Grandma Oxley | `vFLqXa8bgbofGarf6fZh` |
| Finn | Aaron - Conversational American Male | `B6uUx2p7cRgxseOUyP6P` |
| Lily | Candy - Young and Sweet | `Nggzl2QAXh3OijoXD116` |
| Mum | Ellie | `iam0rf6v9VHMtKnncrBC` |
| Dad | Ozzy - Quirky Comedy | `VjgsT5aF5XmdS15rVG4F` |
| Mr. Pickett | Walter - Serious News Anchor | `9ZbFvrGBxO3uSmsw6wdI` |
| Teacher | Lila - Upbeat Kids Learning | `NoOVOzCQFLOvtsMoNcdT` |
| Biscuit | Jamal - Deep & Goofy | `gEbPipggTRT0KI7IMYvs` |

Finn's voice was `ujcXHLWtGPYXnqBoMBgg` (Sheldon) in the mood film.

- Write the feeling in square brackets before the words: `[whispering] Is it gone?`
- One credit is about one character, tags included. Generate every line **once**; each new try costs again.
- Pauses: 0.4 s after a quick joke, 1 to 2 s after a feeling or at the end of a chapter. Voice loudness about -16 LUFS.

---
## 6. Sound
- 10 to 15 sounds a minute, each on something the viewer can see.
- Music changes when the story turns: playful, mystery, tension, warm, sad. It **stops** for the biggest reaction.
- Music gets quieter under the voice. Finished film: -14 LUFS.

---
## 7. Thumbnails
**One huge face + one crazy event + one very short text** (1 to 3 words: "1% MAD", "1 TEAR").
- Extreme feeling, eyes very big, face fills about half of the picture.
- Two opposite colours, thick outline around the letters, text slightly tilted.
- It must still be clear at the size of a phone thumbnail.

**Prompt for a thumbnail**
> YouTube thumbnail, 16:9, original cartoon. Huge close-up of a boy with a round white head, yellow cap worn backwards and a blue hoodie, [EXTREME FEELING], filling the left half. On the right: [ONE CRAZY EVENT]. Very bright colours, two opposite colours split left and right, thick dark outlines, strong rim light. Giant slanted text "[1-3 WORDS]" in yellow with a thick dark outline. Simple background, readable at small size.

---
## 8. One prompt for the whole video
> Use the skill what-if-3d. Make a full 1920x1080 MP4 from the script below. Main character: `hero` (Pip) with his yellow backwards cap. Narrator: Hugo, voice `3Tp5mYhT9wrfnry9pzvV`, in English with emotion; every other character has their own voice. Average shot 1.5 seconds, something moves every second, new camera angle on almost every phrase, use drone shots, orbits, whip pans and punch zooms, premium light and dust. The picture shows what is said while it is said. Add sound effects and music. First show me the cost of the voices and a sheet of draft pictures, then make the full film.
> [PASTE SCRIPT]

---
## 9. Mistakes we already made
1. Shots over 3 seconds feel slow, even when they are pretty.
2. Hands, heads or bubbles cut off at the edge: check a picture of every shot before the long render.
3. Words on notebooks must be very short, or they do not fit.
4. Do not change the voice after the pictures are timed to it.
5. Too many effects at once look messy: beams and dust only where a window or lamp explains them.
6. Without a graphics card, 10 minutes of film take several hours to render. Test one minute first.
7. Study other channels for **method** (light, speed, camera). Never copy their characters, stories or lines.
