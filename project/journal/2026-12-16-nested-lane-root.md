# Nested lane root stamp (lane hook-fix)

- The SubagentStop cleanup killed other lanes' work in Nalati (autoclean.log, 2026-12-16T06:55:36Z, agent
  a73fa6fd01c2940ed). Nalati's shared main is a clone at `shard-nalati/tmp/king-full-7/main`, lanes work in its
  `.worktrees/<slug>`, and `laneRoot()` took the outermost root, `tmp/king-full-7`, for all of them.
- Fixed in repo-kit (`fix(hooks): nested clone worktree is its lane root`): a git repo nested strictly inside the outer
  root that has its own `.worktrees/<slug>` or `tmp/<x>` on the path gives the innermost root. The clone's own tree
  keeps the outer root. Journal there: `repo-kit/project/journal/2026-12-16-nested-lane-root.md`.
- Stamped here with `node src/scripts/.kit/agent-sync.mjs --from ../repo-kit` (the AGENTS.md line's `../repo-src`
  path does not exist). Committed only the three hook files; the stamp also touched look-loop and write-plan skills,
  put back to HEAD's bytes, not part of this fix.
- Showcase's sessions run the subagent hooks for lanes that work in Nalati paths, so this stamp covers the reported case.
- Still on the old hook (next kit stamp picks it up; not stamped here): api-server, engine, leftover, sharddev,
  showcase.wildshard.io, www.wildshard.io, and shard-brasscap, -driftwood, -dunes, -format, -glowfen, -mirror-salt,
  -nalati (and its nested `tmp/king-full-7/main`), -nine-dragon, -open-plots, -pine-hollow, -script-demo, -sky-reach,
  -stranger. Meta has no kit stamp and no laneRoot copy.
