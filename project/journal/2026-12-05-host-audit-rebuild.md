# HOST-AUDIT rebuilt (A42)

- Jake reframed the plan: the shard format is "lazy as shit" from the
  shard platform saga, full of one-zone features pumped into the
  engine. He asked for a rebuilt plan, a silly list and a review page.
- An Opus subagent audited engine `79ff949f3`, shard-format `3dc3cfd`,
  the shard repos, meta and singleplayer since 10-22, and rewrote the
  plan in place plus `support/host-audit/SILLY-LIST.md` (71 rows).
- Surprise: HOST-RULER built the old plan's ruler and register
  (HA0/HA1/HA5) on 11-13 and nothing moved; custom sections hit "zero"
  by registering 119 file names (`registeredJson.ts`); `game/plugin/`
  grew from 13.4k to 17.6k lines. Spot-checked: `nativeAssembly.ts`
  Pine file-name defaults and forest-weather clock, `HUD.ts:418`
  crossbow labels, the 119 names, the 17,628 lines.
- Coordinated with the meta session's WASM-HOST rewrite (hc t21,
  `ce557b04`): it owns the ABI, this plan owns what leaves the engine.
  J365 (5) decides every verdict; nothing here waits on WASM v2.
- Borrowed SHARD-PLATFORM-NEXT N2/N4/N5/N6 and SHARDFILE-NEXT's tags
  (row E); BURN-DAMAGE-LIST is singleplayer CI and gives only D59.
- Review page published (https://claude.ai/artifact/J9jngGnEqpjfNi7kHWo69M), built from SILLY-LIST.md
  by a throwaway script; source kept at `support/host-audit/review/index.html`.
  A42 closes; the fix itself is the plan's rows, on Jake's picks.
