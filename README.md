# Learn Everything

[Open Learn Everything](https://bryanling1.github.io/figure-drawing/)

Choose **Figure drawing**, **Digital painting** or **Music production**. All three share the same offline installation. Each studio saves progress separately on the device.

## Digital painting

Start with the foundation lessons or search for a specific feature. Each lesson focuses on one paint pass. The illustration underneath comes from the course, so practicing shadows never depends on your last attempt at the flats. Review the demonstration, copy the pass and try again from memory. Use the [studio guide](paint-guide.html) to isolate a pass, compare its effect at different strengths and check the values in grayscale.

The exercises teach a workflow you can carry into Clip Studio Paint. The brushes and blend modes are browser approximations. A match score measures how closely your paint fits the exercise, not the quality of your style.

### Adding a painting study

Keep chapter and lesson identifiers stable so existing progress continues to work. Each exercise has a fixed palette, a tool and a blend mode. The artwork renderer supplies four equally sized transparent canvases. The base holds completed earlier passes, the mask defines the paintable silhouette, the target contains the current pass alone and the lines stay on top. A correction drill may also supply a starting paint layer. Never bake answers into the base. The live canvas, demonstration and guide must composite these surfaces in the same order.

List all new runtime assets in `assets.mjs` for both the development server and the offline release. Run `npm run build` after changing any runtime file.

## Music production

Music has 51 chapters with six lessons and a cumulative review in each. Play the demonstration, rebuild it and recall it. The first recall check determines the saved grade. Complete each correction before continuing. The independent songwriting briefs are open-ended.

In Free studio choose a track and note length before tapping the grid. One pattern is one bar of 4/4. Middle C is labeled C5. Use Playlist to chain up to 64 bars from 26 patterns. Choose Pattern or Song before exporting. WAV includes effects and a four-second tail. MIDI preserves notes and tempo, with approximate instrument assignments. Recreate the mixer settings in FL Studio. The sampler plays a generated phrase and the Voice channel is a vowel synth. Use FL Studio for real recording, audio editing and final mastering.

## iPad installation

1. If moving from the old server, refresh that exact address in your original browser. Tap the bottom-left gear and **Copy progress**. If prompted, select the code and tap **Copy**. You can also **Export backup** to Files.
2. Open the link above in Safari while online. Choose **Share → Add to Home Screen**, turn on **Open as Web App** if shown, then tap **Add**.
3. Launch Learn Everything from the Home Screen while still online. Wait for **Ready offline**. To transfer drawing progress, open **Figure drawing**, open the gear and choose **Paste code**. Paste manually if needed, then choose **Load progress** and confirm. For a file, use **Import backup**. Either method replaces this installation's drawing progress, drawings and pen settings. Dark mode stays local to this installation.
4. Close the app, switch on airplane mode with Wi-Fi off, then reopen it. All exercises and diagrams are bundled. Museum and reading links require internet.
5. Reconnect occasionally. Updates download on launch or return. Use **Apply update** from the menu or reopen after the download. Choose **Settings → Check for updates** for a manual check.

Progress stays in this installation's local storage and IndexedDB. There is no account sync. Drawing backups do not include music. Export music as WAV and MIDI to keep copies outside the app. Export drawing backups periodically, especially before removing the app or clearing site data. Only import your own backups.

## Publishing

GitHub Pages publishes the root of `main`. In PowerShell, run these commands in the project directory after changing course content or app files. The build refreshes the offline cache version in `sw.js`.

```powershell
npm run build
node offline.test.mjs
git status --short
git add -u
git diff --cached --stat
git commit -m "Update Learn Everything"
git push
```

Review the file list before committing. Stage any new files explicitly with `git add filename`. For a new offline asset, also add it to the list in `build.mjs` before building. Once Pages deploys, run `node pages.test.mjs` to check the hosted app online and offline in a temporary browser profile. The hosted app runs independently of the local server.

## Local development

Run `npm install` once, then `npm start`. Open http://localhost:4173 on the host. On the same private Wi-Fi, use the computer's LAN IPv4 address with port 4173. The server listens on every interface and serves only the files listed in server.mjs.

## Practice

Use the bottom-left arrows to revisit lesson sections. The list between them jumps directly to unlocked demonstrations and exercises. Check a drawing to unlock the next section. Returning to a completed exercise gives you a fresh attempt. Unfinished strokes are saved separately for each section.

The numbers mark stroke starts. Tap any number below a demo or enlarged study to replay just that stroke. Recall drills hide the numbers along with the example.

On iPad the canvas defaults to Pencil only. Change this in brush settings to allow finger drawing. The app saves the switch on that device. Entering immersive mode on iPad uses the available viewport and moves the exit button over the canvas. For a window without Safari toolbars use Share → Add to Home Screen → Open as Web App. The operating system retains control of system gestures.

The drawing course has 268 lessons plus 51 cumulative chapter reviews. Plan roughly 5–10 minutes per lesson, with no time limits. Each example pairs a demonstration with graded drawing. New subjects return after intervening exercises. The two contrasting applications also appear together at a smaller scale, one above the other. The running lesson follows all eight poses of a stride and compares jogging with sprinting.

Only draw the blue strokes. Gray construction and faint reference art sit beneath the ink and survive erasing, clearing and undo. Memory and recall open with the answer hidden. Grading compares geometry, not artistic quality. Trace exercises use the guide position. Only blank exercises align the drawing and rescale it uniformly before comparison.

Select the progress control to view scores. Review targets the three weakest exercises. Daily recall selects up to three due lessons. A score below 85 schedules another attempt in a day. Repeated successful recall extends the interval to 3, 7, 14 and 30 days.

Settings and scores are stored in localStorage. IndexedDB holds drafts and earlier saved projects. Use the same site address and browser to access them. Previously completed lessons retain full credit. Additional exercises are optional and can be accessed through Restart lesson in the progress panel. Earlier self-checks are no longer part of the lesson flow. A saved project can be viewed through the lesson progress control.

## Course design

The curriculum and vector studies in app.js are original. The lesson order draws on [Drawabox](https://drawabox.com/lesson/1), [Michael Hampton](https://figuredrawing.info/pages/figure-drawing-book), [Proko](https://www.proko.com/course/portrait-drawing-fundamentals/), [Animation Mentor](https://www.animationmentor.com/blog/solid-drawing-the-12-basic-principles-of--animation/) and [Burne Hogarth](https://www.penguinrandomhouse.com/books/81469/dynamic-wrinkles-and-drapery-by-burne-hogarth/). The practice sequence uses [worked examples and retrieval](https://ies.ed.gov/ncee/WWC/PracticeGuide/1/Published). The running studies use the movement principles discussed in [Animation Mentor’s run cycle tutorial](https://www.animationmentor.com/blog/animating-dynamic-run-cycles/page/2/?et_blog=).

Run `npm test` with the server running and Chrome installed. Playwright runs in a separate browser profile.
