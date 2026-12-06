# 2026-12-05 WASM-HOST audit and rewrite

- Jake asked (21:14 Cancún) for WASM-HOST to be audited against every
  commit since 10-20 and rewritten in place. Lane opus-wasm-host read
  engine, shard-format, sharddev, the shard repos, singleplayer and the
  meta decisions; nothing outside this repo was touched.
- The surprise: the plan said "nothing built", but G570/G604 lanes built
  most of the v2 core between 10-21 and 10-24 (wire contract, in-Wasm fuel,
  NaN traps, reset, observations, query ring, batched step, `ws_project`,
  the view lane), and it ships today in Nalati, Driftwood and Nine Dragon
  beside v0 and v1. No row was ever ticked.
- Other shifts: the MMO server exists and runs the sim headless; ONE-FORMAT
  grew v1; creatures and combat became primitives; a v2 view guest runs on
  the server; the module-sized v1 fuel price still breaks Pine.
- Rows: ten marked done with sp shas, H2b/H18/H19 added, H7/H8/H13/H17
  re-aimed. W1-W13 untouched; seven questions for Jake. Added a "What shard
  WASM can host" section for the HOST-AUDIT rewrite to cite.
- Evidence: meta `docs/plans-jake/support/wasm-host/AUDIT-2026-12-05.md` (moved 12-05).
