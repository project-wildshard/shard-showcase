# 2026-12-13: clean-room usage, last 24 hours, Claude and Codex

> Written by: Claude. State: pushed.

Jake asked for the usage report to cover the last 24 hours on the
MacBook, Claude and Codex both, for the Nalati and Signal Dunes work.

- Refreshed `stats/macbook.csv` and both tables docs. Nalati's V2 run is
  $505 of Fable and $398 of Opus since 12-12 12:09 UTC; the all-machine
  Fable total is now $5,336, 889% of a $600 week.
- Signal Dunes ran on Codex alone, so the old docs, which only read
  Claude transcripts, would have shown it as zero. New
  `recent-usage.py [hours]` reads `~/.codex/sessions` rollouts too:
  tokens per room and Codex's own weekly meter (0% to 5% in the window).
  No dollars for Codex: there's no list price for gpt-6.x on hand, and
  inventing one would make the comparison look firmer than it is.
- Codex jobs that run in a scratch folder (Nalati's look-loop target
  painters and gap writers) are tied back to the room whose Claude
  transcript names that folder, not dropped as "other".
