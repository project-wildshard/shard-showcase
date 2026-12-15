# 2026-12-15: the Mac mini's usage, merged with the MacBook's

> Written by: Claude. State: in progress (CS1 of the stats plan).

Jake: *"now we want to run the mac mini version of those scripts too"*,
*"and merge the macbook & mini totals correctly"*, *"for both claude &
codex"*.

- The Mac mini's hostname is `jakes-mac-mini`, which ALIASES didn't
  know, so the live tally landed under that name next to the
  hand-copied `mac-mini.csv`: the session hook's "1608%, $9,646" was the
  Mac mini counted twice. One alias fixes it.
- Claude adds up cleanly. The script's Mac mini Fable matches the 12-04
  hand copy to the dollar (the Mossgate run after 12-04 was Codex), and
  the two machines share only two active hours, in different rooms.
- Codex doesn't add up. Both machines read the same account meter (3,594
  paired readings agree exactly), and in 11 hours both spent at once, so
  per-machine meter shares counted those rises twice. Each machine now
  saves its timeline (`stats/<machine>-codex-spend.csv`, $ per minute
  per room, and `-codex-meter.csv`, the meter's new highs), and
  `codex_usage.merged()` shares the meter once over all of them. Every
  timeline is rounded to the minute the same way, so the answer doesn't
  depend on which machine prints it.
- First Codex read on the Mac mini: $2,141 at list since 11-25, Mossgate
  $1,187, the Showcase $591, Pine Hollow $164.
- The MacBook saved its snapshot and Codex timeline the same day (to
  12-15): with both timelines merged, the meter no machine explains
  fell from 42-46% to 5%.
