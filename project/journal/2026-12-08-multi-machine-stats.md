# 2026-12-08 multi-machine clean-room stats (A43)

- The Mac mini is off, and the Driftwood clean room now runs on Jake's
  MacBook. The stats scripts only read the local transcripts, and
  their folder prefix was hard-coded to `-Users-jakeverbaten-`, so on
  the MacBook they found nothing.
- Now each machine saves a snapshot, `support/stats/<machine>.csv`
  (`cleanroom-stats.py --save`), and the scripts add up all of them.
  The prefix comes from the home folder. The hostname maps to a short
  name (`macbook`).
- `mac-mini.csv` is hand-copied from the 12-04 snapshot tables, so it's
  rounded and has no token counts. Blank means not recorded, and the
  token table shows it as – or *.
- Surprise: the MacBook's Driftwood run is 63 agent hours in only 8.8
  wall hours, about 7 agents at once. It burned $558 of Fable, 93% of a
  week, in about 13 hours.
- Lost: the Mac mini's spend after its 12-04 snapshot (Mossgate's
  R2/R3, 900+ commits). It can only come back if the Mac mini is
  powered on and runs `--save`.
- Exit sweep: the two leftovers became rows of a small new plan,
  `2026-12-08-opus-cleanroom-stats-PLAN.md` (CS1 Mac mini recovery, CS2
  two-machine dashboard). The master plan holds no rows by rule.
  `driftwood-astra-1` turned out to be worked from the Driftwood
  sessions' subagents, so it's already counted.
