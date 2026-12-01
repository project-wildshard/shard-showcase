# Two saga folders

Meta's SAGA-SYNC SY1 (J543): Jake named this repo's two plan groups
sagas in the 11-29 grill, so meta's STATE can scan them.

- `docs/plans/kitchen-sink-v2/` is now `docs/plans-jake/KITCHEN-SINK-SAGA/`,
  and the Kitchen Sink plan moved into it as its main plan. Its State
  line now says it is the saga master plan, since its file name has no
  `-master-`. File names stay as they were.
- `docs/plans/cleanroom-saga/` is now `docs/plans-jake/CLEANROOM-SAGA/`. On
  this Mac's case-blind disk that is a case-only rename, so it went
  through a temporary name.
- meta's `scripts/plan-move.mjs` rewrote the links; the broken-link
  count stayed at 16, all older than this move. Mentions of the old
  singleplayer paths in history notes were left alone.
- A pathspec commit on this case-blind disk re-read the old
  `cleanroom-saga/` paths as modified, so the case-only rename went in
  as a second commit built with write-tree and commit-tree.
