# Clean-room stats: refreshed, and a dashboard by the hour (2026-12-04)

- Jake asked whether we had stats on the clean rooms, then to update
  them from the last 24–48 hours and make "a cool artifact" of them
  (A39). The tables were from 12-03 22:30 UTC, and the session brief
  already showed $700 more Fable than they did.
- The last 48 hours were almost all three rooms: Brasscap's remaster
  (before it paused), then the Mossgate and Pine Hollow round-2
  re-shoots, which took $693 of Fable in the last 24 hours alone. The
  saga is now at $4,273 of Fable, about 7.1 weekly allowances.
- The old tables only had totals, so they couldn't say what happened
  when. `cleanroom-hourly.py` buckets the same transcript tally per
  room per hour (Fable and Opus $, turns, agent hours, prompts,
  commits). It reuses fable-usage.py's pricing and cleanroom-stats.py's
  10-minute idle rule, so a room's hours add up to its totals. It
  reads 11 GB of transcripts in about 12 seconds. cleanroom-stats.py
  takes ten minutes or more, and nearly all of that is cloc.
- The dashboard is a new artifact from the Data type, since the 12-01
  one belongs to an account Claude Code here can't reach. Its page
  source is kept beside the scripts (cleanroom-dashboard.html), so
  the next refresh only re-uploads two CSVs.
- The first cut led with the last 24/48 hours (a window toggle, a
  48-hour heatmap). Jake: *"the artifact must be for the last 3 weeks
  all the total work on the 9 cleanrooms ... not for 24/48 hours of
  work"*. The "24–48hr" was about refreshing the numbers, not the
  window. Now it shows the whole saga: all-time totals, a room-by-day
  heatmap of agent hours, spend per room against its code, stacked
  bars for every hour, and the running Fable burn with a dashed line
  at each $600 week.
