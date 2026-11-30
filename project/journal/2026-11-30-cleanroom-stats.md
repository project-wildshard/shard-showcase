# Clean-room stats

> Written by: Claude

Jake asked for stats on each clean room: lines of code, files,
commits, Fable and Opus. `cleanroom-stats.py` reads each room's git
checkout (read-only) and reuses `fable-usage.py`'s transcript tally
for the spend. Its snapshot is in `cleanroom-stats.md`.

At 17:50 UTC: 304k lines of code over nine rooms, 1,062 commits,
$2,229 Fable and $1,170 Opus at list price.
- **Showcase:** the biggest and costliest per line, at $15.6 per 1k
  lines. It was the first run, and the brief was still being learned.
- **The zones:** cost $3.5 to $6.5 per 1k lines.

Gotchas I hit:
- cloc's first pass counted untracked tool output, which tripled
  Nalati to 127k. It now counts only git-tracked code files.
- `fable-usage.py` ran `main()` on import. It is now behind a
  `__main__` guard.

## Later: time columns

Jake wanted Fable hours, Fable turns and total agent hours, then
"wallclock hours, agent hours, fable agent hours". Added a Time table.
These come from transcript events, with a gap of more than 10 minutes
counted as idle:
- wallclock hours, the union of active time;
- agent hours, summed over the main session and every subagent;
- Fable agent hours;
- Fable turns, which are API calls;
- prompts typed by a person.

At 20:05 UTC: 88 wallclock hours, 203 agent hours, 121 of them Fable,
and 15.6k Fable turns. The Showcase alone ran 23 wallclock hours and
95 agent hours.

Since 17:50 Mossgate and Brasscap each wrote about 35k lines, in about
three hours each.

## Later: the dashboard

Jake asked to see all the data, so I built a Clean Room Stats Data
artifact. It has the totals, a by-room bar chart with eleven metrics
to pick from, and the full table, all drawn from a CSV snapshot. The
CSV now comes from `cleanroom-stats.py --csv`, not a scratch script,
so a refresh can be repeated. The page passed a syntax check, but
nobody had opened it by hand-over, so its own check hasn't run yet.
