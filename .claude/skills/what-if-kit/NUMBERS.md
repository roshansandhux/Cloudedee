# Numbers

These are the numbers behind the look. They come from measuring single frames and from my own scene. Change them when your story needs it, but start here. Lengths are meters. One head is 0.637 m.

## Cuts
| What | Number | Why |
|---|---|---|
| Length of a shot | 1.5 to 2 s | In the first 30 seconds: 16 to 20 cuts. Longer only when something happens all the time. |
| Shortest shot | 1.2 s | Below that nobody sees what happened. |
| One still moment | 0.5 to 0.7 s | Right before or after the big thing. One per scene is enough. |
| Pictures that stand still | under 12 % | Camera or character always moves a little. |
| Where to cut | in the middle of a movement | The next shot starts with the same movement. |

## Camera
| What | Number | Why |
|---|---|---|
| Height | 1.2 m above the ground | A bit below the eyes. The characters look big. |
| Distance | 4.7 m | A whole character is half as high as the picture. |
| Lens | 40 degrees, vertical | Normal look. 30 is calm and flat, 50 to 60 is wild and wide. |
| Close shot | 2.3 to 2.8 m | Head and shoulders. |
| Wide shot | 7 to 10 m | Shows where we are. |
| From above | up to 35 degrees | Good for "how high is this?". Steeper looks wrong with flat characters. |
| Drift | 0.3 to 0.9 m per shot | A slow push or a ride next to the runner. |
| Shake after a hit | 0.02 to 0.04 m, gone after 0.3 s | `jolt()` does this. |

## Characters
| What | Number | Why |
|---|---|---|
| Head | 0.637 m wide | A perfect circle, always. |
| Whole body | 2.7 heads = 1.7 m | Big head, short body. |
| Ink line | 0.0225 heads = 1.4 cm | Head 8 % thicker. Folds and laces 30 to 70 % of it. |
| Ink color | `#1d0a66` | Very dark violet. Never black. |
| Skin | `#fdfaff`, shade `#d9caf5` | White with violet shade. |
| Shade on clothes | color mixed 42 % with `#0d0436` | Soft edge at the lower right. |
| Light on clothes | color mixed 30 % with white | Soft edge at the upper left. |
| Arm | 0.10 to 0.13 heads half width | One shape from shoulder to wrist, no seams. |
| Drawing size | 340 pixels per head | Sharp up to a head that is 340 pixels wide in the film. |

## World
| What | Number | Why |
|---|---|---|
| Lines | none | Only characters have lines. That is why you find them at once. One exception: a rope that goes through a drawn hand. |
| Poles | 0.016 to 0.03 m radius | Thicker poles look like toys. |
| Rope somebody holds | 0.057 m radius, four strands, ink line, `#ffc61a` | Thick and bright, so you see at once what he holds. A cord nobody holds: 0.02 m, pale. |
| Grass, sky, water | `#7cb937`, `#9eccf5` to `#1a5cdb`, `#03a3eb` to `#08ccff` | Full colors. One main color per place. |
| Tree | 4 to 5.5 m | About three times as high as a person. |
| Log to log | 1.7 m | One leap. 3 m looks brave, with a camera that shows the gap from the front or from the side. |

## Light and shadow
| What | Number | Why |
|---|---|---|
| Sun | from the upper left in front (-6.5, 11, 7.5), `#fff0cf`, strength 3 | The same side as the light on the characters. |
| Sky light | strength 1, from `#cfe0ff` to `#a9b87a` | Shadows stay blue and never go black. |
| Contact shadow | 0.34 m wide, strength 0.75 | Dark where shoes touch the ground. |
| Soft distance | 1.2 pixels at 1920 wide | Mountains and far trees only. |
| Haze | starts at 40 m, ends at 260 m | In the color of the low sky. |

## Movement
| What | Number | Why |
|---|---|---|
| Way per step cycle | 2.61 heads = 1.66 m | Two steps. The counter for the legs comes from the way, so no shoe slides: `ph = way / (STRIDE * HEAD) * 2 * Math.PI` |
| Running | 4 to 5 m per second | 2.4 to 3 cycles per second. |
| Shoe on the ground | 36 % of a cycle | In that time it moves back at exactly the speed of the run. |
| Before a jump | 0.15 to 0.2 s bending down | Without it a jump looks like flying. |
| Jump | 0.5 to 0.6 s, 0.6 to 0.9 m high | `hop()` gives the height. |
| Landing | 0.09 s down, 0.4 s back up | Weight. |
| Falling | y = -4.9 t² , up to -8 t² for a joke | |
| Reaction of a face | 0.2 to 0.4 s after the hit | First it happens, then he understands. |

## Film
| What | Number | Why |
|---|---|---|
| Picture | 1920 x 1080, or 1080 x 1920 | 30 pictures per second. |
| Smoothness | 8 samples per picture over 20 % of its time | Smooth edges and soft movement. Over 30 % fast arms show double lines. |
| Color | bt709 | Without it red turns orange in some players. Set already. |
