# 2026-12-17: Sky Reach's V2 in the clean-room stats

> Written by: Claude. State: pushed; A52.

Jake: *"can weupdate teh cleanroom stats we worked on that 8th zone with
astra ( update claude & codex ) stats"*.

- The 8th zone is Sky Reach, the eighth room past V1. Its V2 ran on the
  Mac mini on Codex alone (gpt-6.3-astra with Sol helpers, 13 runs),
  12-16 18:55 to 12-17 15:36 UTC: 621 commits, $948 Astra and $257 Sol
  at list, 69% of a Codex week. It took the meter from 20% to 90% and
  then handed off at the weekly reserve.
- No new Claude on the Mac mini. The MacBook added the tail of Nalati's
  V2 run after the 12-15 snapshot: Fable $5,961 to $6,005, Opus $4,794
  to $4,880.
- At $1,747 per 100% of the meter, Sky Reach sits beside Signal Dunes
  ($1,862), the other gpt-6.3-astra room, and far from the Astra 6.2
  rooms (~$780). That's a second data point for CS3.
- (not in rollouts) went 5% to 12%: two jumps on the evening of 12-15
  (6% to 12%, 12% to 15%) that neither machine's rollouts show. Web or
  a third device.
- Dashboard: Sky Reach is now V2 (8 of 9 rooms), $15,769 list in all,
  13.9 weeklies (10.0 Fable, 3.9 Codex).
- Gotcha: the MacBook's save leaves its six stats CSVs modified in its
  checkout; the guard blocks `git restore` over SSH, so they stay
  there, byte-for-byte the same as what this commit pushes.
- On the way out: the MacBook can't fast-forward past the dirty CSVs
  (git refused; the files hash the same as origin's). Clearing them is
  Jake's one command, now CS4 of the stats plan, and the refresh steps
  in cleanroom-stats.md say to commit each machine's files from that
  machine.
