# Learn Everything engineering guide

Start with the specific user request. Read the relevant section of [ENGINEERING.md](ENGINEERING.md) and the app files you need. [PAINTING.md](PAINTING.md) is a future app specification. Its no-grading and session-only paint rules apply only to painting.

## Work allocation

- The lead defines contracts, acceptance cases and file ownership, then reviews integration. Use GPT-6.2 Sol at medium effort for implementation and routine verification when available, per the owner's preference. Avoid extra agents for trivial tasks.
- Give each worker the objective, owned files, interfaces, one reproduction, expected result, checks and exclusions. Assign one writer per shared file. Parallelize only disjoint changes.
- Keep reports short. After repeated failures, bring the smallest reproducer and observed evidence to the lead. For input, persistence, migrations and offline updates, independently review failure paths against the original requirements.

## Before editing

1. Inspect git status. Preserve unrelated edits, course IDs, user progress and app-specific teaching behavior.
2. Choose a preview scene or add a deterministic reproduction. For a bug, make a check fail for the right reason before fixing it where practical.
3. Keep development fixtures, fake progress and diagnostic output outside the runtime manifest. Never use a learner's real progress or clipboard as test data.

## Before handing off

- Run the narrowest relevant check, inspect affected UI at the target viewport, then run shared checks for cross-app changes. For visual changes inspect focus, scrolling, touch, theme where supported and error states. Capture only the affected region when possible.
- Register new runtime files in assets.mjs and regenerate sw.js with npm run build after runtime edits. Verify clean install, update and offline re-entry for release changes. Keep development tooling out of that download.
- Preserve approved baselines. Review differences before deliberately replacing them. Do not weaken assertions to hide failures. Keep generated screenshots, traces and personal data out of commits.
- Report changed files, behavior verified, commands and failures, untested device risks. Keep physical iPad results separate from browser simulation. Update the relevant contract when behavior changes.
- Use command-line Git. Local previews are the default. Release to Pages only for an authorized milestone.
