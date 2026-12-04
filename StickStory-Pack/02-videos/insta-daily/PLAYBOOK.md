# Finnomics Instagram – daily playbook (owner-approved 2026-12-01)

**Owner order (2026-12-01):** every day make **2 Reels + 2 image posts** and **auto-publish them at 7:00 AM Toronto time**
to @finnomics_yt – *no permission needed* (this overrides the general "don't upload unless asked" rule for these daily items only).
Two scheduled tasks drive it: **BUILD (~4:43 AM Toronto)** makes + checks the 4 items and fills the queue; **PUBLISH (~6:58 AM Toronto)**
runs `publish.py <date>`. Today's date = Toronto date.

Reference samples (copy their quality, NOT their topic/layout): Reel `src/videos/insta-r001/Reel.tsx` (+ `02-videos/insta-r001-subscriptions/`),
post `src/videos/insta-p001/Post.tsx`. Paths below are relative to `/home/user/fin-wt/StickStory-Pack/`.

## 0. Health check (start of BUILD)
- `ls /home/user/fin-wt/StickStory-Pack/00-setup/SETUP-OK` (else `bash 00-setup/setup.sh`), `~/.local/bin/composio whoami` must show finnomics.yt.
- If composio is missing: reinstall (see bottom). If not logged in: you CANNOT log in without the owner → still build the items, then
  `PushNotification`/report: "Composio login expired – open <link>". Never fake a publish.
- `composio execute INSTAGRAM_GET_IG_USER_CONTENT_PUBLISHING_LIMIT -d '{}'` → need ≥ 4 left of 50.

## 1. Pick 4 NEW topics (ledger.json)
- Read `02-videos/insta-daily/ledger.json`: never repeat a topic, hook, main number or visual metaphor (also the "already_on_page" list).
- Mix every day: 1 "money trap / mistake", 1 "smart habit / hack", 1 "number that shocks", 1 "simple concept explained"
  (budgeting, saving, debt, credit score, interest, investing basics, index funds, compound interest, taxes basics (US + Canada),
  scams, shopping psychology, first job/paycheck, renting, cars, phones, teen money, emergency fund, inflation, banking fees…).
  Use timely hooks when real (seasons, holidays, tax season, back-to-school) – no invented news.
- **Facts must be correct:** only well-known, stable facts or simple maths (check with python). Name the source in the script header
  and in the caption when a stat is used ("one survey (Source, year)"). If unsure of a number → use maths/examples instead.
- Add the 4 items to ledger.json with `status: "queued"` before building. Ids continue: r002, r003… / p002, p003…

## 1b. HOOKS + "link in bio" CTA (owner rule, 2026-12-02) – every Reel AND post
- **Reel hook = first 2–3 seconds.** Line 1 is a short spoken hook (≤ 12 words) that starts at ~0.1 s (build_audio lead is 0.1 s).
  Use one of: a shocking specific number ("You're losing $2,628 a year and don't know it"), a "stop doing this" warning,
  a myth callout ("Your bank is NOT your friend"), a you-question with a curiosity gap, or a bold claim + "here's why".
  Never open with "Hi / In this video / Today we'll talk about". Get to the point immediately.
- **On screen from frame 0:** `<Hook text=… t2={T('f01', 1)} />` (insta-kit) – big text already visible on the very first frame
  (punch-zoom + shake), plus a `boom`/`whoosh` cue at t≈0.05. The first frame doubles as the Reel cover, so it must read as a headline.
- **Open loop:** within the first 5 s promise a payoff ("…and the fix takes 2 minutes", "number 3 is the sneakiest"); deliver it near the end.
- **Re-hook at ~50 %:** a twist line or a "but here's the catch" with a new graphic, so people don't swipe away mid-way.
- **CTA (last line, Finn):** must ask people to check out the channel via the link in bio, e.g. "Want more money tips like this? Check out
  my channel – the link's in my bio!" (vary the wording daily; keep "channel" + "link in bio"). EndCard now shows a big yellow
  "🔗 LINK IN BIO ⬆ – more finance videos on my channel" strip – keep it.
- **Image posts:** the headline is the hook (number / warning / question, not a plain topic label), plus a small
  "🔗 more finance videos: link in bio" line near the footer.
- **Captions:** line 1 = the hook (it is what shows before "…more"). Replace the old YouTube line with:
  `👉 More finance videos on my channel – link in bio 🔗`

## 1c. Creator skills (owner-provided, 2026-12-03) – `.claude/skills/creator-*`
- **Every Reel script follows `creator-reel-script`:** 1 HOOK (bold claim, ≤ 8 words) · 2 CLARIFY (one plain sentence) · 3 PROOF (2–3 real,
  checked numbers) · 4 TWIST ("even crazier…", keeps people to the end) · 5 CTA. 30–45 s (≈ 90–130 words), short spoken sentences, never invent numbers.
- **Pick the hook with `creator-hook-lab`:** write hooks across 5 angles, score curiosity/clarity/specificity, use the top one; no clickbait the video can't pay off.
- **CTA = comment keyword + channel:** "Comment <KEYWORD> if … – and check out my channel, the link's in my bio!" Only promise what we actually do
  (we do NOT auto-DM anything, so never say "comment X and I'll send you…"). Put the keyword in the caption too ("💬 Comment PENNY …").
- Image posts may use `creator-carousel` (cover hook < 8 words, one idea per slide, last slide = CTA) when a topic needs steps.
- Reference: Reel r004 "A penny vs a million" (`src/videos/insta-r004`, `02-videos/insta-r004-penny`).

**Owner decision 2026-12-04: Instagram ONLY (no YouTube uploads). EVERY daily Reel is written in this parable style from now on**
(hook question + tiny object → equal start → 3 choices → time jumps → twist → lesson line → our comment + link-in-bio CTA).
Keep variety: a NEW parable world, object and set every day (village, island, farm, school, spaceship…), never reuse the chicken story.

## 1d. PARABLE STYLE for Reels/YouTube-Shorts scripts (owner sample "One chicken explains it", 2026-12-04)
Why the sample works – copy the STRUCTURE, never the story or wording:
1. **Hook = a big question everyone has felt + a tiny promised answer** ("Why do the rich get richer…? One chicken explains it.").
   Universal pain + absurdly simple object = instant curiosity.
2. **Reset the world** with a thought experiment (everyone starts equal) – makes it fair, removes "lucky/privileged" objections.
3. **ONE simple object = the money concept** (chicken = an asset). Everyone gets the same one.
4. **Rule of three choices** = consume it / live off its income / use it to make more of it (poor / middle / rich).
5. **Short, spoken, present-tense sentences; concrete, sensory, funny callbacks** ("Best dinner in three days. Last dinner, too.").
6. **The one-line "aha"** that people repeat in comments: "The second group wanted eggs. The third group wanted chickens."
7. **Time jumps** ("three weeks later… a few months after… over time") show compounding without any maths.
8. **Twist / role reversal** at the end (the poor now work for the rich, paid in eggs) – circular ending.
9. **Last line names the lesson** in plain words. No numbers needed; the metaphor carries it. We then add our CTA.
Rules for us: 45–75 s (≈ 130–200 words) is OK for parable Reels (they also work as YouTube Shorts ≤ 3 min); Finn narrates, the parable
is acted out by code-drawn characters in a NEW set (village, farm, market…); every real-world claim at the end must be true and simple;
never present a parable as a prediction or as investment advice ("gold always goes up" etc. is forbidden).

## 0b. OWNER REQUEST for the next build (2026-12-05): GOLD RISE + FED RATE HIKE, parable style (1d)
- Reel A: "Why gold keeps going up" – a village parable (e.g. the chief keeps making more paper coins, but nobody can print gold;
  people swap paper for gold when they stop trusting the paper). Real-world close: name the true drivers in one sentence
  (uncertainty, central banks buying gold, inflation worries, a weaker dollar) – no price predictions.
- Reel B: "Why the Fed raises rates" – a village parable (too many coins chasing too few apples → prices jump → the elder makes
  borrowing expensive → people borrow and spend less → prices calm down, but some shops slow down/jobs get harder).
- Posts: 1 on gold (myth vs fact or "what moves the gold price"), 1 on what a Fed hike changes for you (cards, savings, loans).
- **Verify current facts first** (WebSearch, standard mode): today's gold price trend and the latest/next Fed decision (date, size).
  Only use numbers you found from a reliable source (Reuters, AP, Fed, WGC) and name it in the caption; if you can't verify,
  use no current numbers – the parable works without them. Earlier posts said "the Fed is expected to raise rates on Dec 9" – re-check.
- Remove this 0b section after the 2026-12-05 build.

## 2. Reels (×2) – 30–50 s, 1080×1920, StickStory style
- **Tools (since 2026-12-02):** audio = `python3 02-videos/insta-daily/build_audio.py <video folder> insta-rNNN <music.wav>` (script.py defines `R` and `cues(T, W)`, see insta-r002); shared Reel parts in `src/videos/insta-kit/kit.tsx` (Big, EndCard, usePop, mkTrack); check sheet = `bash 02-videos/insta-daily/sheet.sh InstaRNNN <out.jpg> <sec> <sec> …` (one 0.4-scale preview render, much faster than stills). Dry-run prints "failed" for unpublished items – that is normal.
- Folder: `02-videos/insta-rNNN-<slug>/` with `script.py` (list `R` of `(id, who, text)`, sources on top, ≤ ~650 chars) and
  `build_audio.py` (copy r001's, change SLUG/cues/music). Voices = offline Kokoro: Finn `am_echo` ×1.08 pitched +22 % (owner pick),
  Ruth `af_heart` 0.95, Tyler `am_adam` 1.1, Swipe `bm_george` 1.0. Never ElevenLabs.
- Cast: Finn hosts every Reel; add max 1 other (Grandma Ruth = smart one, Tyler = impulsive friend, Mr. Swipe = credit-card villain).
- Last line = CTA. Rotate CTAs: "Follow Finnomics for a new money tip every day!", "Save this for later!", "Send this to a friend who…",
  always "Not financial advice. I'm fourteen." somewhere if Finn gives advice.
- Code: `00-setup/engine/src/videos/insta-rNNN/Reel.tsx` (import kit from fin10 like r001), register `InstaRNNN` (1080×1920) in `src/Root.tsx`.
- **Variety (monetization rule):** every Reel needs a NEW set/background colour, new main graphic (phone UI, chart, receipt, game show,
  map, jar, race, scale, calendar…), different poses; music rotates (`01-assets/music/`: curious_explainer, lofi_chill, tech_pulse,
  epic_tension, dark_news, festive_bells in Dec). Big kinetic top text (Anton) changes with each line; FINNOMICS badge top-left.
  Keep the bottom ~300 px free of important text (Instagram UI). Mouths must move (Who + tr).
- Check: `npx tsc -p .`, then stills ONE AT A TIME (parallel renders fail): `npx remotion still InstaRNNN out.jpg --frame=N --scale=0.4`
  for ~8 moments → contact sheet (PIL) → fix overlaps, cut-off rows/heads, unreadable text, speaker off-screen.
- Render: `npx remotion render InstaRNNN raw.mp4 --concurrency=$(nproc) --crf=18`, then
  **`bash 02-videos/insta-daily/finalize_video.sh raw.mp4 <queue>/rNNN-<slug>.mp4`** (yuv420p + −14 LUFS – required, Instagram rejected yuvj420p).

## 3. Image posts (×2) – 1080×1350 JPG (4:5)
- Code: `00-setup/engine/src/videos/insta-pNNN/Post.tsx` (Still), register `InstaPNNN` (1080×1350, 1 frame).
- Brand look = profile picture: navy→teal sunburst, gold coins, Finn (green tee, spiky hair) half-body, FINNOMICS badge top-left,
  "@finnomics_yt · not financial advice (I'm 14)" footer. Vary the layout every time: donut/bar chart, checklist, myth vs fact split,
  before/after, "3 steps", comparison table, big-number poster, mini comic (3 panels). One idea per post, ≤ 40 words on the image,
  readable at phone size. Add "📌 save this" or "send to a friend" sticker sometimes.
- Render `npx remotion still InstaPNNN p.png`, LOOK at it, fix, then PIL → `<queue>/pNNN-<slug>.jpg` (quality 93).

## 4. Captions (same format as the page)
```
<hook line with 1–2 emojis>

<2–3 sentences: the facts/steps, numbers, source if a stat>

👉 More finance videos on my channel – link in bio 🔗
⚠️ Education & entertainment only – not financial advice (Finn is 14).
#finnomics #<topic> … (10 hashtags total, mix broad + specific)
```
Plain `#` hashtags work (verified 2026-12-01). Max 2,200 chars, 30 hashtags.

## 5. Queue
**If the day's manifest already exists (owner-approved items queued in advance), KEEP those items and only build what is missing to reach 2 Reels + 2 posts; append the new items (order: reel, post, reel, post).**
`/home/user/Cloudedee/deliverables/insta/queue/<YYYY-MM-DD>/manifest.json`:
`{"items":[{"id":"r002","kind":"reel","file":"…/r002-x.mp4","caption":"…","thumb_offset_ms":8000}, {"id":"p002",…}, …]}`
Order: reel, post, reel, post. `python3 publish.py <date> --dry-run` must pass. Commit the code + ledger (not the media) and push to
`claude/gracious-ride-e4ip81` from `/home/user/fin-wt` (`git push origin HEAD:claude/gracious-ride-e4ip81`).

## 6. PUBLISH task
`cd /home/user/fin-wt/StickStory-Pack/02-videos/insta-daily && python3 publish.py <date>`. It skips items already live and retries safely.
If the queue is missing/incomplete: publish what is ready, then finish/publish the rest as soon as it is ready the same morning.
Afterwards commit+push the ledger and report the permalinks in one short message.

## Reinstall Composio (only if missing)
`curl -fsSL https://composio.dev/install -o /tmp/ci.sh && sh /tmp/ci.sh <latest tag from git ls-remote --tags https://github.com/ComposioHQ/composio '@composio/cli@*'>`
(the GitHub API is blocked here, so always pass a version). Login needs the owner (browser link).
