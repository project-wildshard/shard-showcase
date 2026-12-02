# A linter for plan file names

> Written by: Claude

A31. My MV plan went in as `opus-2026-12-01-…md`, the shape this
repo's write-plan skill taught, and Jake could not find it in the Plans
panel, which lists only `-PLAN.md` files. The pre-commit only warned on
names, and only for plans at the top of a plans folder, so a plan in a
saga folder was never looked at.

Now `.githooks/plan-name.mjs` holds the one shape, meta's since Jake's
2026-11-30 word: `[0review-]<date>-<model>-<slug>-PLAN.md`. A new or
renamed-in file under a plans root, at any depth, is a plan when its
name ends in `plan.md` or it has a State line; a wrong name refuses the
commit. Notes, support/ and saga pointers are left alone. Existing
plans are never judged, so the Kitchen Sink mini plans keep their
names until someone moves them.

The module has no imports so the same file can go into repo-kit and
meta unchanged.

A31 now points at the repo-kit rows (F11, F12) that hold its two
unreached repos, so its receipt is not the queue.
