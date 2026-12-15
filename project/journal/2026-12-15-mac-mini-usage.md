# 2026-12-15: the Mac mini's usage, merged with the MacBook's

> Written by: Claude. State: pushed; CS1 of the stats plan done.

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
- Docs refreshed from the MacBook's print (its checkouts are current):
  $5,961 of Fable (993% of a $600 week), $4,794 of Opus, $4,542 of
  Codex at list across both machines; a Codex week is about $1,097.
  The Mac mini prints the same merged Codex table to the decimal.
- Gotchas: over SSH the MacBook needs `zsh -lc` (python3, cloc) or
  `zsh -ilc` (node, for the git hooks), and it can't push over HTTPS
  there, so its commit came to origin through the Mac mini
  (`git fetch macbook:...`, fast-forward, push). Two tables were
  narrowed to fit 80 columns.
- Then a dashboard for Twitter (CS2): https://claude.ai/artifact/5rjKXDM6t8uKcQZpkGYtxQ.
  Jake wanted total dollars, weeklies of Fable and of Codex, cost per
  room in both, and each room's version: $14,434 list, 13.1 weeklies
  (9.9 Fable, 3.2 Codex), 7 of 9 rooms on V2 or later. Versions come
  from showcase.wildshard.io's zones.json, with Nalati's V2 by Jake's
  word; tagging by machine was wrong (Pine Hollow and Mossgate went V2
  on the Mac mini). Opus has no weekly: transcripts hold no meter.
- The Codex meter isn't linear in list price across models: Astra 6.2
  is a steady ~$774 per weekly, and Signal Dunes' 6.3 about 3x that,
  as Tibo says. The timelines only split Astra from Sol, so measuring
  per model is CS3.
