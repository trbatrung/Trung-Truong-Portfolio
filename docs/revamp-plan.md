# Revamp Plan (October 2026)

Started 2026-10-08. This picks up from the 2026-08-28 copy pass (commit `4ea07a4`), which
followed only part of `copy-rewrite-brief.md`, and from the desktop prototype built in Cowork
(now in `../_archive/desktop-prototype/`).

## Decisions (2026-10-08)
- **Audience:** both, leadership leads. See `positioning.md`.
- **Desktop:** becomes the hero of the main site and bleeds into the long-form page on scroll. It
  is not a separate page.
- **Desktop background:** a Pantone-style solid color or an ombre gradient. No photos.
- **Founder Intro video** (`pR03yYZbI8E`): confirmed Edge8 code-animation output. Keep it, fix
  the label.
- **AI-Augmented Production:** keep three systems, and give each a real failure line.
- **2026-10-08, later:** fixed-size desktop screen; the video grid is gone and all 33 videos
  (20 pulled from the Pitch deck) live in desktop folders with descriptions; the page was cut
  from about 1,360 words to about 480 (see `content.md`).

- **Answered 2026-10-08:** keep the Ember background for now; Claude drafts the "what changed"
  lines from verified facts; pre-AI work is edit & planning, AI systems are full direction;
  "Install the Stack on a Mac" is code-animation output. Headline is "Where does AI belong in
  your video?"

## heyclicky pass (2026-10-25)
Ethan asked for a pass in the style of heyclicky.com (a mobile recording he shared): Mac windows
around every video, filenames as captions, a sky panel, a pixel wordmark footer. Take the vibe,
never their assets. His calls on 2026-10-25:
- **Theme:** keep the dark Ember look. Only heyclicky's components come in.
- **Voice:** sentence case and the current voice. No lowercase texting tone.
- **Hero (revised the same day):** still one desktop screen. The headline sits small at the top
  left, a live 3D dashboard window sits under it, and the files and folders stay on the right.
  The dashboard shows his three areas (AI work, video production, research) in the style of the
  Edge8 Four Offices dashboard, with real data only. It is its own page (`studio/index.html`),
  built in a separate session. The first try (a loop-street scene above a separate Work section)
  was rejected: "its kinda bad".
- **Dashboard scene (Ethan, later the same day):** Saigon map-ish, with real landmarks and the
  river (Bitexco, Landmark 81, Ben Thanh, the cathedral and post office, the Opera House) and
  street life; different lighting per area; research as papers, binders and books instead of
  monitors; a hologram in the middle of AI work; more lights, a crane and cameras in video
  production; the camera holds still (no spin). Layout signed off: "layout is alright".
- **Map landmarks (Ethan, 2026-10-25, after launch):** "add more places + make it tru-er".
  - Research now sits inside **Ben Thanh Market**, with its clock-tower south gate facing the camera.
  - **Notre-Dame** got twin spires, a rose window, three doors, the nave, the apse and the statue
    in front.
  - The **Post Office** and the **Opera House** got real facades.
  - The **Independence Palace** and the **Ba Son Bridge** are new.
  - The landmarks on the near edge face the camera.
  - Bitexco is unchanged ("perfect").
  - The plain row next to Research became **Nguyen Hue walking street**: paving, lanterns, the
    fountain, people strolling, and colorful shophouses.
  - Its eye-catcher is the café apartment block at **42 Nguyen Hue**, at the river end facing the
    camera. Every balcony is its own lit café. (Ethan: "have apartment 42 as the main eye catcher")
  - Across the river, the stretch between Bitexco and the bridge is the **Saigon Zoo**: trees, the
    gate, a pond with flamingos, giraffes, an elephant and the Hung Kings Temple. Between the bridge
    and Landmark 81 stand the **Ba Son twin towers**. (Ethan also named "the newest ETC
    building"; it's not built, since we don't know which one he means.)
  - **The areas stand out more** now that the city is busier: a stronger floor tint, a neon edge
    in each area's color, and a glow ring that's always faintly on and brightens on hover or
    selection.
  - Phones load less: the minified three.js, no ambient-occlusion files, and no waiting for fonts.
- **Hero (revised again, 2026-10-25): no more desktop.** "the whole map thing should be the hero".
  - The 3D map fills the first screen, with the Ember background showing through it. The
    headline, the line under it, the status and the two buttons sit in a band above it.
  - The 34 videos still live in the `WORK` list. Clicking an area on the map opens its work in
    the same windows as before: AI work opens the AI Systems folder, video production opens the
    four production folders, research opens the Tool tests note. "Browse the work" opens
    everything.
  - The map keeps its own KPI cards and area sidebar. The desktop icons and the dock are gone.
- **Positioning (2026-10-25, later): AI is not the pitch.** "i dont want using AI as a usp of me.
  i want my direction as a ... senior creative? like we solve peolpe issues".
  - The hero now asks "What is this video actually for?", with the eyebrow "Creative Direction".
  - "Senior creative" names the roles he's open to, not a past title.
  - The rest of the site follows one section at a time; see `positioning.md`.
- **What I Do:** on a sky panel, with "rates on request". No public prices.
- **Left out:** testimonial wall, project counter, FAQ, signed founder note.

Order of work, one section at a time with Ethan's sign-off: hero with the dashboard window, Systems (video
windows, waveform dots, problem and fix bubbles), What I Do sky panel, footer (desktop icons and a
pixel wordmark).

## How we work
- One section at a time. Ethan signs off before the next one starts (the brief requires this).
- Show before and after side by side for every copy change.
- Update `docs/` first, then `index.html`.
- Never invent a fact. Ask.

## Steps
0. **Setup.** ✅ Docs realigned; desktop prototype and brief brought into the repo.
1. **Hero × desktop.** ✅ Fixed-size desktop screen, Ember background, headline picked from six
   neutral options. Inlined into `index.html` (still one self-contained file).
2. **Work.** ✅ The grid is gone. All 34 videos live in desktop folders and Finder, each with a
   description, runtime and confirmed role.
3. **Systems.** ✅ Three systems, each with a "what changed" line drafted from verified facts.
4. **Order and consistency.** ✅ Page cut from about 1,360 to about 480 words; Tools + How I Think
   and What I Do + About merged; Breakaway removed; full POV and tool tests kept as desktop notes.
5. **Ship.** Cleanup ✅ (switcher removed, prototype archived to `../_archive/`, pre-revamp site
   tagged `pre-revamp-2026-10`). Merge and push wait for Ethan's go-ahead after he sees the final
   preview.

## Where things stand (2026-10-26)
Live at **https://ethantrungtruong.com** (main `82248cd`). The old github.io link 301s to it.
- **Hero:** the 3D Saigon map in an iframe, with the headline band and the Research | AI work | Video
  production control above it.
  - **Liquid glass on zoom** (2026-10-26). At rest it looks as before. On screens wider than 760px, zooming in
    lets the map run up under the headline, and the band and the nav fade into liquid glass. Zooming out or Reset
    fades the glass away.
  - Ethan's path there: he first asked for "more rectangle" with the map "behind the bars". The always-on glass,
    with a much larger map, was "kinda too big". Then: "keep it like old style, but when the zoom in the liquid
    glass appear".
  - Phones are unchanged.
- **Below the hero:** the proof strip, the three skills (heyclicky blocks), the Diagnosis section,
  the about note and contact.
- **Hero alignment** (2026-10-26, Ethan: the spacing "doesnt match the eyes"): the map's hint chip, card stack and
  zoom buttons sit on the site's 48px side margins, like the headline and nav, and the block centers between
  the left margin and the cards (`SITE_M` and `freeRect()` in `studio/index.html`). Fixed gaps were tried
  first and read wrong.
- **The route** (2026-10-26): a soft line from the map down the page to contact, with the map's own
  places at its stops, rendered from the 3D map. See `v2-plan.md`, Phase 3b.
- **The work:** each map area opens its own board.
- **The map:** Ben Thanh as Research, Nguyen Hue with 42 Nguyen Hue, Notre-Dame, the Post Office,
  the Opera House, the Independence Palace, the Ba Son bridge and towers, the zoo across the river,
  Bitexco and Landmark 81. The areas glow.
- **Map gestures:**
  - At rest: one finger or drag turns; clearly vertical swipes scroll the page.
  - Zoomed in: a sideways drag turns, an up-or-down drag moves; right-drag or Shift-drag moves on
    desktop.
  - Pinch or ⌘/Ctrl-scroll zooms.
  - The view resets after 15s idle on phones, and 2.5s after the mouse leaves on desktop.

## Operations, the fourth area (live 2026-11-20)
Ethan: "add a 4th area" for the PM, audit and team work, and "move the IP to middle of the church and post office".
- **Map:** the Independence Palace moved from the front-left corner to between Notre-Dame and the Post Office, on
  a lilac floor (`#b08cf0`) as the Operations area. Notre-Dame moved into the palace's old corner. Label, card,
  hub arc, bots and picking all come from `AREAS.ops` in `studio/index.html`.
- **Site:** a fourth button, Operations ↗, in the hero control and on the board. `operations.board` has the
  note `operations.md` (the full story) and lilac stickies in two folders: Althea Room · CAO, and Before
  (Arrowhead, Mike Dee). Facts only from `profile.md`; the "do not claim yet" Althea list still holds.
- **Skill block 04 · Operations** (2026-11-20, live 2026-12-23): "Set how it runs", an `ops-hub.sheet` window with five rows,
  and the chat "Nobody knows who decides what." / "So I put it in the charter: who decides on
  QA, security and AI." The heading is now "Four skills, one owner."
- **The route:** the Palace stop moved from Diagnosis to the Operations block, in lilac, as on the map.
  Operations and Diagnosis share the right lane, so Diagnosis keeps its side but has no place of its own now.
- **Not changed yet:** the H1 line and the proof strip. `img/map-still.jpg` (the no-WebGL fallback) still
  shows the old layout.

## Moving work (2026-12-23, live since 2026-12-27)
Ethan: "mock up the moving work first", then "Yes, finish it". The work plays where it already sits; no new section.
- **Video windows** (skills 02 and 03): a silent loop plays while the window is on screen; a click still opens the
  film with sound. `data-loop` on the poster names the clip. Founder Intro uses `media/founder-intro-loop.mp4` (11s).
- **Joe Schaeffer streams from YouTube for now** (`data-loop="yt"`, from 0:30), because the original wasn't found. It
  takes about 5s to start. To replace it: cut a 10s silent clip of the picture without its black bars, save it as
  `media/joe-schaeffer-loop.mp4`, and point `data-loop` at it. The `yt` branch can then go.
- **Map:** two wall screens on the AI floor play the suitcase and bike spec ads (`media/map-ai-screens.mp4`, both
  side by side in one file, so the browser decodes one video). The studio lot's LED wall fades between stills of Joe
  Schaeffer, Love Hay, the Symphony film and Easy Automation, from `img.youtube.com`. The AI Work label sits a little
  lower so it doesn't cover the screens.
- **Off for:** reduced motion and data saver (video windows). With reduced motion the map's screens hold still.
- **Speed:** measured against the previous map in the same browser, no slower. Each still is uploaded once; drawing the
  wall on a canvas cost about 10%.

## Still open
| What | Notes |
|---|---|
| Make the repo private | Free GitHub Pages needs a public repo. Plan: host on Cloudflare Pages (free, builds from a private repo), point the domain there, make the repo private, and keep a tiny public `Trung-Truong-Portfolio` stub that forwards the old github.io link. Ethan: "leave it atm". |
| Joe Schaeffer clip | The film, or a 10s cut, so his window stops streaming from YouTube. See "Moving work". |
| "ETC building" | Ethan asked for "the Ba Son buildings, or the newest ETC building" across the river. Ba Son twin towers are built; we don't know which ETC building he means. |
| Founder Intro label | Site says "Infinite Leverage · Founder Intro"; YouTube title is "EO Melboure Intro" (AI Officer Institute). Name the client, or just say Edge8? |
| "For" column in `projects.md` | Which company each pre-AI project was for (4Front, Arrowhead, freelance). Not shown on the site. |
| "8+ years" | CV entries start Mar 2019 (about 7.5 years). Fine if there's earlier work. |

## Gotchas
- **Deploys:** pushing `main` deploys to GitHub Pages in about a minute; the edge servers switch
  over within a minute or so.
- **Domain:** `ethantrungtruong.com` was registered at Cloudflare on 2026-10-25 for 1 year, with
  auto-renew. Cloudflare holds its DNS: four A records to GitHub Pages and a `www` CNAME, all
  "DNS only" (grey cloud, which GitHub needs for HTTPS). The `CNAME` file in the repo names the
  domain. Enforce HTTPS is on.
- **Caching:** GitHub serves files with `max-age=600`. The page asks for the map as
  `studio/index.html?...&v=<page publish time>`, so phones don't keep an old map after a deploy.
  Testing in the iOS Simulator still needs Safari's cache cleared.
- **Map under the glass:**
  - On wide screens the iframe fills the whole hero. The site tells the map where the headline ends: `&top=` on
    the iframe URL, then a `site:inset` message when the layout changes. The map frames itself below that line.
  - The map posts `studio:zoom` when it zooms in or out, and the site toggles `html.glassy`.
  - The site sends `site:hold` while the map is out of view or under the board or a phone sheet, and the
    map stops drawing. The map posts `studio:failed` when it has no WebGL or three.js fails to load,
    and the site shows `img/map-still.jpg` instead.
  - The lens bend at the glass's edge is Chromium only (an SVG displacement map in `backdrop-filter`). Safari and
    Firefox get the same glass without the bend.
  - Headless Chrome screenshots go stale after a click on the map, the live site included. Check zoom states in a
    real browser.
- **The route's landmark images** (`img/route/`) are renders of the 3D map. To redo one after the map
  changes: copy `studio/index.html` to a scratch folder, and in the copy zero-scale instances and hide
  pieces outside a box of map coordinates. Then render with `?embed=1&bg=none&intro=0`, using the map's
  yaw and pitch, and crop to the alpha. The boxes (x0, x1, z0, z1):
  - Ben Thanh −23.8, −14, −12.4, 13.4
  - studio lot 14.4, 23.6, −24.4, −12.6
  - Bitexco −23.2, −16, −23, −16.3
  - Palace −25.2, −15.6, 17.4, 24.6
  - 42 Nguyen Hue −29.6, −23.9, −19.6, −15.4

  The map posts `studio:corner` (its block's front corner, in its own pixels) so the route starts under it.
- **The map** (`studio/index.html`) loads three.js r0.169.0 (minified) from jsDelivr. Phones
  (`quality=low`) skip post-processing entirely. It posts `studio:ready` (the site swaps its
  loading label for the map) and `studio:area` (open that area's board) to the parent.
- **GitHub Pages publishes this repo with Jekyll.** `index.html` is the site. `_config.yml` keeps
  `docs/` and `CLAUDE.md` off the site, and folders starting with `_` (like `_archive/`) are never
  published.
- **The GitHub repo is public.** Everything in `docs/` is readable by anyone. PDFs stay gitignored.
- Thumbnails come from `img.youtube.com`. A video with no maxres thumbnail needs `hq: true` in
  `WORK` (Cats TNR does).

## Faster first screen (live since 2026-12-27; the version before it is commit `8b60629`)
Built on top of the Dec 23 edit. Replaces what is said above about jsDelivr, `img/map-still.jpg` and the loading label.
- **A still of the map is in the page from the first paint** (`img/map/`, plus a tiny blurred copy inside `index.html`). A small
  script beside it picks the one nearest to the window's camera distance and lines it up; the live map fades in over it. That
  script repeats the camera math in `studio/index.html` (`freeRect`, `frameCamera`): change one, change both.
- **Order:** text and buttons, the still, then the map's labels and cards (`studio:ui`), then the 3D (`studio:drawn`).
- **No build-in animation in the hero** (the still already shows the finished city) and no fade-in on the headline.
- **three.js is bundled** in `studio/lib/` and the fonts are in `fonts/`, so the first screen needs no other server.
- **In the map:** still pieces are joined into a few meshes, shaders compile without freezing the page, and ambient occlusion
  joins after the first frame (it is skipped where one frame with it takes over 120 ms).
- **No graphics card:** the still stays as the map, with labels, cards and clicks, but no turning or zooming.
- **To rebuild**, in `_build/`: `npm install`, then `npm run stills` after any visible change to the map, `npm run lib` if it
  starts using another part of three.js, `python3 fonts.py` if the fonts change (then copy `fonts/fonts.css` into the page's
  `<style>`, with `fonts/` in front of each file name).
