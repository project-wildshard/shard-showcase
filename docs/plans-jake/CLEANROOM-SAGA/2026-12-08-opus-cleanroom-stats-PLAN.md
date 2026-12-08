# Clean-room stats across machines

> Written by: Claude

> **State:** in progress, 2026-12-08. The stats add up across machines
> (A43, `cfe171d7`): each machine saves `support/stats/<machine>.csv`,
> and [cleanroom-stats.md](support/cleanroom-stats.md) and
> [fable-usage.md](support/fable-usage.md) show the Mac mini and the
> MacBook side by side. Two rows wait. One needs the Mac mini powered
> on. The other needs a dashboard this account can publish.
>
> Ask: A43.

| Row | Work | Done when | State |
|-----|------|-----------|-------|
| CS1 | **Recover the Mac mini's spend after 12-04.** `stats/mac-mini.csv` is copied by hand from the 12-04 17:30 UTC snapshot tables. It is rounded, has no tokens, and misses everything the Mac mini ran after that (Mossgate went 533 → 1,456 commits by 12-07). When the Mac mini is on: pull this repo there, run `python3 -I cleanroom-stats.py --save` (with `CLEANROOM_MACHINE=mac-mini` unless its hostname is added to ALIASES in `fable-usage.py`), commit the CSV, then re-run on the MacBook and paste the tables in. | `stats/mac-mini.csv` comes from the script, has token counts, and the stats docs are refreshed from it. | open: waits on the Mac mini being powered on |
| CS2 | **A dashboard for both machines.** The Clean Room Stats dashboard (`4Q2cgSZtvm8uLR9BrNDkrt`) is on an account the MacBook can't reach and shows the Mac mini only. Publish `support/cleanroom-dashboard.html` from the MacBook with `cleanroom-stats.py --csv` (all machines) as its rooms file. `cleanroom-hourly.py` reads only the local machine, so first give it a machine column and save each machine's hourly CSV next to its stats file. | a dashboard showing both machines is published and linked from `cleanroom-stats.md`. | open |
