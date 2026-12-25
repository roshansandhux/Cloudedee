# Documentary upgrade plan (owner brief 2026-12-19) – apply to EVERY next documentary

Keep the current flat 2D code-drawn documentary style (our identity). Don't redesign it; upgrade everything within it.
Hope narrator (ElevenLabs, natural speed). Everything drawn and scored in code. Music −22 dB for long docs, −19 dB for Shorts until the owner picks.

## What the system already does well
- Reusable doc kits (`src/doc/`: kit, lib, Person, FinnSuit, Globe, sea, ice, ins) + one kit per topic.
- Narration-driven timing (split_chunk.py / align.py → every visual is cued to the exact word).
- Tonal-only scores in Python (no hiss), auto-ducking, −16 LUFS master, resumable long renders.
- Fact checking + on-screen sources, "illustrative" labels.

## Limitations found in the code
- Camera (`Cam`) is one flat CSS zoom/pan: no parallax layers, no depth of field, no tracking.
- Many scenes are DarkBg + text card (`Statement`, `BigStat`, `Big`) → feels like slides in places.
- Transitions are mostly fades/dips; few context transitions.
- `Person` has 8 poses, no walk cycle, limited head turns/eye moves; crowds rare.
- Big numbers often shown as text only (no physical scale comparison).
- Music = one bed per chapter; few silences before reveals.
- QA = still frames/contact sheets only; no automatic check of the moving video and audio.

## New engine pieces to build (reusable, added to `src/doc/` – old videos keep working)
1. `cine.tsx` – layered **Depth** scene (foreground/mid/background parallax, per-layer blur = depth of field, focus pulls),
   keyframed **tracking camera**, light rays, fog/haze, reflections, code-made paper/grain textures, mood **grades**
   (warm/cold/storm/night), sunrise→night time-of-day ramps.
2. **Transitions**: match-cut zoom (coin → bank, chip → city map), follow-the-object across a map, through-window,
   through water/cloud/darkness, shape-match morph, character walks out of one scene into the next.
3. **Explainer machines**: exploded view (layers separate in pseudo-3D), cutaway/cross-section, before/after wipe,
   time-lapse + slow-motion (speed-ramp helper), bird's-eye + isometric grids, flowcharts that build, routes on maps,
   cause→effect chains, interactive-looking simulations (sliders/dials that move by themselves).
4. **Scale engine**: every big number gets a physical comparison (stacks of bills vs buildings, stadiums of people,
   "per second" counters with a real rate), seamless micro → macro zooms.
5. **Characters**: walk/run cycles, head turns, eye darts, more hand gestures, reactions, cloth secondary motion,
   procedural crowds with varied looks; never the same gesture twice in a row.
6. **Category kits**: finance (bank networks, money flows, markets, factories, historical coins), ocean (depth/pressure gauges),
   ancient history (settlements, migration maps), space (orbits, scale), science (anatomy, micro views).
7. **Score**: chapter themes that evolve, warm piano for emotion, low bass under reveals, 0.5–1 s silence before big reveals,
   musical bridges between chapters, SFX synced to on-screen events (still tonal, no noise/whoosh).
8. **QA tool** (`tools/qa_video.py`): black/frozen-frame detection, loudness + true-peak + clipping, motion strips of
   moving segments, readability at phone size, chapter timestamps vs final render, extra review of the first 60 s.

## Story and script rules
- **Start with `SCRIPT_GUIDE.md`** (owner, 2026-12-24) and pass its checklist before generating voices.
- First 5–10 s: unexpected situation / surprising verified fact / mystery + "you" (hook checklist in CLAUDE.md).
- Immersive "you / imagine / we", one big question for the whole film, a new open loop every 30–60 s that pays off later.
- Real history, human stories, comparisons; no filler or repeated explanations; chapters connected to one story; emotional ending that calls back to the opening.
- Hope delivery: scene tags ([curious]/[serious]/[warm]), pauses before reveals, consistent pronunciation (spoken.json), smooth joins between chunks.
- Research: primary sources first, cross-check, year + place on every statistic, mark facts vs estimates vs theories vs hypotheticals; never invent anything.

## Pacing and composition
- **Pace (owner, 2026-12-25): faster video and animation, see "FASTER VIDEO" in CLAUDE.md (voice ×1.08, pauses ×0.75, animations 25–30% shorter).**
- Meaningful visual change every 3–5 s; longer shots for emotional/suspense moments.
- Alternate wide / medium / close / extreme close; one focal point per frame; reveals land on the key word.
- No slideshow feel: text cards only as accents over a living scene.

## Upload package (every documentary)
- 3 distinct thumbnails (one focal point, 2–5 words, mobile-readable, don't repeat the title).
- 5 titles + recommended title/thumbnail pair, SEO description, chapters from the final render, tags, pinned comment,
  5 Short ideas with hooks + CTA to the full documentary.

## Production log (update after each doc)
- New techniques built · engine improvements · problems found/fixed · render speed notes · future doc ideas.
- **doc05 funeral industry (30:08, 2026-12-19):** first doc under this plan. New: funeral kit `src/doc/fun.tsx` (Casket with exploded view, Tag, Headstone, PlotMap filling over decades, Receipt that types itself, FuneralHome with corp badge, Hearse, Urn, Folder…), cinema helpers `src/doc/cine.tsx` (Depth parallax layers + camera keys, ZoomInto/ZoomFrom context transitions, IconGrid, Hush silence card, PulseRing, LightPool), one recurring illustrative family (Hale) across all 13 chapters, scale comparison for every big number, `hole()` silences before 7 reveals in `tools/make_doc05_audio.py`. Problems fixed in stills QA: text under the chapter chip (keep tops ≥ 140), lower-thirds unreadable on light skies (now a dark pill), cut-off characters at camera end keys, one wrong strike-through. Render ≈ 1 fps → 30 min of video ≈ 15 h in 1-minute chunks. Ideas next: reuse fun.tsx Receipt for any "bill" doc; payments doc from upgrade-sample.

## Ready to reuse
- `documentaries/upgrade-sample/`: script, Hope narration (71 s, already paid) and word timings for
  "What happens in the 2 seconds after you tap your card" – can become the cold open of a payments documentary.
  Facts: Visa FY2025 annual report – 901 million Visa-branded transactions per day (≈ 10,400/s on average);
  contactless cards have no battery, powered by the reader's 13.56 MHz field; chip makes a one-time cryptogram;
  merchants are usually paid 1–3 business days later (Stripe, Shopify settlement guides).
- **doc06 divorce economy (29:33, 2026-12-19):** new divorce kit `src/doc/div.tsx` (cracking Ring, SplitHouse that splits into two tinted halves, BillClock with six-minute ticks, two-column balance Sheets, BankStmt with flagged rows, transaction Net with moving packets, TileUS community-property map, Iceberg of hidden costs, Calendar custody grid, Hourglass, tearing Bill). Score `tools/make_doc06_audio.py` adds a two-voice piano `duet()` that drifts apart, a `neg()` negotiation bed and clock ticks during billing. Every special animation from the brief is in: marriage timeline, house split, billing clock, property division, forensic statements + network, follow the money, retirement race, historical reconstruction, contested-vs-negotiated cost, ripple effect. Lesson: never `git add -A` a documentaries folder – mix/ wavs (340 MB) blocked the push; `documentaries/doc*/audio/mix/` is now gitignored.
- **doc10 American vs Canadian life (35:07, 2026-12-21):** new kit `src/doc/usca.tsx`, built for side-by-side "two lives" documentaries:
  - two live financial dashboards (`DashPanel` + `dashAt` keyframes from research/dash.py), shown in every money scene
  - `Duel`/`Side` split scenes with a per-side currency override (`cur`) for converted amounts
  - `PairBars` with custom names/colours
  - CoinStack, Home, RiverMap (Detroit/Windsor), Banana/Hen/Egg analogies, Flag, Baby
  - scoreboard `Board` built row by row

  The lifetime model (`research/model.py`) decided the winner; it was not scripted beforehand. Score `tools/make_doc10_audio.py` mixes doc09's lux/tense/clock cues with doc06's `fam()`/`neg()` beds, plus `hole()` dips before every reveal.

  Lessons:
  - Person is HTML-positioned: never nest it inside `<Svg>`.
  - Keep bottom corners free when dashboards are on screen.

- **doc11 200 years (25:23, 2026-12-22):** new biology kit `src/doc/life.tsx` (one character at any age from 0 to 200, cells with moods, DNA, body city, sea animals). `engine/stills_par.sh` renders ~60 check frames in under a minute. Score adds a bell `birthday()` motif that returns broken in ch9 and whole at the end. Lesson: keep titles off tall props (doors, trees, bodies) and give every scene an image within its first second.

- **doc12 Sun gone for one week (20:23, 2026-12-24):** new space/cold kit `src/doc/nosun.tsx` (sun and earth with faces, ISS, satellites, town and farm that go from day to snow, sunflower, aurora, thermometer, day + temperature HUD). Score `tools/make_doc12_audio.py`: sun motif that returns thin in the dark and full at sunrise, tonal wind, near-silence before the sunrise.
  - **Render speed:** use `engine/render_fast.mjs` (Remotion API directly, about 2x the CLI speed, resumable) and `FastGrain` (ready-made noise tile) instead of `Grain`.
  - Lessons: `Person` brow "worry" looks angry, use "raise"; dark text on light backgrounds must not get a dark outline; `Statement` is unreadable on pale scenes, use a pill (`Tagx`).

- **doc13 Only human species left (18:51, 2026-12-24):** new kit `src/doc/homs.tsx` (six human species as rigs + skulls, savanna, jungle, island shore, cave, flames). Score `tools/make_doc13_audio.py`: a six-note motif, one note per fire, that gets shorter as the fires go out and returns whole at the end. HUD of six fires only appears at turning points.

- **doc15 Humans almost went extinct (13:37, 2026-12-25):** new kit `src/doc/ext.tsx`. `Sh` (in doc15 common) = one shot with its own zoom, 2–4 per line, for the faster pace. `ChapterCard` now speeds up by itself when a card is shorter than 3 s.
  - Lessons: run `mix_short.sh` for long videos in the background (a 110 s limit cut the mix short) and always compare the mix length with the video length; check that every scene name in lines.py exists in a SCENES map (a missing one shows only its name).

- **doc16 Deep ocean (30:31, 2026-12-25):** new kit `src/doc/deep.tsx` (elevator, depth HUD, zones, submersibles, `Pz`). Score `tools/make_doc16_audio.py`: `go(chapter, "line:bed line:bed …")` gives every few lines their own music bed.
- **doc17 Ice Age winter (12:26, 2026-12-25):** new kit `src/doc/wint.tsx` (tent, windy steppe, killer cards, counting stick, mammoth-bone ring, shell). Score `tools/make_doc17_audio.py`: a tune that is handed from instrument to instrument.
  - Lessons: stacked instruments on one note can fail the chirp check through their overtones; lower the octave or the filter, never the check. Animal skulls need a clear animal shape (the first bone ring looked human). Queue the next render behind the running one instead of running both.
- **doc18 Apple bankrupt (31:06, 2026-12-25):** new kit `src/doc/pom.tsx` (apple, phone, bank, safe, laptop, crowds, courtroom) and a one-line-per-shot scene list (`scene([...])` in doc18 common), the quickest way so far to write 300+ shots. Score `tools/make_doc18_audio.py` borrows all instruments from doc17 and names a bed per scene.
  - Lessons: check stills one frame per shot (86% into it) with the REAL timing; keep titles clear of the HUD (x > 1388, y < 100) and of heads.
