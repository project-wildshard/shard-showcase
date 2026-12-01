# Fable usage refresh

- Jake asked whether we track the clean rooms' Fable spend. We do, but
  only as the hand-run snapshot in
  `docs/plans-jake/CLEANROOM-SAGA/support/fable-usage.md`. Reran the script
  at 15:09 UTC and committed the table (A22): 366% of a week, $2,195
  Fable at list price, up from 314% fourteen hours earlier. Nine
  Dragon showed up as a new row; Pine Hollow went from $19 to $116.
- Jake then picked a session-brief line over a daily commit or staying
  manual. New SessionStart hook `fable-usage.sh` runs the script with
  `--brief`. Read-only, commits nothing, silent on the MacBook (no
  clean-room transcripts there). It takes about 4 s because it reads
  every transcript in full; if that gets slow, cache it.
- 17:44 UTC refresh: 371% of a week, $2,227 Fable at list price. All
  eight zone rooms have started now, so Mossgate ($14) and Brasscap
  ($2) appear as new rows. The five older zones barely moved since
  15:09; Nine Dragon went from $78 to $86.
- 20:08 UTC refresh: Mossgate ($92) and Brasscap ($67) are now
  running at full speed. Nalati gained 8 commits since 17:50 with
  no new spend in this machine's transcripts, so that work ran
  somewhere these numbers don't see.
