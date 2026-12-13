# 2026-12-13: Codex (Astra and Sol) usage per clean room

> Written by: Claude. State: pushed.

Jake: *"whatever your doign to measure fable & opus claude usage, we
need to do something ismilar for measuring astra & sol codex sessions"*.

- New `codex-usage.py`, fable-usage.py's twin: Codex rollouts, each
  response once by `response_id`, priced at OpenAI's list price (Astra
  $8/$0.40/$40, Sol $2/$0.10/$10 per MTok, read off their pricing page
  today). Same hours, turns and prompts as the Claude side. Its columns
  go into `stats/<machine>.csv` through cleanroom-stats.py, and
  recent-usage.py now uses it instead of its own copy.
- The nice part: Codex logs its weekly meter in every rollout, so "% of
  a week" is measured, not the assumed $600 Fable uses. Each 1% rise is
  shared by the $ each room spent since the last one. That puts a Codex
  week at about $843 list.
- Traps found on the way. Older usage records carry no model (take it
  from the turn). November's rollouts are zstd. Jumps bigger than local
  spend explains (3% to 45% on 12-04) are the Mac mini's Astra batches
  on the same account: the first version pinned that 42% on whatever
  the MacBook happened to be doing, so big jumps now get only what local
  spend explains and the rest is "(not in rollouts)".
- Dollars and meter disagree by room (Driftwood $52 = 6.8%, Signal Dunes
  $58 = 2.8%), so the docs show both rather than pick one.

- Later the same day (A48): CS1 in the stats plan now also covers the
  Mac mini's Codex, which `--save` picks up there.
