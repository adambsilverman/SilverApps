# SilverApps for Music Training — Handoff

## Start here (new sessions: read this section first)
- **This file is the current reference.** The full dated history (z1…z264 and later, ~250 KB) is in **`HANDOFF-LOG.md`**. Don't read it whole: `grep -n "<page or topic>" HANDOFF-LOG.md` and read only the hits. **Append new change-log entries to the end of `HANDOFF-LOG.md`**, not here; update this file only when a standing rule, workflow or structure changes.
- **Workflow:** edit sources under `build/` only (never the built `.html` pages or `assets/shared/`). On the Mac, `build/watch.sh` ("Edit Mode.command") rebuilds on save; elsewhere run the full `sh build/build_all.sh` (never `externalize.py` alone). Finish with `bash "$HOME/mnt/GitHub Sync/sync.sh"` (from the Linux shell it commits and the Mac pushes; report the result). If git complains about `.lock` files in the desktop app's shell, ask for deletion permission on the GitHub Sync folder, then remove only the stale lock.
- **Public repo:** no course codes on pages, no passwords, no Power Automate collector URL, no copyrighted song scores; copyrighted melodies are described, not written out.
- **Standing rules collected from the log:** make pages visual (below); notation never one bar per line on desktop (z245); Test Yourself questions never refer to a specific piece (z181); key buttons only where the key changes an example (2026-12-14); no 8va/8vb clefs; `data-fs` is reserved for the full-screen button; WCAG 2.1 AA on everything; no party or festive emoji anywhere (feedback, celebrations, tips).
- **Test before publishing:** after any change to a lesson, step through the **whole** lesson in a browser (Playwright: click every "Next:" button, collect page errors), not only the step you changed. A one-line edit once blanked step 9 of Intervals (2026-12-12). For the mic, use Chromium's `--use-fake-device-for-media-stream --use-fake-ui-for-media-stream`, or replace `getUserMedia` with an oscillator stream at the target pitch.
- **No "you" phrasing (Adam, Dec 25 2026, standing rule):** page text describes the music, not the reader. Write "A tie into beat 3 … also exposes the meter", not "… also tells you the meter"; "Before starting", not "Before you start"; quiz questions in the passive or about the music ("What else should be written?"). Exempt: quotations, titles ("Happy Birthday to You"), code comments. `build/check_voice.py` (run at the end of every build) scans all of build/ and must report 0; `python3 build/check_voice.py <file>` lists hits. The whole site was swept on Dec 25 (≈1,250 rewrites: lessons, quizzes, tools, UI messages, apps.json, page descriptions). Exempt (listed in EXEMPT in the script): song titles and lyrics, the feature name "Test Yourself", jokes and game signs, vendored library strings. Add a new exemption there only for one of those kinds.
- **Big idea boxes** (`BIG()` in lesvis.js) hold the step's one central principle, never an example, a trivia fact or a song (28 rewritten 2026-12-12).
- **Cache-busting is automatic:** `build/cachebust.py` adds `?v=<content hash>` to `assets/*.js|css` links on every build. Never add `?v=` by hand, and always rebuild after changing anything in `assets/` (otherwise phones keep the old cached file).
- **Microphone pages** need nothing special: `assets/audio-unlock.js` (on every page) switches iOS from the "playback" audio session to "play-and-record" while a mic is open (pausing the page's audio contexts for the switch) and back afterwards. Without it iOS refuses the mic with *InvalidStateError: AudioSession category is not compatible with audio capture*.
- **Course mode** (only when opened from a course: inside an LMS frame, or via a link with `?course=1`): assignment checklists (`build/shared/task-check.js`, `&task=<id>`), a "Course mode" toggle, and course-only extras. The public site never links to a course. Saved reports re-draw themselves through the app (`build/shared/report-view.js`, `?render=1`).
- **Four-Part Writing (`build/pages/four-part-writing.html`, Dec 2026):** clefs, key signatures and accidentals are SVG paths from the font outlines (`GLY`, `gly()`), positioned by per-glyph anchors `GREF` (sharp 256, natural 242, flat 104 = the bowl) so they render identically on every platform; never switch them back to text glyphs. Organ playback (`organSetup`/`playCols`). Error-finding answer keys are `key_` in `ERRS` (Progression 2 has 6 errors incl. the doubled LT in chord 6).
- **MTC 501 lesson steps** embedded in D2L have no "Open this step on its own" link (removed Dec 2026). MTC 501's own handoff is `MTC 501 Site 2027/HANDOFF.md` in its OneDrive folder.


*Maintained in the `SilverApps` git repository at `~/Documents/GitHub Sync/SilverApps` on Adam's Mac (moved out of OneDrive on 2026-11-18; see `../CLAUDE.md`). When you finish editing, run `../sync.sh` once to commit and push (see `../CLAUDE.md`). Log every change at the end of `HANDOFF-LOG.md`.*


## Design rule: make pages visual (Adam, Dec 7 2026, standing instruction)
Adam: "Always make pages like this less boring in their design. Use timelines and icons." Applies to every lesson step, page and tool from now on, not only when asked:
- Prefer a picture of the structure over prose or a plain table: timelines for history and sequences, a stage pipeline/flow for processes, icon cards for sets of roles/tools/options, callouts for techniques and tips, diagrams for anything with parts.
- Give each major item an icon (simple inline line icons in the site palette; popprod.js has an IC set + icon(), PIPE, ROLE header, TL timeline, CARDS and .pp-callout to reuse; CSS in extra.css under "How popular music is produced: visual parts").
- Plain bulleted walls of text and generic tables are the exception, kept for real look-up data.
- Keep it accessible (text in real HTML, aria-hidden decorative icons, AA contrast with #B8362F on white, reduced-motion respected for any animation).

## For future Claude sessions

- **Use the token saver skill** at the start of any session working on these files (long batch work).
- **Always rebuild with the full `sh build/build_all.sh`.** Never run `externalize.py` on its own after a single builder (e.g. build_pages.py): it empties assets/shared/ and rebuilds it only from the pages that are still inline, which deletes the shared engine/styles/data the other pages link to (all lesson and drill pages lose their layout). This happened on 2026-11-14 and was fixed by a full rebuild.
- **Never hand-edit the built `.html` pages.** Edit the sources in `build/`, then run `sh build/build_all.sh`. The pages are regenerated from `build/src/` (original sources) + the assemblers' output in `build/gen/` (generated, git-ignored) + the scripts + `assets/`. Never edit `assets/shared/` either: `build/externalize.py` rewrites it on every build.
- Course files (D2L pages, MTC course folders) are still in OneDrive. Online-only OneDrive files fail to read through the device bridge with *Resource deadlock avoided*; staging them (device_stage_files) downloads them first.
- After any change: rerun the build, test (walk the whole lesson), add an entry to the end of `HANDOFF-LOG.md`, then run `sync.sh`.
- If `sync.sh` or the build stops on `build/.build.lock` and no `build_all` is running, the lock is stale: ask for deletion permission on the GitHub Sync folder and `rmdir` it.

## What this is

A multi-page static website of music apps for review, practice and skill building (theory, ear training, performance) by Adam Silverman, meant to be uploaded **as a group to a GitHub repository and published with GitHub Pages**. `index.html` is the front page; every app links back to it ("All SilverApps") and every page has a "Made by Adam Silverman" credit linking to https://adambsilverman.com.

Visual style: "warm paper" indie-film look — red-orange `#E8573F` top bar with film-strip sprockets, warm off-white paper `#FBF6EE`, rounded cards and pill buttons, soft shadows, lime green `#A9D27A` = correct, navy/purple accents. Fonts: **Satisfy** script for the site title only, **League Gothic** for headings, **Literata** (serif) for body text, **Barlow Condensed** caps for buttons and small labels. All defined once as `--fi-*` tokens in `assets/indie.css`; each app has a small skin file that maps its own design onto them.
- To change the title font: replace `assets/fonts/title.woff2` with another .woff2 (the CSS name "SilverApps Title" stays the same) and update the fallback name in `--fi-title`.

All pages meet **WCAG 2.1 AA** (the standard required by the ADA Title II rule): automated axe-core audits pass with zero violations on every page and every class-game state, desktop and phone. Notation has text alternatives, chord symbols are spoken correctly (C♯m7/E → "C sharp minor seventh, over E"), status changes are announced, contrast ≥ 4.5:1, keyboard-operable, reduced-motion respected.

## The apps

**`build/apps.json` is the authoritative list:** the front page (an accordion of sections with one search box), the README and the search index are all built from it. Add, rename or move apps there. As of 2026-12-19 its sections are:

| Section | Apps (lesson + drills unless noted) |
|---|---|
| Foundations | Pitch, Timbre, Units of Rhythm, Meter and Beaming, Rhythm Notation, Reading Pitch, Articulation/Dynamics/Phrasing, Intervals: Introduction, Intervals (lesson with Interval Lab: `build/harmony/intlab.js`), Major and Minor Scales, Keys and Scale Degrees, Modes, Triads, Seventh Chords, Inversions and Figures, Chord Figures and Symbols drills, Lead Sheets, Non-Chord Tones, Texture, Roman Numeral Analysis, Cadences |
| Advanced Harmony | Harmonic Succession, Chord Progressions in Real Songs, Secondary Function Chords, Advanced Tonicization, Borrowed Chords (`chromatic-chords*.html`), Neapolitan Chord, Augmented Sixth Chords, Chromatic Mediants (these four were split out of the old combined Chromatic Chords app), Polychords and Slash Chords, Extended and Altered Chords, Modulation, Pitch Sets |
| Melody, Phrase and Form | Voice Motion and Polyphony, Part-Writing, Four-Part Writing (tool), Motive and Sequence, Phrases, Musical Forms |
| Analysis, Theory and Philosophy | Musical Expectation |
| Orchestration | Strings, Winds & Brass, Percussion, Harp, Keyboard Instruments, Plucked Instruments, Instrument Transpositions, Score and Parts, Foreign Terms (drill apps) |
| Ear Training and Practice Tools | Ear Training: Pitch and Harmony, Ear Training: Rhythm, Metronome, Drone, Shadow Tuner |
| Musical Craft | Composition, Harmonization, Contemporary Rhythm, Improvisation, Collaboration, Lyrics, Minimalism and Ambient, Piano Accompaniment, Conducting |
| Creative Tools | Groove Maker, Layer Lab, Multitrack Studio, Minimalist Process Lab, Two-Interval Melody, Game Scoring Lab |
| Music Technology and Business | Music Software, Pop Production, Film and Game Scoring, Music Distribution and Rights |
| Audio Tools | Audio Clip Editor, Video Clip Editor, Vocal Tuner |
| Instructor Tools | Test Maker, Drill Maker, Check Reports, Gradebook Sync, Connecting to Your LMS |

Where the code is: lesson + drill apps in `build/harmony/` (one content file each, shared `engine.js`, `lesvis.js`), orchestration apps in `build/orchestration/`, stand-alone tools and lessons in `build/pages/*.html`, the original hand-made trainers in `build/src/`, shared scripts in `build/shared/` (`task-check.js`, `report-view.js`, `scorm.js`, `skilltest.js`, `samplers.js`, `turntables.js`).

**Courses that use the apps** (mapping kept here only, never on the site): MTC 110 *Making Music* (week pages link apps with `?course=1&task=…`; names and links in `_tools/silverapps_links.py` in the MTC 110 OneDrive folder), MTC 112, MTC 341/541 (orchestration), MTC 501 (harmony, form; its own `HANDOFF.md` in its OneDrive folder).

## Folder layout

```
SilverApps/                       (~/Documents/GitHub Sync/SilverApps)
  index.html                      front page (generated from build/apps.json)
  verify.html                     professors paste a student report to check it (generated)
  *.html                          every app, lesson and quiz page (generated; ~200)
  assets/
    indie.css                     shared look + class-game panel styles + fonts (@font-face)
    trainer-skin.css              skin for the four MTC 501 trainers
    chordlab-skin.css             skin for Chord Figures and Symbols
    foreign-terms-skin.css        skin for Orchestration Foreign Terms
    tuner-skin.css                skin for Shadow Tuner
    live.js                       class-game layer used by the four trainers
    site.js                       full-screen button in the top strip
    progress.js                   "Your progress" panel, reset, completion report + verification code
    sfx.js                        correct chime / not-yet beep and the Sound on/off button
    mqtt.min.js, qrcode.js        libraries (MQTT over WebSocket; QR codes)
    fonts/                        League Gothic, Schibsted Grotesk, Literata, Barlow Condensed, title.woff2 = Satisfy (all OFL, self-hosted)
  build/
    build_all.sh                  rebuild everything
    common.py                     site strip, credit, helpers (SITE name lives here)
    apps.json                     front-page list (add new apps here)
    build_trainers.py             every trainer that uses assets/live.js (+ the live bridge code they get)
    transposition/                Instrument Transpositions: body.html, app.js, extra.css, assemble.py
    harmony/                      the lesson + drill apps (Secondary Function, Chromatic Chords,
                                  Voice Motion and Polyphony): one shared engine.js (theory, keyboard-style voicing, grand-staff
                                  drawing with key signatures and Roman numerals, sound, lesson stepper), extra.css, one content
                                  file each (lesson steps + question makers + reference), assemble.py
    orchestration/                Strings, Winds & Brass, Percussion, Score and Parts: one shared engine.js,
                                  one content file each (strings.js, winds.js, percussion.js, scoreparts.js), assemble.py
    build_chordlab.py             Chord Figures and Symbols
    build_foreign_terms.py        Orchestration Foreign Terms
    build_tuner.py                Shadow Tuner
    build_index.py                front page
    build_verify.py               verify.html
    build_pages.py                stand-alone lessons and tools from build/pages/*.html (header comment gives title, sound, full-screen)
    pages/                        stand-alone tools and lessons (~40: Multitrack Studio, Game Scoring Lab, Layer Lab, Four-Part Writing, Ear Training, …)
    shared/                       scripts used across apps (task-check, report-view, scorm, skilltest, samplers, turntables)
    src/                          original sources of the hand-made trainers (Modes, Modulation, Rhythm Notation, Chord Extensions, Chord Lab, Foreign Terms, Shadow Tuner); Modes Trainer.html also supplies the shared head/VexFlow for the assemblers
    gen/                          generated by the three assemble.py scripts during the build (git-ignored; safe to delete)
    externalize.py                last page step: moves code shared by 2+ pages into assets/shared/ (see Shared code)
    chordlab/                     Chord Lab source, its original theme, VexFlow build
  .nojekyll                       tells GitHub Pages to serve files as-is
  README.md                       short public description for the GitHub repo
  LICENSE.md                      CC BY-NC-SA 4.0 for Adam's work + third-party licenses (keep the credit on every page)
  HANDOFF.md                      this file
```

## Rebuilding

- **README.md is generated** from `build/apps.json` by `build/build_readme.py` (run by `build_all.sh`), so it stays current as apps are added or renamed. Don't edit it by hand; change `apps.json` (names, blurbs, links) or the intro/feature text in `build_readme.py`.

```sh
cd "$HOME/mnt/GitHub Sync/SilverApps"   # Linux shell; on the Mac: ~/Documents/GitHub Sync/SilverApps
timeout 175 sh build/build_all.sh       # needs python3 only
```
`build_all.sh` first runs `transposition/assemble.py`, `orchestration/assemble.py` and `harmony/assemble.py` (which write the new apps' sources into `build/gen/`), then the page builds, then `externalize.py` and `cachebust.py`. To change a question bank, edit the content file (e.g. `build/orchestration/winds.js`) and rebuild.
The scripts write pages into the folder that contains `build/` (or into `site/` if a `site/` folder exists — that was the original dev layout).

## Shared code (assets/shared/)

The builders still produce self-contained pages, then `build/externalize.py` moves every inline `<script>` or `<style>` block of 8,000+ characters that appears in two or more pages into `assets/shared/<name>.<content-hash>.js|css` and links it instead (plain script tags, so execution order is unchanged). Shared files: `vexflow.*.js` (notation library), `app-engine.*.js` (the lesson/drill engine plus the class-game bridge; each page's id and name come from a small inline `var __SA_APP = {…}`), `data-<app>.*.js` (an app's lesson and question data, shared by its lesson and drills pages) and `styles-*.css`. File names change only when content changes, so browsers cache them across pages. Pages went from about 1.2 MB each (86 MB total) to under 100 KB each (about 4 MB total plus 2 MB shared). Consequence: a page no longer works as a single downloaded file; it needs `assets/` beside it (the live site is unaffected).

## Publishing on GitHub

Live at https://adambsilverman.github.io/SilverApps/ (GitHub Pages, `main` branch, root; `.nojekyll`). Publishing = `sync.sh` (see `../CLAUDE.md`). Pages can take up to 10 minutes to refresh after a push; add `?fresh=N` to check. HTTPS is required for the microphone and is what GitHub Pages provides. Students join class games from the same URL (the QR code encodes `page#join=CODE`).

## How the class game works (trainers, `assets/live.js`)

- The host clicks **Host a class game**, picks time per question and a class goal, gets a 5-character room code + QR.
- Host chooses a question type with the trainer's own mode buttons/settings and presses **Send question**. The host broadcasts `{mode, settings, seed}`; every phone builds the **same question** by running the trainer's own `newQuestion()` inside a seeded random generator (`LiveClass.seeded`). No question content is sent over the network.
- Each phone grades with the trainer's own logic; the trainer's `score(q, correct)` was patched to call `LiveClass.answered(correct)`, which sends only right/wrong with a random anonymous id. One try per question; the card locks after answering; feedback stays hidden (`body.lc-hold`) until reveal.
- Host sees answers-in count and timer (+15 s, Stop & show answer). When the timer runs out, answering closes on student devices (“Time's up”) but the answer is **not** shown until the professor clicks **Show answer** (same in Chord Figures and Symbols and Foreign Terms). On reveal: % right/not yet, supportive message, class average vs goal; the trainer shows the answer (`adapter.showAnswer()` → the trainer's own `reveal()` or `choose(correctValue)` without scoring).
- **Work ahead**: on phones, a "Work ahead on your own" box embeds the same trainer (`?solo=1`) for private practice; nothing in it is sent to the class.
- Transport: public MQTT-over-WebSocket brokers (HiveMQ, EMQX, Mosquitto — tried in order; room code's first letter encodes which). Override for testing with `?broker=ws://host:port`.
- The bridge for each trainer is the `BRIDGE` template in `build/build_trainers.py` (config per app in `APPS`). It relies on these names inside each trainer's code: `S`, `Q`, `newQuestion`, `score`, `renderSettings`, plus per app `renderPrompt/renderControls/clearAnswer/choose/reveal/render/stopPlay/stopAll`. If a trainer's source is updated and renames these, update `APPS`.

Chord Figures and Symbols and Orchestration Foreign Terms have their own complete class-game engines (written earlier); they use the same brokers and the same ideas (timer, cutoff, anonymous %, class goal, work-ahead box).

## Progress, reports and sounds

- Every practice app (not Shadow Tuner) has a **Your progress** panel (`assets/progress.js`): totals by question type, **Reset my score** (tap twice), and **Completion report for my professor**.
- Solo answers count on first try only; class-game answers are recorded when the answer is revealed, labelled "Class game · …". The work-ahead frame counts as solo practice. Stored in the student's browser (`localStorage`, key per app), nothing is sent anywhere.
- The report asks for the student's name (course and professor email optional) and can be printed/saved as PDF, downloaded, emailed (opens their mail app) or copied. It ends with a **verification code**: a hash (cyrb53, salt `silverapps-report-v1`) of the report text. `verify.html` recomputes it — edits to the numbers make it fail. It's a deterrent, not cryptographic proof (the code is in public JavaScript).
- Sounds (`assets/sfx.js`): a short rising chime for correct, a soft falling beep for not yet, generated with WebAudio (no files). **Sound on/off** button in the top strip, remembered per browser. Chord Extensions keeps its own behaviour (plays the chord when you're right) and has no chime/beep.

## Adding a new app

1. Put its original HTML in `build/src/` (apps made by an assembler write to `build/gen/` instead).
2. If it follows the trainer design system (`nav.modes`, `main.card`, `S`/`Q`/`newQuestion`/`score`), add an entry to `APPS` in `build_trainers.py` — it gets the skin and class game automatically. Otherwise write a small `build_<name>.py` modelled on `build_tuner.py` (skin + strip + credit) and a skin CSS in `assets/`.
3. Add it to `build/apps.json`, add the script to `build_all.sh`, rebuild, test (below), log it in `HANDOFF-LOG.md`.

## Testing (what was run, Oct 2026)

- Local static server mimicking GitHub Pages (`/silverapps/` sub-path) + a local MQTT broker; Playwright with a projector browser and 2–3 phone browsers.
- For every trainer and every question type: host and phones showed identical questions; feedback hidden until reveal; correct % computed; answer revealed on all screens.
- Solo scoring unaffected; work-ahead practice doesn't count toward the class.
- axe-core WCAG 2.1 A/AA: 0 violations on every page (desktop + phone) and on lobby / question / reveal states.
- Not testable from the build machine: the public brokers themselves. **Before first use in class, test once on the classroom network** (if blocked, the host screen says so; solo practice works everywhere).

- Progress/report: record → report → verify.html round trip passes; a tampered report fails; reset clears.
- Shadow Tuner: synthetic voice/clarinet/brass/string tones at several noise levels — 0 wrong-octave frames; fake-microphone run in Chromium reads D3 correctly.

## Visitor analytics (who uses the site, and where)

No logins, so no names or emails: the statistics are anonymous visits with approximate location. `build/common.py` has a hook for **Umami Cloud** (free Hobby plan): sign up at https://cloud.umami.is, add the website `adambsilverman.github.io`, copy its website ID into `UMAMI_WEBSITE_ID`, run `sh build/build_all.sh`, upload. The Umami dashboard shows visitors and views in total and per page (each app is its own page), by country, region/state and city, plus referrers (e.g. D2L), browsers and devices, for any date range. `data-domains` keeps local testing out of the counts. The free plan keeps data for a limited time (6 months at the time of writing); export from the dashboard to keep longer records. A GoatCounter hook (`GOATCOUNTER_CODE`; country and region but no city) is there as an alternative. The front page footer carries a privacy note. Named completion data still comes only from students' completion reports (verify.html).

## Wording conventions

- Site name: **SilverApps Interactive Music Training** (renamed 2026-11-07 from “SilverApps for Music Training”; the OneDrive folder keeps its old name). The link back to the front page is labelled **All SilverApps** (not “All trainers”).
- Describe the apps as for **review, practice and skill building** (theory, ear training, performance) — not just "review apps".
- **No course codes (MTC 112 etc.) on any page.** Front-page tiles show a topic label instead (`topic` in `build/apps.json`). The course mapping lives only in this file.
- Say "student devices" (not "phones") for where students answer, e.g. "Run it live with a whole class on student devices".
- "Everyone got it" appears only at a true 100%; percentages never round up to 100 or down to 0.
- Staves use plain treble, alto, tenor and bass clefs only: **no 8va/8vb (“8”) transposing clefs**. Keep written ranges sensible instead.
- Copyrighted melodies are described, never written out; lessons use original tunes with the same shape.
- No named repertoire: lessons and drills don't cite specific songs, pieces or recordings as examples; describe the musical feature in general terms instead. Exceptions, all requested by the instructor: the Mercury third in Chromatic Chords keeps its Queen example (the term is named after Freddie Mercury); Rhythm Notation's *Notating lyrics* uses The Supremes' “Baby Love” (image + short audio, cited with a fair-use statement); Rhythm Notation's *Time signatures and bar lines* uses Adam's own *Fantasie Quartet* (cited, used by permission).
- No party or festive emoji anywhere (feedback, celebrations, tips). Chord symbols use △ for major 7th; no double sharps/flats in Chord Figures and Symbols.

## Harmony lesson + drill apps (build/harmony)

Each app is built as two pages: a lesson page (in Lessons on the front page) and a drills page (with the class game); they link to each other. Lessons are step-through slides; most steps have a key picker (major/minor + key) that re-spells every example and figure, with Play buttons and quick-check questions (not scored). Drills are four modes each, multiple choice, with grand-staff progressions (highlighted chord, Roman numerals drawn under the bass), chord-symbol and Roman-numeral answer buttons, review list, progress report and class game. Content conventions: ♭II (not N), It+6 / Fr+6 / Ger+6, minor keys use natural-minor numerals (III, VI, VII) with V and vii° from the raised 7th, borrowed chords ♭III ♭VI ♭VII i ii° iiø⁷ iv v vii°⁷. Notation is engraved with VexFlow; voicings are keyboard style (bass + three right-hand notes, nearest-note voice leading; N⁶ doubles the bass; Ger+6 goes through the cadential 6/4). `window.__harm` exposes the engine for automated tests (stress test: every mode × 300 questions; the answer is always among 4 distinct choices). Voice Motion's SATB check uses ranges S C4–G5, A G3–D5, T C3–G4, B E2–C4 and stems S/T up, A/B down; its texture questions generate audio examples (monophony, homophony, canon, non-imitative polyphony, heterophony, drone, parallel organum, plus hocket and antiphony in the lesson).

**Engine additions (Oct 29, 2026).** `engine.js` now also has: (1) a measured-notation renderer, spec `{ type: "score", vf, sig, time, clefs: ["treble","bass"] | ["treble"] | ["percussion"], bars: [{ t: [voice, voice?], b: [...] }] }`, with notes `{ k: ["C5"] or [] (rest), d: "q"|"8"|"hd"…, tie, lab (Roman numeral under the bottom staff), sym (chord symbol), tag (text above; under the bass staff for bass notes), n (number), ly (lyric), hl (circle), hlc (shade the column), bs/be (bracket with a label) }`; it wraps long passages into rows, beams by time signature, handles ties across bars and rows, and keeps accidentals for the rest of the bar. Build bars from flat lists with `H.toBars({ t: [[{ k, q (quarters), …marks }]], b: [...] }, beatsPerBar)` (splits and ties notes over bar lines); `H.scorePlay(spec)` gives the audio. (2) SATB voicing: `H.satb(key, chords, { sop })` (dynamic programming over every four-part voicing: complete chords, doubling preferences, ranges, spacing, no crossing; no parallel/consecutive 5ths or 8ves, direct 5ths/8ves with a soprano leap, unresolved soprano leading tone, unresolved 7ths, augmented 2nds; smallest motion), `H.satbCands(key, chord, { loose })` (with `flags`: cross, space, no3, dblLT…, used by the Part-Writing error drill), `H.pwIssues(...)`, `H.tok(key, "57")` (degree + figure → chord with `.rn`), `H.voiceToks`, `H.satbSpec`, `H.satbFig(U, key, tokens, caption)`. (3) Lesson-only apps: an entry in `assemble.py` with `lesson_only=True` and an existing `drills` page; its content file has `modes: []`. (4) Front page: see the z11 change log entry (one card per topic in `apps.json` → `sections`).

## Change log
Moved to `HANDOFF-LOG.md` (append new entries there).

- **Dec 24: Page Editor on a second Mac (MacBook Air).** `Set Up Page Editor on This Mac.command` (repo root) copies `build/editor/sync.sh` beside the clone, checks GitHub sign-in, then runs `Install Page Editor.command`. `build/editor/server.py` now runs `catch_up()` (git pull --rebase --autostash, at most once a minute) at startup and before each Apply, so edits from the iMac and MacBook stay in step. Keep `build/editor/sync.sh` in step with `GitHub Sync/sync.sh` when that changes.
- **Dec 24: Page Editor can add, delete and move paragraphs.** split.html: each paragraph row has ⋮⋮ (drag to move, only among its own kind: paragraphs/headings, list items, or terms/definitions), ＋ (new paragraph below: li after li, else p) and ✕ (delete; ↺ Keep undoes). APPLY sends `ops` (delete, move before/after, add with paras) + `refs` after the text items; server.py `structure_ops()` finds each paragraph by its text, works on the whole element (`<tag…>…</tag>` in markup) or a whole string that is one item of a code list, syntax-checks, and joins the same Undo batch. Table cells, captions and summaries can't be added/deleted/moved. Moves stay within one source file.
- **Dec 24: Part-Writing lesson:** "Root-position triads" step now explains the deceptive cadence V–vi doubling (double the 3rd of vi; required in minor), plus a matching FACTS question (appended at the end so Quick check indexes are unchanged). Placement test t4c depends on it.
- **Dec 24: Introduction to Pitch › "Octaves, ratios and cents":** the equal-temperament figure (pitch.js etFig/etView) is now a three-way toggle (Equal steps/piano, Guitar frets on a 648 mm A string, Hertz); each view marks the pure m3, M3, P4, P5, M6 (green ticks + ▲) with the ET difference in that view's unit (cents, mm, Hz) plus cents. Click handler: window.__etWired.
- Dec 24 13:30: ET toggle figure fills the figure width (wrapper div width:100%; .lfig centers children), larger text, shorter headings.
- Dec 24 13:50: ET figure is playable: click/Enter on a note (rect.ethit[data-etnote]) plays it; on a green interval (g.ethit[data-etint]) plays ET dyad then pure dyad. Voices (etVoice): piano-like partials (steps view, A3), guitar-like pluck (frets view, A2 = 110 Hz), steady 6-partial tone (hertz view). Status line .etnow; CSS in harmony/extra.css.
- Dec 24 14:00: ET figure piano and guitar views now play the sampled piano and steel-string guitar (assets/samplers.js, injected on first click; SAMP.note with fractional MIDI for exact pure pitches). Hertz view keeps the synthesized tone; synth is the fallback if samples fail.
- Dec 24 14:15: Introduction to Pitch › "Shepard tones and the tritone paradox": visual analogs (pitch.js SHV module): animated Shepard spectrum (bars under the bell curve) + pitch helix vs. pitch-class circle (dot follows the sound), a barber pole that turns during the glissando/accelerando, and for the tritone paradox a Necker cube plus a listener-answer circle (Up/Down after each pair; colors and dashed turning-point lines). px() calls SHV.start/stop. Accidentals in SVG text use entities (&#9839; &#9837;) because the lesson rich-text pass wraps the characters. CSS .shv-* in harmony/extra.css.
- Dec 24 14:25: Tritone paradox: "Play all 12 pairs in turn" (SHV.seq, random order; next pair 0.9 s after an answer or after 4.5 s; current pair button outlined, class .now; Stop cancels).
- **Dec 25: No summary line on lesson pages.** Adam doesn't want lessons to open with the "A step-by-step lesson: …" summary. harmony/assemble.py no longer prints lesson_desc under the lesson title (quizzes and drill pages keep their line); lesson_desc now goes into <meta name="description"> only. Don't add visible summaries back, and don't start a lesson's first step with a summary of the lesson either.

- Dec 25: Meter Machine (meter.js mpView): "Subdivisions (shaker)" toggle splits every division in two (MP.sub; scheduler runs at twice the division rate, small .mpd.sub dots). Meter and Rhythm Notation lessons rewritten without "you" phrasing; "Your browser can't play…" → "This browser can't play…" site-wide; build/check_voice.py added to build_all.sh.

- Dec 25: Site-wide "you" sweep (Adam: all of SilverApps). check_voice.py now scans everything under build/ and reports 0. Interface text uses neutral forms ("Answer given", "Chosen: …", "Joined!", "Name", "Score: x/y", "Type a name…"). Smoke test: all 200 pages load without script errors; lessons stepped through.

- 2026-12-26: Slurs (engine.js) are anchored over the first and last noteheads; VexFlow's tie edges were pushed right by lyrics. Texture lesson: "What is texture?" uses a stem mixer of the Beatles' "Help!" (assets/audio/texture/help-*.mp3, 10-second excerpt, fair-use note) in place of the synthesized layer builder; Homophony step embeds Chopin Op. 28 No. 20 (chordal) and No. 4 (melody and accompaniment).
