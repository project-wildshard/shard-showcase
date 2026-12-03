# sdk 0.9.13 and the author lint base

- Moved the sdk and cli pins from 0.7.0 to 0.9.13 with `wildshard
  upgrade` (meta DEV-TOOLS DT3b). Its migrations declared the shard
  version in a new `src/shard.json`; the MeleeProfile codemod had
  nothing to change.
- `.oxlintrc.author.json` is now only the extend of the sdk's base,
  `@wildshard/sdk/lint/author.json`: this repo's own ignorePatterns
  and an empty overrides block. No shard turns an author rule off
  (Jake, 2026-12-02: "All rules back on"). None was off here: the old
  `closedShards` lists named other shards only, and the newly on
  `no-hand-graph` finds nothing.
- The old file had `typeAware: true`. `wildshard check` cannot run it
  (it does not find the repo's own oxlint-tsgolint, so check's lint
  failed before this change too), so the extend keeps the base's
  `typeAware: false`. The source passes type-aware lint under the new
  base through `pnpm lint`; turning it back on waits on the sdk.
- `pnpm lint` and `wildshard check` pass. No shard source changed, so
  the hero (still the generated card) was not captured.
