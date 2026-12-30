# Learn Everything · cross-app engineering

## Runtime boundaries

| Surface | Ownership | Regression risks |
| --- | --- | --- |
| Home | index.html and hub.mjs link to apps and read progress summaries | Counts, existing completions and relative paths under the Pages project |
| Drawing | draw.html, app.js, style.css, icons.js | Pencil cancellation, palm-first input, alignment, grades, restored scroll, project and star persistence |
| Music | music.html, music.js, music.css, lessons.js, audio.js | Note timing, pitch, drag, resize, playback, recall, completion and saved projects |
| Painting | paint.html and the Painting runtime listed in assets.mjs | Session paint, Pencil input, checkpoints, saved progress, recall, stars, theme and transfers |
| Offline | assets.mjs, shell.js, worker.template.js, build.mjs and generated sw.js | Missing files, outdated release hash, incomplete install and upgrades |
| Developer tools | dev/ and package scripts | Fixture isolation, repeatable states and absence from offline downloads |

Keep a small shared contract across independent pages. Each app owns its own teaching model, storage versions, rendering, inputs and content. The hub reads summaries and links into the app. Never let a new app reset another app's records. Preserve previously completed work when lessons expand. Any migration needs a fixture from the prior version, a second-run check and a recovery path.

The production server uses an allowlist. The preview runs separately to avoid installed offline caches and real learner state. Deployment under a project subdirectory requires relative asset paths. Test offline behavior using the real build. A successful preview alone cannot verify it.

## Development loop

Use Node.js, installed npm dependencies and local Chrome. Run these commands from the project root.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Separate local preview launcher on port 4174. Use the LAN address on the iPad. |
| `node dev/check.mjs --list` | Discover current scene IDs. |
| `node dev/check.mjs draw-lesson --snapshot --selector "#teach .stage"` | Capture just the demonstration in the drawing lesson. |
| `node dev/check.mjs draw-canvas --watch` | Repeat focused checks as files change. |
| `npm run preview:check -- music` | Exercise the music scenes. |
| `npm run audit:course` | Check course and offline packaging integrity. |
| `npm run verify:dev` | Run the audit and preview checks together. |
| `npm start` then `npm test` in a second terminal | Run existing production browser regressions against port 4173. |

Use a fresh test profile. Keep the iPad preview manual so a save never interrupts a Pencil stroke. Use auto refresh in agent windows. Prefer state assertions and short error excerpts before reading images. Review a screenshot when judging layout, art or perceptual changes. The reference viewport is 1194 × 834 CSS pixels in landscape. The physical 11-inch iPad Pro with second-generation Pencil and installed Home Screen app is the final check for real pressure, palm rejection, system gestures and perceived latency. Safari is for quick previews. Existing tests may also cover other sizes.

### Visual feedback

Open `http://127.0.0.1:4174/?scene=music-studio&auto=1` to refresh automatically on source changes. Omit auto on the iPad. Preview progress starts fresh on navigation, so use the production suite for persistence. In PowerShell use the direct Node commands for switches.

Open **Preview tools** on a scene to return to the launcher or copy diagnostics. The panel reports the scene, viewport, input counts, timing and error categories. It does not collect the learner's artwork or typed text. If clipboard access is unavailable, select the displayed report manually.

For a stable view, inspect `node dev/check.mjs music-studio --snapshot` first. If accepted, use `--update-baseline` in place of `--snapshot`, then run with `--compare` after changes. Keep the browser, fonts and capture region identical. Baselines are machine-local under .dev-artifacts. A difference needs visual review. Use interaction checks for content that changes between runs.

## Painting pilot · brush lab

### Pending iPad checks

- On the 11-inch iPad Pro in landscape, the browser preview reportedly shows an extra gap about one header tall above the toolbar. It was absent in the desktop preview. Cause unconfirmed. Compare Safari with browser controls expanded and collapsed, fullscreen and the installed Home Screen app. Inspect the visual viewport, safe-area padding and header bounds before adjusting layout. Avoid a fixed negative offset. Keep the header flush with the usable viewport without obscuring controls.
- Place the fullscreen toggle beside the theme button. Verify entry and exit on the device, correct icon state after system exits and a usable fallback when unavailable. Preserve paint, zoom and Pencil alignment across viewport changes. Check the gap independently of fullscreen.
- A desktop high-density rendering check found possible hairline seams across painted tiles beyond the starting area. Recheck continuous strokes across tile boundaries at fractional zoom and rotation on iPad.

Start the preview server and open `/?scene=brush-lab`. Use `node dev/check.mjs brush-lab` for the targeted browser check. The standalone lab page is preview-only. The Painting course shares its renderer and workspace modules in the production download.

- **Renderer** — dev/brush.mjs owns document pixels, an immutable prepared image and bounded undo history. The caller paints the opaque start before creating the brush. Pass document coordinates, normalized pressure and the selected preset to the renderer. Keep transforms and event handling outside it.
- **Workspace** — dev/lab.mjs owns Pencil, mouse, finger gestures and the viewport. Swapping the guide or changing the theme must leave document pixels alone. No learner paint persists after a reload.
- **Device review** — Rest a palm before using the Pencil. Blend across the seam, undo and redo. Compare light and heavy pen passes in the margin. Pinch to zoom after lifting the Pencil, resume painting at the tip and erase across the seam. Confirm that the original two colors return. Check responsiveness, pressure taper and any unexpected movement. Desktop simulation cannot sign off these feel checks.

## Painting pilot · profile studies

Open `/?scene=paint-nose` on the preview origin. Under **Foundations**, choose **Blend two colors** first to make the drill eligible for recall. The nose lesson uses ten guided painting stages, an eligible recall exercise and an optional continuous repaint. Inspect the study through `node dev/check.mjs paint-nose`.

The pilot alone retains the dedicated `dev:paint-nose:progress` record between preview sessions. The normal launcher and other scenes use scratch state. Paint and history remain session-only. Browser checks use a separate temporary localhost origin to test a cold offline reload with the production worker template. The LAN preview still needs the computer online.

Earlier lesson draws from completed operations that precede its insertion point, preferring another unit and giving starred and less recently practised operations more weight. It saves the source by study and segment ID so Back and reload reuse the same operation. Leave the target, halfway and stroke-path examples hidden until the learner asks to see the answer. Verify the source presets, paint surface and backdrop, Retry, return to the host, and star changes both before and after Compare. The Saved practice category opens the same exercises independently. Migrate a legacy Blend star and recall selection without changing other lesson progress.

The approved profile, front and three-quarter features, ear, jaw, collarbone, upper back, shoulder, elbow, hand, knee and foot set the soft anime standard for anatomy. Use rounded shapes, soft gradients and tapered colored contours. Avoid photographic texture and hard angular blocks. Ask before generating additional art. The menu, introduction, last target, instructor replacement and finish view use the same reference for each subject.

The searchable sidebar orders individual parts under Head and face, Upper body and Lower body. Smaller categories display compact tiles with the whole reference, angle and light. Combined upper body and Combined lower body each open a separate gallery of integrated studies. Abdomen, Upper arm, Elbow and Forearm have their own entries. Brows, Eyes, Lashes, Combined face, Neck, Shoulders, Upper back, Chest, Arms, Hands, Knees and Feet each have twenty studies per model, with views down the rows and Daylight, Side light, Rim light and Neon across the columns. The `brow`, `front-eye`, `lashes` and `collarbone` (Female Front in Daylight), `shoulder` (Male ¾ front in Daylight) and `upper-back` (Female Back in Daylight) studies keep their original segment IDs and saved progress. Eyes, Chest, Hands, Knees and Feet retain their earlier studies in Additional studies, and each body-part matrix offers a model checkpoint. Portrait lighting and Full characters filter existing model-specific studies through the same controls. Shared lessons appear for either model. The menu highlights the featured tile and keeps the last active study available through Continue, including after a model change. Select a tile to open its introduction, which offers Practice, a study’s own saved step and the first unfinished step when applicable.

Open `/?scene=paint-course` or run `node dev/check.mjs paint-course` to review the browser at 1194 × 834. Check independent scrolling of the sidebar and the content when they overflow, category search, both models, tile and checkpoint focus restoration, saved work and dark mode. Use a fresh browser profile so the preview contains only fixture data.

dev/nose.mjs, dev/eye.mjs and dev/lips.mjs define the profile studies. Brows use the faint, angle-specific ridge as the prepared painting surface and keep the same ridge in every step and the final reference. The brow contours and loose hair guides remain a separate toggleable overlay. dev/anatomy.mjs renders anatomy stages and overlays using reference coordinates, study backdrops and lighting palettes from dev/features.mjs, dev/limbs.mjs and dev/angles.mjs. The Eye lessons carry the prepared brow through every stage. In three-quarter and side Lashes lessons, retain the faint prepared brow and bridge while keeping the lid recessed behind the bridge. Keep the roots and tips out of the prepared artwork until their corresponding steps. Keep the upper and lower lash shapes out of the paint example until the dedicated stage and give each a separate pen action. The Neon Eye lessons use a dark violet iris with separate cyan and pink edge glazes. Reserve the single icy catchlight for the final stage. Review the transition to the last stage for changes outside the taught accents. Open a three-quarter neon lesson to verify that the canvas backdrop fills the panned workspace, the line guide stays readable, the UI theme leaves the artwork intact and recall uses the source backdrop before restoring the host view. dev/pilot.mjs and dev/pilot.css own lesson navigation and presentation. Reuse lab input and brush APIs for paint. Review the production course on the physical iPad independently of browser checks.

## Painting pilot · portrait, figure and studio

The portrait, figure, materials, studio and body-part study modules use the shared study format with explicit course units, subjects, views and lighting. For Chest, Arms, Hands, Knees and Feet, register grid members in the category’s module and order them by view. Each reference is 960 × 640 and uses document coordinates for silhouettes, landmarks, stage masks and optional light-source arrows. A study can define additional named palette swatches and flat colors for distinct materials on its prepared outline. Menu thumbnails load on demand. Stage artwork is generated on first use and its temporary image URLs are released on lesson exit.

Use a stage’s `extraActions` array for additional brush or color changes within the same painting step. Put each action’s title, instructions, preset and stroke path in the same format as `refine`. The guide lists these actions after the main action and optional refinement.

Ears has five rows per model in this order: Front, ¾ front, Side, ¾ rear and Rear. The original `ear` study is Female Side Daylight, and `ear-rim` remains in Additional studies. Each model checkpoint uses the ¾ rear view. Keep the prepared head contour consistent in each new lesson, and teach the attachment in the rear views where the bowl and inner Y are hidden.

Nose uses one set of Front, ¾ front, Side, Above and Below studies and one checkpoint. Front Daylight keeps the original `front-nose` lesson. The earlier profile and three-quarter lighting lessons appear in Additional studies. Check that the Side view teaches a single visible opening, the Above view keeps its openings covered by the tip, and the Below view shows both openings and the shortened top plane.

Use one shared set of studies when changing models would teach the same forms with the same painting steps. Offer a model selector when the models have distinct forms that need different painting instruction. If existing studies are merged, preserve all completed steps and saved practice and use one entry per shared lesson in the catalog, counts and recall. Resume the previously active copy at its saved step. When both copies of an inactive lesson have a saved step, keep the step for the retained artwork. Keep the most recent practice time when both copies record practice for one step.

Cheeks uses Front, ¾ front, Side, Above and Below in four lighting settings for each model, with one checkpoint per model. Female Side Daylight retains the existing `cheek` lesson and Male Side Daylight retains `cheek-male-side-daylight`. Keep the brow, eye, nose, lips and jaw prepared while the learner paints the cheek. The menu, introduction and final target use the same runtime composite, including when offline.

The male reference model has a flatter light-facing ridge and a firmer upper shadow edge. Keep those edges clear while softening the shadow below toward the jaw. These shapes describe the illustrated model’s individual features.

Lips uses one shared set of Front, ¾ front, Side, Above and Below with one checkpoint. Front Daylight retains `front-lips` and Side Daylight retains `lips-profile-daylight`. The three earlier near-profile lighting lessons stay in Additional studies with their existing IDs. Keep both corners visible in ¾ front and the corner positions quiet in Above and Below. Paint the two planes before the seam, then set the cast shadow and the small reflected lights.

Chin uses one shared set of Front, ¾ front, Side, Above and Below with one checkpoint. Front Daylight retains `chin` and composes only the chin and neck from its reference. The artwork fades softly above the chin with faint neck contours. Paint the underside, the front light, the short shadow in the shallow dip above the chin and the fine turning edge as separate steps. Side light spreads across the front plane. Rim light stays on the exposed edge.

Jaw uses Front, ¾ front, Side, Above and Below in four lighting settings per model, with one checkpoint per model. Female ¾ front Daylight retains `jaw` and its five progress IDs. Show only the jaw and upper neck in the artwork, guides and previews. Keep the far jaw visible in ¾ front, the tip near the front end of the silhouette in Side and the underside shallow and broad in Below. The Female model’s continuous sweep uses softer accents. The Male model’s flatter planes use a firmer, tapered corner. Side light covers a broad plane and rim light stays narrow.

Hair uses a Short and Long selector with Front, ¾ front, Side, Above and Back in four lighting settings, plus one Daylight checkpoint for each length. The five earlier studies remain in Additional studies with their existing progress IDs. Keep the mannequin and ears faint and prepared. Teach the broad silhouette, overlap and hairline shadow, lock groups, broken light, and tapered strands in that order. Use shorter clumps around the skull in Short and longer S-shaped passes in Long. In Rim light, the source sits above and behind the head, slightly left. Show narrow broken amber on exposed silhouette edges and a wider warm glow where light passes through thin tips. Keep the crown and overlapping locks in shadow. Neon turns the raised left locks blue and the raised right locks magenta, with muted reflected color in the shallower shadows. Carry softer light onto the exposed lower waves in the Long studies and leave gaps where the waves overlap. The first four targets use a shared per-lesson stage atlas, which is precached with the finished reference.

Combined face uses Front, ¾ front, Side, Above and Below in four lighting settings for both models. Each model has a continuous ¾ front Daylight checkpoint. The earlier `combined-face` and `full-head` checkpoints remain under Additional studies with their existing progress IDs. The head develops from skin and hair masses through form, cheek and jaw turns, ears, nose, brows, eyelids and irises, lashes, lips, hair locks and light, and final glints. Above shows closed eyes. Side shows one eye and one nostril. Keep the Rim interior subdued and turn the Neon reflections into the visible irises before the final catchlights. The lesson atlas stores cropped cumulative regions in stage order and the finished reference also serves the grid and introduction.

Mark an integrated study with `checkpoint: true`. Step navigation shares a paint surface, undo stack and viewport through the checkpoint. Checkpoints skip recall, retain ordinary completion tracking and offer undoable replacements from the current step’s prepared start and instructor target. Continue reopens the last step on its prepared start after exiting the session. Start from outline opens the first step. Test both paths, including blank advancement, paint across forward and backward jumps, undo after both replacements and a cold offline reload. The preview offline fixture registers every shared study module and reference from the catalog.

Combined torso and Combined arm appear in Combined upper body. Combined leg appears in Combined lower body. Each body-part matrix shows its model checkpoint below the grid. Work through each from one outline, moving from large forms to smaller landmarks under the same light.

Direct sun portrait assignment, Glass and gold assignment, and Portrait focal point assignment open with a brief and a prepared canvas. Check the menu tile, introduction, painting guide and Practice for answer leakage. Show target and Compare reveal the instructor example on request. Each assignment tracks its own completion and current step. Reload restores the prepared canvas and hidden target.

## Production Painting progress and transfers

`paint.html` saves learner metadata in `learn-everything:painting:v1`. Paint, canvas pixels and undo history are session-only. The hub counts each valid, unique completed painting segment against the current catalog. The total includes Blend two colors and optional assignment segments. Recall and optional repaint or practice attempts add no segments to the total.

The Painting menu’s **Transfer progress** works both in the preview and production. It serializes validated learner metadata and replaces only the destination Painting record after confirmation. This also migrates legacy Blend stars and supported recall bookmarks when a learner copies a code from the preview. Preview and production retain distinct storage keys.

Drawing Settings exports may include an optional `painting` field in the existing `figure-studio-1` format. Restores with that field validate it before writing and restore it with Drawing progress. Older backups leave Painting progress intact. Drawing transfers never write Music records. Keep the included Painting fields synchronized with the shared sanitizer in `dev/pilot.mjs` and the transfer envelope checks in `dev/paint-transfer.mjs`.

## Adding a learning app

1. Write one representative learning journey with a starting state, interaction, feedback, exit and return. Define what persists and what resets. Choose stable content IDs independent of displayed order. Define how the hub counts completion, including optional work.
2. Add the standalone entry page and namespaced assets. Share layout conventions where useful. Keep rendering, input and storage behind the app's own interface. Add its hub card, progress summary and offline assets together.
3. Register menu and active-exercise scenes in dev/scenes.mjs. Use real application controls with deterministic data and scratch progress. Include a meaningful action and an observable outcome, plus a past failure or interrupted input path. Add app-specific content checks to the audit.
4. Test upgrades and previously unseen lessons offline. Check that the original apps still launch and retain progress. Exclude test data, production masters and preview-only resources from assets.mjs.
5. Pilot one complete lesson before scaling content. Track educational objective, source rights, assets and review status. Check instructions against the actual interaction and fix inaccurate examples before publishing.

### Preview interface

Each scene has a stable lowercase hyphenated `id`, an `app` group, a human-readable `label` and an allowlisted page `path` such as `/music.html`. Set `appLabel` for a new group. Optional `seed(window)` sets up scratch state before app scripts. Optional `setup(window)` navigates the live UI after initialization. The runner waits for readiness and calls `check(page, expect)` using Playwright in Node. Keep browser helpers free of Node imports. For a minimal example, follow the drawing menu scene.

### Course validation interface

Add a validator under dev/validators and register it in the courses list in dev/audit.mjs. It receives `readText(filename)` and `fail(message)`. Return a short summary and a progress fixture with the app path, storage key, synthetic completed record and expected total. The hub validator exercises the actual progress code against these fixtures. Keep course readers synchronized with runtime data definitions. Run these scripts only on trusted project code, since the current validators execute local lesson-building code.

## Interface and performance review

Use system fonts, visible keyboard focus, readable contrast, text or icons alongside color, and comfortable touch controls (aim for 44 CSS pixels). Keep lesson navigation reachable while instructions scroll. Preserve user work when opening help or changing views. Dark UI must preserve artwork colors. Keep app palettes scoped. Drawing uses blue on light surfaces and music uses mint on charcoal. No global theme overrides.

For new interactive tools, measure a warm run on the actual device. Start with 60 fps during sustained interaction, under 100 ms for undo or preset changes, under 500 ms for a cached lesson and under two seconds for cached startup. Treat these as investigation thresholds until calibrated. Record device, scenario, sample size and cold versus warm state. Browser event timing alone cannot establish Pencil-to-screen latency. Watch memory growth across repeated open, edit and exit cycles.

## Release and review

Run targeted interactions first, then the shared checks and existing browser suite for release candidates. Check a fresh install, a cached relaunch while offline, a previously unvisited lesson, and an update that preserves progress. Inspect the asset report before adding a large collection. Review the projected painting download at 1 GB. Preserve old content IDs and keep a known working release available for rollback. Never publish a development preview as the student experience.
