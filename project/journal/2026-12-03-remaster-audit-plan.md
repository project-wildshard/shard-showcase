# A plan to audit the remaster manual's first two runs (2026-12-03)

- Jake (A34): how well did the experimental remaster manual work in
  Brasscap and Cratefall? Audit the sessions, commits, progress and
  the manual, report, and say how to improve it.
- Finding the logs took a while. Brasscap's run is under its room in
  `~/.claude/projects/`; Cratefall's (`d068dd7f`) started in this repo
  and moved into the room, so its log is filed under shard-showcase.
  Commit trailers confirm both (`01RWPv9PEG…`, `01RWPv9M1B…`). Both
  coordinators were Fable 5.2, not Opus as I first said.
- Jake's picks: four Opus lanes read, the zone review's re-reviews
  judge the result, a redline of the manual waits for his yes, and the
  report is a doc plus a private page.
- Held: Jake would rather wait for the other agent's R2/R3 re-reviews
  before starting.
- Later the same day: both re-reviews landed (Brasscap R2 6.82 from
  6.17, Cratefall R3 7.02 from 7.14; graphics up about a third of a
  point in each). Jake: "all of it approved do it". Four Opus lanes
  start on RA1–RA4.
- The four lanes are in. RA1 (Brasscap) and RA2 (Cratefall) read the
  session logs; RA3 sorted 471 commits and measured the manual's
  finish line by script (`progress.py`); RA4 read the manual cold and
  wrote five predictions before seeing any of it. Lane counts
  corrected the plan: 37 and 11 subagents (the rest of the files are
  metadata), 50 Codex sessions in Brasscap. My first quick reading
  of the reviews said graphics rose in both rooms; Cratefall's stayed
  at 7.17 (`result.md`).
- The report is out: `docs/graphics/REMASTER-AUDIT.md`, a private page
  with drag-to-compare golden frames, and a twelve-item redline that
  waits for Jake. Short version: the manual pointed the right way but
  could not finish a night (an unreachable done test, stage 0 written
  as a step, no phone, no stop). Brasscap's graphics rose a third of a
  point; Cratefall's stayed flat after 38 critic rounds on one face.
  RA3 said Cratefall never re-shot its goldens; the zone review's
  media pass did, on the run's head build, so the page uses those.
  The lanes' scripts moved from `tmp/` into the support folder.
- Jake on the report: it was all process; he wanted which three.js
  techniques worked and failed. Two Opus lanes wrote technique
  ledgers from the code, the experiments and the golden frames (48
  entries Brasscap, 42 Cratefall), each with code at head, values,
  cost and a verdict. Then his calls: no new cookbook (the manual was
  meant to be it, and the Fable week is spent), one document not
  several, each room keeps its own look, and I do it myself.
- Jake: "audit the techniques, maybe it's all trash". Not trash at the
  root: all 83 three.js names the docs cite are real. Against the two
  rooms, the 92 split 32 worked, 13 mixed, 8 unproven, 4 failed, 35
  never tried. The failures share a cause: form and distance faked in
  shaders (tilted normals for relief, far mesas in the sky, scrub in
  the ground shader); the wins are light, air, the image, and real
  geometry. Next: one HOW-TO-GRAPHICS-BIBLE.md, at Jake's word.
