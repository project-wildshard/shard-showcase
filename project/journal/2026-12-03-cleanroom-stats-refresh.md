# Clean-room stat sheets refreshed (2026-12-03)

- Jake asked if we had clean-room stats; the two sheets were from
  12-01, while the session brief already said 597% of a Fable week.
  He asked to update all the stat sheets (A36).
- Reran fable-usage.py and cleanroom-stats.py on the Mac mini at
  22:30 UTC and swapped the tables in. Fable $3,581 (was $2,891), all
  of the new spend from Brasscap's remaster (487 -> 1,101) and the
  Showcase (1,099 -> 1,174). Opus $1,652. Code 489k lines, 2,505
  commits, 117 wallclock h, 281 agent h, 177 Fable agent h.
- Every room grew in files, code and commits, even rooms with no new
  Fable: the shared media kit, zone reviews and graphics-bible docs
  were copied into all nine. Files jumped most (3,669 -> 8,449).
- The Clean Room Stats dashboard artifact wasn't reachable from this
  session's Claude account (the link and a title search both miss),
  so its rooms CSV was regenerated but not uploaded.
- highland-builders in ~/projects/game-demos isn't a clean room and
  the scripts skip it.
- Later: one wide HTML table of every column, opened on Jake's
  MacBook (~/Downloads/cleanroom-data.html), since no 80-column table
  holds 22 columns. Next remasters by the review's weakest-first rule:
  Mossgate (graphics 5.7) and Pine Hollow (overall 5.40). All nine
  rooms have the bible, REMASTER.md, the skill, REVIEW and BORROW
  briefs; rerunning room-copy.mjs into scratch clones changed nothing
  but the source stamp in Brasscap's and Cratefall's bible.
