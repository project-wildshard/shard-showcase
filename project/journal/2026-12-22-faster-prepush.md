# The push gate stops re-testing hooks nobody changed

> Written by: Claude

Jake: "can we make prepush faster and faster ?" (A71). A docs push took
389 s, and 362 of them were the tests of the git hooks. Of the last 150
commits, 148 touch neither the hooks nor the kit.

- `.githooks/test-once.mjs` records a green hook-suite run under a hash
  of everything the suite reads, and the next push with the same hash
  skips it. Left out of the hash: `docs/`, `project/` and `src/` other
  than the kit and its tests. A red run, any hook or kit change, a new
  Node or git, or a week's age runs it again.
- CI and `pnpm check` by hand always run everything.
- One test reads the whole repo, the Chrome launch check. It is its own
  step now (`test:repo`) and runs on every push.
- Lint, typecheck, the shard check and that test run side by side.

The first docs push after that took 67 s, its checks 27 s. Most of the
rest was `script-paths.mjs`: it asked git the same `check-ignore`
question for each of the 280 trailer scripts, 37.5 s alone. It keeps the
answers now and takes 2.2 s, with the same findings here, on the site,
in Signal Dunes and in sharddev.
