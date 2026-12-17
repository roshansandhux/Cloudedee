# External assets and licences – doc01 sample

| Asset | Where it is used | Licence | Notes |
|---|---|---|---|
| Natural Earth land outlines (via npm `world-atlas` 2.0.2) | Globe + flat world map | Public domain (Natural Earth); package ISC | https://www.naturalearthdata.com/about/terms-of-use/ |
| `d3-geo` 3.1.1, `topojson-client` 3.1.0 | Map projections | ISC | Code libraries |
| Montserrat, Inter, JetBrains Mono (via @fontsource) | All typography | SIL Open Font License 1.1 | Free for commercial use |
| Remotion 4 | Rendering | Remotion licence (free for individuals / small companies; companies with 4+ people need a company licence) | Already used for the channel |
| Narration: Microsoft Edge TTS voice **en-US-ChristopherNeural** (via the open-source `edge-tts` package) | Voiceover | ⚠️ **Unclear for monetised use** – see note | Free, no account |
| Music score | Whole video | Original – synthesised in code (`tools/make_doc01_audio.py`) | Ours; no third-party audio |
| Sound effects | Whole video | Original – synthesised in code (same script) | Ours |
| Finn character | Café, network, mystery scenes | Owner's character, redrawn in code (`src/doc/FinnSuit.tsx`) | – |
| All other graphics (café, terminal, card, bank icons, banknotes, charts) | Everywhere | Original – drawn in code | Generic designs, no real brand logos or real currency designs |

## Note on the Christopher voice
`edge-tts` uses the free "Read Aloud" service built into Microsoft Edge. It is not an official Microsoft product for creators, and Microsoft does not publish terms that clearly allow monetised YouTube use of it. The **same voice** (en-US-ChristopherNeural) is officially licensed through **Azure AI Speech**. Its free tier (F0) includes about 0.5 million characters per month, which is enough for several 25-minute documentaries. Using Azure needs a free Azure account and key. To be safe for monetisation, generate the final voiceovers through Azure. The sample uses edge-tts so you can judge the voice first.

## Not used (limitation)
- **Real photographs, stock or archival footage, satellite imagery:** this cloud environment can't reach stock sites (Pexels, Wikimedia Commons, NASA, etc.), and nothing could be downloaded or licensed. Every visual in this sample is drawn in code instead. For the full episodes we can add licensed real footage. Either you allow those sites in the environment's network settings, or you upload the clips you've licensed.

---

# Full episode additions
| Asset | Licence | Notes |
|---|---|---|
| Score + SFX for the full episode (`tools/make_doc01_full_audio.py`) | Original – synthesised in code | **No noise-based sounds** (owner feedback: removed the "shh" whooshes, risers, café room tone, hiss and noise drums). Only tonal pads, piano, plucks, bells, sine kicks/subs, tonal ticks/pops/chimes. The cold open was re-scored with the same melody minus the noise. |
| People in the documentary (Ana, her mother, telex clerk, Herstatt banker, brokers, vendors, etc.) | Original – drawn in code (`src/doc/Person.tsx`) | Fictional, generic people. No real person is depicted; the Bangladesh heist hackers are shown only as an abstract icon. |
| Finn | Owner's character, redrawn in code | Suit lightened (slate navy + rim light) so he no longer reads as a black silhouette. |
| `youtube-agent-skill` (github.com/Jakeschincariol/youtube-agent-skill) | MIT | Installed as Claude skills (`.claude/skills/yt-*`) and used **only as a scriptwriting method** (hook scoring, retention beats). No code or text from it is in the video. Licence copied as `YT-AGENT-SKILL-LICENSE`. |
| Narration | edge-tts, en-US-ChristopherNeural | Same caveat as above: for safe monetisation, regenerate through Azure AI Speech (same voice, official licence). |

## Update 2026-12-17 – full episode narrator changed to Kokoro
| Narration (full episode) | Kokoro-82M, voice **am_fenrir** (offline, `StickStory-Pack/00-setup/tools/voice/doc_voice.py`) | ✅ Apache-2.0 – commercial / monetised use allowed | Free |
The Christopher/edge-tts note above now applies only to the 60-second sample. The full episode uses no edge-tts audio.
