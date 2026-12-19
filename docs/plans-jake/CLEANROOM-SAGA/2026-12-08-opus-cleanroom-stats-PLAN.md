# Clean-room stats across machines

> Written by: Claude

> **State:** in progress, 2026-12-18. The stats add up across
> machines (A43, `cfe171d7`), Codex is measured (A48, `deb748af`) and
> its meter is shared once over both machines (CS1 done). The MacBook
> was saved again on 12-18 (A56, `a884f819`), the Mac mini last on
> 12-17; the nine rooms' dollars didn't move. CS2's dashboard is on
> Jake's current account, public (`RfLNzqaWVdWbNm9rHdkcxK`); the old
> private copy is `5rjKXDM6t8uKcQZpkGYtxQ`. CS4 is done. Open: CS3, the
> Codex meter per model (Sky Reach's V2 is a second gpt-6.3-astra room
> to fit it on, $1,747 per 100% against Signal Dunes' $1,862), CS5, the
> Mac mini after 12-17, and CS6, numbers for signed-out visitors.
>
> Asks: A43, A47, A48, A52, A56.

| Row | Work | Done when | State |
|-----|------|-----------|-------|
| CS1 | **Recover the Mac mini's spend after 12-04.** `stats/mac-mini.csv` is copied by hand from the 12-04 17:30 UTC snapshot tables. It is rounded, has no tokens, and misses everything the Mac mini ran after that (Mossgate went 533 → 1,456 commits by 12-07). When the Mac mini is on: pull this repo there, run `python3 -I cleanroom-stats.py --save` (with `CLEANROOM_MACHINE=mac-mini` unless its hostname is added to ALIASES in `fable-usage.py`), commit the CSV, then re-run on the MacBook and paste the tables in. Its Codex rollouts (Pine Hollow's and Mossgate's Astra batches, 12-03 and 12-04) come in with the same `--save`: `codex-usage.py` reads `~/.codex/sessions`; check its `(not in rollouts)` share of the meter shrinks. | `stats/mac-mini.csv` comes from the script, has token counts and Codex columns, and the stats docs are refreshed from it. | done 2026-12-15: both machines saved by script, Codex meter merged (`a441f702`, `3c482997`); (not in rollouts) 42-46% → 5% |
| CS2 | **A dashboard for both machines.** The Clean Room Stats dashboard (`4Q2cgSZtvm8uLR9BrNDkrt`) is on an account the MacBook can't reach and shows the Mac mini only. Publish `support/cleanroom-dashboard.html` from the MacBook with `cleanroom-stats.py --csv` (all machines) as its rooms file. `cleanroom-hourly.py` reads only the local machine, so first give it a machine column and save each machine's hourly CSV next to its stats file. | a dashboard showing both machines is published and linked from `cleanroom-stats.md`. | done 2026-12-15: Clean-room usage dashboard (now https://claude.ai/artifact/RfLNzqaWVdWbNm9rHdkcxK, public; first 5rjKXDM6t8uKcQZpkGYtxQ, private), data from `support/cleanroom-usage-dashboard.py` over the saved stats; built for Jake's Twitter numbers (dollars, weeklies, version per room). The hourly CSV part was dropped: not needed for it |
| CS3 | **The Codex meter per model.** The saved timelines split Codex $ into Astra and Sol only, but the meter weighs models differently at the same list price: Astra 6.2 took about $774 per 100% (27 single-model stretches, $724-860), Astra 6.3 about 3x that (one stretch, $2,367; Tibo: 6.3 lasts 3x longer), Sol about $985 (7 stretches). Save $ per minute per model id (and cached/fresh/output tokens) in `<machine>-codex-spend.csv`, refit per model on both machines, and show it in fable-usage.md. Claude's Fable and Opus can't be fitted the same way: transcripts hold no meter, so that needs `/usage` readings over a run (read-claude-usage skill). | each Codex model has a measured $ per 100% from both machines' timelines, in fable-usage.md | open |
| CS4 | **Clear the MacBook's stats CSVs.** The 12-17 save ran on the MacBook over SSH and its six `stats/*.csv` were committed from the Mac mini (`45397ca8`), so the MacBook checkout still shows them modified, byte-for-byte equal to `origin/main` (checked by `git hash-object`), and `git merge --ff-only origin/main` there refuses. The guard (dcg) blocks an agent's `git restore`; Jake runs `git restore -- docs/plans-jake/CLEANROOM-SAGA/support/stats/` in the MacBook's checkout (or `dcg allow-once 827385`), then pulls. | the MacBook's `git status` is clean and its `main` is at `origin/main`. | done 2026-12-18: the MacBook's stats files are clean and its `main` is at `origin/main` |
| CS5 | **The Mac mini after 12-17 19:05 UTC.** Its snapshot is older than the MacBook's, and agents on the MacBook don't touch the mini. On the mini: `python3 -I cleanroom-stats.py --save`, commit its three files; then rebuild and re-upload the dashboard's data. | `stats/mac-mini*.csv` are saved after 12-17 and the dashboard's subtitle gives the new time. | open |
| CS6 | **The dashboard for signed-out visitors.** Jake wants it public (A56), but signed out it shows only "Sign in to Claude to see this content" (opened 2026-12-18 in a browser with no account): this artifact type keeps its page in a database that needs a sign-in. A plain HTML artifact with the numbers inside it would show. | a browser with no account sees the per-room numbers at a public link, or Jake says sign-in is fine. | open |
