# How this project uses video-shotcraft

Installed for its shot recipe cards (`references/shots/`, demo sources in `demos/`) – a vocabulary of camera moves,
transitions, typography and data animations that we re-create in our own Remotion engine (Stage / camKeys / kit).

Project rules win over this skill:
- No stock music or downloaded SFX from it (its Mixkit BGM and Freesound workflow were removed). Sound comes from
  `scripts/generate-audio.mjs` or CC0 files logged in `public/sfx-free/LICENSES.md`.
- No screenshots of real products or websites; every frame stays drawn in code.
- Use cards as inspiration for shots inside our episodes, not its product-promo pipeline or "Ink Press" template as a whole.
