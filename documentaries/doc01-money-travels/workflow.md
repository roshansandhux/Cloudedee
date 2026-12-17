# Production workflow – Finnomics documentaries

Everything lives in the repo; nothing paid is used.

```
documentaries/<episode>/
  research/sources.md      every figure: value, type (fact / estimate / our maths / illustrative), source, date, URL
  script/lines.py          narration, one line per entry (+ pause after)   → script/narration.md (readable copy)
  storyboard/storyboard.md timestamped scene plan
  audio/                   gen.py (Christopher via edge-tts) → lines/ → trim/ → assemble.py → narration.wav + timing.json
                           make_doc01_audio.py → music.wav + sfx.wav → mix.py → mix.wav
  assets-licenses.md       every external asset + licence
StickStory-Pack/00-setup/engine/src/doc/     reusable documentary library
  lib.tsx      theme, easing/keyframes, film grain, vignette, light leaks, dust/data motes, kinetic text, counters, source tags
  Globe.tsx    night globe (orthographic, city lights, lifted arcs, pulsing nodes, labels) + flat Equal Earth map with hubs/arcs
  FinnSuit.tsx Finn in his suit (poses: cross, tap card, coffee cup, arms down; blink, breathing, brows, mouth, silhouette)
  icons.tsx    terminal, bank, network hub, café, banknote, card, coffee cup
StickStory-Pack/00-setup/engine/src/videos/doc01-money/Sample.tsx   the scenes, keyed to timing.json frames
```

## Steps per episode
1. **Research** – official sources first (central banks, BIS, IMF, World Bank, company reports); log each figure in `research/sources.md`; cross-check; mark estimates and illustrations.
2. **Story** – central question, hook, chapters, curiosity loops; write `script/lines.py`.
3. **Voice** – `python3 gen.py "-2%"` (Christopher) → trim → `assemble.py` writes the line timings used by the animation.
4. **Storyboard** – one row per line: visual, camera, sound, on-screen source.
5. **Animation** – build scenes from the `src/doc` library; new reusable pieces go into `src/doc`, not into the episode.
6. **Sound** – original score and SFX synthesised in code; `mix.py` keeps music about 24 dB under the voice and lets it rise in pauses and title cards.
7. **QA** – check stills / contact sheet for overlaps, cut-offs, readability at phone size, wrong numbers; fix; render.
8. **Render** – `bash ../tools/render_long.sh Doc01Sample <out.mp4> <mix.wav> 60` (renders in chunks and muxes the mix).
9. **Packaging** – title, thumbnail ideas, description with chapters and the full source list, pinned comment.
